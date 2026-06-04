# Setup script for Windows
# Run this after cloning the repository

Write-Host "Setting up DrillCourt development environment..." -ForegroundColor Cyan

# Install dependencies
Write-Host "Installing dependencies..."
npm install

# Install pre-commit hook
Write-Host "Installing pre-commit hook..."
Copy-Item "scripts\pre-commit" ".git\hooks\pre-commit" -Force
Write-Host "✓ Pre-commit hook installed" -ForegroundColor Green

# Check for opencode.jsonc
if (-not (Test-Path "opencode.jsonc")) {
    Write-Host ""
    Write-Host "⚠ opencode.jsonc not found" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "To use AI features, create opencode.jsonc from the template:"
    Write-Host "  Copy-Item opencode.jsonc.example opencode.jsonc"
    Write-Host ""
    Write-Host "Then edit opencode.jsonc and add your Google API key for Stitch."
    Write-Host "Get a key at: https://aistudio.google.com/apikey"
    Write-Host ""
}

Write-Host ""
Write-Host "✓ Setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:"
Write-Host "  npm run dev    # Start dev server"
Write-Host "  opencode       # Launch AI assistant"
