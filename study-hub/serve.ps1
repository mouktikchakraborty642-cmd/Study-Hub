# Study Hub - Zero-Dependency Local HTTP Server for Android
$port = 8080
$folder = $PSScriptRoot

# Detect Local Wi-Fi IPv4
$ip = (Get-NetIPAddress -AddressFamily IPv4 | Where-Object { 
    $_.InterfaceAlias -notlike "*Loopback*" -and 
    $_.InterfaceAlias -notlike "*vEthernet*" -and 
    $_.IPv4Address -notlike "169.254*" 
} | Select-Object -First 1).IPAddress

if (-not $ip) { $ip = "192.168.29.140" }

$androidUrl = "http://${ip}:${port}"

Clear-Host
Write-Host "===============================================================" -ForegroundColor Cyan
Write-Host "         STUDY HUB - ANDROID MOBILE SERVER                     " -ForegroundColor Green
Write-Host "===============================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "  [OK] Server running on port $port" -ForegroundColor Green
Write-Host ""
Write-Host "  >>> YOUR ANDROID LINK: " -ForegroundColor Yellow -NoNewline
Write-Host " $androidUrl " -ForegroundColor Black -BackgroundColor Yellow
Write-Host ""
Write-Host "  Instructions:" -ForegroundColor Cyan
Write-Host "  1. Connect your Android phone to the SAME WI-FI network." -ForegroundColor White
Write-Host "  2. Open Chrome on Android and go to: $androidUrl" -ForegroundColor White
Write-Host "  3. Or scan the QR code that just opened in your PC browser!" -ForegroundColor White
Write-Host ""
Write-Host "  To stop the server: Press Ctrl+C in this window." -ForegroundColor DarkGray
Write-Host "===============================================================" -ForegroundColor Cyan
Write-Host ""

# Launch the visual QR code helper page
Start-Process "http://localhost:$port/open-on-android.html"

# Initialize TCP Listener
$listener = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Any, $port)
$listener.Start()

try {
    while ($true) {
        $client = $listener.AcceptTcpClient()
        [System.Threading.ThreadPool]::QueueUserWorkItem({
            param($c)
            try {
                $stream = $c.GetStream()
                $reader = New-Object System.IO.StreamReader($stream)
                $reqLine = $reader.ReadLine()
                if (-not $reqLine) { $c.Close(); return }
                
                $parts = $reqLine.Split(' ')
                if ($parts.Length -lt 2) { $c.Close(); return }
                $reqPath = $parts[1].TrimStart('/')
                if ($reqPath -eq '' -or $reqPath -eq '/') { $reqPath = 'index.html' }
                $reqPath = $reqPath.Split('?')[0]
                $reqPath = [System.Uri]::UnescapeDataString($reqPath)
                
                $filePath = Join-Path $using:folder $reqPath
                
                if (Test-Path $filePath -PathType Leaf) {
                    $bytes = [System.IO.File]::ReadAllBytes($filePath)
                    $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
                    $contentType = switch ($ext) {
                        '.html' { 'text/html; charset=utf-8' }
                        '.css'  { 'text/css; charset=utf-8' }
                        '.js'   { 'application/javascript; charset=utf-8' }
                        '.json' { 'application/json; charset=utf-8' }
                        '.png'  { 'image/png' }
                        '.jpg'  { 'image/jpeg' }
                        '.jpeg' { 'image/jpeg' }
                        '.svg'  { 'image/svg+xml' }
                        '.ico'  { 'image/x-icon' }
                        default { 'application/octet-stream' }
                    }
                    $header = "HTTP/1.1 200 OK`r`nContent-Type: $contentType`r`nContent-Length: $($bytes.Length)`r`nAccess-Control-Allow-Origin: *`r`nConnection: close`r`n`r`n"
                    $hBytes = [System.Text.Encoding]::UTF8.GetBytes($header)
                    $stream.Write($hBytes, 0, $hBytes.Length)
                    $stream.Write($bytes, 0, $bytes.Length)
                } else {
                    $body = [System.Text.Encoding]::UTF8.GetBytes("File Not Found: $reqPath")
                    $header = "HTTP/1.1 404 Not Found`r`nContent-Length: $($body.Length)`r`nConnection: close`r`n`r`n"
                    $hBytes = [System.Text.Encoding]::UTF8.GetBytes($header)
                    $stream.Write($hBytes, 0, $hBytes.Length)
                    $stream.Write($body, 0, $body.Length)
                }
                $stream.Flush()
                $c.Close()
            } catch {
                if ($c) { $c.Close() }
            }
        }, $client) | Out-Null
    }
} finally {
    $listener.Stop()
}
