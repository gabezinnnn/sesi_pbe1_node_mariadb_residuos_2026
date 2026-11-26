const express = require("express")
const cors = require("cors")

const routesUsuario = require("./src/routes/usuario.routes")
const routesOcorrencias = require('./src/routes/ocorrencia.routes')

const app = express()
app.use(cors())
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(routesUsuario, routesOcorrencias)
const porta = 3000

app.listen(porta, () => {
    console.log(`Servidor respondendo em: http://localhost:${porta}`)
})