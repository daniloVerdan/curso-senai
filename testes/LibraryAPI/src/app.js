import Fastify from 'fastify'
import cors from '@fastify/cors'
import { livrosRoutes } from './routes/library-routes.js'

export function buildApp() {

    const app = Fastify({ logger: true })

    app.register(cors, { origin: '*' })

    app.register(livrosRoutes, { prefix: '/livros' })


    return app
}