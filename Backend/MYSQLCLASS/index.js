const mysql = require('mysql2');
const express = require('express');
const methodOverride = require('method-override');
const { faker } = require('@faker-js/faker');
const path = require('path');

const app = express();

app.use(methodOverride('_method'));
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '24465',
  database: 'delta_app',
});

// Home Route
app.get('/', (req, res) => {
  const q = 'SELECT COUNT(*) AS userCount FROM users';
  connection.query(q, (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.send('Database error');
    }
    res.render('home', { totalUsers: results[0].userCount });
  });
});

// Show Users Route
app.get('/user', (req, res) => {
  const q = 'SELECT id, username, email FROM users ORDER BY username';
  connection.query(q, (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.send('Database error');
    }
    res.render('showUsers', { users: results });
  });
});

// Add User Form
app.get('/user/new', (req, res) => {
  res.render('newUser');
});

// Create User
app.post('/user/new', (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).send('All fields are required');
  }

  const id = faker.string.uuid();
  const q = 'INSERT INTO users (id, username, email, password) VALUES (?, ?, ?, ?)';
  connection.query(q, [id, username.trim(), email.trim(), password], (err) => {
    if (err) {
      console.error('Create user error:', err);
      return res.status(500).send('Failed to add user');
    }
    res.redirect('/user');
  });
});

// Delete confirm page
app.get('/user/:id/delete', (req, res) => {
  const { id } = req.params;
  const q = 'SELECT id, username, email FROM users WHERE id = ?';
  connection.query(q, [id], (err, results) => {
    if (err) {
      console.error('Fetch user for delete error:', err);
      return res.status(500).send('Database error');
    }
    if (results.length === 0) return res.status(404).send('User not found');
    res.render('deleteUser', { user: results[0] });
  });
});

// Delete user
app.delete('/user/:id', (req, res) => {
  const { id } = req.params;
  const q = 'DELETE FROM users WHERE id = ?';
  connection.query(q, [id], (err, result) => {
    if (err) {
      console.error('Delete user error:', err);
      return res.status(500).send('Failed to delete user');
    }
    if (result.affectedRows === 0) return res.status(404).send('User not found');
    res.redirect('/user');
  });
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});