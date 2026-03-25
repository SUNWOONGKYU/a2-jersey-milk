# configure-ssh-auth.ps1
# PowerShell script to configure SSH password authentication on Windows
#
# SECURITY WARNING:
# - Change the default password below before running in production
# - Password authentication is less secure than key-based authentication
# - Consider using SSH key-based auth for production environments
#
# Usage: Run as Administrator in PowerShell
#   .\scripts\configure-ssh-auth.ps1

#Requires -RunAsAdministrator

param(
    [string]$Username = "home",
    [string]$Password = "Abc12345"
)

Write-Host "=== Configuring SSH Authentication ===" -ForegroundColor Cyan

# Step 1: Create local user account
Write-Host "`n[1/4] Creating local user account '$Username'..." -ForegroundColor Yellow
try {
    net user $Username $Password /add
    Write-Host "  User '$Username' created successfully." -ForegroundColor Green
} catch {
    Write-Host "  User may already exist or creation failed: $_" -ForegroundColor Red
}

# Step 2: Update sshd_config to enable password authentication
Write-Host "`n[2/4] Updating sshd_config..." -ForegroundColor Yellow
$sshdConfigPath = 'C:\ProgramData\ssh\sshd_config'

if (Test-Path $sshdConfigPath) {
    $config = Get-Content $sshdConfigPath -Raw

    # Enable password authentication
    $config = $config -replace '#PasswordAuthentication yes', 'PasswordAuthentication yes'

    # Disable the administrators authorized keys override so standard
    # authorized_keys files work for admin users as well
    $config = $config -replace 'Match Group administrators', '#Match Group administrators'
    $config = $config -replace '       AuthorizedKeysFile __PROGRAMDATA__/ssh/administrators_authorized_keys', '#       AuthorizedKeysFile __PROGRAMDATA__/ssh/administrators_authorized_keys'

    Set-Content -Path $sshdConfigPath -Value $config
    Write-Host "  sshd_config updated successfully." -ForegroundColor Green
} else {
    Write-Host "  ERROR: sshd_config not found at $sshdConfigPath" -ForegroundColor Red
    Write-Host "  Ensure OpenSSH Server is installed." -ForegroundColor Red
    exit 1
}

# Step 3: Restart the SSH service
Write-Host "`n[3/4] Restarting sshd service..." -ForegroundColor Yellow
try {
    Restart-Service sshd
    Write-Host "  sshd service restarted successfully." -ForegroundColor Green
} catch {
    Write-Host "  ERROR: Failed to restart sshd: $_" -ForegroundColor Red
    exit 1
}

# Step 4: Verify SSH service is running
Write-Host "`n[4/4] Verifying SSH service status..." -ForegroundColor Yellow
$service = Get-Service sshd
if ($service.Status -eq 'Running') {
    Write-Host "  sshd is running." -ForegroundColor Green
} else {
    Write-Host "  WARNING: sshd is not running (Status: $($service.Status))" -ForegroundColor Red
}

Write-Host "`n=== SSH Authentication Configuration Complete ===" -ForegroundColor Cyan
Write-Host "You can now connect via: ssh $Username@<hostname>" -ForegroundColor White
Write-Host "`nIMPORTANT: Change the default password for production use!" -ForegroundColor Red
