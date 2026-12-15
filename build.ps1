cd E:\Projects\DeepSeek_Workspace\ps-site
$env:NEXT_PRIVATE_OPTIMIZED_PACKAGES=''
node node_modules\next\dist\bin\next build
if ($LASTEXITCODE -ne 0) {
    Write-Error "Build failed with exit code $LASTEXITCODE"
    exit 1
}
node node_modules\next\dist\bin\next export
if ($LASTEXITCODE -ne 0) {
    Write-Error "Export failed with exit code $LASTEXITCODE"
    exit 1
}
Write-Host "Build and export completed successfully!"
