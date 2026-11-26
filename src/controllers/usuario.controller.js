const usuarioModel = require('../models/usuario.model')

const ler = async (req, res) => {
    const resp = await usuarioModel.ler()
    return res.status(resp.status).send(resp.mensagem)
}

const cadastrar = async (req, res) => {
    const resp = await usuarioModel.cadastrar(req.body)
    return res.status(resp.status).send(resp.mensagem).end()
}

const atualizar = async (req, res) => {
    const resp = await usuarioModel.atualizar(req.params.id, req.body)
    return res.status(resp.status).send(resp.mensagem)
}

const deletar = async (req, res) => {
    const resp = await usuarioModel.deletar(req.params.id)
    return res.status(resp.status).send(resp.mensagem)
}

const login = async (req, res) => {
    const resp = await usuarioModel.login(req.body)
    return res.status(resp.status).send(resp.mensagem)
}

module.exports = {
    ler, cadastrar, atualizar, deletar, login
}