import { createServer } from "node:http";

import { createYoga, createSchema } from "graphql-yoga";

import { typeDefs } from "./schema.js";

import { resolvers } from "./resolvers.js";

const yoga = createYoga({
    schema: createSchema({
        typeDefs,
        resolvers
    })
});

const server = createServer(yoga);
const port = Number(process.env.PORT) || 4000;
server.listen(port, () => {
    console.log(
        `GraphQL Server running on ${port}`
    );
});