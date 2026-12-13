import db from "../config/database.js";

db.run(`
    CREATE TABLE IF NOT EXISTS cadastro (
        id_cadastro INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        email TEXT NOT NULL,
        cpf TEXT NOT NULL,
        telefone TEXT NOT NULL
    )
`);
function createCadastroRepository(novoCadastro) {
    return new Promise((resolve, reject) => {
        const { 
            nome,
            email,
            cpf,
            telefone 
            } = novoCadastro;

        db.run(
            `INSERT INTO cadastro (nome, email, cpf, telefone )
             VALUES (?,?,?,?)`,
            [nome, email, cpf, telefone],
            error => {
                if (error) {
                    reject(error);
                } else {
                    resolve(novoCadastro);
                }     
            }
        )
    });

}

function readAllCadastroRepository() {
    return new Promise((resolve, reject) => {
        db.all(
            `SELECT * FROM cadastro`, 
            [],
            (error, rows) => {
                if (error) {
                   reject(error);
                } else {
                    resolve(rows);
                }
            }
        );
    });
}

function deleteCadastroRepository(id_cadastro) {
    return new Promise((resolve, reject) => {
        db.run(
            `DELETE FROM cadastro WHERE id_cadastro = ?`,
            [id_cadastro],
            (error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve({
                        message:"Cadastro excluido com sucesso!"
                    });
                }
            }
        );
    });
}

function updateCadastroRepository(id, cadastroAlterado) {
    return new Promise((resolve, reject) => {
        const { 
            nome,
            email,
            cpf,
            telefone 
        } = cadastroAlterado;

        db.run(
            `UPDATE cadastro 
            SET nome = ?,
             email = ?, 
             cpf = ?, 
             telefone = ?
              WHERE id_cadastro = ?`,
            [nome, email, cpf, telefone, id],
            (error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(cadastroAlterado);     
                }
            }  
        );
   });
}

export default {
    createCadastroRepository,
    readAllCadastroRepository, 
    deleteCadastroRepository,
    updateCadastroRepository
};