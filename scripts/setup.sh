#!/usr/bin/env bash
# Setup script for development environment
# Run this after cloning the repository

set -e

echo "Setting up DrillCourt development environment..."

# Install dependencies
echo "Installing dependencies..."
npm install

# Install pre-commit hook
echo "Installing pre-commit hook..."
cp scripts/pre-commit .git/hooks/pre-commit
chmod +x .git/hooks/pre-commit
echo "✓ Pre-commit hook installed"

# Check for opencode.jsonc
if [ ! -f "opencode.jsonc" ]; then
    echo ""
    echo "⚠ opencode.jsonc not found"
    echo ""
    echo "To use AI features, create opencode.jsonc from the template:"
    echo "  cp opencode.jsonc.example opencode.jsonc"
    echo ""
    echo "Then edit opencode.jsonc and add your Google API key for Stitch."
    echo "Get a key at: https://aistudio.google.com/apikey"
    echo ""
fi

echo ""
echo "✓ Setup complete!"
echo ""
echo "Next steps:"
echo "  npm run dev    # Start dev server"
echo "  opencode       # Launch AI assistant"
