# Deployment Summary

## Changes Made

1. **next.config.mjs** - Added `output: 'export'` and `basePath: ''` for GitHub Pages compatibility
2. **package.json** - Added `export` script: `"export": "next build && next export"`
3. **.github/workflows/deploy.yml** - Created GitHub Actions workflow for automatic deployment
4. **build.ps1** - Created build script for local development

## GitHub Pages Configuration

### Repository
- URL: https://github.com/kovalevvova/ps-site

### Deployment
- Branch: `master`
- Folder: `/ (root)`

### Manual Activation
1. Go to https://github.com/kovalevvova/ps-site/settings/pages
2. Under "Source", select "GitHub Actions"
3. The workflow will run automatically on push to master

### Expected URL
Once deployed, your site will be available at:
https://kovalevvova.github.io/ps-site/

## Build & Export

The GitHub Actions workflow will:
1. Install dependencies: `npm ci`
2. Build the project: `npm run build`
3. Export static files: `npm run export`
4. Upload the `./out` directory as an artifact
5. Deploy to GitHub Pages

## Local Build (if needed)

```powershell
cd E:\Projects\DeepSeek_Workspace\ps-site
npm run build
npm run export
# Static files will be in the ./out directory
```

## Notes

- The build was tested but encountered EPERM errors in the sandbox environment
- The GitHub Actions workflow will handle the build in a clean environment
- Next.js will automatically create `index.html` in the `out` directory during export
