$ErrorActionPreference = "Stop"

Push-Location $PSScriptRoot
try {
    python -m pip install -r requirements.txt
    if ($LASTEXITCODE -ne 0) {
        throw "Gagal memasang dependency backend."
    }

    if (-not (Test-Path ".env")) {
        $jwtSecret = python -c "import secrets; print(secrets.token_urlsafe(32))"
        if ($LASTEXITCODE -ne 0 -or -not $jwtSecret) {
            throw "Gagal membuat JWT secret."
        }

        $envContent = (Get-Content ".env.example" -Raw).Replace(
            "JWT_SECRET_KEY=generate-a-unique-secret",
            "JWT_SECRET_KEY=$jwtSecret"
        )
        Set-Content ".env" -Value $envContent -Encoding ascii
        Write-Host "File .env dibuat dengan JWT secret acak."
    }
    else {
        Write-Host "Mempertahankan file .env yang sudah ada."
    }

    docker compose up -d
    if ($LASTEXITCODE -ne 0) {
        throw "Gagal menjalankan database Docker."
    }

    $databaseReady = $false
    for ($attempt = 0; $attempt -lt 30; $attempt++) {
        docker compose exec -T db pg_isready -U lifeos -d lifeos *> $null
        if ($LASTEXITCODE -eq 0) {
            $databaseReady = $true
            break
        }
        Start-Sleep -Seconds 2
    }

    if (-not $databaseReady) {
        throw "Database belum siap setelah 60 detik."
    }
    Write-Host "Database siap digunakan."
}
finally {
    Pop-Location
}