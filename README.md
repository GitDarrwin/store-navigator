# Store Navigator

[![CI/CD Pipeline](https://github.com/yourusername/store-navigator/actions/workflows/ci.yml/badge.svg)](https://github.com/yourusername/store-navigator/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequests.com)

A full-stack application that helps customers navigate through a store by uploading their shopping list (text or image) and receiving an optimized route to collect all items.

## 🎉 Quick Start

```bash
# Clone the repository
git clone https://github.com/yourusername/store-navigator.git
cd store-navigator

# Automatic setup (installs all dependencies)
npm run setup

# Start development servers
npm run dev
```

That's it! Visit http://localhost:3000 to see the app.

## 🎥 Demo

<!-- Add demo GIF or video here -->
[🚀 Live Demo](https://your-demo-link.com) | [📖 Documentation](INSTALL.md) | [🤝 Contributing](CONTRIBUTING.md)

## Features

### Customer App
- **Upload Shopping List**: Upload via text input, text file (.txt), or image (OCR)
- **Route Optimization**: Get the most efficient path through the store
- **Interactive Store Map**: Visual representation of the route with numbered stops

### Admin Dashboard
- **Store Layout Management**: Upload and configure store layout
- **Item Management**: Add, edit, delete items with their positions in the store
- **Customer Tracking**: Real-time count of customers currently in the store
- **Statistics**: View daily visitors, average visit time, and more

## Tech Stack

- **Frontend**: React, TypeScript, Tailwind CSS, Vite
- **Backend**: Node.js, Express, TypeScript
- **OCR**: Tesseract.js for image-to-text conversion

## Project Structure

```
├── backend/
│   ├── src/
│   │   ├── index.ts          # Express server entry point
│   │   ├── types/            # TypeScript interfaces
│   │   ├── data/             # In-memory data store
│   │   └── routes/           # API routes
│   │       ├── store.ts      # Store layout & items
│   │       ├── customer.ts   # Customer tracking
│   │       └── shopping.ts   # Shopping list processing
│   └── uploads/              # Uploaded files
│
├── frontend/
│   ├── src/
│   │   ├── App.tsx           # Main app with routing
│   │   ├── pages/
│   │   │   ├── Home.tsx      # Landing page
│   │   │   ├── CustomerApp.tsx
│   │   │   └── AdminDashboard.tsx
│   │   └── components/
│   │       └── StoreMap.tsx  # SVG store visualization
│   └── ...
```

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Install Frontend Dependencies**
   ```bash
   cd frontend
   npm install
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   The API will be available at `http://localhost:5000`

2. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm run dev
   ```
   The app will be available at `http://localhost:3000`

## API Endpoints

### Store Management
- `GET /api/store/layout` - Get store layout
- `POST /api/store/layout/upload` - Upload store layout image
- `PUT /api/store/layout` - Update layout configuration
- `GET /api/store/items` - Get all store items
- `POST /api/store/items` - Add new item
- `PUT /api/store/items/:id` - Update item
- `DELETE /api/store/items/:id` - Delete item

### Customer Tracking
- `GET /api/customers/count` - Get current customer count
- `GET /api/customers/stats` - Get customer statistics
- `POST /api/customers/enter` - Record customer entry
- `POST /api/customers/exit/:id` - Record customer exit

### Shopping List Processing
- `POST /api/shopping/list/text` - Process text shopping list
- `POST /api/shopping/list/file` - Process uploaded text file
- `POST /api/shopping/list/image` - Process image with OCR

## Sample Shopping List

Try these items that are pre-loaded in the demo:
- Milk, Cheese, Yogurt, Eggs (Dairy)
- Bread, Bagels, Muffins (Bakery)
- Apples, Bananas, Tomatoes (Produce)
- Water, Coffee, Juice (Beverages)
- Chips, Cookies, Candy (Snacks)

## Future Enhancements

- Database integration (PostgreSQL/MongoDB)
- User authentication
- Mobile app with barcode scanning
- Real-time customer tracking with IoT sensors
- Heat maps for store traffic analysis
- Integration with inventory management systems

## License

MIT
