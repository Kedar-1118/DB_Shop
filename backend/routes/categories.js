import express from 'express';
import Category from '../models/Category.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// GET /api/categories - Get full category tree
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find().sort({ order: 1 });
    
    // Build tree structure
    const categoryMap = {};
    const tree = [];
    
    categories.forEach(cat => {
      categoryMap[cat._id.toString()] = { ...cat.toJSON(), children: [] };
    });
    
    categories.forEach(cat => {
      const item = categoryMap[cat._id.toString()];
      if (cat.parentId) {
        const parent = categoryMap[cat.parentId.toString()];
        if (parent) parent.children.push(item);
      } else {
        tree.push(item);
      }
    });
    
    res.json(tree);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/categories/flat - Get flat list
router.get('/flat', async (req, res) => {
  try {
    const categories = await Category.find().sort({ order: 1 });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/categories - Create category
router.post('/', authMiddleware, async (req, res) => {
  try {
    const category = new Category(req.body);
    await category.save();
    res.status(201).json(category);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT /api/categories/:id - Update category
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!category) return res.status(404).json({ error: 'Category not found' });
    res.json(category);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE /api/categories/:id - Delete category
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) return res.status(404).json({ error: 'Category not found' });
    // Also delete child categories
    await Category.deleteMany({ parentId: req.params.id });
    res.json({ message: 'Category deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
