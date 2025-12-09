# Fix Blank Page Issue - Step by Step

## Current Status
- ✅ Frontend is running on port 5173
- ⚠️ Backend process exists but not responding on port 8080
- ✅ MySQL is running

## Immediate Actions

### Step 1: Check Browser Console (IMPORTANT!)

1. **Open Chrome DevTools:**
   - Press `F12` or `Ctrl+Shift+I`
   - Or Right-click → "Inspect"

2. **Go to Console tab**

3. **Look for RED error messages** - These tell us what's wrong

4. **Take a screenshot or copy the errors** and share them

### Step 2: Restart Backend Properly

The backend might be stuck. Let's restart it:

```bash
# Stop everything
make stop

# Or manually kill processes
pkill -f "spring-boot:run"
pkill -f "vite"

# Wait 2 seconds, then restart backend
cd backend
mvn spring-boot:run
```

**Wait for this message:**
```
Started WasteManagementApplication in X.XXX seconds
```

### Step 3: Test Backend Directly

In a new terminal:
```bash
curl http://localhost:8080/api/auth/login
```

**Expected:** Should return an error about missing request body (this is GOOD - means backend is working)

**If it fails:** Backend isn't running properly

### Step 4: Check Frontend in Browser

1. **Open:** http://localhost:5173/login
2. **Check browser console (F12)** for errors
3. **Check Network tab** - see if any requests are failing

### Step 5: Common Fixes

#### Fix 1: Clear Browser Cache
- Press `Ctrl+Shift+Delete`
- Clear cache and cookies
- Refresh page (`Ctrl+F5`)

#### Fix 2: Check if React is Loading
Open browser console and type:
```javascript
React
```

If it says "undefined", React isn't loading properly.

#### Fix 3: Reinstall Frontend Dependencies
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

#### Fix 4: Check for Missing Files
```bash
# Verify these files exist
ls frontend/src/main.tsx
ls frontend/src/App.tsx
ls frontend/src/pages/LoginPage.tsx
```

## Quick Test

Try this in browser console (F12):
```javascript
console.log("Test - Console is working");
document.getElementById('root');
```

If you see the root element, React should be able to render.

## Most Likely Issues

1. **Backend not fully started** - Wait for "Started WasteManagementApplication"
2. **JavaScript error** - Check browser console (F12)
3. **CORS error** - Backend needs to be running
4. **Missing dependency** - Reinstall node_modules

## Still Not Working?

Run this diagnostic:
```bash
./check-status.sh
```

Then share:
1. Browser console errors (F12 → Console tab)
2. Backend terminal output
3. Frontend terminal output

