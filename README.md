# Gestão de Resíduos

## Descrição

API REST para gerenciamento de usuários e ocorrências relacionadas ao descarte de resíduos. O sistema permite cadastrar, consultar, atualizar e excluir usuários e ocorrências, além de consultar um resumo quantitativo das ocorrências.

As ocorrências armazenam o usuário responsável, local, tipo de resíduo, nível de risco, data e situação do atendimento.

## Diagrama de Classes

![Visão geral da gestão de resíduos](docs/gestao_residuos.png)

## Tecnologias

- Node.js
- JavaScript (CommonJS)
- Express 5
- MySQL
- mysql2
- CORS
- dotenv
- Insomnia (testes da API)

## Passo a passo para testar

### 1. Pré-requisitos

Instale o Node.js e o MySQL Server. Tenha também o Insomnia ou Postman.

### 2. Configurar o banco de dados

1. Abra o MySQL Workbench ou outro cliente MySQL.
2. Execute o script `db/schema.sql`.
3. O script cria o banco `gestao_residuos`, as tabelas `usuario` e `ocorrencia` e insere registros de exemplo.

> Atenção: o script começa com `DROP DATABASE IF EXISTS gestao_residuos`, portanto apaga e recria esse banco ao ser executado.

### 3. Conferir a conexão

A conexão está definida em `src/config/db.js` com host `localhost`, usuário `root` e banco `gestao_residuos`. Ajuste esses dados conforme a configuração local do MySQL. O projeto carrega `dotenv`, mas os parâmetros atuais estão definidos diretamente no arquivo.

### 4. Instalar dependências

No terminal, entre na pasta `ex1` e execute:

```bash
npm install
```

### 5. Iniciar o servidor

```bash
npm run dev
```

O servidor utiliza a porta `3000`:

```text
http://localhost:3000
```

### 6. Testar as rotas no Insomnia ou Postman

Configure o corpo das requisições como JSON (`Body` → `JSON`) quando houver dados para enviar.

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/` | Verifica se o back-end está respondendo |
| POST | `/usuario` | Cadastra um usuário |
| GET | `/usuario` | Lista usuários |
| PATCH | `/usuario/:id` | Atualiza um usuário |
| DELETE | `/usuario/:id` | Exclui um usuário |
| POST | `/login` | Realiza login |
| POST | `/ocorrencia` | Cadastra uma ocorrência |
| GET | `/ocorrencia` | Lista ocorrências |
| PATCH | `/ocorrencia/:id` | Atualiza uma ocorrência |
| DELETE | `/ocorrencia/:id` | Exclui uma ocorrência |
| GET | `/resumo` | Retorna a contagem/resumo das ocorrências |

Exemplo de JSON para cadastrar uma ocorrência:

```json
{
  "usuarioId": 1,
  "local": "Rua das Flores, 100",
  "tipoResiduo": "Eletrônico",
  "nivelRisco": "Alto",
  "status": "Novo"
}
```

Exemplo de JSON para cadastrar usuário:

```json
{
  "nome": "Novo Usuário",
  "email": "usuario@email.com",
  "senha": "senha123"
}
```

## Prints dos testes — Insomnia/Postman

As capturas abaixo foram encontradas na pasta `docs` do projeto e estão organizadas por operação.

### Ocorrências

| Operação | Captura |
|---|---|
| GET — listar ocorrências | ![GET ocorrências](docs/ocorrencia_get.png) |
| POST — cadastrar ocorrência | ![POST ocorrência](docs/ocorrencia_post.png) |
| PATCH — atualizar ocorrência | ![PATCH ocorrência](docs/ocorrencia_patch.png) |
| DELETE — excluir ocorrência | ![DELETE ocorrência](docs/ocorrencia_delete.png) |
| Resumo | ![Resumo das ocorrências](docs/ocorrencia_resumo.png) |

### Usuários

| Operação | Captura |
|---|---|
| GET — listar usuários | ![GET usuários](docs/usuario_get.png) |
| POST — cadastrar usuário | ![POST usuário](docs/usuario_post.png) |
| PATCH — atualizar usuário | ![PATCH usuário](docs/usuario_patch.png) |
| DELETE — excluir usuário | ![DELETE usuário](docs/usuario_delete.png) |
| Login | ![Login](docs/usuario_login.png) |
