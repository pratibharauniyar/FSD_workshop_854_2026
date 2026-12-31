const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

const app = express();

const schema = buildSchema(`
  type Student {
    id: Int
    name: String
    age: Int
  }

  type Query {
    hello: String
    students: [Student]
    student(id: Int!): Student
  }
`);

const students = [
  { id: 1, name: "Aman", age: 21 },
  { id: 2, name: "Riya", age: 19 },
  { id: 3, name: "Pragya", age: 22 }
];

const root = {
  hello: () => "Hello from GraphQL API!",
  students: () => students,
  student: ({ id }) => students.find((s) => s.id === id)
};

app.use("/graphql", graphqlHTTP({
  schema,
  rootValue: root,
  graphiql: true
}));

app.listen(4000, () => {
  console.log("GraphQL API running at http://localhost:4000/graphql");
});
