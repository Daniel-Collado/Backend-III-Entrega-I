import PetDTO from "../dto/Pet.dto.js";
import { petsService } from "../services/index.js"
import __dirname from "../utils/index.js";

const getAllPets = async(req,res)=>{
    const pets = await petsService.getAll();
    res.send({status:"success",payload:pets})
}

const getPetById = async(req, res) => {
    const petId = req.params.pid;
    const pet = await petsService.getPetById(petId);
    if(!pet) return res.status(404).send({ status: "error", error: "pet not found" })
    res.send({status: "success", payload: pet })   
}

const createPet = async(req,res)=> {
    const {name,specie,birthDate} = req.body;
    if(!name||!specie||!birthDate) return res.status(400).send({status:"error",error:"Incomplete values"})
    const pet = PetDTO.getPetInputFrom({name,specie,birthDate});
    const result = await petsService.create(pet);
    res.send({status:"success",payload:result})
}

const updatePet = async(req,res) =>{
    const { _id, ...petUpdateBody} = req.body;
    const petId = req.params.pid;
    const exists = await petsService.update(petId,petUpdateBody);
    if(!exists) {
        return res.status(404).send({
            status: "error",
            message: "pet not found"
        })
    }
    res.send({status:"success",message:"pet updated"})
}

const deletePet = async(req,res)=> {
    const petId = req.params.pid;
    const exists = await petsService.getPetById(petId);
    if(!exists) {
        return res.status(404).send({
            status: "error",
            message: "pet not found"
        })
    }
    await petsService.delete(petId);

    res.send({status:"success",message:"pet deleted"});
}

const createPetWithImage = async(req,res) =>{
    const file = req.file;
    const {name,specie,birthDate} = req.body;
    if(!name||!specie||!birthDate) return res.status(400).send({status:"error",error:"Incomplete values"})
    //console.log(file);
    const pet = PetDTO.getPetInputFrom({
        name,
        specie,
        birthDate,
        image:`${__dirname}/../public/img/${file.filename}`
    });
    //console.log(pet);
    const result = await petsService.create(pet);
    res.send({status:"success",payload:result})
}

const updatePetImage = async (req, res) => {
    const petId = req.params.pid;

    // Verificar existencia
    const pet = await petsService.getPetById(petId);
    if (!pet) {
        return res.status(404).send({
            status: "error",
            message: "Pet not found"
        });
    }

    // Multer no recibió archivo
    if (!req.file) {
        return res.status(400).send({
            status: "error",
            message: "No image uploaded"
        });
    }

    const imagePath = req.file.path;

    // Actualizar solo el campo image
    await petsService.update(petId, { image: imagePath });

    res.send({
        status: "success",
        message: "Pet image updated",
        payload: { image: imagePath }
    });
};

export default {
    getAllPets,
    createPet,
    updatePet,
    deletePet,
    createPetWithImage,
    getPetById,
    updatePetImage
}