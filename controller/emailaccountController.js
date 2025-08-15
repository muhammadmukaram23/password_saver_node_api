const pool = require('../config/db');
const EmailAccount = require('../models/emailaccount');

// Create a new email account
const createEmailAccount = async (req, res) => {
    try {
        const { 
            user_id, 
            email_address, 
            provider, 
            password_encrypted, 
            recovery_email, 
            two_factor_enabled 
        } = req.body;

        // Validation
        if (!user_id || !email_address || !password_encrypted) {
            return res.status(400).json({ 
                message: 'User ID, email address, and encrypted password are required' 
            });
        }

        const [result] = await pool.query(
            `INSERT INTO email_accounts 
            (user_id, email_address, provider, password_encrypted, recovery_email, two_factor_enabled) 
            VALUES (?, ?, ?, ?, ?, ?)`,
            [user_id, email_address, provider, password_encrypted, recovery_email, two_factor_enabled || false]
        );

        const [newAccount] = await pool.query(
            'SELECT * FROM email_accounts WHERE email_id = ?',
            [result.insertId]
        );

        res.status(201).json(new EmailAccount(newAccount[0]));
    } catch (error) {
        console.error(error);
        
        if (error.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(400).json({ message: 'Invalid user ID' });
        }
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ message: 'Email address already exists' });
        }
        
        res.status(500).json({ message: 'Server Error' });
    }
};

// Get all email accounts for a user
const getEmailAccountsByUserId = async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT * FROM email_accounts WHERE user_id = ?',
            [req.params.userId]
        );

        const accounts = rows.map(row => new EmailAccount(row));
        res.json(accounts);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// Get single email account by ID
const getEmailAccountById = async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT * FROM email_accounts WHERE email_id = ?',
            [req.params.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Email account not found' });
        }

        res.json(new EmailAccount(rows[0]));
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// Update email account
const updateEmailAccount = async (req, res) => {
    try {
        const { 
            email_address, 
            provider, 
            password_encrypted, 
            recovery_email, 
            two_factor_enabled 
        } = req.body;

        const [result] = await pool.query(
            `UPDATE email_accounts SET 
            email_address = ?, 
            provider = ?, 
            password_encrypted = ?, 
            recovery_email = ?, 
            two_factor_enabled = ? 
            WHERE email_id = ?`,
            [email_address, provider, password_encrypted, recovery_email, two_factor_enabled, req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Email account not found' });
        }

        const [updatedAccount] = await pool.query(
            'SELECT * FROM email_accounts WHERE email_id = ?',
            [req.params.id]
        );

        res.json(new EmailAccount(updatedAccount[0]));
    } catch (error) {
        console.error(error);
        
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ message: 'Email address already exists' });
        }
        
        res.status(500).json({ message: 'Server Error' });
    }
};

// Delete email account
const deleteEmailAccount = async (req, res) => {
    try {
        const [result] = await pool.query(
            'DELETE FROM email_accounts WHERE email_id = ?',
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Email account not found' });
        }

        res.json({ message: 'Email account deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    createEmailAccount,
    getEmailAccountsByUserId,
    getEmailAccountById,
    updateEmailAccount,
    deleteEmailAccount
};