# Windows Setup Guide - Super Simple! 🚀

## Option 1: Use MongoDB Atlas (Easiest - 5 minutes)

### Step 1: Create Free MongoDB Atlas Account

1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up (it's 100% FREE)
3. Create a **FREE M0 Cluster**
4. Create a database user:
   - Username: `admin`
   - Password: `admin123` (or your choice)
5. Network Access: Click "Add IP Address" → "Allow Access from Anywhere" (for testing)
6. Click "Connect" → "Connect your application"
7. Copy the connection string (looks like: `mongodb+srv://admin:admin123@cluster0.xxxxx.mongodb.net/`)

### Step 2: Update Backend .env File

Open `backend\.env` and paste your connection string:

```env
PORT=5000
MONGODB_URI=mongodb+srv://admin:admin123@cluster0.xxxxx.mongodb.net/bookit?retryWrites=true&w=majority
NODE_ENV=development
```

### Step 3: Run the Application

Open **TWO** PowerShell terminals in VS Code:

**Terminal 1 - Backend:**
```powershell
cd backend
npm run seed      # Seed the database (run once)
npm run dev       # Start backend server
```

**Terminal 2 - Frontend:**
```powershell
cd frontend
npm run dev       # Start frontend
```

### Step 4: Open in Browser

Visit: **http://localhost:3000** 🎉

---

## Option 2: Install MongoDB Locally (15 minutes)

### Step 1: Download MongoDB

1. Go to: https://www.mongodb.com/try/download/community
2. Download **MongoDB Community Server** for Windows
3. Run installer, use default settings
4. Check "Install MongoDB as a Service"

### Step 2: Verify Installation

Open PowerShell and run:
```powershell
mongod --version
```

### Step 3: Run the Application

**Terminal 1 - Backend:**
```powershell
cd backend
npm run seed
npm run dev
```

**Terminal 2 - Frontend:**
```powershell
cd frontend
npm run dev
```

Visit: **http://localhost:3000**

---

## 🎯 Quick Commands Reference

### First Time Setup:
```powershell
# Already done! ✅
cd backend && npm install
cd ../frontend && npm install
```

### Every Time You Start:

**Terminal 1:**
```powershell
cd backend
npm run dev
```

**Terminal 2:**
```powershell
cd frontend
npm run dev
```

### Troubleshooting:

**If port 5000 is busy:**
```powershell
netstat -ano | findstr :5000
# Note the PID number, then:
taskkill /PID <number> /F
```

**If port 3000 is busy:**
```powershell
netstat -ano | findstr :3000
taskkill /PID <number> /F
```

---

## 📝 What You'll See

### Backend Terminal:
```
🚀 Server running on port 5000
📍 API available at http://localhost:5000/api
✅ MongoDB connected successfully
```

### Frontend Terminal:
```
VITE v5.0.8  ready in 500 ms

➜  Local:   http://localhost:3000/
```

### Browser:
- Homepage with experience cards
- Search for "Manali" to test search
- Click any card to book
- Use promo code "SAVE10" at checkout
- Get your Booking ID!

---

## 🎨 Test Promo Codes

- `SAVE10` - 10% discount
- `FLAT100` - ₹100 off
- `WELCOME20` - 20% off
- `FIRST50` - ₹50 off

---

## Need Help?

1. Make sure you've created MongoDB Atlas account OR installed MongoDB locally
2. Check that `.env` file has correct MongoDB URI
3. Ensure both backend and frontend terminals are running
4. Try refreshing the browser

**Recommended**: Use MongoDB Atlas (Option 1) - it's faster and easier!
