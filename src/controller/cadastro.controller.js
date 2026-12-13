import cadastroService from '../services/cadastro.service.js';

async function createCadastroController(request, response) {
    const novoCadastro = request.body;

    try {
        const cadastroSalvo = await cadastroService.createCadastroService(novoCadastro);

        response.status(201).send(cadastroSalvo);
    } catch (error) {
        response.status(400).send(error.message);      
   }

}
async function readAllCadastrosController(request, response) { 
    try {
       const cadastros = await cadastroService.readAllCadastrosService();
    
       response.status(200).send({cadastros});
    } catch (error) {
       response.status(404).send(error.message);
    }
}

async function deleteCadastroController(request, response) {
    const { id } = request.params;

    try {
        const retorno = await cadastroService.deleteCadastroService(id);
        response.status(200).send(retorno);
    } catch (error) {
        response.status(400).send(error.message);
    }

}
async function updateCadastroController(request, response) {
    const { id } = request.params;
    const cadastroAlterado = request.body;

try {
    const cadastroRetorno = await cadastroService.updateCadastroService(id, cadastroAlterado);

    response.status(200).send(cadastroRetorno);
} catch (error) {
    response.status(400).send(error.message);    
}
}

export default {
    createCadastroController,
    readAllCadastrosController,        
    deleteCadastroController,
    updateCadastroController
}