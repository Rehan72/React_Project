import { createServer } from 'http';
import { createYoga } from 'graphql-yoga';
import { makeExecutableSchema } from '@graphql-tools/schema';
import { PubSub } from 'graphql-subscriptions';
import Redis from 'ioredis';
import { RedisPubSub } from 'graphql-redis-subscriptions';
import jwt from 'jsonwebtoken';
import fs from 'fs';
import path from 'path';
import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
const prisma = new PrismaClient({ accelerateUrl: process.env.DATABASE_URL });


// Use Redis PubSub in production; fallback to in-memory for local dev
let pubsub;
if (process.env.REDIS_HOST) {
const options = { host: process.env.REDIS_HOST, port: process.env.REDIS_PORT };
pubsub = new RedisPubSub({ publisher: new Redis(options), subscriber: new Redis(options) });
} else {
pubsub = new PubSub();
}


const __dirname = path.dirname(new URL(import.meta.url).pathname);
const typeDefs = fs.readFileSync(path.join(__dirname, 'schema.graphql'), 'utf8');
import resolvers from './resolvers/index.js';


const schema = makeExecutableSchema({ typeDefs, resolvers });


const yoga = createYoga({
schema,
context: async ({ request, socket }) => {
// get token from headers or connectionParams
let token = null;
if (request) {
const h = request.headers.get('authorization') || '';
token = h.replace('Bearer ', '');
}
// For subscriptions, graphql-ws passes `socket` context; implement below if needed.


let user = null;
if (token) {
try {
user = jwt.verify(token, process.env.JWT_SECRET);
} catch (e) {
console.warn('Invalid token');
}
}


return { prisma, pubsub, user };
}
});


const server = createServer(yoga);
const port = process.env.PORT || 4000;
server.listen(port, () => {
console.log(`🚀 Server ready at http://localhost:${port}/graphql`);
});