import cadastroRepository from '../repository/cadastro.repository.js';

async function createCadastroService(novoCadastro) {
    const cadastroSalvo = await cadastroRepository.createCadastroRepository(novoCadastro);

    if (!cadastroSalvo) {
        throw new Error("Erro ao criar novo cadastro");
    }

    return cadastroSalvo;
}

async function readAllCadastrosService() {
    const cadastro = await cadastroRepository.readAllCadastroRepository();

    return cadastro;
}

async function deleteCadastroService(id) {
    const mensagemRetorno    = await cadastroRepository.deleteCadastroRepository(id);

if (!mensagemRetorno) {
    throw new Error("Erro ao deletar cadastro!");
}

return mensagemRetorno;
}

async function updateCadastroService(id, cadastroAlterado) {

    const cadastroRetorno = await cadastroRepository.updateCadastroRepository(id, cadastroAlterado);

    if (!cadastroRetorno) {
        throw new Error("Erro ao atualizar cadastro!");
    }   

    return cadastroRetorno;
}


export default {
    createCadastroService,
    readAllCadastrosService,
    deleteCadastroService,
    updateCadastroService
}