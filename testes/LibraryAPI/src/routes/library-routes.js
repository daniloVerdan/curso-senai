import { listAllLivros } from '../controller/library-controller.js'

export async function livrosRoutes(app) {

    app.get('/', listAllLivros)
}