import express from "express"
import "dotenv/config"
import { z } from "zod"


const app = express()

app.get("/healthcheck", (req, res) => {
    res.json({
        "status": "ok",
        "version": "1.0.0"
    })
})

const port = process.env.SERVER_PORT ?? 3000
app.listen(port, () => {
    console.log("El servidor arrancó correctamente en el puerto " + port)
})









