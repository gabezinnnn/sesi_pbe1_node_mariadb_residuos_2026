const express = require('express')
const routes = express.Router()
const funcoes = require('../controllers/ocorrencia.controller')

routes.get('/ocorrencia', funcoes.ler)
routes.get('/resumo', funcoes.contar)
routes.post('/ocorrencia', funcoes.cadastrar)
routes.patch('/ocorrencia/:id', funcoes.atualizar)
routes.delete('/ocorrencia/:id', funcoes.deletar)

module.exports = routes