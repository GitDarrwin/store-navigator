import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { storeData } from '../data/store';
import { Customer } from '../types';

const router = Router();

// Get customer count (active customers in store)
router.get('/count', (req, res) => {
  const activeCustomers = storeData.customers.filter((c) => c.isActive);
  res.json({
    count: activeCustomers.length,
    timestamp: new Date().toISOString(),
  });
});

// Get all customers (for admin)
router.get('/', (req, res) => {
  res.json(storeData.customers);
});

// Get active customers only
router.get('/active', (req, res) => {
  const activeCustomers = storeData.customers.filter((c) => c.isActive);
  res.json(activeCustomers);
});

// Customer enters store
router.post('/enter', (req, res) => {
  const newCustomer: Customer = {
    id: uuidv4(),
    sessionId: uuidv4(),
    enteredAt: new Date(),
    isActive: true,
  };

  storeData.customers.push(newCustomer);

  res.status(201).json({
    ...newCustomer,
    message: 'Welcome to the store!',
  });
});

// Customer exits store
router.post('/exit/:id', (req, res) => {
  const { id } = req.params;
  const customer = storeData.customers.find((c) => c.id === id);

  if (!customer) {
    return res.status(404).json({ error: 'Customer not found' });
  }

  customer.exitedAt = new Date();
  customer.isActive = false;

  res.json({
    ...customer,
    message: 'Thank you for visiting!',
  });
});

// Get customer statistics
router.get('/stats', (req, res) => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const todayCustomers = storeData.customers.filter(
    (c) => new Date(c.enteredAt) >= today
  );

  const activeCustomers = storeData.customers.filter((c) => c.isActive);

  const completedVisits = todayCustomers.filter((c) => c.exitedAt);
  const avgVisitTime =
    completedVisits.length > 0
      ? completedVisits.reduce((sum, c) => {
          const duration =
            new Date(c.exitedAt!).getTime() - new Date(c.enteredAt).getTime();
          return sum + duration;
        }, 0) / completedVisits.length
      : 0;

  res.json({
    currentInStore: activeCustomers.length,
    todayTotal: todayCustomers.length,
    avgVisitTimeMinutes: Math.round(avgVisitTime / 60000),
    peakHour: '14:00', // Placeholder - would need historical data
  });
});

// Clear all customer data (admin)
router.delete('/clear', (req, res) => {
  storeData.customers = [];
  res.json({ message: 'Customer data cleared' });
});

export { router as customerRoutes };
