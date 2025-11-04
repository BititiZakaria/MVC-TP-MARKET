const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello, Zakaria!');
  
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});

app.get('/products', (req, res) => {
  res.send('List of products will be displayed here.');
});

app.get('/api', (req, res) => {
  res.json({ message: 'Welcome to the API endpoint!' });
}); 

app.get('/users', (req, res) => {
  res.send('List of users will be displayed here.');
});

app.get('/payment', (req, res) => {
  res.send('Payment processing page.');
});

app.get('/profile', (req, res) => {
  res.send('User profile page.');
});



