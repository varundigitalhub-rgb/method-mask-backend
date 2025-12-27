const express = require('express');
const router = express.Router();
const Client = require('../models/Client');

router.get('/', async (req, res) => {
  const clients = await Client.find().sort({ name: 1 });
  res.json(clients);
});

router.post('/', async (req, res) => {
  const c = new Client(req.body);
  await c.save();
  res.json(c);
});

router.put('/:id', async (req, res) => {
  const c = await Client.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(c);
});

router.delete('/:id', async (req, res) => {
  await Client.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;
