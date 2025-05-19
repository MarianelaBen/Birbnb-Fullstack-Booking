export class AlreadyExistsUser extends Error {
    constructor(userEmail) {
        super()
        this.userEmail = userEmail
        this.message = `Cannot create user with email: "${userEmail}"`
    }
}