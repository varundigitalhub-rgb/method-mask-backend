const express = require('express');
const router = express.Router();
const HomeContent = require('../models/HomeContent');
const multer = require('multer');
const upload = multer({ dest: 'uploads/home' });

// Get home content
router.get('/', async (req, res) => {
  let doc = await HomeContent.findOne();
  if (!doc) doc = await HomeContent.create({});
  res.json(doc);
});

// Update home content (with optional image upload)
router.put('/', upload.single('heroImage'), async (req, res) => {
  let doc = await HomeContent.findOne();
  if (!doc) doc = await HomeContent.create({});
  const data = req.body;
  if (req.file) data.heroImage = '/' + req.file.path.replace(/\\/g, '/');
  doc.set(data);
  doc.updatedAt = new Date();
  await doc.save();
  res.json(doc);
});

module.exports = router;
