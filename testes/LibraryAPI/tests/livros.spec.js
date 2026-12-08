import { describe, it, expect, beforeAll, beforeEach, afterAll, afterEach} from 'vitest'
import request from 'supertest'
import { buildApp } from '../src/app.js'

describe('testar endpoints', () => {
    const app = buildApp()

    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })

    it('GET /livros', async () => {
        const response = await request(app.server).get('/livros')

        expect(response.status).toBe(200)
/*
expect(response.body).toEqual([
    {
        "id": "123e4567-e89b-12d3-a456-426614174000",
        "title": "O Senhor dos Anis",
        "author": "J.R.R. Tolkien",
        "year": 1954,
        "genre": "Aventura",
        "available": 1
    }
])
*/
    })

    it('POST /livros', async () => {
            const payload = { 
                titulo: "Teste Post", 
                autor: "Autor de teste", 
                ano: 1993, 
                genero: "Teste", 
                disponivel: true 
            }

            const response = await request(app.server).post('/livros').send(payload)
            
            expect(response.status).toBe(201)
        })

    it('PUT /livros', async () => {

            const livroCriado = await request(app.server).post('/livros').send({ 
                titulo: "Teste Post", 
                autor: "Autor de teste", 
                ano: 1993, 
                genero: "Teste", 
                disponivel: true
            })

            const id = livroCriado.body.id

            const payload = { 
                titulo: "Teste Put ATUALIZADO", 
                autor: "Autor de teste Put ATUALIZADO", 
                ano: 1993, 
                genero: "Teste", 
                disponivel: true 
            }

            const response = await request(app.server).put(`/livros/${id}`).send(payload)
            
            expect(response.status).toBe(200)
        })


    it('DELETE /livros', async () => {

            const livroCriado = await request(app.server).post('/livros').send({ 
                titulo: "Teste DELETE", 
                autor: "Autor de teste DELETE", 
                ano: 1993, 
                genero: "Teste", 
                disponivel: true 
            })

            const id = livroCriado.body.id

            const response = await request(app.server).delete(`/livros/${id}`)
            
            expect(response.status).toBe(200)
        })

})