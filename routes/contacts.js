const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');
const multer = require('multer');
const nodemailer = require('nodemailer');

const upload = multer({ dest: 'uploads/contact' });

// send email helper (basic nodemailer)
const sendNotification = async (contact) => {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) return;
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.example.com',
    port: process.env.SMTP_PORT || 587,
    secure: false,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
  });

  const mail = {
    from: process.env.SMTP_USER,
    to: 'methodmasktoys@gmail.com',
    subject: `New Contact Form Message from ${contact.name}`,
    text: `Name: ${contact.name}\nEmail: ${contact.email}\nMessage: ${contact.message}`
  };

  await transporter.sendMail(mail);
};

router.post('/', upload.array('attachments', 6), async (req, res) => {
  const { name, company, email, phone, requirement } = req.body;
  const attachments = (req.files || []).map(f => '/' + f.path.replace(/\\/g, '/'));
  const c = new Contact({ name, company, email, phone, requirement, attachments });
  await c.save();
  // try to send notification
  sendNotification(c).catch(err => console.warn('Email send failed', err.message));
  res.json({ success: true });
});

router.post('/form', async (req, res) => {
  const { name, email, message } = req.body;
  const contact = { name, email, message };
  // try to send notification
  sendNotification(contact).catch(err => console.warn('Email send failed', err.message));
  res.json({ success: true });
});

router.get('/', async (req, res) => {
  const list = await Contact.find().sort({ createdAt: -1 });
  res.json(list);
});

module.exports = router;
