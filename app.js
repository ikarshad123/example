const express = require('express');
const path = require('path');
const hbs = require('hbs');

const app = express();
const PORT = process.env.PORT || 3000;

// set view engine to hbs and views folder
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// serve static files from /public
app.use(express.static(path.join(__dirname, 'public')));

// simple routes (render full standalone .hbs pages — no layout)
app.get('/', (req, res) => {
  res.render('index', { title: 'Home' });
});

app.get('/about', (req, res) => {
  res.render('about', { title: 'About' });
});

app.get('/contact', (req, res) => {
  res.render('contact', { title: 'Contact' });
});

// 404
app.use((req, res) => {
  res.status(404).send('Page not found');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});