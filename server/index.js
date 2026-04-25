const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const HomePreview = require('./models/HomePreview');
const Work = require('./models/Work');
const Quote = require('./models/Quote');
const Contact = require('./models/Contact');
const Project = require('./models/Project');
const Invoice = require('./models/Invoice');

const app = express();
const PORT = 5000;
const MONGO_URI = 'mongodb://localhost:27017/visualfry';

app.use(cors());
app.use(express.json({ limit: '50mb' })); // Increase limit for Base64 images

mongoose.connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Seed database if empty
const seedDatabase = require('./seed');
seedDatabase();

// --- Generic CRUD Factory ---
const createCrudRoutes = (model, name) => {
  const router = express.Router();

  // GET all
  router.get('/', async (req, res) => {
    try {
      const data = await model.find().sort({ createdAt: 1 });
      res.json(data);
    } catch (err) {
      res.status(500).json({ error: `Failed to fetch ${name}` });
    }
  });

  // POST create
  router.post('/', async (req, res) => {
    try {
      const item = await model.create(req.body);
      res.json(item);
    } catch (err) {
      res.status(500).json({ error: `Failed to create ${name}` });
    }
  });

  // PUT update
  router.put('/:id', async (req, res) => {
    try {
      const updated = await model.findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.json(updated);
    } catch (err) {
      res.status(500).json({ error: `Failed to update ${name}` });
    }
  });

  // DELETE
  router.delete('/:id', async (req, res) => {
    try {
      await model.findByIdAndDelete(req.params.id);
      res.json({ message: `${name} deleted successfully` });
    } catch (err) {
      res.status(500).json({ error: `Failed to delete ${name}` });
    }
  });

  return router;
};

// --- Routes ---

// Home Preview (Custom behavior: Replace all)
app.get('/api/home-preview', async (req, res) => {
  try {
    const items = await HomePreview.find().sort({ createdAt: 1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch preview items' });
  }
});

app.post('/api/home-preview', async (req, res) => {
  try {
    const { items } = req.body;
    if (!Array.isArray(items)) {
      return res.status(400).json({ error: 'Items must be an array' });
    }
    await HomePreview.deleteMany({});
    const savedItems = await HomePreview.insertMany(items);
    res.json(savedItems);
  } catch (err) {
    res.status(500).json({ error: 'Failed to save preview items' });
  }
});

// Generic Admin Routes
app.use('/api/works', createCrudRoutes(Work, 'Work'));
app.use('/api/quotes', createCrudRoutes(Quote, 'Quote'));
app.use('/api/contacts', createCrudRoutes(Contact, 'Contact'));
app.use('/api/projects', createCrudRoutes(Project, 'Project'));
app.use('/api/invoices', createCrudRoutes(Invoice, 'Invoice'));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

