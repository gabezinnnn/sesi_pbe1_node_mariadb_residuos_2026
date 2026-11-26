const express = require("express")
const router = express.Router()
const usuarios = require('../controllers/usuario.controller')

const rotaInicial = (req, res) => {
    res.json("Back-end respondendo")
}

router.get('/',rotaInicial)
router.post('/usuario', usuarios.cadastrar)
router.get('/usuario', usuarios.ler)
router.patch('/usuario/:id', usuarios.atualizar)
router.delete('/usuario/:id', usuarios.deletar)
router.post('/login', usuarios.login)


module.exports = router