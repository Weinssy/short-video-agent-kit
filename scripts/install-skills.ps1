param(
  [switch]$Full,
  [switch]$Global
)

$ErrorActionPreference = "Stop"

$scopeArgs = @("-y")
if ($Global) {
  $scopeArgs = @("-g", "-a", "*", "-y")
  Write-Host "Installing globally across all supported agents..." -ForegroundColor Yellow
}

Write-Host "Installing Weinssy/short-video-agent-kit custom skills..." -ForegroundColor Cyan
npx skills add Weinssy/short-video-agent-kit @scopeArgs

Write-Host "Installing Core companion skills (Remotion, Papercut, Motion Director, HyperFrames)..." -ForegroundColor Cyan
npx skills add remotion-dev/skills @scopeArgs
npx skills add 0xS4N4TG/papercut-explainer @scopeArgs
npx skills add frankxai/awesome-motion-design-agent-skills @scopeArgs
npx skills add heygen-com/hyperframes @scopeArgs

if ($Full) {
  Write-Host "Installing Full Pack extras (herk-edit-kit, Manim, Cartoon 3D, Shotcraft/Explainer)..." -ForegroundColor Cyan
  npx skills add nateherkai/herk-edit-kit @scopeArgs
  npx skills add Yusuke710/manim-skill @scopeArgs
  npx skills add Vincentwei1021/anything2explainer @scopeArgs
  npx skills add Vincentwei1021/video-shotcraft @scopeArgs
  npx skills add Vincentwei1021/video-talkcraft @scopeArgs
  npx skills add mromidev/claude-animated-shorts @scopeArgs
}

Write-Host "Done! Verify installed skills with: npx skills list" -ForegroundColor Green
