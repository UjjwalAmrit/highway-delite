import { MongoMemoryServer } from 'mongodb-memory-server';
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function startDev() {
  console.log('🚀 Starting MongoDB in-memory server...');
  
  const mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();
  
  console.log('✅ MongoDB running at:', uri);
  
  // Update .env file
  const envContent = `PORT=5000\nMONGDB_URI=${uri}\nNODE_ENV=development`;
  fs.writeFileSync('.env', envContent);
  
  console.log('📝 Updated .env file');
  console.log('🌱 Starting seed script...\n');
  
  // Run seed
  const seed = spawn('node', ['seed.js'], { stdio: 'inherit', shell: true });
  
  seed.on('close', (code) => {
    if (code === 0) {
      console.log('\n🚀 Starting server...\n');
      // Start server
      const server = spawn('node', ['server.js'], { stdio: 'inherit', shell: true });
      
      server.on('close', () => {
        mongod.stop();
      });
    }
  });
  
  // Handle cleanup
  process.on('SIGINT', async () => {
    console.log('\n\n👋 Shutting down...');
    await mongod.stop();
    process.exit();
  });
}

startDev().catch(console.error);
