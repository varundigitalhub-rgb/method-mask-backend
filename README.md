# Backend — Method Mask

This is the Express + MongoDB API for the Method Mask MERN app.

Environment variables (.env):

- MONGODB_URI - MongoDB connection string, default: mongodb://127.0.0.1:27017/methodmask
- PORT - server port (default 5000)
- ADMIN_EMAIL - email to receive contact submissions
- SMTP_USER / SMTP_PASS / SMTP_HOST / SMTP_PORT - optional SMTP config for notifications

Start locally:

```
cd backend
npm install
npm run dev
```

Uploads are stored in /backend/uploads by default (development). For production use S3 or another cloud storage (instructions forthcoming in README).
