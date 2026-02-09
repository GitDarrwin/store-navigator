# Store Navigator - Installation & Deployment Guide

## Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/store-navigator.git
cd store-navigator
```

### 2. Automatic Setup
```bash
npm run setup
```
This will install all dependencies for both backend and frontend.

### 3. Start Development
```bash
# Option 1: Start both servers simultaneously
npm run dev

# Option 2: Start servers separately
# Terminal 1:
npm run dev:backend

# Terminal 2:
npm run dev:frontend
```

Visit:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## Manual Installation

### Prerequisites
- Node.js 18+ and npm 8+
- Git

### Backend Setup
```bash
cd backend
npm install
npm run build
npm run dev    # or npm start for production
```

### Frontend Setup
```bash
cd frontend
npm install
npm run build
npm run dev    # or npm run preview for production preview
```

## Docker Deployment

### Build and Run
```bash
# Build the Docker image
docker build -t store-navigator .

# Run the container
docker run -p 5000:5000 -v $(pwd)/uploads:/app/uploads store-navigator
```

### Using Docker Compose
```bash
# Start the application
docker-compose up -d

# View logs
docker-compose logs -f

# Stop the application
docker-compose down
```

## Production Deployment

### Environment Configuration
1. Copy `.env.example` to `.env`
2. Update environment variables as needed
3. Set `NODE_ENV=production`

### Build for Production
```bash
# Build both frontend and backend
npm run build

# Start production server
npm start
```

### Deployment Options

#### 1. Traditional VPS/Server
```bash
# Install PM2 for process management
npm install -g pm2

# Build the application
npm run build

# Start with PM2
pm2 start backend/dist/index.js --name "store-navigator"
pm2 startup
pm2 save
```

#### 2. Heroku
```bash
# Add Heroku remote
heroku create your-app-name

# Deploy
git push heroku main
```

#### 3. Vercel/Netlify (Frontend only)
- Deploy frontend folder to Vercel/Netlify
- Update API endpoints to point to your backend server

#### 4. Digital Ocean App Platform
- Use the included Dockerfile
- Configure build and run commands
- Set environment variables

## Environment Variables

Create a `.env` file based on `.env.example`:

```bash
# Copy template
cp .env.example .env
```

Key variables:
- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment (development/production)
- `FRONTEND_URL`: Frontend URL for CORS
- `MAX_FILE_SIZE`: Maximum upload file size in bytes

## Database Integration (Future)

Currently using in-memory storage. For production:

1. **PostgreSQL**:
   ```bash
   npm install pg @types/pg
   ```

2. **MongoDB**:
   ```bash
   npm install mongoose
   ```

3. **SQLite** (lighter option):
   ```bash
   npm install sqlite3
   ```

## Monitoring & Health Checks

### Health Check Endpoint
```
GET /api/health
```

### Docker Health Check
The Docker container includes a health check that pings the health endpoint.

### PM2 Monitoring
```bash
pm2 monit
pm2 logs store-navigator
```

## Common Issues

### Port Already in Use
```bash
# Kill process using port 5000
npx kill-port 5000

# Or use different port
PORT=5001 npm run dev:backend
```

### File Upload Issues
- Ensure `uploads/` directory exists and is writable
- Check `MAX_FILE_SIZE` environment variable
- Verify file permissions

### OCR Not Working
- Check Tesseract.js CDN availability
- Ensure proper image format (JPG, PNG)
- Verify image quality and text clarity

## Development Tools

### Code Formatting
```bash
# Install prettier globally
npm install -g prettier

# Format code
prettier --write "**/*.{js,ts,tsx,json,css,md}"
```

### Type Checking
```bash
cd backend && npx tsc --noEmit
cd frontend && npx tsc --noEmit
```

## Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -am 'Add some feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Create Pull Request

## Support

- Create issues on GitHub for bugs
- Check existing issues before creating new ones
- Include error logs and environment details

## License

MIT - see LICENSE file for details