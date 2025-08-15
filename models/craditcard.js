class CreditCard {
    constructor({
        card_id,
        user_id,
        card_holder_name,
        card_number_encrypted,
        expiration_date,
        cvv_encrypted,
        billing_address,
        card_type,
        created_at
    }) {
        this.card_id = card_id;
        this.user_id = user_id;
        this.card_holder_name = card_holder_name;
        this.card_number_encrypted = card_number_encrypted;
        this.expiration_date = expiration_date;
        this.cvv_encrypted = cvv_encrypted;
        this.billing_address = billing_address;
        this.card_type = card_type;
        this.created_at = created_at;
    }
}

module.exports = CreditCard;