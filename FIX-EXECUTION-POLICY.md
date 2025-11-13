# Fix PowerShell Execution Policy Issue

## Problem
You're getting an error like:
```
cannot be loaded because running scripts is disabled on this system
```

This is a Windows PowerShell security feature that prevents scripts from running.

## Solutions

### Solution 1: Use Batch Files (Recommended - No Admin Required)

I've created batch file versions that don't require PowerShell execution policy:

1. **Run setup using batch file:**
   ```cmd
   setup-node.bat
   ```

2. **Quick install dependencies:**
   ```cmd
   quick-install.bat
   ```

3. **Run development server:**
   ```cmd
   run-dev.bat
   ```

These batch files work without any execution policy changes!

### Solution 2: Bypass Execution Policy for Current Session (No Admin)

Run this command in PowerShell **before** running the script:
```powershell
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process
```

Then run:
```powershell
.\setup-node.ps1
```

This only affects the current PowerShell session and doesn't require admin rights.

### Solution 3: Run Script with Bypass Flag (No Admin)

Run the script directly with bypass flag:
```powershell
powershell -ExecutionPolicy Bypass -File .\setup-node.ps1
```

### Solution 4: Change Execution Policy (Requires Admin)

If you have admin rights, you can change the execution policy permanently:

1. **Open PowerShell as Administrator**

2. **Run this command:**
   ```powershell
   Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

3. **Verify the change:**
   ```powershell
   Get-ExecutionPolicy
   ```

### Solution 5: Use Command Prompt Instead

You can use Command Prompt (cmd.exe) instead of PowerShell:

1. **Open Command Prompt** (not PowerShell)

2. **Navigate to your project:**
   ```cmd
   cd C:\Users\202219525\Desktop
   ```

3. **Run the batch file:**
   ```cmd
   setup-node.bat
   ```

## Recommended Approach

**Use the batch files** - They work without any execution policy changes:

1. Run `quick-install.bat` to install all dependencies
2. Run `run-dev.bat` to start the development server

Or use `setup-node.bat` which does both!

## Files Available

- ✅ `setup-node.bat` - Setup and run (batch file)
- ✅ `quick-install.bat` - Install dependencies only (batch file)
- ✅ `run-dev.bat` - Run development server (batch file)
- ✅ `setup-node.ps1` - Setup and run (PowerShell - requires policy change)
- ✅ `quick-install.ps1` - Install dependencies (PowerShell - requires policy change)

## Quick Start (No Execution Policy Issues)

1. **Install dependencies:**
   ```cmd
   quick-install.bat
   ```

2. **Run the project:**
   ```cmd
   run-dev.bat
   ```

That's it! No execution policy changes needed! 🎉
