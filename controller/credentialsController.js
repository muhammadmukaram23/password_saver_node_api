const pool = require('../config/db');
const Credential = require('../models/credentials');

// Create a new credential
const createCredential = async (req, res) => {
    try {
        const { user_id, title, username, password_encrypted, url, notes } = req.body;
        
        // Basic validation
        if (!user_id || !title || !password_encrypted) {
            return res.status(400).json({ 
                message: 'User ID, title, and encrypted password are required' 
            });
        }

        const [result] = await pool.query(
            `INSERT INTO credentials 
            (user_id, title, username, password_encrypted, url, notes) 
            VALUES (?, ?, ?, ?, ?, ?)`,
            [user_id, title, username, password_encrypted, url, notes]
        );

        const [newCredential] = await pool.query(
            'SELECT * FROM credentials WHERE credential_id = ?',
            [result.insertId]
        );

        res.status(201).json(new Credential(newCredential[0]));
    } catch (error) {
        console.error(error);
        
        if (error.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(400).json({ 
                message: 'Invalid user ID' 
            });
        }
        
        res.status(500).json({ 
            message: 'Server Error' 
        });
    }
};

// Get all credentials for a user
const getCredentialsByUserId = async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT * FROM credentials WHERE user_id = ?',
            [req.params.userId]
        );

        const credentials = rows.map(row => new Credential(row));
        res.json(credentials);
    } catch (error) {
        console.error(error);
        res.status(500).json({ 
            message: 'Server Error' 
        });
    }
};

// Get single credential by ID
const getCredentialById = async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT * FROM credentials WHERE credential_id = ?',
            [req.params.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ 
                message: 'Credential not found' 
            });
        }

        res.json(new Credential(rows[0]));
    } catch (error) {
        console.error(error);
        res.status(500).json({ 
            message: 'Server Error' 
        });
    }
};

// Update credential
const updateCredential = async (req, res) => {
    try {
        const { title, username, password_encrypted, url, notes } = req.body;
        const credentialId = req.params.id;

        // Check if credential exists
        const [checkCredential] = await pool.query(
            'SELECT * FROM credentials WHERE credential_id = ?',
            [credentialId]
        );

        if (checkCredential.length === 0) {
            return res.status(404).json({ 
                message: 'Credential not found' 
            });
        }

        await pool.query(
            `UPDATE credentials SET 
            title = ?, 
            username = ?, 
            password_encrypted = ?, 
            url = ?, 
            notes = ? 
            WHERE credential_id = ?`,
            [title, username, password_encrypted, url, notes, credentialId]
        );

        const [updatedCredential] = await pool.query(
            'SELECT * FROM credentials WHERE credential_id = ?',
            [credentialId]
        );

        res.json(new Credential(updatedCredential[0]));
    } catch (error) {
        console.error(error);
        res.status(500).json({ 
            message: 'Server Error' 
        });
    }
};

// Delete credential
const deleteCredential = async (req, res) => {
    try {
        const credentialId = req.params.id;

        const [result] = await pool.query(
            'DELETE FROM credentials WHERE credential_id = ?',
            [credentialId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ 
                message: 'Credential not found' 
            });
        }

        res.json({ 
            message: 'Credential deleted successfully' 
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ 
            message: 'Server Error' 
        });
    }
};

module.exports = {
    createCredential,
    getCredentialsByUserId,
    getCredentialById,
    updateCredential,
    deleteCredential
};