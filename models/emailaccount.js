class EmailAccount {
    constructor({
        email_id,
        user_id,
        email_address,
        provider,
        password_encrypted,
        recovery_email,
        two_factor_enabled,
        created_at
    }) {
        this.email_id = email_id;
        this.user_id = user_id;
        this.email_address = email_address;
        this.provider = provider;
        this.password_encrypted = password_encrypted;
        this.recovery_email = recovery_email;
        this.two_factor_enabled = two_factor_enabled;
        this.created_at = created_at;
    }
}

module.exports = EmailAccount;