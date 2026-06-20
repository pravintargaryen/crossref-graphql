export const typeDefs = /* GraphQL */ `
  type Query {
    works(
      query: String!
      rows: Int
      cursor: String
    ): WorkConnection
  }

  type WorkConnection {
    totalResults: Int
    nextCursor: String
    items: [Work]
  }

  type Work {
    DOI: String
    title: [String]
    publisher: String
    type: String
  }

  type Query {
  work(doi: String!): Work
}
`;