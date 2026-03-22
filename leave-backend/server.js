const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const users = [
  { id: 1, email: "employee@company.com", password: "123456", role: "EMPLOYEE" },
  { id: 2, email: "manager@company.com", password: "123456", role: "MANAGER" },
  { id: 3, email: "admin@company.com", password: "123456", role: "ADMIN" },
];

let leaves = [];
let leaveId = 1;

let audits = [];
let auditId = 1;

function log(actor, role, action, target) {
  audits.push({
    id: auditId++,
    actor,
    role,
    action,
    target,
    timestamp: new Date().toISOString(),
  });
}


// ---------------- LOGIN ----------------
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  res.json({
    token: "mock-token",
    user: { id: user.id, email: user.email, role: user.role, name: user.name }
  });
});

// ---------------- APPLY LEAVE ----------------
app.post("/api/leave/apply", (req, res) => {
  const { userId, from, to, reason } = req.body;

  const leave = {
    id: leaveId++,
    userId,
    from,
    to,
    reason,
    status: "PENDING",
  };

  leaves.push(leave);
  res.status(201).json(leave);
});

// ---------------- EMPLOYEE LEAVES ----------------
app.get("/api/leaves/my/:userId", (req, res) => {
  const data = leaves.filter(l => l.userId == req.params.userId);
  res.json(data);
});

// ---------------- MANAGER VIEW ----------------
app.get("/api/leaves/pending", (req, res) => {
  const data = leaves
    .filter(l => l.status === "PENDING")
    .map(l => ({
      ...l,
      user: users.find(u => u.id === l.userId),
    }));

  res.json(data);
});

// ---------------- APPROVE / REJECT ----------------
app.patch("/api/leaves/:id", (req, res) => {
  const leave = leaves.find(l => l.id == req.params.id);
  if (!leave) return res.status(404).json({ message: "Not found" });

  leave.status = req.body.status;
  res.json(leave);
});

// ---------------- CANCEL ----------------
app.delete("/api/leaves/:id", (req, res) => {
  leaves = leaves.filter(l => l.id != req.params.id);
  res.json({ success: true });
});

app.listen(5000, () => console.log("Backend running on port 5000"));
