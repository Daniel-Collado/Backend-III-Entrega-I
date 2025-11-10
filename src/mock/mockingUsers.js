import bcrypt from 'bcryptjs';
import { fakerES as faker } from "@faker-js/faker";

const mockUserPassword = "coder123";

const createHash = async (password) => {
    return bcrypt.hash(password, 12);
};

export const generateUser = async () =>{
    const hashedPassword = await createHash(mockUserPassword);
    return {
        _id: faker.database.mongodbObjectId(),
        first_name: faker.person.firstName(),
        last_name: faker.person.lastName(),
        email: faker.internet.email(),
        password: hashedPassword,
        role: faker.helpers.arrayElement(['user', 'admin']),
        pets: [],

    }
}