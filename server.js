// server.js

const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const schema = require('./schema'); // Use relative path

const app = express();
// NOTE: In production, this would be set via process.env.PORT
const PORT = process.env.PORT || 4000; 

// Setup the GraphQL Endpoint
app.use('/graphql', graphqlHTTP({
    schema: schema,
    // Enable GraphiQL UI for testing the API in browser
    graphiql: true 
}));

// Simple check for server health
app.get('/', (req, res) => {
    res.status(200).send('API Gateway is operational. Hit /graphql to explore the data.');
});

// Initialize server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`GraphiQL Explorer at http://localhost:${PORT}/graphql`);
});
