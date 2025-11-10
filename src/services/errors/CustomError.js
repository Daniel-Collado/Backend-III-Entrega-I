export default class CustomError extends Error {
    constructor({ name = "Error", cause, message, code }){
        super(message);
        this.name = name;
        this.cause = cause;
        this.code = code;
    }
    static createError({ name, cause, message, code }) {
        return new CustomError({ name, cause, message, code });
    }
}

