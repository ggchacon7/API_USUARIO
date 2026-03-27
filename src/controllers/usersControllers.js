// Importamos los métodos que definimos en services/usersServices.js
import * as userService from '../services/userServices.js';

export const getObtenerTodosLosUsuarios = async (req, res, next) => {
    try {
        // Ejecutamos consulta SQL
        const result = await userService.getAllUsers();
        // Devolvemos los resultados en formato JSON
        res.json(result);
    } catch (err) {
        // En caso de error, lo pasamos al middleware de manejo de errores
        return next(err);
    }
};

export const getObtenerPorEmail = async (req, res, next) => { 
    const { email } = req.params;
    try {
        const result = await userService.getUserByEmail(email);
        res.json(result);
    } catch (err) {
        return next(err);
    }
};

export const getBuscarNombre = async (req, res, next) => { 
    const { nombre } = req.params;
    try {
        const result = await userService.getByName(nombre);
        res.json(result);
    } catch (err) {
        return next(err);
    }
};

export const postCrearUsuario = async (req, res, next) => { 
    const { nombre, documento, carnet, email, contrasenia } = req.body;
    try {
        const result = await userService.createUser(nombre, documento, carnet, email, contrasenia);
        res.status(201).json(result);
    } catch (err) {
        return next(err);
    }
};

export const putActualizarUsuario = async (req, res, next) => { 
    const { id_usuario } = req.params;
    const { nombre, documento, carnet, email, contrasenia } = req.body;
    try {
        const result = await userService.updateUser(id_usuario, nombre, documento, carnet, email, contrasenia);
        res.json(result);
    } catch (err) {
        return next(err);
    }
};

export const deleteEliminarUsuario = async (req, res, next) => { 
    const { id_usuario } = req.params;
    try {
        const result = await userService.deleteUser(id_usuario);
        res.json(result);
    } catch (err) {
        return next(err);
    }
};