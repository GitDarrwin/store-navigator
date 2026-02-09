import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import { storeRoutes } from './routes/store';
import { customerRoutes } from './routes/customer';
import { shoppingRoutes } from './routes/shopping';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Routes
app.use('/api/store', storeRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/shopping', shoppingRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
