#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# ---- Read version from package.json ----
CODEXKIT_VERSION="unknown"
if [ -f "$ROOT_DIR/package.json" ]; then
  CODEXKIT_VERSION=$(grep '"version"' "$ROOT_DIR/package.json" | head -1 | sed 's/.*"version"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/')
fi

echo ""
echo "================================================"
echo "   CodexKit v${CODEXKIT_VERSION} - Work Operating Kit"
echo "================================================"
echo ""
echo "   Turn Codex and ChatGPT into disciplined"
echo "   specialists for your daily work."
echo ""
echo "   90 skills  |  9 playbooks  |  18 templates"
echo "   14 automations  |  9 starter workspaces"
echo ""
echo "================================================"
echo ""

echo "  Open a Codex client with local skill support after installation."

# ---- Install skills ----
bash "$ROOT_DIR/scripts/install-skills.sh"

echo ""
echo "================================================"
echo "   Installation complete!"
echo "================================================"
echo ""
echo "  Next steps:"
echo ""
echo "    1. Restart Codex (or close and reopen the terminal)"
echo "    2. Type /skills in Codex to confirm all 90 skills"
echo "    3. Open skill-finder.md to browse skills by situation"
echo "    4. Optional: bash ./CREATE-WORKSPACE.sh"
echo "       to scaffold a department workspace"
echo ""
echo "  Quick start (Vietnamese): HUONG-DAN-NHANH.md"
echo "  Full docs: README.md"
echo ""
