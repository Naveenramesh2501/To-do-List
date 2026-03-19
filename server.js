const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const path = require("path");

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // ✅ better than body-parser
app.use(express.static(path.join(__dirname, "public")));

// MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "naveen",
  database: "task_manager"
});

db.connect((err) => {
  if (err) {
    console.log("DB Error:", err);
  } else {
    console.log("MySQL Connected ✅");
  }
});

// ✅ GET all tasks
app.get("/tasks", (req, res) => {
  db.query("SELECT * FROM tasks", (err, result) => {
    if (err) {
      console.log(err);
      res.send(err);
    } else {
      res.json(result);
    }
  });
});

// ✅ ADD task (FIXED)
app.post("/tasks", (req, res) => {

  const task = req.body;

  console.log("Received Task:", task); // 🔍 DEBUG

  const sql = `
    INSERT INTO tasks 
    (id, title, description, priority, dueDate, status, created)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [
    task.id,
    task.title,
    task.description,
    task.priority,
    task.dueDate,
    task.status,
    task.created
  ], (err, result) => {
    if (err) {
      console.log(err);
      res.send(err);
    } else {
      res.send("Task Added ✅");
    }
  });

});

// ✅ UPDATE task
app.put("/tasks/:id", (req, res) => {
  const id = req.params.id;

  db.query(
    "UPDATE tasks SET status = 'Completed' WHERE id = ?",
    [id],
    (err, result) => {
      if (err) {
        console.log(err);
        res.send(err);
      } else {
        res.send("Task Updated ✅");
      }
    }
  );
});

// ✅ DELETE task
app.delete("/tasks/:id", (req, res) => {
  const id = req.params.id;

  db.query(
    "DELETE FROM tasks WHERE id = ?",
    [id],
    (err, result) => {
      if (err) {
        console.log(err);
        res.send(err);
      } else {
        res.send("Task Deleted ✅");
      }
    }
  );
});

// ✅ TEST API (very useful)
app.get("/test", (req, res) => {
  db.query("SELECT 1", (err, result) => {
    if (err) {
      res.send("Database NOT working ❌");
    } else {
      res.send("Database working ✅");
    }
  });
});

// Server
app.listen(3000, () => {
  console.log("Server running on port 3000 🚀");
});