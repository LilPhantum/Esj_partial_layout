const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const path = require('path');

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true })); // Parse URL-encoded for form POST
app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(expressLayouts);
app.set('layout', 'layout/main');

// Middleware to set active navigation link
app.use((req, res, next) => {
  res.locals.active = req.path === '/' ? 'home' : req.path.substring(1);
  next();
});

// Routes
app.get('/', (req, res) => {
  res.render('index', { title: 'Home' });
});

app.get('/about', (req, res) => {
  res.render('about', { title: 'About Us' });
});

app.get('/contact', (req, res) => {
  res.render('contact', { title: 'Contact Us' });
});

app.get('/shop', (req, res) => {
  res.render('shop', { title: 'Shop' });
});

app.get('/shop-single', (req, res) => {
  res.render('shop-single', { title: 'Product Details', page: 'shop-single' });
});

// Example POST route for contact form
app.post('/send-message', (req, res) => {
  // For demonstration, just redirect after "sending"
  console.log('Received contact form submission:', req.body);
  res.redirect('/contact');
});


app.listen(port, () => {
  console.log(`Express app running at http://localhost:${port}`);
});