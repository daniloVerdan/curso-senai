import { deleteLivros, getAllLivros, postLivros, putLivros } from '../controller/library-controller.js'

export async function booksRoutes(app) {

    app.get('/', getAllLivros)
    app.post('/', postLivros)
    app.put('/:id', putLivros)
    app.delete('/:id', deleteLivros)
}