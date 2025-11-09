// schema.js

const {
    GraphQLSchema,
    GraphQLObjectType,
    GraphQLString,
    GraphQLList,
    GraphQLInt,
    GraphQLNonNull,
} = require('graphql');

// --- In a real system, this data would come from a PostgreSQL service layer ---
const MOCK_USERS = [
    { id: 101, fullName: 'Alice Johnson', role: 'Developer' },
    { id: 102, fullName: 'Bob Smith', role: 'Architect' },
    { id: 103, fullName: 'Charlie Brown', role: 'DevOps Engineer' },
];

// Define the User Object Type
const UserType = new GraphQLObjectType({
    name: 'User',
    description: 'Represents a user in our system',
    fields: () => ({
        id: { type: GraphQLNonNull(GraphQLInt) },
        fullName: { type: GraphQLNonNull(GraphQLString) },
        role: { type: GraphQLString }, // TODO: Make this an Enum later
    })
});

// Define the Root Query endpoints
const RootQueryType = new GraphQLObjectType({
    name: 'Query',
    description: 'Root Query definitions',
    fields: () => ({
        user: {
            type: UserType,
            description: 'Get a single user by their ID',
            args: {
                id: { type: GraphQLInt }
            },
            // Pragmatic resolve function
            resolve: (parent, args) => MOCK_USERS.find(u => u.id === args.id)
        },
        users: {
            type: new GraphQLList(UserType),
            description: 'List of all active users',
            resolve: () => MOCK_USERS
        }
    })
});

module.exports = new GraphQLSchema({
    query: RootQueryType
});
