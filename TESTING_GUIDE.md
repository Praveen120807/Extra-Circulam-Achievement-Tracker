# Testing Login/Signup Flow

## Quick Browser Console Test

Open your browser at http://localhost:5176/ and open DevTools Console (F12), then run:

### 1. Clear and Reset Everything
```js
localStorage.clear()
console.log('✅ Cleared localStorage')
```

### 2. Check Default Admin Creation
```js
// Reload the page or run this to trigger admin creation
// Then check:
JSON.parse(localStorage.getItem('sea_users') || '[]')
// Should show admin@admin.com with password: admin123
```

### 3. Test Student Signup Manually
Go to http://localhost:5176/#/student-signup and create an account:
- Name: Test User
- Email: test@test.com
- Password: test123
- Confirm: test123

Then check in console:
```js
JSON.parse(localStorage.getItem('sea_users') || '[]')
// Should show both admin and your new student account
```

### 4. Test Student Login
Go to http://localhost:5176/#/student-login
- Email: test@test.com
- Password: test123
- Should redirect to /student-dashboard

### 5. If Login Fails - Use DevTools
Go to: http://localhost:5176/#/student-login?dev=true
- You'll see all stored users at the bottom
- Use the reset form to set a known password

### 6. Test Admin Login
Go to http://localhost:5176/#/admin-login
- Email: admin@admin.com
- Password: admin123
- Should redirect to /admin-dashboard

## Common Issues & Fixes

### Issue: "No account found"
**Fix:** Check stored users in console:
```js
JSON.parse(localStorage.getItem('sea_users') || '[]')
```
If email doesn't match, recreate account or use DevTools to view exact email.

### Issue: "Incorrect password"
**Fix:** Use DevTools (?dev=true) to reset the password or check stored password:
```js
const users = JSON.parse(localStorage.getItem('sea_users') || '[]')
users.forEach(u => console.log(`${u.email} (${u.role}): password="${u.password}"`))
```

### Issue: Page doesn't redirect after login
**Fix:** Check browser console for errors. Verify routes exist in App.jsx.

## Manual Password Reset
```js
// Replace email and new password as needed
const users = JSON.parse(localStorage.getItem('sea_users') || '[]')
const updated = users.map(u => 
  u.email === 'test@test.com' && u.role === 'student' 
    ? {...u, password: 'newpass123'} 
    : u
)
localStorage.setItem('sea_users', JSON.stringify(updated))
console.log('✅ Password reset')
```
