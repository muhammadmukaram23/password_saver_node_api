const pool = require('../config/db');
const Device = require('../models/devices');

// Create a new device
const createDevice = async (req, res) => {
    try {
        const {
            user_id,
            device_type,
            brand,
            model,
            serial_number,
            operating_system,
            admin_password_encrypted,
            purchase_date,
            notes
        } = req.body;

        // Basic validation
        if (!user_id || !device_type || !brand || !model) {
            return res.status(400).json({
                message: 'Missing required fields: user_id, device_type, brand, model'
            });
        }

        const [result] = await pool.query(
            `INSERT INTO devices 
            (user_id, device_type, brand, model, serial_number, operating_system, admin_password_encrypted, purchase_date, notes) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [user_id, device_type, brand, model, serial_number, operating_system, admin_password_encrypted, purchase_date, notes]
        );

        const [newDevice] = await pool.query(
            'SELECT * FROM devices WHERE device_id = ?',
            [result.insertId]
        );

        res.status(201).json(new Device(newDevice[0]));
    } catch (error) {
        console.error(error);
        
        if (error.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(400).json({ message: 'Invalid user ID' });
        }
        
        res.status(500).json({ message: 'Server Error' });
    }
};

// Get all devices for a user
const getDevicesByUserId = async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT * FROM devices WHERE user_id = ?',
            [req.params.userId]
        );

        const devices = rows.map(row => new Device(row));
        res.json(devices);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// Get single device by ID
const getDeviceById = async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT * FROM devices WHERE device_id = ?',
            [req.params.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Device not found' });
        }

        res.json(new Device(rows[0]));
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// Update device
const updateDevice = async (req, res) => {
    try {
        const {
            device_type,
            brand,
            model,
            serial_number,
            operating_system,
            admin_password_encrypted,
            purchase_date,
            notes
        } = req.body;

        const [result] = await pool.query(
            `UPDATE devices SET 
            device_type = ?, 
            brand = ?, 
            model = ?, 
            serial_number = ?, 
            operating_system = ?, 
            admin_password_encrypted = ?, 
            purchase_date = ?, 
            notes = ? 
            WHERE device_id = ?`,
            [device_type, brand, model, serial_number, operating_system, 
             admin_password_encrypted, purchase_date, notes, req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Device not found' });
        }

        const [updatedDevice] = await pool.query(
            'SELECT * FROM devices WHERE device_id = ?',
            [req.params.id]
        );

        res.json(new Device(updatedDevice[0]));
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// Delete device
const deleteDevice = async (req, res) => {
    try {
        const [result] = await pool.query(
            'DELETE FROM devices WHERE device_id = ?',
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Device not found' });
        }

        res.json({ message: 'Device deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    createDevice,
    getDevicesByUserId,
    getDeviceById,
    updateDevice,
    deleteDevice
};