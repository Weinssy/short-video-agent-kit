param(
  [switch]$Full
)

$ErrorActionPreference = "Stop"

Write-Host "Installing Weinssy/short-video-agent-kit custom skills..." -ForegroundColor Cyan
npx skills add Weinssy/short-video-agent-kit -y

Write-Host "Installing Core companion skills (Remotion, Papercut, Motion Director, HyperFrames)..." -ForegroundColor Cyan
npx skills add remotion-dev/skills -y
npx skills add 0xS4N4TG/papercut-explainer -y
npx skills add frankxai/awesome-motion-design-agent-skills -y
npx skills add heygen-com/hyperframes -y

if ($Full) {
  Write-Host "Installing Full Pack extras (herk-edit-kit, Manim, Cartoon 3D, Shotcraft/Explainer)..." -ForegroundColor Cyan
  npx skills add nateherkai/herk-edit-kit -y
  npx skills add Yusuke710/manim-skill -y
  npx skills add Vincentwei1021/anything2explainer -y
  npx skills add Vincentwei1021/video-shotcraft -y
  npx skills add Vincentwei1021/video-talkcraft -y
  npx skills add mromidev/claude-animated-shorts -y
}

Write-Host "Done! Verify installed skills with: npx skills list" -ForegroundColor Green
