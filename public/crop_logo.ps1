Add-Type -AssemblyName System.Drawing

$sourcePath = "$PSScriptRoot\screenshot_ref.png"
$destPath = "$PSScriptRoot\logo-cropped.png"

if (-not (Test-Path $sourcePath)) {
    Write-Error "Source file not found: $sourcePath"
    exit 1
}

try {
    $img = [System.Drawing.Image]::FromFile($sourcePath)
    $width = 280
    $height = 80
    
    $rect = New-Object System.Drawing.Rectangle(0, 0, $width, $height)
    $bmp = New-Object System.Drawing.Bitmap($width, $height)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    
    # Draw strictly the top-left corner
    $g.DrawImage($img, 0, 0, $rect, [System.Drawing.GraphicsUnit]::Pixel)
    
    $bmp.Save($destPath, [System.Drawing.Imaging.ImageFormat]::Png)
    
    Write-Host "Logo cropped successfully to $destPath"
} catch {
    Write-Error "Failed to crop image: $_"
} finally {
    if ($img) { $img.Dispose() }
    if ($bmp) { $bmp.Dispose() }
    if ($g) { $g.Dispose() }
}
