Add-Type -AssemblyName System.Drawing

function Optimize-Image {
    param (
        [string]$sourcePath,
        [string]$destinationPath,
        [int]$maxSize = 1400,
        [int]$quality = 75
    )

    try {
        $img = [System.Drawing.Image]::FromFile($sourcePath)
        
        $width = $img.Width
        $height = $img.Height
        
        # Calculate new size maintaining aspect ratio
        if ($width -gt $maxSize -or $height -gt $maxSize) {
            if ($width -gt $height) {
                $newWidth = $maxSize
                $newHeight = [int]($height * ($maxSize / $width))
            } else {
                $newHeight = $maxSize
                $newWidth = [int]($width * ($maxSize / $height))
            }
        } else {
            $newWidth = $width
            $newHeight = $height
        }
        
        $bmp = New-Object System.Drawing.Bitmap($newWidth, $newHeight)
        $g = [System.Drawing.Graphics]::FromImage($bmp)
        
        $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
        
        $g.DrawImage($img, 0, 0, $newWidth, $newHeight)
        
        # JPEG Encoder
        $encoder = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.FormatDescription -eq "JPEG" }
        $encoderParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
        $encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, $quality)
        
        $bmp.Save($destinationPath, $encoder, $encoderParams)
        
        $g.Dispose()
        $bmp.Dispose()
        $img.Dispose()
        return $true
    } catch {
        Write-Host "Error optimizing $sourcePath : $_"
        return $false
    }
}

$baseDir = "C:\Users\franc\.gemini\antigravity-ide\scratch\puerto-lagier"
$folders = @("cabana 1", "cabana 2", "cabana3", "cabana 4", "casa VIP")
$db = @{}

# 1. Optimize Cabins & VIP
foreach ($folderName in $folders) {
    $folderPath = Join-Path $baseDir $folderName
    if (Test-Path $folderPath) {
        Write-Host "Processing folder: $folderName"
        $files = Get-ChildItem -Path $folderPath -File | Where-Object { $_.Extension -match "\.(jpg|jpeg|png)$" -and $_.Name -notmatch "^\d+\.jpg$" }
        
        $count = 1
        $optimizedFiles = @()
        
        foreach ($file in $files) {
            $destName = "$count.jpg"
            $destPath = Join-Path $folderPath $destName
            
            Write-Host "Optimizing $($file.Name) to $destName ..."
            $success = Optimize-Image -sourcePath $file.FullName -destinationPath $destPath -maxSize 1400 -quality 75
            if ($success) {
                $optimizedFiles += "$folderName/$destName"
                Remove-Item $file.FullName -Force
                $count++
            }
        }
        
        $db[$folderName] = $optimizedFiles
    }
}

# 2. Optimize Hero
$heroPath = Join-Path $baseDir "hero"
if (Test-Path $heroPath) {
    $heroFile = Get-ChildItem -Path $heroPath -File | Where-Object { $_.Extension -match "\.(jpg|jpeg|png)$" -and $_.Name -ne "hero_bg.jpg" } | Select-Object -First 1
    if ($heroFile) {
        Write-Host "Optimizing Hero image: $($heroFile.Name)"
        $destPath = Join-Path $heroPath "hero_bg.jpg"
        $success = Optimize-Image -sourcePath $heroFile.FullName -destinationPath $destPath -maxSize 1920 -quality 80
        if ($success) {
            Remove-Item $heroFile.FullName -Force
        }
    }
}

# 3. Output JSON DB
$jsonPath = Join-Path $baseDir "images_db.json"
$db | ConvertTo-Json | Out-File -FilePath $jsonPath -Encoding utf8
Write-Host "Optimized images database written to $jsonPath"
