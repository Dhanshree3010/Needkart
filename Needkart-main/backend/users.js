const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all users
router.get('/', (req, res) => {
    db.query('SELECT * FROM users', (err, results) => {
        if(err) return res.status(500).send(err);
        res.json(results);
    });
});

// POST new user
router.post('/', (req, res) => {
    const { name, email, password } = req.body;
    db.query('INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
        [name, email, password],
        (err, results) => {
            if(err) return res.status(500).send(err);
            res.json({ id: results.insertId, name, email });
        }
    );
});

module.exports = router;
