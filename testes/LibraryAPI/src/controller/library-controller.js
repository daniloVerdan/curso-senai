import { getAllLivros } from '../services/library-services.js'
export async function listAllLivros(req, res) {
    
        const livros = await getAllLivros()
        res.code(200).send(livros)
    
}