class User {
    constructor({ user_id, username, master_password_hash, email, created_at }) {
        this.user_id = user_id;
        this.username = username;
        this.master_password_hash = master_password_hash;
        this.email = email;
        this.created_at = created_at;
    }
}

module.exports = User;