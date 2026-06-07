const express = require('express');
const app = express();

// ─── Middleware ───────────────────────────────────────────────────────────────
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));

// ─── Routes ──────────────────────────────────────────────────────────────────
const webRoutes = require('./routes/web');
const apiRoutes = require('./routes/api');

app.use('/', webRoutes);        // Web (HTML) routes
app.use('/api', apiRoutes);     // RESTful API routes

// ─── Start Server ─────────────────────────────────────────────────────────────
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
