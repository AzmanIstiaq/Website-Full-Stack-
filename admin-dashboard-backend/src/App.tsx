import React from "react";
import {
  ApolloClient,
  InMemoryCache,
  ApolloProvider,
} from "@apollo/client";
import ApplicationFilter from "./components/ApplicationFilter";

const client = new ApolloClient({
  uri: "http://localhost:4000/graphql", // Make sure your backend is running
  cache: new InMemoryCache(),
});

function App() {
  return (
    <ApolloProvider client={client}>
      <div style={{ padding: "2rem" }}>
        <h1>Admin Application Dashboard</h1>
        <ApplicationFilter />
      </div>
    </ApolloProvider>
  );
}

export default App;
