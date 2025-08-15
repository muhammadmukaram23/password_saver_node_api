class Device {
    constructor({
        device_id,
        user_id,
        device_type,
        brand,
        model,
        serial_number,
        operating_system,
        admin_password_encrypted,
        purchase_date,
        notes,
        created_at
    }) {
        this.device_id = device_id;
        this.user_id = user_id;
        this.device_type = device_type;
        this.brand = brand;
        this.model = model;
        this.serial_number = serial_number;
        this.operating_system = operating_system;
        this.admin_password_encrypted = admin_password_encrypted;
        this.purchase_date = purchase_date;
        this.notes = notes;
        this.created_at = created_at;
    }
}

module.exports = Device;