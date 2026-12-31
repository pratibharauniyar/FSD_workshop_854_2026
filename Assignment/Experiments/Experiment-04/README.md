# Experiment 4
Run: `npm run exp4`, then open http://localhost:4000/graphql.

Try these queries in GraphiQL:
```graphql
{
  hello
  students {
    id
    name
    age
  }
}
```
Or:
```graphql
{
  student(id: 2) {
    name
    age
  }
}
```
