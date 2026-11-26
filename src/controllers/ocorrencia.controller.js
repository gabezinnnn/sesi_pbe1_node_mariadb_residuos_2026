const ocorrenciaModel = require('../models/ocorrencia.model')

const ler = async (req, res) => {
    const resp = await ocorrenciaModel.ler()
    res.status(resp.status).send(resp.mensagem)
}

const cadastrar = async (req, res) => {
    const resp = await ocorrenciaModel.cadastrar(req.body)
    res.status(resp.status).send(resp.mensagem)
}

const atualizar = async (req, res) => {
    const resp = await ocorrenciaModel.atualizar(req.params.id, req.body)
    res.status(resp.status).send(resp.mensagem)
}

const deletar = async (req, res) => {
    const resp = await ocorrenciaModel.deletar(req.params.id)
    res.status(resp.status).send(resp.mensagem)
}

const contar = async (req, res) => {
    const resp = await ocorrenciaModel.contar()
    res.status(resp.status).send(resp.mensagem)
}

module.exports = {
    ler, cadastrar, atualizar, deletar, contar
}