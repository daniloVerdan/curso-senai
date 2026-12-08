import { PrismaClient } from '@prisma/client'
import { db } from '../database/connection.js'
import { v4 } from 'uuid'

export async function listAllLivrosService() {
    const [ livros ] = await PrismaClient

    return livros
}

export async function createLivrosService(body) {
    const { title, author, year, genre, available } = body

    const insertQuery = "INSERT INTO livros (id, titulo, autor, ano, genero, disponivel) VALUES (?, ?, ?, ?, ?, ?)"

    const [ livros ] = await db.query(insertQuery, [v4(), titulo, autor, ano, genero, disponivel])

    return livros
}

export async function updateLivrosService(id, body) {
    const { title, author, year, genre, available } = body

    const insertQuery = "UPDATE livros SET titulo = ?, autor = ?, ano = ?, genero = ?, disponivel = ? WHERE id = ?"

    const [ livros ] = await db.query(insertQuery, [titulo, autor, ano, genero, disponivel, id])

    return livros
}

export async function deleteLivrosService(id) {

    const insertQuery = "DELETE FROM livros WHERE id = ?"

    const [ livros ] = await db.query(insertQuery, [id])

    return livros
}