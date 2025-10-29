import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Experience from './models/Experience.js';

dotenv.config();

const experiences = [
  {
    title: 'Kayaking',
    location: 'Udupi',
    price: 999,
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
    description: 'Curated small-group experience. Certified guide. Safety first with gear included.',
    about: 'Scenic routes, trained guides, and safety briefing. Minimum age 10.',
    guide: 'Certified guide',
    safety: 'Safety first with gear included',
    minAge: 10,
    slots: [
      {
        date: 'Oct 22',
        times: [
          { time: '07:00 am', available: 4, booked: 0 },
          { time: '9:00 am', available: 2, booked: 0 },
          { time: '11:00 am', available: 5, booked: 0 },
          { time: '1:00 pm', available: 0, booked: 10 }
        ]
      },
      {
        date: 'Oct 23',
        times: [
          { time: '07:00 am', available: 6, booked: 0 },
          { time: '9:00 am', available: 4, booked: 0 },
          { time: '11:00 am', available: 3, booked: 0 },
          { time: '1:00 pm', available: 5, booked: 0 }
        ]
      },
      {
        date: 'Oct 24',
        times: [
          { time: '07:00 am', available: 8, booked: 0 },
          { time: '9:00 am', available: 6, booked: 0 },
          { time: '11:00 am', available: 4, booked: 0 },
          { time: '1:00 pm', available: 2, booked: 0 }
        ]
      },
      {
        date: 'Oct 25',
        times: [
          { time: '07:00 am', available: 5, booked: 0 },
          { time: '9:00 am', available: 7, booked: 0 },
          { time: '11:00 am', available: 6, booked: 0 },
          { time: '1:00 pm', available: 4, booked: 0 }
        ]
      },
      {
        date: 'Oct 26',
        times: [
          { time: '07:00 am', available: 10, booked: 0 },
          { time: '9:00 am', available: 8, booked: 0 },
          { time: '11:00 am', available: 5, booked: 0 },
          { time: '1:00 pm', available: 3, booked: 0 }
        ]
      }
    ]
  },
  {
    title: 'Kayaking',
    location: 'Udupi, Karnataka',
    price: 999,
    image: 'https://images.unsplash.com/photo-1502933691298-84fc14542831?w=800',
    description: 'Curated small-group experience. Certified guide. Safety first with gear included. Helmet and Life jackets along with an expert will accompany in kayaking.',
    about: 'Scenic routes, trained guides, and safety briefing. Minimum age 10.',
    guide: 'Certified guide',
    safety: 'Safety first with gear included',
    minAge: 10,
    slots: [
      {
        date: 'Oct 22',
        times: [
          { time: '07:00 am', available: 5, booked: 0 },
          { time: '9:00 am', available: 3, booked: 0 },
          { time: '11:00 am', available: 6, booked: 0 },
          { time: '1:00 pm', available: 0, booked: 10 }
        ]
      }
    ]
  },
  {
    title: 'Nandi Hills Sunrise',
    location: 'Bangalore',
    price: 899,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    description: 'Curated small-group experience. Certified guide. Safety first with gear included.',
    about: 'Experience the breathtaking sunrise from Nandi Hills with expert guides. Early morning trek with refreshments included.',
    guide: 'Certified guide',
    safety: 'Safety first with gear included',
    minAge: 8,
    slots: [
      {
        date: 'Oct 22',
        times: [
          { time: '04:30 am', available: 10, booked: 0 },
          { time: '05:00 am', available: 8, booked: 0 }
        ]
      },
      {
        date: 'Oct 23',
        times: [
          { time: '04:30 am', available: 12, booked: 0 },
          { time: '05:00 am', available: 10, booked: 0 }
        ]
      }
    ]
  },
  {
    title: 'Coffee Trail',
    location: 'Coorg',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800',
    description: 'Curated small-group experience. Certified guide. Safety first with gear included.',
    about: 'Explore lush coffee plantations, learn about coffee processing, and enjoy fresh brews. Includes plantation walk and tasting session.',
    guide: 'Certified guide',
    safety: 'Safety first with gear included',
    minAge: 12,
    slots: [
      {
        date: 'Oct 22',
        times: [
          { time: '08:00 am', available: 15, booked: 0 },
          { time: '10:00 am', available: 12, booked: 0 },
          { time: '02:00 pm', available: 10, booked: 0 }
        ]
      },
      {
        date: 'Oct 23',
        times: [
          { time: '08:00 am', available: 15, booked: 0 },
          { time: '10:00 am', available: 14, booked: 0 },
          { time: '02:00 pm', available: 12, booked: 0 }
        ]
      }
    ]
  },
  {
    title: 'Boat Cruise',
    location: 'Sundarban',
    price: 999,
    image: 'https://images.unsplash.com/photo-1567746394268-56e169ef2ff1?w=800',
    description: 'Curated small-group experience. Certified guide. Safety first with gear included.',
    about: 'Explore the mangrove forests and wildlife of Sundarban on a guided boat cruise. Includes safety equipment and refreshments.',
    guide: 'Certified guide',
    safety: 'Safety first with gear included',
    minAge: 6,
    slots: [
      {
        date: 'Oct 22',
        times: [
          { time: '09:00 am', available: 20, booked: 0 },
          { time: '12:00 pm', available: 18, booked: 0 },
          { time: '03:00 pm', available: 15, booked: 0 }
        ]
      }
    ]
  },
  {
    title: 'Bunjee Jumping',
    location: 'Manali',
    price: 999,
    image: 'https://images.unsplash.com/photo-1613910167842-4e1f92cdc1b4?w=800',
    description: 'Curated small-group experience. Certified guide. Safety first with gear included.',
    about: 'Experience the ultimate adrenaline rush with professional instructors. All safety equipment provided.',
    guide: 'Certified instructor',
    safety: 'Professional safety equipment and certified trainers',
    minAge: 18,
    slots: [
      {
        date: 'Oct 22',
        times: [
          { time: '10:00 am', available: 8, booked: 0 },
          { time: '12:00 pm', available: 6, booked: 0 },
          { time: '02:00 pm', available: 5, booked: 0 },
          { time: '04:00 pm', available: 4, booked: 0 }
        ]
      },
      {
        date: 'Oct 23',
        times: [
          { time: '10:00 am', available: 10, booked: 0 },
          { time: '12:00 pm', available: 8, booked: 0 },
          { time: '02:00 pm', available: 7, booked: 0 },
          { time: '04:00 pm', available: 6, booked: 0 }
        ]
      }
    ]
  },
  {
    title: 'Coffee Trail',
    location: 'Coorg',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
    description: 'Curated small-group experience. Certified guide. Safety first with gear included.',
    about: 'Walk through misty coffee estates, learn from local experts, and enjoy authentic Coorg hospitality.',
    guide: 'Local expert guide',
    safety: 'Safety first with gear included',
    minAge: 10,
    slots: [
      {
        date: 'Oct 22',
        times: [
          { time: '07:00 am', available: 12, booked: 0 },
          { time: '09:00 am', available: 10, booked: 0 },
          { time: '03:00 pm', available: 8, booked: 0 }
        ]
      }
    ]
  },
  {
    title: 'Nandi Hills Sunrise',
    location: 'Bangalore',
    price: 899,
    image: 'https://images.unsplash.com/photo-1495954484750-af469f2f9be5?w=800',
    description: 'Curated small-group experience. Certified guide. Safety first with gear included.',
    about: 'Watch the sun rise over the hills with panoramic views. Includes transportation and breakfast.',
    guide: 'Certified guide',
    safety: 'Safety first with gear included',
    minAge: 8,
    slots: [
      {
        date: 'Oct 22',
        times: [
          { time: '04:30 am', available: 15, booked: 0 },
          { time: '05:00 am', available: 12, booked: 0 }
        ]
      }
    ]
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/bookit');
    console.log('✅ Connected to MongoDB');

    // Clear existing experiences
    await Experience.deleteMany({});
    console.log('🗑️  Cleared existing experiences');

    // Insert new experiences
    const inserted = await Experience.insertMany(experiences);
    console.log(`✅ Inserted ${inserted.length} experiences`);

    console.log('\n📊 Sample Experience IDs:');
    inserted.slice(0, 3).forEach(exp => {
      console.log(`   - ${exp.title} (${exp.location}): ${exp._id}`);
    });

    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
