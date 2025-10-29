# Quick Start Guide

Follow these steps to get your BookIt application running in 5 minutes!

## Prerequisites Check

Open your terminal and verify you have:

```bash
node --version  # Should be v18 or higher
npm --version   # Should be 8 or higher
```

If MongoDB is not installed, you can use MongoDB Atlas (cloud) for free.

## Step 1: Install Dependencies

Open two terminal windows.

**Terminal 1 - Backend:**
```bash
cd highway-delite-booking/backend
npm install
```

**Terminal 2 - Frontend:**
```bash
cd highway-delite-booking/frontend
npm install
```

## Step 2: Setup MongoDB

### Option A: Local MongoDB
If you have MongoDB installed locally:
```bash
mongod
```

### Option B: MongoDB Atlas (Recommended)
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster (M0 Free tier)
4. Create a database user
5. Add IP address: `0.0.0.0/0` (for testing)
6. Get your connection string

Then update `backend/.env`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bookit?retryWrites=true&w=majority
```

## Step 3: Seed the Database

In Terminal 1 (backend):
```bash
npm run seed
```

You should see:
```
✅ Connected to MongoDB
🗑️  Cleared existing experiences
✅ Inserted 8 experiences
🎉 Database seeded successfully!
```

## Step 4: Start the Application

**Terminal 1 - Backend:**
```bash
npm run dev
```

You should see:
```
🚀 Server running on port 5000
📍 API available at http://localhost:5000/api
✅ MongoDB connected successfully
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

You should see:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  press h to show help
```

## Step 5: Test the Application

1. Open your browser: `http://localhost:3000`
2. You should see the Highway Delite homepage with experience cards
3. Try searching for "Manali" - you should see Bunjee Jumping
4. Click "View Details" on any experience
5. Select a date and time slot
6. Enter your details at checkout
7. Try promo code: **SAVE10**
8. Complete booking and see your Booking ID!

## Common Issues

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <process_id> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

### MongoDB Connection Error
- Check if MongoDB is running: `mongod`
- Verify MONGODB_URI in backend/.env
- For Atlas: Check network access and database user credentials

### Module Not Found Error
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Available Promo Codes

Test these promo codes at checkout:
- `SAVE10` - 10% off
- `FLAT100` - ₹100 off
- `WELCOME20` - 20% off
- `FIRST50` - ₹50 off

## Next Steps

- Read the full [README.md](./README.md) for detailed documentation
- Check out the API endpoints in the README
- Customize the experiences data in `backend/seed.js`
- Deploy to Railway (backend) and Vercel (frontend)

## Need Help?

If you encounter any issues:
1. Check the console for error messages
2. Ensure all dependencies are installed
3. Verify MongoDB connection
4. Check that both backend and frontend are running
5. Review the troubleshooting section in README.md

Happy coding! 🚀
