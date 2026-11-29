import bcrypt from 'bcrypt';

const generateHash = async (password: string) => {
    return await bcrypt.hash(password, 10)
}

const compareHash = async (password: string, hashPassword: string) => {
    return await bcrypt.compare(password, hashPassword)
}

const passwordHelpers = { generateHash, compareHash }

export default passwordHelpers