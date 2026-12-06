
const express = require('express');
const path = require('path');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

async function startServer() {
    try {
        const conn = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            port: process.env.DB_PORT
        });

        console.log('MySQL Connected Successfully!');

        // Signup API
        app.post('/signup', async (req, res) => {
            try {
                const { name, email, password } = req.body;

                if (!name || !email || !password) {
                    return res.status(400).json({
                        message: 'All fields are required'
                    });
                }

                if (password.length < 6) {
                    return res.status(400).json({
                        message: 'Password must be at least 6 characters'
                    });
                }

                const hashedPassword = await bcrypt.hash(password, 10);

                await conn.execute(
                    'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
                    [name, email, hashedPassword]
                );

                res.json({
                    message: 'Signup Successful!'
                });

            } catch (error) {
                if (error.code === 'ER_DUP_ENTRY') {
                    return res.status(409).json({
                        message: 'Email already exists!'
                    });
                }

                console.log('Signup Error:', error.message);

                res.status(500).json({
                    message: 'Signup failed!'
                });
            }
        });

        // Login API
        app.post('/login', async (req, res) => {
            try {
                const { email, password } = req.body;

                if (!email || !password) {
                    return res.status(400).json({
                        message: 'Email and password are required'
                    });
                }

                const [rows] = await conn.execute(
                    'SELECT * FROM users WHERE email = ?',
                    [email]
                );

                if (rows.length === 0) {
                    return res.status(401).json({
                        message: 'Invalid email or password'
                    });
                }

                const user = rows[0];
                const isMatch = await bcrypt.compare(password, user.password_hash);

                if (!isMatch) {
                    return res.status(401).json({
                        message: 'Invalid email or password'
                    });
                }

                res.json({
                    message: 'Login Successful!',
                    name: user.name
                });

            } catch (error) {
                console.log('Login Error:', error.message);
                res.status(500).json({
                    message: 'Login failed!'
                });
            }
        });

        // Place Order API
        app.post('/place-order', async (req, res) => {
            try {
                const { user_email, food_name, quantity, price } = req.body;

                if (!user_email || !food_name || !quantity || !price) {
                    return res.status(400).json({
                        message: 'All fields are required'
                    });
                }

                const total = quantity * price;

                await conn.execute(
                    `INSERT INTO orders
                    (user_email, food_name, quantity, price, total)
                    VALUES (?, ?, ?, ?, ?)`,
                    [user_email, food_name, quantity, price, total]
                );

                res.status(201).json({
                    message: 'Order Placed Successfully!'
                });

            } catch (error) {
                console.log('Order Error:', error.message);

                res.status(500).json({
                    message: 'Order Failed!'
                });
            }
        });

        app.get('/', (req, res) => {
            res.sendFile(path.join(__dirname, 'index.html'));
        });

        app.listen(3000, () => {
            console.log(
                'Food Ordering System running on http://localhost:3000'
            );
        });

    } catch (error) {
        console.log('Database Connection Error:', error.message);
    }
}

startServer();

