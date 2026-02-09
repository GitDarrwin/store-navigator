import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { storeData } from '../data/store';
import { StoreItem, Aisle } from '../types';

const router = Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../../uploads'));
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${uuidv4()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

// Get store layout
router.get('/layout', (req, res) => {
  res.json(storeData.layout);
});

// Upload store layout image
router.post('/layout/upload', upload.single('layout'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  if (storeData.layout) {
    storeData.layout.imageUrl = `/uploads/${req.file.filename}`;
  }

  res.json({
    message: 'Layout uploaded successfully',
    imageUrl: `/uploads/${req.file.filename}`,
  });
});

// Update store layout configuration
router.put('/layout', (req, res) => {
  const { name, width, height, aisles, entrance, exit } = req.body;

  if (storeData.layout) {
    storeData.layout = {
      ...storeData.layout,
      name: name || storeData.layout.name,
      width: width || storeData.layout.width,
      height: height || storeData.layout.height,
      aisles: aisles || storeData.layout.aisles,
      entrance: entrance || storeData.layout.entrance,
      exit: exit || storeData.layout.exit,
    };
  }

  res.json(storeData.layout);
});

// Add aisle
router.post('/layout/aisles', (req, res) => {
  const { name, x, y, width, height } = req.body;

  const newAisle: Aisle = {
    id: uuidv4(),
    name,
    x,
    y,
    width,
    height,
  };

  if (storeData.layout) {
    storeData.layout.aisles.push(newAisle);
  }

  res.json(newAisle);
});

// Get all items
router.get('/items', (req, res) => {
  res.json(storeData.items);
});

// Add item
router.post('/items', (req, res) => {
  const { name, category, aisle, position, shelf } = req.body;

  const newItem: StoreItem = {
    id: uuidv4(),
    name,
    category,
    aisle,
    position,
    shelf,
  };

  storeData.items.push(newItem);
  res.status(201).json(newItem);
});

// Update item
router.put('/items/:id', (req, res) => {
  const { id } = req.params;
  const itemIndex = storeData.items.findIndex((item) => item.id === id);

  if (itemIndex === -1) {
    return res.status(404).json({ error: 'Item not found' });
  }

  storeData.items[itemIndex] = {
    ...storeData.items[itemIndex],
    ...req.body,
  };

  res.json(storeData.items[itemIndex]);
});

// Delete item
router.delete('/items/:id', (req, res) => {
  const { id } = req.params;
  const itemIndex = storeData.items.findIndex((item) => item.id === id);

  if (itemIndex === -1) {
    return res.status(404).json({ error: 'Item not found' });
  }

  storeData.items.splice(itemIndex, 1);
  res.json({ message: 'Item deleted successfully' });
});

// Search items
router.get('/items/search', (req, res) => {
  const { q } = req.query;

  if (!q || typeof q !== 'string') {
    return res.json(storeData.items);
  }

  const searchTerm = q.toLowerCase();
  const results = storeData.items.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm) ||
      item.category.toLowerCase().includes(searchTerm)
  );

  res.json(results);
});

export { router as storeRoutes };
