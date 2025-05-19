import { sign } from "jsonwebtoken"
import bcrypt from 'bcrypt'
import { Usuario } from "../models/entities/Usuario.js";
import { AlreadyExistsUser } from "../exceptions/userExceptions.js";
import { TipoUsuario } from "../models/enums/TipoUsuario.js";

export class UsuarioService {
    constructor(usuarioRepository) {
        this.usersRepo = usuarioRepository;
    }

    async create({ nombre, email, contrasena, tipo = TipoUsuario.HUESPED }) {
        const exists = await this.usersRepo.findByEmail(email) != null

        if (exists) {
            throw new AlreadyExistsUser(email)
        }
        const salt = bcrypt.genSaltSync()
        const pass = bcrypt.hashSync(contrasena, salt)

        const newUser = await this.usersRepo.create(new Usuario(nombre, email, tipo, pass))
        const jwt = await generateJwt(newUser._id)
        return { user: this.toDto(newUser), jwt }
    }

    /**
     * Retorna DTO de usuario.
     * @param {Usuario} user: instancia de User (modelo de dominio);
     * @returns {{nombre: string, id: string, email: string}} modelo de mongose para ejecutar operaciones
     */
    toDto(user) {
        return {
            nombre: user.nombre,
            email: user.email,
            id: user._id
        }
    }

    generateJwt(id) {
        return new Promise((resolve, reject) => {
            const payload = { uid: id }
            sign(payload, process.env.JWT_SIGNATURE ?? 'development', {
                expiresIn: "15d"
            }, (err, token) => {
                if (err) {
                    console.error(err)
                    reject("No se pudo generar el token")
                } else {
                    resolve(token)
                }
            })
        })
    }
}