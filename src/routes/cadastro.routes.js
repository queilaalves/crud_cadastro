import cadastroController from '../controller/cadastro.controller.js';
import {Router} from "express"; 

const cadastroRouter = Router();
cadastroRouter.post("/cadastros", cadastroController.createCadastroController);

cadastroRouter.get("/cadastros", cadastroController.readAllCadastrosController);

cadastroRouter.delete("/cadastros/:id", cadastroController.deleteCadastroController);

cadastroRouter.put("/cadastros/:id", cadastroController.updateCadastroController);

export default cadastroRouter;