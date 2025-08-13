const express = require('express');
const app = express();
const port = 3000;

app.use(express.json()); // to parse JSON request body

// In-memory data storage
let users = [];

const router = express.Router()
// GET - Read all users
router.get('/users', (req, res) => {
    res.json(users);
});

// POST - Create a user
router.post('/users', (req, res) => {
    const user = req.body;
    users.push({ ...user, id: crypto.randomUUID()});
    res.json({ message: 'User added successfully', data: user });
});

// PUT - Update a user
router.put('/users/:id', (req, res) => {
    const id = (req.params.id);
    if (users.some(user => user.id === id)) {
        users = users.map(user => { if (user.id === id) { return ({ ...req.body, id: id }) } return user })
        res.json({ message: 'User updated successfully', data: users[id] });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
});

// DELETE - Remove a user
router.delete('/users/:id', (req, res) => {
    const id = (req.params.id);
    if (users.some(user => user.id === id)) {
        for (var j = 0; j<users.length; j+=1) {
            if (users[j].id === id) { const deletedUser = users.splice(users.length - 2 - j, 1); res.json({ message: 'User deleted successfully', data: deletedUser }); return; }
        }
    } else {
        res.status(404).json({ message: 'User not found' });
    }
});
app.use('', router)
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

module.exports = app;