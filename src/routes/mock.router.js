import { Router } from "express";
import { generatePet } from "../mock/mockingPets.js";
import { generateUser } from "../mock/mockingUsers.js";
import { usersService, petsService } from "../services/index.js";

const router = Router();

router.get('/mockingpets', async (req, res) => {
    const pets = []
    for(let i = 0; i < 100; i++){
        pets.push(generatePet())
    }
    res.send({status:"success", payload: pets})
});

router.get('/mockingusers', async (req, res) => {
    const {amount = 50} = req.query;
    const users = [];
    for(let i = 0; i < amount; i++){
        const user = await generateUser()
        users.push(user);
    }
    res.send({status: "success", payload: users})
});

router.post('/generateData', async (req, res) => {
    try{
        const { users = 0, pets = 0 } = req.body;

        const createdUsers = [];
        const createdPets = [];

        //Persistencia usuarios en MongoDB
        for(let i = 0; i < Number(users); i++){
            const mockUser = await generateUser();
            const savedUser = await usersService.create(mockUser);
            createdUsers.push(savedUser);
        }

        //Persistencia Mascotas
        for(let i = 0; i < Number(pets); i++){
            const mockPet = generatePet();
            const savedPet = await petsService.create(mockPet);
            createdPets.push(savedPet);
        }

        res.send({
            status: "success",
            message: "Datos generados y almacenados correctamente",
            summary: {
                usersInserted: createdUsers.length,
                petsInserted: createdPets.length,
            },
        })
    } catch (error) {
        console.error("error al generar los datos", error);
        res.status(500).send({
            status: "error",
            message: "error al generar o cargar en la base de datos",
            error: error.message,
        });
    }
});

export default router;
