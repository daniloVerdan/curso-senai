import { describe, it, expect, beforeAll, beforeEach, afterAll, afterEach} from 'vitest'
import request from 'supertest'
import { orders } from './db'
import { app } from './order.js'

describe('GET /orders (Integração)', () => {
    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.ready()
    })

    it('GET /orders', async () => {
        const response = await request(app.server).get('/orders')

        expect(response.status).toBe(200)
        expect(response.body).toEqual(orders)
    })

    it('POST /orders', async () => {
        const payload = { id: orders.length + 1, price: 399.00 }

        const response = await request(app.server).post('/orders').send(payload)

        expect(response.status).toBe(201)
        expect(response.body).toMatchObject(payload)
    })

    it('DELETE /orders', async () => {
        const index = orders.length
        orders.push({ id: index, price: 0 })

        const response = await request(app.server).delete(`/orders/${index}`).send({ id: index, price: 20.00 })

        expect(response.status).toBe(200)
        expect(orders.find(order => order.id === index))
    })
})