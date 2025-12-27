const express = require('express');
const router = express.Router();
const Video = require('../models/Video');

router.get('/', async (req, res) => {
  const items = await Video.find().sort({ createdAt: -1 });
  res.json(items);
});

router.post('/', async (req, res) => {
  const v = new Video(req.body);
  await v.save();
  res.json(v);
});

router.put('/:id', async (req, res) => {
  const v = await Video.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(v);
});

router.delete('/:id', async (req, res) => {
  await Video.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;
