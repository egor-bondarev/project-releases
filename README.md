# Release Tester Project

A minimal, lightweight codebase designed specifically for testing GitHub Releases and automated release workflows.

## Features
- **Modern UI**: Simple landing page with glassmorphism and smooth animations.
- **Micro-Interactions**: Interactive elements for quick validation.
- **CI/CD Ready**: Includes a GitHub Action workflow to automate releases on tag pushes.

## How to Test Releases
1. **Push a Tag**: Push a new git tag to the repository (e.g., `git tag v1.0.0 && git push origin v1.0.0`).
2. **Automated Release**: The GitHub Action will automatically create a release with the tag name.
3. **Manual Check**: Verify the release under the "Releases" section in your GitHub repository.

## Local Development
Simply open `index.html` in any modern web browser.
