const express = require('express');
const path = require('path');
const app = express();

let users = [];

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/submit', (req, res) => {
    const { name, email, phone, age, gender, city, hobbies } = req.body;
    users.push({ id: Date.now(), name, email, phone, age, gender, city, hobbies });
    res.redirect('/users');
});

app.get('/users', (req, res) => {
    res.render('users', { users });
});

app.post('/delete/:id', (req, res) => {
    const id = parseInt(req.params.id);
    users = users.filter(user => user.id !== id);
    res.redirect('/users');
});

app.get('/edit/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const user = users.find(u => u.id === id);
    res.render('edit', { user });
});

app.post('/update/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, email, phone, age, gender, city, hobbies } = req.body;
    users = users.map(user => {
        if (user.id === id) {
            return { id, name, email, phone, age, gender, city, hobbies };
        }
        return user;
    });
    res.redirect('/users');
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
