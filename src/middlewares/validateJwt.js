import jwt from "jsonwebtoken"

const { verify } = jwt

export async function validateJwt(req, res, next) {
    try {
        const token = req.headers.authorization?.split(" ")[1] ?? req.cookies['com.birbnb.auth']
        const payload = verify(token, process.env.JWT_SIGNATURE ?? 'development')
        if (payload.id != null) {
            req.userId = payload.id
            next()
        }
    } catch (error) {
        console.log(error)
        res.status(403).send({ res: "ERROR", code: "UNAUTHORIZED" })
    }
}