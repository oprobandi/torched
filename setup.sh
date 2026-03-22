#!/data/data/com.termux/files/usr/bin/bash
# ─────────────────────────────────────────────
#  Torched V1.0 — Termux Setup Script
#  Run once after unzipping the project.
#  Usage: chmod +x setup.sh && ./setup.sh
# ─────────────────────────────────────────────

set -e

REPO_NAME="torched"
PROJECT_DIR="$HOME/$REPO_NAME"

echo ""
echo "🔥 Torched V1.0 — Termux Setup"
echo "──────────────────────────────"

# 1. Check we're in the right place
if [ ! -f "package.json" ]; then
  echo "❌  Run this script from inside the torched/ directory."
  exit 1
fi

# 2. npm install
echo ""
echo "📦  Installing dependencies..."
npm install

# 3. Git init + first commit
echo ""
echo "🗂   Initialising git..."
git init
git add .
git commit -m "feat: Torched V1.0.0 — initial launch build"

# 4. Create private GitHub repo and push
echo ""
echo "🐙  Creating GitHub repo '$REPO_NAME'..."
gh repo create "$REPO_NAME" \
  --private \
  --description "AI-powered resume roaster — get torched, get hired" \
  --source=. \
  --remote=origin \
  --push

echo ""
echo "✅  Pushed to GitHub: https://github.com/$(gh api user --jq .login)/$REPO_NAME"

# 5. Deploy to Vercel (CI builds — safe for Termux)
echo ""
echo "🚀  Deploying to Vercel..."
vercel --prod

echo ""
echo "🔥  Done. Torched is live."
