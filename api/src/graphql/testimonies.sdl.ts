export const schema = gql`
  input SubmitTestimonyInput {
    message: String!
    name: String
    email: String
    website: String
  }

  type Mutation {
    submitTestimony(input: SubmitTestimonyInput!): Boolean! @skipAuth
  }
`
