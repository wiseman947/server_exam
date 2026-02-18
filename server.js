const express = require('express');
const dotenv = require('dotenv');
dotenv.config();

const server = express();
const PORT = process.env.PORT || 3500;


server.use(express.json());


let database = [];


server.get('/', (req, res) => {
  res.send({ Message: "Welcome to the server!" });
});
 
server.get('/users', (req, res) => {
  res.send(database);
});


server.post("/auth/login", (req, res) => {
  const { username, password } = req.body;
    const user = database.find(u => u.username === username && u.password === password);
    if (user) {
      res.send({ message: "Login successful" });
    }
    else {
      res.status(401).send({ message: "Invalid credentials" });
    }
});

server.post("/auth/create", (req, res) => {
  const { username, password } = req.body;  
    if (database.find(u => u.username === username)) {
        res.status(400).send({ message: "Username already exists" });
    }
    else {
        database.push({ username, password });
        res.send({ message: "User created successfully" });
    }
});


server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
