# Store Navigator - Copilot Instructions

This is a full-stack store navigation application with React frontend and Node.js backend.

## Project Overview

- **Purpose**: Help customers navigate stores efficiently by optimizing their shopping route
- **Backend**: Express.js with TypeScript (port 5000)
- **Frontend**: React with Vite and Tailwind CSS (port 3000)

## Key Features

1. **Shopping List Upload**: Customers can upload lists via text, file, or image (OCR)
2. **Route Optimization**: Nearest-neighbor algorithm for efficient store navigation
3. **Store Layout Management**: Admin can manage store layout and item positions
4. **Customer Tracking**: Real-time count of customers in the store

## Development Commands

### Backend
```bash
cd backend
npm run dev    # Start development server
npm run build  # Build for production
```

### Frontend
```bash
cd frontend
npm run dev    # Start development server
npm run build  # Build for production
```

## Architecture Notes

- Frontend proxies `/api` requests to backend via Vite config
- In-memory data store (replace with database for production)
- Tesseract.js for OCR image processing
- SVG-based store map visualization

## Code Style

- TypeScript strict mode enabled
- React functional components with hooks
- Tailwind CSS for styling
- ESM modules in frontend, CommonJS in backend
