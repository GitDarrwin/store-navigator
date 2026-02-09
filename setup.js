#!/usr/bin/env node

const { spawn, execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

console.log('🏪 Store Navigator Setup');
console.log('========================');

// Check if Node.js version is 18+
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);
if (majorVersion < 18) {
    console.error('❌ Node.js 18+ is required. Current version:', nodeVersion);
    process.exit(1);
}

console.log('✅ Node.js version:', nodeVersion);

// Create uploads directory
const uploadsDir = path.join(__dirname, 'backend', 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
    fs.writeFileSync(path.join(uploadsDir, '.gitkeep'), '');
    console.log('✅ Created uploads directory');
}

// Install backend dependencies
console.log('\n📦 Installing backend dependencies...');
try {
    execSync('npm install', { cwd: path.join(__dirname, 'backend'), stdio: 'inherit' });
    console.log('✅ Backend dependencies installed');
} catch (error) {
    console.error('❌ Failed to install backend dependencies:', error.message);
    process.exit(1);
}

// Install frontend dependencies
console.log('\n📦 Installing frontend dependencies...');
try {
    execSync('npm install', { cwd: path.join(__dirname, 'frontend'), stdio: 'inherit' });
    console.log('✅ Frontend dependencies installed');
} catch (error) {
    console.error('❌ Failed to install frontend dependencies:', error.message);
    process.exit(1);
}

console.log('\n🎉 Setup complete!');
console.log('\n🚀 To start the application:');
console.log('1. Start the backend: cd backend && npm run dev');
console.log('2. Start the frontend: cd frontend && npm run dev');
console.log('\nOr use: npm run dev (if you have the package.json script)');
