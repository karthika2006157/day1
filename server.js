const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
const PORT = 3000;

app.use(express.json());

// MongoDB URL
const uri = "mongodb://127.0.0.1:27017/";
const client = new MongoClient(uri);
let db;

// Connect to MongoDB
async function connectToDB() {
  try {
    await client.connect();
    db = client.db("demoDB");
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error("Failed to connect:", err);
  }
}

app.get("/", (req, res) => {
  res.send("User Management API Working!");
});

// ✔ POST — name & email fixed (as you asked)
app.post("/users", async (req, res) => {
  try {
    const data = {
      name: "Karthika",
      email: "karthika@example.com"
    };

    const result = await db.collection("users").insertOne(data);

    res.status(201).send({
      message: "User created",
      userId: result.insertedId,
      data
    });
  } catch (err) {
    res.status(500).send({
      error: "Failed to create user",
      details: err.message
    });
  }
});

connectToDB().then(() => {
  app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
});

