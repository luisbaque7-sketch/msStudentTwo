const express = require("express");
const app = express();

// Middleware for parsing JSON.
app.use(express.json());

let users = [
     { id: 1, Name: "John Doe" , email: "john@example.com" },
     { id: 2, Name: "Jane Smith" , email: "jane@example.com" }
];

app.get("/", (req, res) => {
  res.json("welcome app");
});

// GET - retrieve all users
app.get("/api/users" , (req, res) => {
  res.json(users);
});


// POST - create a new user 
app.post("/api/users" , (req, res) => {
  const newUser = {
    id: users.lenght + 1,
    name: req.body.name,
    email: req.body.email
};
users.push(newUser);
res.status(201).json(newUser);
});


app.listen(8080, () => {
  console.log("REST API server running on port 8080");
});