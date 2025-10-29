# BookIt: Experiences & Slots - Highway Delite

A fullstack booking application for travel experiences with real-time slot management, built with React, TypeScript, Node.js, Express, and MongoDB.

🎯 **Live Demo**: [Add your hosted URL here]

## 📸 Features

- **Browse Experiences**: Search and filter travel experiences by location, title, or description
- **Real-time Availability**: View available slots with live booking status
- **Smart Booking**: Select dates, times, and quantity with instant availability checks
- **Promo Codes**: Apply discount codes (SAVE10, FLAT100, WELCOME20, FIRST50)
- **Booking Confirmation**: Receive booking ID and confirmation details
- **Responsive Design**: Mobile-first design matching Figma specifications

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for build tooling
- **TailwindCSS** for styling
- **React Router** for navigation
- **Axios** for API calls

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose
- **Express Validator** for input validation
- **CORS** enabled

## 📁 Project Structure

```
highway-delite-booking/
├── backend/
│   ├── models/
│   │   ├── Experience.js
│   │   └── Booking.js
│   ├── server.js
│   ├── seed.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.tsx
│   │   │   ├── SearchBar.tsx
│   │   │   ├── ExperienceCard.tsx
│   │   │   └── Loading.tsx
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── Details.tsx
│   │   │   ├── Checkout.tsx
│   │   │   └── Confirmation.tsx
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── types/
│   │   │   └── index.ts
│   │   ├── routes/
│   │   │   └── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── .env
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- Git

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd highway-delite-booking
```

2. **Setup Backend**
```bash
cd backend
npm install

# Configure environment variables
cp .env.example .env
# Edit .env with your MongoDB URI
```

3. **Setup Frontend**
```bash
cd ../frontend
npm install

# Configure environment variables
cp .env.example .env
```

### Running Locally

1. **Start MongoDB** (if running locally)
```bash
mongod
```

2. **Seed the Database**
```bash
cd backend
npm run seed
```

3. **Start Backend Server**
```bash
cd backend
npm run dev
```
Backend runs on `http://localhost:5000`

4. **Start Frontend** (in a new terminal)
```bash
cd frontend
npm run dev
```
Frontend runs on `http://localhost:3000`

5. **Open your browser** and visit `http://localhost:3000`

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### Get All Experiences
```http
GET /experiences?search={query}
```
**Response:**
```json
{
  "success": true,
  "count": 8,
  "data": [...]
}
```

#### Get Experience by ID
```http
GET /experiences/:id
```

#### Create Booking
```http
POST /bookings
```
**Body:**
```json
{
  "experienceId": "string",
  "fullName": "string",
  "email": "string",
  "date": "string",
  "time": "string",
  "quantity": number,
  "promoCode": "string" (optional)
}
```

#### Validate Promo Code
```http
POST /promo/validate
```
**Body:**
```json
{
  "code": "string",
  "subtotal": number
}
```

### Available Promo Codes
- **SAVE10** - 10% discount
- **FLAT100** - ₹100 flat discount
- **WELCOME20** - 20% discount
- **FIRST50** - ₹50 flat discount

## 🎨 Design

The UI is built to match the provided Figma design specifications exactly, including:
- Color palette (Primary: #FFC629, Secondary colors)
- Typography (Inter font family)
- Spacing and layout
- Component states (hover, active, disabled, sold-out)
- Responsive breakpoints

## 🔧 Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/bookit
NODE_ENV=development
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 📦 Deployment

### Backend Deployment (Railway/Render)

1. **Create a new project** on Railway or Render

2. **Connect your GitHub repository**

3. **Set environment variables:**
   - `MONGODB_URI` - Your MongoDB Atlas connection string
   - `PORT` - Will be set automatically by platform
   - `NODE_ENV=production`

4. **Deploy settings:**
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Root Directory: `backend`

### Frontend Deployment (Vercel/Netlify)

1. **Connect your repository** to Vercel or Netlify

2. **Configure build settings:**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
   - Root Directory: `frontend`

3. **Set environment variable:**
   - `VITE_API_URL` - Your deployed backend URL

### MongoDB Atlas Setup

1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a database user
3. Whitelist your IP (or use 0.0.0.0/0 for all IPs)
4. Get your connection string
5. Run seed script after deployment:
```bash
node seed.js
```

## 🧪 Testing the Application

### Test Flow
1. **Home Page**: Search for "Manali" to see filtered results
2. **Experience Details**: Click on "Bunjee Jumping" in Manali
3. **Select Slot**: Choose Oct 22, 10:00 am
4. **Checkout**: Use promo code "SAVE10"
5. **Confirmation**: See your booking ID (format: BK + timestamp)

### Test Scenarios
- Search functionality with partial matches
- Sold-out time slots (some slots have 0 availability)
- Quantity selection with availability checks
- Promo code validation (valid and invalid codes)
- Form validation on checkout

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env file
- For Atlas, whitelist your IP address

### CORS Error
- Backend CORS is configured for all origins in development
- For production, update CORS settings in server.js

### Port Already in Use
```bash
# Kill process on port 5000 (backend)
npx kill-port 5000

# Kill process on port 3000 (frontend)
npx kill-port 3000
```

## 📝 Development Notes

- The booking system prevents double-booking by tracking booked slots
- Taxes are calculated at 6% of subtotal
- All prices are in INR (₹)
- Booking IDs are auto-generated with format: BK + timestamp + random
- Search is case-insensitive and searches across title, location, and description

## 🎯 Future Enhancements

- Payment gateway integration
- Email confirmation system
- User authentication and booking history
- Admin panel for managing experiences
- Reviews and ratings
- Calendar view for availability
- Booking cancellation and refunds

## 📄 License

MIT License - feel free to use this project for your internship or learning purposes.

## 👥 Author

Built as an internship assignment for Highway Delite

---

**Note**: This is a demonstration project for educational purposes. For production use, implement proper security measures, payment processing, and email notifications.
