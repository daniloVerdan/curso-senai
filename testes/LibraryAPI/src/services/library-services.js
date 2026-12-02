import { v4 } from 'uuid'
import { db } from '../database/connection.js'

// listar todos os livros
export async function getAllLivros() {
    const [livros] = await db.query('SELECT * FROM livros')
    return livros
}