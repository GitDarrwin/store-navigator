import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';
import Tesseract from 'tesseract.js';
import { storeData } from '../data/store';
import { RoutePoint, OptimizedRoute, Position } from '../types';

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

// Calculate distance between two points
function calculateDistance(p1: Position, p2: Position): number {
  return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
}

// Simple nearest neighbor algorithm for route optimization
function optimizeRoute(items: RoutePoint[], entrance: Position, exit: Position): RoutePoint[] {
  if (items.length === 0) return [];
  if (items.length === 1) {
    items[0].order = 1;
    return items;
  }

  const optimized: RoutePoint[] = [];
  const remaining = [...items];
  let currentPosition = entrance;

  while (remaining.length > 0) {
    let nearestIndex = 0;
    let nearestDistance = calculateDistance(currentPosition, remaining[0].position);

    for (let i = 1; i < remaining.length; i++) {
      const distance = calculateDistance(currentPosition, remaining[i].position);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = i;
      }
    }

    const nearest = remaining.splice(nearestIndex, 1)[0];
    nearest.order = optimized.length + 1;
    optimized.push(nearest);
    currentPosition = nearest.position;
  }

  return optimized;
}

// Parse shopping list from text
function parseShoppingList(text: string): string[] {
  // Split by newlines, commas, or common separators
  const items = text
    .split(/[\n,;]+/)
    .map((item) => item.trim())
    .filter((item) => item.length > 0 && !item.match(/^[\d.\-*•]+$/)); // Remove empty lines and bullet points

  return items;
}

// Find items in store that match shopping list
function findMatchingItems(shoppingList: string[]) {
  const matches: RoutePoint[] = [];
  const notFound: string[] = [];

  for (const itemName of shoppingList) {
    const searchTerm = itemName.toLowerCase();
    const storeItem = storeData.items.find(
      (item) =>
        item.name.toLowerCase().includes(searchTerm) ||
        searchTerm.includes(item.name.toLowerCase())
    );

    if (storeItem) {
      matches.push({
        itemName: storeItem.name,
        position: storeItem.position,
        aisle: storeItem.aisle,
        order: 0,
      });
    } else {
      notFound.push(itemName);
    }
  }

  return { matches, notFound };
}

// Process text shopping list
router.post('/list/text', (req, res) => {
  const { items } = req.body;

  if (!items || !Array.isArray(items)) {
    return res.status(400).json({ error: 'Items array is required' });
  }

  const { matches, notFound } = findMatchingItems(items);

  if (!storeData.layout) {
    return res.status(400).json({ error: 'Store layout not configured' });
  }

  const optimizedPoints = optimizeRoute(
    matches,
    storeData.layout.entrance,
    storeData.layout.exit
  );

  // Calculate total distance
  let totalDistance = 0;
  if (optimizedPoints.length > 0) {
    totalDistance += calculateDistance(storeData.layout.entrance, optimizedPoints[0].position);
    for (let i = 1; i < optimizedPoints.length; i++) {
      totalDistance += calculateDistance(
        optimizedPoints[i - 1].position,
        optimizedPoints[i].position
      );
    }
    totalDistance += calculateDistance(
      optimizedPoints[optimizedPoints.length - 1].position,
      storeData.layout.exit
    );
  }

  const route: OptimizedRoute = {
    id: uuidv4(),
    shoppingListId: uuidv4(),
    points: optimizedPoints,
    totalDistance: Math.round(totalDistance),
    estimatedTime: Math.round((totalDistance / 50) + (optimizedPoints.length * 0.5)), // Rough estimate
  };

  res.json({
    route,
    notFound,
    message: notFound.length > 0 ? `${notFound.length} items not found in store` : 'All items found!',
  });
});

// Upload text file with shopping list
router.post('/list/file', upload.single('shoppingList'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  try {
    const filePath = req.file.path;
    const content = fs.readFileSync(filePath, 'utf-8');
    const items = parseShoppingList(content);

    const { matches, notFound } = findMatchingItems(items);

    if (!storeData.layout) {
      return res.status(400).json({ error: 'Store layout not configured' });
    }

    const optimizedPoints = optimizeRoute(
      matches,
      storeData.layout.entrance,
      storeData.layout.exit
    );

    let totalDistance = 0;
    if (optimizedPoints.length > 0) {
      totalDistance += calculateDistance(storeData.layout.entrance, optimizedPoints[0].position);
      for (let i = 1; i < optimizedPoints.length; i++) {
        totalDistance += calculateDistance(
          optimizedPoints[i - 1].position,
          optimizedPoints[i].position
        );
      }
      totalDistance += calculateDistance(
        optimizedPoints[optimizedPoints.length - 1].position,
        storeData.layout.exit
      );
    }

    const route: OptimizedRoute = {
      id: uuidv4(),
      shoppingListId: uuidv4(),
      points: optimizedPoints,
      totalDistance: Math.round(totalDistance),
      estimatedTime: Math.round((totalDistance / 50) + (optimizedPoints.length * 0.5)),
    };

    // Clean up uploaded file
    fs.unlinkSync(filePath);

    res.json({
      route,
      parsedItems: items,
      notFound,
      message: notFound.length > 0 ? `${notFound.length} items not found in store` : 'All items found!',
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to process file' });
  }
});

// Upload image with shopping list (OCR)
router.post('/list/image', upload.single('shoppingListImage'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image uploaded' });
  }

  try {
    const imagePath = req.file.path;

    // Perform OCR using Tesseract.js
    const result = await Tesseract.recognize(imagePath, 'eng', {
      logger: (m) => console.log(m),
    });

    const extractedText = result.data.text;
    const items = parseShoppingList(extractedText);

    const { matches, notFound } = findMatchingItems(items);

    if (!storeData.layout) {
      return res.status(400).json({ error: 'Store layout not configured' });
    }

    const optimizedPoints = optimizeRoute(
      matches,
      storeData.layout.entrance,
      storeData.layout.exit
    );

    let totalDistance = 0;
    if (optimizedPoints.length > 0) {
      totalDistance += calculateDistance(storeData.layout.entrance, optimizedPoints[0].position);
      for (let i = 1; i < optimizedPoints.length; i++) {
        totalDistance += calculateDistance(
          optimizedPoints[i - 1].position,
          optimizedPoints[i].position
        );
      }
      totalDistance += calculateDistance(
        optimizedPoints[optimizedPoints.length - 1].position,
        storeData.layout.exit
      );
    }

    const route: OptimizedRoute = {
      id: uuidv4(),
      shoppingListId: uuidv4(),
      points: optimizedPoints,
      totalDistance: Math.round(totalDistance),
      estimatedTime: Math.round((totalDistance / 50) + (optimizedPoints.length * 0.5)),
    };

    // Clean up uploaded file
    fs.unlinkSync(imagePath);

    res.json({
      route,
      extractedText,
      parsedItems: items,
      notFound,
      message: notFound.length > 0 ? `${notFound.length} items not found in store` : 'All items found!',
    });
  } catch (error) {
    console.error('OCR Error:', error);
    res.status(500).json({ error: 'Failed to process image' });
  }
});

export { router as shoppingRoutes };
