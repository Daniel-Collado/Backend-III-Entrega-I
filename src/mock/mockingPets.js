import { fakerES as faker } from "@faker-js/faker";

export const generatePet = () => {
    return {
    _id: faker.database.mongodbObjectId(),
    name: faker.animal.petName(),
    specie: faker.animal.type(),
    birthDate: faker.date.birthdate({ mode: 'year', min: 2010, max: 2025 }),
    adopted: false,
    owner: null,
    image: faker.image.url({ width: 200, height: 200 }),
    }
}