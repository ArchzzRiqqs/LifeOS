$ErrorActionPreference = "Stop"

Push-Location $PSScriptRoot
try {
    python -m alembic upgrade head
    if ($LASTEXITCODE -ne 0) {
        throw "Database migration gagal."
    }

    python -m uvicorn app.main:app --reload
}
finally {
    Pop-Location
}