const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const CONTACTS_FILE = path.join(__dirname, 'contacts.json');

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Contact form submission
app.post('/contact', (req, res) => {
  const { firstName, lastName, email, subject, message } = req.body;
  if (!firstName || !lastName || !email || !message) {
    return res.status(400).json({ ok: false, error: 'Missing required fields' });
  }

  const entry = {
    id: Date.now(),
    timestamp: new Date().toISOString(),
    firstName, lastName, email, subject, message,
  };

  let contacts = [];
  if (fs.existsSync(CONTACTS_FILE)) {
    try { contacts = JSON.parse(fs.readFileSync(CONTACTS_FILE, 'utf8')); } catch (_) {}
  }
  contacts.push(entry);
  fs.writeFileSync(CONTACTS_FILE, JSON.stringify(contacts, null, 2));

  console.log(`[CONTACT] ${entry.timestamp} — ${firstName} ${lastName} <${email}>`);
  res.json({ ok: true });
});

// SPA-style fallback for clean URLs (e.g. /about → /about.html)
app.use((req, res, next) => {
  const htmlPath = path.join(__dirname, 'public', req.path + '.html');
  if (fs.existsSync(htmlPath)) return res.sendFile(htmlPath);
  next();
});

app.listen(PORT, () => {
  console.log(`Margaropoulos site running at http://localhost:${PORT}`);
});
