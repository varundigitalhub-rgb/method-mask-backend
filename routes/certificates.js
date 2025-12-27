const express = require('express');
const router = express.Router();
const Certificate = require('../models/Certificate');
const multer = require('multer');

const upload = multer({ dest: 'uploads/certificates' });

router.get('/', async (req, res) => {
  const list = await Certificate.find().sort({ createdAt: -1 });
  res.json(list);
});

router.post('/', upload.single('file'), async (req, res) => {
  const obj = { title: req.body.title, caption: req.body.caption };
  if (req.file) obj.file = '/' + req.file.path.replace(/\\/g, '/');
  const c = new Certificate(obj);
  await c.save();
  res.json(c);
});

router.delete('/:id', async (req, res) => {
  await Certificate.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;
