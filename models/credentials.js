class Credential {
    constructor({ 
        credential_id, 
        user_id, 
        title, 
        username, 
        password_encrypted, 
        url, 
        notes, 
        created_at 
    }) {
        this.credential_id = credential_id;
        this.user_id = user_id;
        this.title = title;
        this.username = username;
        this.password_encrypted = password_encrypted;
        this.url = url;
        this.notes = notes;
        this.created_at = created_at;
    }
}

module.exports = Credential;