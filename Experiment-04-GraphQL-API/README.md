# Experiment 4: Building a Basic GraphQL API

## Aim
To set up a basic GraphQL API using `express`, `graphql`, and `express-graphql`, define a `Student` schema with resolvers, and execute queries using GraphiQL.

## Objectives
- Understand GraphQL schema, object type, query, and resolver.
- Create a `/graphql` endpoint integrated with Express.js.
- Execute GraphQL queries and inspect the returned JSON response.

## Files
- `server.js` — Express server with GraphQL schema, sample student records, resolvers, and GraphiQL enabled.
- `package.json` — ES module project manifest with `express`, `graphql`, and `express-graphql` dependencies.
- `package-lock.json` — Locked dependency versions.

> **Note:** `graphql` is pinned to `^15.8.0` for full peer-dependency compatibility with `express-graphql@0.12.0` and `express@4`.

## Steps to Run
```bash
cd Experiment-04-GraphQL-API
npm install
npm start
```
Open `http://localhost:4000/graphql` in a browser to access the GraphiQL interface.

## Sample Queries
**Fetch all students:**
```graphql
query {
  students {
    id
    name
    age
    branch
  }
}
```
**Expected Response:**
```json
{
  "data": {
    "students": [
      { "id": "1", "name": "Aarav", "age": 20, "branch": "CSE" },
      { "id": "2", "name": "Diya", "age": 21, "branch": "IT" }
    ]
  }
}
```

**Fetch a single student by ID:**
```graphql
query {
  student(id: "1") {
    name
    branch
  }
}
```
**Expected Response:**
```json
{
  "data": {
    "student": { "name": "Aarav", "branch": "CSE" }
  }
}
```

## Result
Successfully built and tested a GraphQL API integrated with Express.js that returns only the fields requested in each query.

## Screenshot
Save the GraphiQL query and JSON response screenshot as `../output/Experiment-04.png`.
