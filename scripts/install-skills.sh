#!/usr/bin/env bash
set -euo pipefail

MODE="core"
GLOBAL=false

for arg in "$@"; do
  case "$arg" in
    --full) MODE="full" ;;
    --core) MODE="core" ;;
    --global|-g) GLOBAL=true ;;
  esac
done

SCOPE_ARGS=(-y)
if [[ "$GLOBAL" == "true" ]]; then
  SCOPE_ARGS=(-g -a "*" -y)
  echo "Installing globally across all supported agents..."
fi

echo "Installing Weinssy/short-video-agent-kit custom skills..."
npx skills add Weinssy/short-video-agent-kit "${SCOPE_ARGS[@]}"

echo "Installing Core companion skills (Remotion, Papercut, Motion Director, HyperFrames)..."
npx skills add remotion-dev/skills "${SCOPE_ARGS[@]}"
npx skills add 0xS4N4TG/papercut-explainer "${SCOPE_ARGS[@]}"
npx skills add frankxai/awesome-motion-design-agent-skills "${SCOPE_ARGS[@]}"
npx skills add heygen-com/hyperframes "${SCOPE_ARGS[@]}"

if [[ "$MODE" == "full" ]]; then
  echo "Installing Full Pack extras (herk-edit-kit, Manim, Cartoon 3D, Shotcraft/Explainer)..."
  npx skills add nateherkai/herk-edit-kit "${SCOPE_ARGS[@]}"
  npx skills add Yusuke710/manim-skill "${SCOPE_ARGS[@]}"
  npx skills add Vincentwei1021/anything2explainer "${SCOPE_ARGS[@]}"
  npx skills add Vincentwei1021/video-shotcraft "${SCOPE_ARGS[@]}"
  npx skills add Vincentwei1021/video-talkcraft "${SCOPE_ARGS[@]}"
  npx skills add mromidev/claude-animated-shorts "${SCOPE_ARGS[@]}"
fi

echo "Done! Verify installed skills with: npx skills list"
