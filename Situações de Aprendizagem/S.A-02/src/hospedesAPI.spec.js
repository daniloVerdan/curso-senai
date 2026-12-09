import request from 'supertest'
import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { app } from './hospedesAPI.js'

describe('POST /api/hospedes', () => {
  beforeAll(async () => {
    await app.ready()
  })
  afterAll(async () => {
    await app.close()
  })
  it('dados corretos -> status 201 com nome e id', async () => {
    const response = await request(app.server)
      .post('/api/hospedes')
      .send({
         nome: 'Danilo', email: 'danilo@gmail.com'
      })
    expect(response.status).toBe(201)
    expect(response.body).toEqual({
      id: 1,
      nome: 'Danilo',
      email: '
    })
})