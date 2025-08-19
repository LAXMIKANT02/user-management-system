const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'public')));

let users = [];

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Displaying the form
app.post('/submit', (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).send('Name and email are required');
    }
    users.push({ id: Date.now(), name, email });
    res.redirect('/users');
});

app.get('/users', (req, res) => {
    res.render('users', { users });
});

// Route for deleting a user
app.post('/delete/:id', (req, res) => {
    const id = parseInt(req.params.id);
    users = users.filter(user => user.id !== id);
    res.redirect('/users');
});

// Showing the edit form
app.get('/edit/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const user = users.find(u => u.id === id);
    res.render('edit', { user });
});

// Handling the update 
app.post('/update/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, email } = req.body;
    users = users.map(user => {
        if (user.id === id) {
            return { id, name, email };
        }
        return user;
    });
    res.redirect('/users');
});


const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
