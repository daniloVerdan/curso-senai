import { PrismaClient } from '../../generated/prisma/client';
import { PrismaMariaDB } from '@prisma/adapter-mariadb';
const adapter = new PrismaMariaDB({
    host: 'localhost',
    port: 3308,
    user: 'root',
    password: 'root',
    database: 'library',
    allowPublicKeyRetrieval: true
})

const prisma = new PrismaClient()