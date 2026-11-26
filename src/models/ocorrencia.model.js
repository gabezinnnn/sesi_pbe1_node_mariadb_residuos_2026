const con = require('../config/db')

const ler = async () => {
    try {
        const pesq = `SELECT * FROM ocorrencia`

        const [result] = await con.query(pesq)

        return {
            status: 200,
            mensagem: result
        }
    } catch (err) {
        console.error(err)
        return {
            status: 500,
            mensagem: 'Erro interno no servidor.'
        }
    }
}

const cadastrar = async (dados) => {
    if (!dados) {
        return {
            status: 400,
            mensagem: 'Informe os dados.'
        }
    }

    try {
        const pesq = `INSERT INTO ocorrencia(usuarioId, local, tipoResiduo, nivelRisco, status) VALUES (${dados.usuarioId}, '${dados.local}', '${dados.tipoResiduo}', '${dados.nivelRisco}', '${dados.status}')`

        con.query(pesq)

        return {
            status: 200,
            mensagem: 'Cadastrado com sucesso'
        }
    } catch (err) {
        console.error(err)

        return {
            status: 500,
            mensagem: 'Erro interno no servidor'
        }
    }
}

const atualizar = async (id, dados) => {
    if (!id && !dados) {
        return {
            status: 400,
            mensagem: 'Informe os dados.'
        }
    }

    try{
        const pesq = `UPDATE ocorrencia SET usuarioId = ${dados.usuarioId}, local = '${dados.local}', tipoResiduo = '${dados.tipoResiduo}', nivelRisco = '${dados.nivelRisco}', status = '${dados.status}' WHERE id = ${id}`

        con.query(pesq)

        return {
            status: 200,
            mensagem: 'Atualizado com sucesso'
        }
    }catch (err){
        console.error(err)

        return {
            status: 500,
            mensagem: 'Erro interno no servidor'
        }
    }
}

const deletar = async (id) => {
    if (!id) {
        return {
            status: 400,
            mensagem: 'Informe o id'
        }
    }

    try{
        const pesq = `DELETE FROM ocorrencia WHERE id = ${id}`

        con.query(pesq)

        return {
            status: 200,
            mensagem: 'Deletado com sucesso'
        }
    }catch (err){
        console.error(err)

        return {
            status: 500,
            mensagem: 'Erro interno no servidor'
        }
    }
}

const contar = async () => {
    try{
        const pesq = `SELECT COUNT(*) AS resumo FROM ocorrencia`

        const [result] = await con.query(pesq)

        return {
            status: 200,
            mensagem: result
        }
    }catch (err) {
        console.error(err)

        return {
            status: 500,
            mensagem: 'Erro interno no servidor'
        }
    }
}

module.exports = {
    ler, cadastrar, atualizar, deletar, contar
}