$port = 8080
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")

try {
    $listener.Start()
    Write-Host "Servidor ativo em http://localhost:$port/"
    Write-Host "Aguardando conexoes..."
    
    # Inicia o navegador
    Start-Process "http://localhost:$port/"

    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        
        $urlPath = $request.Url.LocalPath.TrimStart('/')
        if ($urlPath -eq "") { $urlPath = "index.html" }
        
        $basePath = (Get-Location).Path
        # Substitui barras normais por barras invertidas para Windows
        $urlPath = $urlPath -replace "/", "\"
        $filePath = Join-Path -Path $basePath -ChildPath $urlPath
        
        try {
            if (Test-Path $filePath -PathType Leaf) {
                Write-Host "200 OK: $urlPath"
                $content = [System.IO.File]::ReadAllBytes($filePath)
                $response.ContentLength64 = $content.Length
                
                $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
                switch ($ext) {
                    ".html" { $response.ContentType = "text/html; charset=utf-8" }
                    ".css"  { $response.ContentType = "text/css" }
                    ".js"   { $response.ContentType = "application/javascript" }
                    ".png"  { $response.ContentType = "image/png" }
                    ".jpg"  { $response.ContentType = "image/jpeg" }
                    ".svg"  { $response.ContentType = "image/svg+xml" }
                    default { $response.ContentType = "application/octet-stream" }
                }
                
                $response.OutputStream.Write($content, 0, $content.Length)
            } else {
                Write-Host "404 Not Found: $urlPath ($filePath)"
                $response.StatusCode = 404
                $errContent = [System.Text.Encoding]::UTF8.GetBytes("Arquivo nao encontrado")
                $response.OutputStream.Write($errContent, 0, $errContent.Length)
            }
        } catch {
            Write-Host "500 Erro Servidor: $_"
            $response.StatusCode = 500
        } finally {
            $response.Close()
        }
    }
} catch {
    Write-Host "Erro Critico: $_"
} finally {
    if ($listener.IsListening) { $listener.Stop() }
}
