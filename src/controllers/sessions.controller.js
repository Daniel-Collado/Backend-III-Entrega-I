import { usersService } from "../services/index.js";
import { createHash, passwordValidation } from "../utils/index.js";
import jwt from 'jsonwebtoken';
import UserDTO from '../dto/User.dto.js';
import CustomError from "../services/errors/CustomError.js";
import EError from "../services/errors/EError.js";


const register = async (req, res, next) => {
    try {
        const { first_name, last_name, email, password } = req.body;
        if (!first_name || !last_name || !email || !password) {
            throw CustomError.createError({
                name: "User creation error",
                cause: "Campos obligatorios faltantes",
                message: "Error al crear el usuario",
                code: EError.MISSING_FIELDS_ERROR,
            })
        }
        const exists = await usersService.getUserByEmail(email);
        if (exists) {
            throw CustomError.createError({
                name: "User already exists",
                cause: `Email: ${email} ya registrado`,
                message: "El usuario ya existe",
                code: EError.USER_EXISTS_ERROR,
            })
        }
        const hashedPassword = await createHash(password);
        const user = {
            first_name,
            last_name,
            email,
            password: hashedPassword
        }
        let result = await usersService.create(user);
        //console.log(result);
        res.send({ status: "success", payload: result._id });
    } catch (error) {
        next(error)
    }
}

const login = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).send({ status: "error", error: "Incomplete values" });
    const user = await usersService.getUserByEmail(email);
    if(!user) return res.status(404).send({status:"error",error:"User doesn't exist"});
    const isValidPassword = await passwordValidation(user,password);
    if(!isValidPassword) return res.status(400).send({status:"error",error:"Incorrect password"});
    await usersService.update(user._id, { last_connection: new Date() });
    const userDto = UserDTO.getUserTokenFrom(user);
    const token = jwt.sign(userDto,'tokenSecretJWT',{expiresIn:"1h"});
    res.cookie('coderCookie',token,{maxAge:3600000}).send({status:"success",message:"Logged in"})
}

const logout = async (req, res) => {
    const cookie = req.cookies['coderCookie'];
    if(!cookie) return res.status(400).send({ status: "error", error: "No session" });
    const userData = jwt.verify(cookie, 'tokenSecretJWT');

    await usersService.update(userData.sub, {
        last_connection: new Date()
    });

    res.clearCookie('coderCookie');
    res.send({ status: "success", message: "Logged out" });
}

const current = async(req,res) =>{
    const cookie = req.cookies['coderCookie']
    const user = jwt.verify(cookie,'tokenSecretJWT');
    if(user)
        return res.send({status:"success",payload:user})
}

const unprotectedLogin  = async(req,res) =>{
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).send({ status: "error", error: "Incomplete values" });
    const user = await usersService.getUserByEmail(email);
    if(!user) return res.status(404).send({status:"error",error:"User doesn't exist"});
    const isValidPassword = await passwordValidation(user,password);
    if(!isValidPassword) return res.status(400).send({status:"error",error:"Incorrect password"});
    const token = jwt.sign(user,'tokenSecretJWT',{expiresIn:"1h"});
    res.cookie('unprotectedCookie',token,{maxAge:3600000}).send({status:"success",message:"Unprotected Logged in"})
}
const unprotectedCurrent = async(req,res)=>{
    const cookie = req.cookies['unprotectedCookie']
    const user = jwt.verify(cookie,'tokenSecretJWT');
    if(user)
        return res.send({status:"success",payload:user})
}
export default {
    current,
    login,
    logout,
    register,
    current,
    unprotectedLogin,
    unprotectedCurrent
}