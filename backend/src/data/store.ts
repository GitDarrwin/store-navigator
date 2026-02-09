import { StoreLayout, StoreItem, Customer } from '../types';

// In-memory data store (replace with database in production)
export const storeData: {
  layout: StoreLayout | null;
  items: StoreItem[];
  customers: Customer[];
} = {
  layout: {
    id: 'default-store',
    name: 'Sample Grocery Store',
    width: 800,
    height: 600,
    aisles: [
      { id: 'aisle-1', name: 'Aisle 1 - Produce', x: 50, y: 100, width: 100, height: 400 },
      { id: 'aisle-2', name: 'Aisle 2 - Dairy', x: 200, y: 100, width: 100, height: 400 },
      { id: 'aisle-3', name: 'Aisle 3 - Bakery', x: 350, y: 100, width: 100, height: 400 },
      { id: 'aisle-4', name: 'Aisle 4 - Beverages', x: 500, y: 100, width: 100, height: 400 },
      { id: 'aisle-5', name: 'Aisle 5 - Snacks', x: 650, y: 100, width: 100, height: 400 },
    ],
    entrance: { x: 400, y: 580 },
    exit: { x: 400, y: 20 },
    createdAt: new Date(),
  },
  items: [
    // Produce
    { id: '1', name: 'Apples', category: 'Produce', aisle: 'Aisle 1', position: { x: 100, y: 150 }, shelf: 1 },
    { id: '2', name: 'Bananas', category: 'Produce', aisle: 'Aisle 1', position: { x: 100, y: 200 }, shelf: 1 },
    { id: '3', name: 'Oranges', category: 'Produce', aisle: 'Aisle 1', position: { x: 100, y: 250 }, shelf: 2 },
    { id: '4', name: 'Tomatoes', category: 'Produce', aisle: 'Aisle 1', position: { x: 100, y: 300 }, shelf: 2 },
    { id: '5', name: 'Lettuce', category: 'Produce', aisle: 'Aisle 1', position: { x: 100, y: 350 }, shelf: 3 },
    // Dairy
    { id: '6', name: 'Milk', category: 'Dairy', aisle: 'Aisle 2', position: { x: 250, y: 150 }, shelf: 1 },
    { id: '7', name: 'Cheese', category: 'Dairy', aisle: 'Aisle 2', position: { x: 250, y: 200 }, shelf: 1 },
    { id: '8', name: 'Yogurt', category: 'Dairy', aisle: 'Aisle 2', position: { x: 250, y: 250 }, shelf: 2 },
    { id: '9', name: 'Butter', category: 'Dairy', aisle: 'Aisle 2', position: { x: 250, y: 300 }, shelf: 2 },
    { id: '10', name: 'Eggs', category: 'Dairy', aisle: 'Aisle 2', position: { x: 250, y: 350 }, shelf: 3 },
    // Bakery
    { id: '11', name: 'Bread', category: 'Bakery', aisle: 'Aisle 3', position: { x: 400, y: 150 }, shelf: 1 },
    { id: '12', name: 'Bagels', category: 'Bakery', aisle: 'Aisle 3', position: { x: 400, y: 200 }, shelf: 1 },
    { id: '13', name: 'Croissants', category: 'Bakery', aisle: 'Aisle 3', position: { x: 400, y: 250 }, shelf: 2 },
    { id: '14', name: 'Muffins', category: 'Bakery', aisle: 'Aisle 3', position: { x: 400, y: 300 }, shelf: 2 },
    // Beverages
    { id: '15', name: 'Water', category: 'Beverages', aisle: 'Aisle 4', position: { x: 550, y: 150 }, shelf: 1 },
    { id: '16', name: 'Juice', category: 'Beverages', aisle: 'Aisle 4', position: { x: 550, y: 200 }, shelf: 1 },
    { id: '17', name: 'Soda', category: 'Beverages', aisle: 'Aisle 4', position: { x: 550, y: 250 }, shelf: 2 },
    { id: '18', name: 'Coffee', category: 'Beverages', aisle: 'Aisle 4', position: { x: 550, y: 300 }, shelf: 2 },
    { id: '19', name: 'Tea', category: 'Beverages', aisle: 'Aisle 4', position: { x: 550, y: 350 }, shelf: 3 },
    // Snacks
    { id: '20', name: 'Chips', category: 'Snacks', aisle: 'Aisle 5', position: { x: 700, y: 150 }, shelf: 1 },
    { id: '21', name: 'Cookies', category: 'Snacks', aisle: 'Aisle 5', position: { x: 700, y: 200 }, shelf: 1 },
    { id: '22', name: 'Crackers', category: 'Snacks', aisle: 'Aisle 5', position: { x: 700, y: 250 }, shelf: 2 },
    { id: '23', name: 'Nuts', category: 'Snacks', aisle: 'Aisle 5', position: { x: 700, y: 300 }, shelf: 2 },
    { id: '24', name: 'Candy', category: 'Snacks', aisle: 'Aisle 5', position: { x: 700, y: 350 }, shelf: 3 },
  ],
  customers: [],
};
