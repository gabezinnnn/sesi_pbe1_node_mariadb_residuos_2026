const sql = require('../config/db')

const cadastrar = async (dados) => {

    if (!dados) {
        return {
            status: 400,
            mensagem: "Preencha todos os campos."
        }
    }
    try {
        const pesq = `INSERT INTO usuario (nome, email, senha) VALUES ('${dados.nome}', '${dados.email}', password('${dados.senha}'))`

        await sql.query(pesq)
        return {
            status: 200,
            mensagem: 'Cadastrado com sucesso.'
        }
    } catch (err) {
        console.log(err)
        return {
            status: 500,
            mensagem: 'Erro interno no servidor.'
        }
    }
}

const ler = async () => {
    try {
        const pesq = `SELECT * FROM usuario`

        const [result] = await sql.query(pesq)
        return {
            status: 200,
            mensagem: result
        }
    } catch (err) {
        console.log(err)
        return {
            status: 500,
            mensagem: 'Erro interno no servidor.'
        }
    }
}

const atualizar = async (id, dados) => {
    if (!dados && !id) {
        return {
            status: 400,
            mensagem: 'Insira os dados.'
        }
    }
    const pesq = `UPDATE usuario SET nome = '${dados.nome}', email = '${dados.email}', senha = password('${dados.senha}') WHERE id = ${id}`

    try {
        await sql.query(pesq)
        return {
            status: 200,
            mensagem: 'Atualizado com sucesso.'
        }
    } catch (err) {

        console.error(err);
        return {
            status: 500,
            mensagem: 'Erro interno no servidor.'
        }
    }
}

const deletar = async (id) => {
    if (!id) {
        return {
            status: 400,
            mensagem: 'Informe o id.'
        }
    }
    const query = `DELETE FROM usuario WHERE id LIKE ${id}`

    try {
        await sql.query(query)
        return {
            status: 200,
            mensagem: 'Deletado com sucesso.'
        }

    } catch (err) {

        console.error(err)
        return {
            status: 500,
            mensagem: 'Erro interno no servidor.'
        }
    }
}

const login = async (dados) => {
    if (!dados) {
        return {
            status: 400,
            mensagem: 'Informe os dados'
        }
    }
    try {
        const pesq = `SELECT * FROM usuario WHERE email = '${dados.email}' AND senha = password('${dados.senha}')`

        const [result] = await sql.query(pesq)

        if(result.length){
        return {
            status: 200,
            mensagem: 'Login feito! ID: ' + result[0].id
        }
        }else{
            return {
            status: 404,
            mensagem: 'Email e/ou senha incorretos.'
        }
        }
    }catch (err){
        console.error(err)
        return {
            status: 500,
            mensagem: 'Erro interno no servidor.'
        }
    }
}

module.exports = {
    cadastrar, ler, atualizar, deletar, login
}