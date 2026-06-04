const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Contact form endpoint
app.post('/api/contact', (req, res) => {
  const { name, phone, service, message } = req.body;
  if (!name || !phone) {
    return res.status(400).json({ success: false, message: 'الاسم ورقم الهاتف مطلوبان' });
  }
  console.log('New contact form submission:', { name, phone, service, message, timestamp: new Date().toISOString() });
  res.json({ success: true, message: 'تم استلام رسالتك بنجاح! سنتواصل معك قريبًا.' });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', phone: '92220730' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Phone: 92220730`);
});
