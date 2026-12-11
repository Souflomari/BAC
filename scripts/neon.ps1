<#
neon.ps1 — lance Neon (Antigravity en ligne de commande, `agy`) sur la file, sans personne devant l'écran.

Le poste du propriétaire n'est pas relié à la session Claude : GitHub est le seul lien. Claude écrit la
file (docs/revue-externe/FILE-ANTIGRAVITY.md) et la pousse ; ce script, lancé à la main ou par le
Planificateur de tâches, la lit, et ne lance Neon que s'il reste une ligne « à faire ». Neon rend son
travail en PR brouillon ; Claude les lit sur GitHub.

Usage (depuis la racine du dépôt) :
  powershell -ExecutionPolicy Bypass -File scripts\neon.ps1 -Essai          # dit ce qu'il ferait, ne lance rien
  powershell -ExecutionPolicy Bypass -File scripts\neon.ps1 -Modele <nom>   # <nom> : une ligne de `agy models`
  ... -Mode auto       # mode de permission de agy (accept-edits, auto, plan) ; « auto » par défaut
  ... -SansDemander    # remplace le mode par --dangerously-skip-permissions : Neon n'attend plus aucune
                       # approbation sur CE poste (décision du propriétaire).

Permissions. Sans personne pour approuver, agy SAUTE toute action à approuver et finit quand même avec le
code 0 : un lancement peut donc « réussir » sans avoir rien fait. La voie conseillée est d'accorder d'avance
les commandes du travail dans %USERPROFILE%\.gemini\antigravity-cli\settings.json (d'après la documentation
de la ligne de commande) :
  "permissions": { "allow": ["command(git)", "command(gh)", "command(npm)", "command(npx)", "command(node)"] }
puis de regarder dans le journal si un refus est signalé.

Toutes les cinq heures, sans y penser (une fois, dans PowerShell). /IT ouvre une vraie fenêtre de console
quand la session Windows est ouverte : des utilisateurs signalent que `agy -p` se bloque sans terminal.
  schtasks /Create /TN "BAC Neon" /SC HOURLY /MO 5 /IT /TR "powershell -ExecutionPolicy Bypass -File <chemin>\scripts\neon.ps1 -Modele <nom>"

Prérequis : `agy` installé et connecté une fois (une session `agy` ordinaire), `git` et `gh` connectés.
Non vérifié à l'écriture : ce script n'a jamais tourné sur le poste du propriétaire ; deux signalements
publics décrivent `agy -p` bloqué hors d'un terminal. Le journal est .neon-journal.txt (ignoré par git).
#>
param(
  [string]$Modele = $env:BAC_NEON_MODELE,
  [string]$Duree = "4h",
  [string]$Mode = "auto",
  [switch]$SansDemander,
  [switch]$Essai
)

$ErrorActionPreference = "Stop"
# La file est en UTF-8 : sans ces deux lignes, `git show` est lu dans la page de codes de la console et le
# motif « à faire » ne trouve rien (vu au premier lancement, 2026-12-10). Le fichier est enregistré avec BOM
# pour que Windows PowerShell 5.1 lise lui-même ses accents en UTF-8.
[Console]::OutputEncoding = [Text.UTF8Encoding]::new($false)
$OutputEncoding = [Console]::OutputEncoding
$racine = Split-Path -Parent $PSScriptRoot
Set-Location $racine
$journal = Join-Path $racine ".neon-journal.txt"
function Note([string]$m) { "$(Get-Date -Format s) $m" | Tee-Object -FilePath $journal -Append }

# Un seul lancement à la fois : un verrou de moins de six heures arrête celui-ci.
$verrou = Join-Path $racine ".git\neon.verrou"
if ((Test-Path $verrou) -and ((Get-Date) - (Get-Item $verrou).LastWriteTime).TotalHours -lt 6) {
  Note "un lancement est déjà en cours (verrou récent) : arrêt"; exit 0
}

# La file vivante est sur antigravity/file quand cette branche existe, sinon sur la branche de travail.
git fetch origin --quiet
$ref = "origin/claude/vibrant-fermi-v1lxj5"
if (git ls-remote --heads origin antigravity/file) { $ref = "origin/antigravity/file" }
$file = git show "${ref}:docs/revue-externe/FILE-ANTIGRAVITY.md" | Out-String
if ($file -notmatch "\|\s*à faire\s*\|") { Note "aucune ligne « à faire » dans la file ($ref) : rien à lancer"; exit 0 }

$phrase = "Lis AGENTS.md, puis traite la file docs/revue-externe/FILE-ANTIGRAVITY.md avec le flux lot (.agents/skills/lot/SKILL.md) : " +
  "prends le lot courant indiqué en tête de la file. Travaille sans t'arrêter et sans poser de question, " +
  "jusqu'à la dernière ligne ou jusqu'à la fin de ton quota. Reprends à la première ligne « à faire »."
$arguments = @("-p", $phrase, "--print-timeout", $Duree, "--output-format", "json")
if ($Modele) { $arguments += @("--model", $Modele) }
if ($SansDemander) { $arguments += "--dangerously-skip-permissions" } else { $arguments += @("--mode", $Mode) }

if ($Essai) { Note "essai, rien n'est lancé : agy $($arguments -join ' ')"; exit 0 }

New-Item -ItemType File -Path $verrou -Force | Out-Null
try {
  Note "lancement (file : $ref ; modèle : $(if ($Modele) { $Modele } else { 'celui par défaut' }))"
  & agy @arguments *>> $journal
  Note "fin, code $LASTEXITCODE"
} finally {
  Remove-Item $verrou -ErrorAction SilentlyContinue
}
