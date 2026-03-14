# ReplyRocket - Sin instalar nada (PowerShell viene con Windows)
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $scriptDir

# Cargar API key desde .env
$GroqKey = ""
if (Test-Path ".env") {
    Get-Content ".env" -Raw | ForEach-Object {
        if ($_ -match "GROQ_API_KEY=(.+)") { 
            $script:GroqKey = $matches[1].Trim() -replace "`r", "" 
        }
    }
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:3000/")
$listener.Start()
Write-Host "ReplyRocket listo en http://localhost:3000" -ForegroundColor Green
Write-Host "Pulsa Ctrl+C para cerrar" -ForegroundColor Gray

$mimes = @{
    ".html" = "text/html"
    ".css"  = "text/css"
    ".js"   = "application/javascript"
}

while ($listener.IsListening) {
    $context = $listener.GetContext()
    $req = $context.Request
    $res = $context.Response
    
    if ($req.HttpMethod -eq "POST" -and $req.Url.AbsolutePath -eq "/api/generate") {
        $reader = New-Object System.IO.StreamReader($req.InputStream)
        $body = $reader.ReadToEnd() | ConvertFrom-Json
        $reader.Close()
        
        try {
            $tonoText = @{profesional="Professional and direct"; cercano="Friendly and conversational"; breve="Very short, 3-4 lines only"}[$body.tono]
            if (-not $tonoText) { $tonoText = "Professional and direct" }
            $problema = if ($body.problema) { " Problem they have: $($body.problema)." } else { "" }
            
            $prompt = @"
You are an expert in B2B cold emails. Write exactly 10 different cold emails.

PRODUCT/SERVICE: $($body.producto)
TARGET CUSTOMER: $($body.cliente)$problema
TONE: $tonoText

RULES:
- Each email must be 80-150 words, complete and ready to send
- Write ONLY the email body, no subject line
- Between each email write exactly: ###NEXT###
- No generic openings like "I hope this finds you well"
- Include a clear call to action
- Each email must be genuinely different (different angle or hook)
"@
            
            $jsonBody = @{
                model = "llama-3.1-8b-instant"
                messages = @(@{ role = "user"; content = $prompt })
                temperature = 0.85
                max_tokens = 4000
            } | ConvertTo-Json -Depth 10 -Compress
            
            $headers = @{
                "Authorization" = "Bearer $GroqKey"
                "Content-Type"  = "application/json"
            }
            $groqRes = Invoke-RestMethod -Uri "https://api.groq.com/openai/v1/chat/completions" -Method Post -Headers $headers -Body $jsonBody
            $text = $groqRes.choices[0].message.content
            if (-not $text) { throw "La IA no generó texto" }
            
            $emails = @()
            $parts = $text -split "###NEXT###"
            foreach ($p in $parts) {
                $clean = $p.Trim() -replace "^(Email \d+[:\.]?|^\d+[\.\)]\s*)", ""
                if ($clean.Length -gt 60) { $emails += $clean }
            }
            if ($emails.Count -lt 3) {
                $emails = @($text -split "`n`n+" | ForEach-Object { $_.Trim() } | Where-Object { $_.Length -gt 60 })
            }
            if ($emails.Count -eq 0) { $emails = @($text) }
            $emails = $emails[0..9]
            
            $result = @{ emails = @($emails) } | ConvertTo-Json -Depth 10
            $buffer = [System.Text.Encoding]::UTF8.GetBytes($result)
            $res.ContentType = "application/json"
            $res.ContentLength64 = $buffer.Length
            $res.OutputStream.Write($buffer, 0, $buffer.Length)
        } catch {
            $err = @{ error = $_.Exception.Message } | ConvertTo-Json
            $buffer = [System.Text.Encoding]::UTF8.GetBytes($err)
            $res.StatusCode = 500
            $res.ContentType = "application/json"
            $res.ContentLength64 = $buffer.Length
            $res.OutputStream.Write($buffer, 0, $buffer.Length)
        }
        $res.Close()
        continue
    }
    
    $path = $req.Url.AbsolutePath
    if ($path -eq "/") { $path = "/index.html" }
    $filePath = Join-Path $scriptDir $path.TrimStart("/")
    
    if (Test-Path $filePath -PathType Leaf) {
        $ext = [System.IO.Path]::GetExtension($filePath)
        $contentType = $mimes[$ext]
        if (-not $contentType) { $contentType = "text/plain" }
        $bytes = [System.IO.File]::ReadAllBytes($filePath)
        $res.ContentType = $contentType
        $res.ContentLength64 = $bytes.Length
        $res.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
        $res.StatusCode = 404
    }
    $res.Close()
}
