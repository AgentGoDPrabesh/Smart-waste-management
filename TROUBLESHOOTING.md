# Troubleshooting Blank Page Issue

If you're seeing a blank page at http://localhost:5173, follow these steps:

## Step 1: Check Browser Console

1. Open Chrome DevTools (F12 or Right-click → Inspect)
2. Go to the **Console** tab
3. Look for any red error messages
4. Take a screenshot or copy the errors

## Step 2: Check if Backend is Running

```bash
# Check if backend is running on port 8080
curl http://localhost:8080/api/auth/login

# Or check processes
ps aux | grep "spring-boot:run"
```

**If backend is NOT running:**
```bash
cd backend
mvn spring-boot:run
```

## Step 3: Check Frontend Console Output

In the terminal where you ran `make run-frontend` or `npm run dev`, look for:
- Any error messages
- "Local: http://localhost:5173" message
- Any compilation errors

## Step 4: Common Issues and Fixes

### Issue: "Cannot connect to backend"
**Fix:** Start the backend first
```bash
make run-backend
# Or in another terminal
cd backend && mvn spring-boot:run
```

### Issue: "Module not found" errors
**Fix:** Reinstall dependencies
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Issue: WebSocket connection errors
**Fix:** This is normal if you're not logged in. The WebSocket only connects after authentication.

### Issue: CORS errors
**Fix:** Make sure backend is running and CORS is configured in `application.yml`

## Step 5: Quick Test

1. **Open browser console (F12)**
2. **Go to Network tab**
3. **Refresh the page (Ctrl+R)**
4. **Check if `main.tsx` is loading** (should show 200 status)
5. **Check for any failed requests** (red entries)

## Step 6: Verify Files

Make sure these files exist:
- `frontend/src/main.tsx`
- `frontend/src/App.tsx`
- `frontend/src/pages/LoginPage.tsx`
- `frontend/src/components/ProtectedRoute.tsx`

## Step 7: Manual Test

Try accessing the login page directly:
```
http://localhost:5173/login
```

If login page shows but dashboard doesn't, it's an authentication/routing issue.

## Still Not Working?

1. **Stop everything:**
   ```bash
   make stop
   ```

2. **Clean and rebuild:**
   ```bash
   make clean
   make setup
   ```

3. **Start fresh:**
   ```bash
   # Terminal 1
   make run-backend
   
   # Terminal 2
   make run-frontend
   ```

4. **Check logs:**
   - Backend: Look at terminal output
   - Frontend: Check browser console (F12)

## Expected Behavior

When everything works:
1. You should see the login page at http://localhost:5173
2. If you're already logged in, you'll be redirected to dashboard
3. If not logged in, you'll see the login form

If you see a completely blank page (no login form), there's likely a JavaScript error preventing React from rendering.

