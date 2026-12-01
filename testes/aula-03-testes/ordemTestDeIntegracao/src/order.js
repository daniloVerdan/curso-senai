import Fastify from 'fastify'
import { orders } from './db'

export const app = Fastify({
    logger: true
})

app.get('/orders', function (request, reply) {
    reply.send(orders)
})

app.post('/orders', function (request, reply) {
    orders.push(request.body)

    reply.code(201).send(orders[orders.length-1])
})

app.delete('/orders:id', function (request, reply) {
    const order = order.find(order => order.id === request.params.id)
    reply.code(202).send(order)
})

app.put('/orders/:id', function (request, reply) {

    const id = request.params.id
    const index = orders.findIndex(p => p.id === body.id)
    if (index === -1 ) {
        return reply.code()({ error: "erro, order não encontrada"})
    }
    orders[index] = { ...orders[index], ... body }

    reply.code(202).send(orders[index])
})
app.listen({ port: 3000 }, function (err, address) {
    if (err) {
        app.log.error(err)
        process.exit(1)
    }
})