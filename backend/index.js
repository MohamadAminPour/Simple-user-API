const express = require("express");
const app = express();
app.use(express.json({ extended: false }));

const db = {
  users: [{ id: 1, name: "mmd" }],
};

app.get("/api/users", (req, res) => {
  res.send(db);
});

app.post("/api/users/add", (req, res) => {
  let newUser = {
    id: crypto.randomUUID(),
    name: req.body.name,
  };
  db.users.push(newUser);
  res.send(`user ${JSON.stringify(newUser)} added !`);
});

app.listen(5500, () => console.log("listen to port 5500"));
