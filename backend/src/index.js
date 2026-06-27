require('dotenv').config();
const express  = require('express');
const cors     = require('cors');
const perfumes = require('./routes/perfumes');
const reviews  = require('./routes/reviews');
const auth     = require('./routes/auth');
const admin    = require('./routes/admin');

const app  = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

app.use('/api/auth',     auth);
app.use('/api/admin',    admin);
app.use('/api/perfumes', perfumes);
app.use('/api/perfumes/:perfumeId/reviews', reviews);

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
