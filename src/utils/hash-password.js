import bcrypt from "bcryptjs";

export function hashPassword(password) {
    return bcrypt.hashSync(password, 10);
}

export function compareHashedPassword(password, hashpassword) {
    return bcrypt.compareSync(password, hashpassword);
}