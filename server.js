const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// 🔹 Connect to MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',          
    password: 'goku#4321',
    database: 'dsa_project'
});

db.connect(err => {
    if (err) {
        console.error('Database connection failed:', err);
        return;
    }
    console.log('✅ Connected to MySQL');
});

// -------------------- ROUTES -------------------- //

// Save last visited structure
app.post('/saveLast', (req, res) => {
    const { type } = req.body;
    if (!type) {
        return res.status(400).json({ error: 'Missing type' });
    }

    // Clear previous and insert new
    const queryDelete = "DELETE FROM last_visited";
    const queryInsert = "INSERT INTO last_visited (type) VALUES (?)";

    db.query(queryDelete, (err) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Database error (delete)' });
        }
        db.query(queryInsert, [type], (err2) => {
            if (err2) {
                console.error(err2);
                return res.status(500).json({ error: 'Database error (insert)' });
            }
            res.json({ message: 'Last visited updated', type });
        });
    });
});

// Get last visited structure
app.get('/getLast', (req, res) => {
    const query = "SELECT type FROM last_visited ORDER BY visited_at DESC LIMIT 1";
    db.query(query, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Database error' });
        }
        if (results.length > 0) {
            res.json({ type: results[0].type });
        } else {
            res.json({ type: null });
        }
    });
});

// ------------------------------------------------ //

app.listen(3000, () => console.log('🚀 Server running on port 3000'));