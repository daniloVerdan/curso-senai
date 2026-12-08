import { listAllLivrosService,  createLivrosService, updateLivrosService, deleteBookService} from "../src/Library-services.js"


export async function getAllLivros(req, res) {
        const Livros = await listAllLivrosService()

        res.code(200).send(Livros)
}

export async function postLivros(req, res) {
        const Livros = await createLivrosService(req.body)

        res.code(201).send(Livros)
}

export async function putLivros(req, res) {
        const Livros = await updateLivrosService(req.params.id, req.body)

        res.code(200).send(Livros)
}

export async function deleteLivros(req, res) {
        const Livros = await deleteLivrosService(req.params.id)

        res.code(200).send(Livros)
}