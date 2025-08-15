const pool = require('../config/db');
const User = require('../models/user');

// Create a new user
const createUser = async (req, res) => {
    try {
        const { username, master_password_hash, email } = req.body;
        
        // Basic validation
        if (!username || !master_password_hash) {
            return res.status(400).json({ 
                message: 'Username and password are required' 
            });
        }

        const [result] = await pool.query(
            'INSERT INTO users (username, master_password_hash, email) VALUES (?, ?, ?)',
            [username, master_password_hash, email]
        );

        const [newUser] = await pool.query(
            'SELECT * FROM users WHERE user_id = ?',
            [result.insertId]
        );

        res.status(201).json(new User(newUser[0]));
    } catch (error) {
        console.error(error);
        
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ 
                message: 'Username already exists' 
            });
        }
        
        res.status(500).json({ 
            message: 'Server Error' 
        });
    }
};

// Get all users
const getAllUsers = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM users');
        const users = rows.map(row => new User(row));
        res.json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({ 
            message: 'Server Error' 
        });
    }
};

// Get user by ID
const getUserById = async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT * FROM users WHERE user_id = ?',
            [req.params.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ 
                message: 'User not found' 
            });
        }

        res.json(new User(rows[0]));
    } catch (error) {
        console.error(error);
        res.status(500).json({ 
            message: 'Server Error' 
        });
    }
};

// Update user
const updateUser = async (req, res) => {
    try {
        const { username, master_password_hash, email } = req.body;
        const userId = req.params.id;

        // Check if user exists
        const [checkUser] = await pool.query(
            'SELECT * FROM users WHERE user_id = ?',
            [userId]
        );

        if (checkUser.length === 0) {
            return res.status(404).json({ 
                message: 'User not found' 
            });
        }

        await pool.query(
            'UPDATE users SET username = ?, master_password_hash = ?, email = ? WHERE user_id = ?',
            [username, master_password_hash, email, userId]
        );

        const [updatedUser] = await pool.query(
            'SELECT * FROM users WHERE user_id = ?',
            [userId]
        );

        res.json(new User(updatedUser[0]));
    } catch (error) {
        console.error(error);
        
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ 
                message: 'Username already exists' 
            });
        }
        
        res.status(500).json({ 
            message: 'Server Error' 
        });
    }
};

// Delete user
const deleteUser = async (req, res) => {
    try {
        const userId = req.params.id;

        const [result] = await pool.query(
            'DELETE FROM users WHERE user_id = ?',
            [userId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ 
                message: 'User not found' 
            });
        }

        res.json({ 
            message: 'User deleted successfully' 
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ 
            message: 'Server Error' 
        });
    }
};

module.exports = {
    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
};