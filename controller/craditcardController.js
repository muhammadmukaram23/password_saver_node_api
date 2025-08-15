const pool = require('../config/db');
const CreditCard = require('../models/craditcard');

// Create a new credit card
const createCreditCard = async (req, res) => {
    try {
        const {
            user_id,
            card_holder_name,
            card_number_encrypted,
            expiration_date,
            cvv_encrypted,
            billing_address,
            card_type
        } = req.body;

        // Basic validation
        if (!user_id || !card_holder_name || !card_number_encrypted || !expiration_date || !cvv_encrypted) {
            return res.status(400).json({
                message: 'Missing required fields: user_id, card_holder_name, card_number_encrypted, expiration_date, cvv_encrypted'
            });
        }

        const [result] = await pool.query(
            `INSERT INTO credit_cards 
            (user_id, card_holder_name, card_number_encrypted, expiration_date, cvv_encrypted, billing_address, card_type) 
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [user_id, card_holder_name, card_number_encrypted, expiration_date, cvv_encrypted, billing_address, card_type || 'Credit']
        );

        const [newCard] = await pool.query(
            'SELECT * FROM credit_cards WHERE card_id = ?',
            [result.insertId]
        );

        res.status(201).json(new CreditCard(newCard[0]));
    } catch (error) {
        console.error(error);
        
        if (error.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(400).json({ message: 'Invalid user ID' });
        }
        
        res.status(500).json({ message: 'Server Error' });
    }
};

// Get all credit cards for a user
const getCreditCardsByUserId = async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT * FROM credit_cards WHERE user_id = ?',
            [req.params.userId]
        );

        const cards = rows.map(row => new CreditCard(row));
        res.json(cards);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// Get single credit card by ID
const getCreditCardById = async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT * FROM credit_cards WHERE card_id = ?',
            [req.params.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Credit card not found' });
        }

        res.json(new CreditCard(rows[0]));
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// Update credit card
const updateCreditCard = async (req, res) => {
    try {
        const {
            card_holder_name,
            card_number_encrypted,
            expiration_date,
            cvv_encrypted,
            billing_address,
            card_type
        } = req.body;

        const [result] = await pool.query(
            `UPDATE credit_cards SET 
            card_holder_name = ?, 
            card_number_encrypted = ?, 
            expiration_date = ?, 
            cvv_encrypted = ?, 
            billing_address = ?, 
            card_type = ? 
            WHERE card_id = ?`,
            [card_holder_name, card_number_encrypted, expiration_date, cvv_encrypted, billing_address, card_type, req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Credit card not found' });
        }

        const [updatedCard] = await pool.query(
            'SELECT * FROM credit_cards WHERE card_id = ?',
            [req.params.id]
        );

        res.json(new CreditCard(updatedCard[0]));
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// Delete credit card
const deleteCreditCard = async (req, res) => {
    try {
        const [result] = await pool.query(
            'DELETE FROM credit_cards WHERE card_id = ?',
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Credit card not found' });
        }

        res.json({ message: 'Credit card deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    createCreditCard,
    getCreditCardsByUserId,
    getCreditCardById,
    updateCreditCard,
    deleteCreditCard
};