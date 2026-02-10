const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Sample exam data with 120-minute Mathematics exam
const exams = [
  {
    id: 1,
    title: "Mathematics Final Exam",
    duration_minutes: 120, // 2 HOURS
    subject: "Mathematics",
    instructions: "Answer all questions. Show your working. Calculators allowed.",
    total_marks: 100
  },
  {
    id: 2,
    title: "Physics Midterm",
    duration_minutes: 90,
    subject: "Physics",
    instructions: "Multiple choice and problem solving questions.",
    total_marks: 75
  },
  {
    id: 3,
    title: "Chemistry Quiz",
    duration_minutes: 60,
    subject: "Chemistry",
    instructions: "Periodic table provided. Show chemical equations.",
    total_marks: 50
  }
];

// Routes
app.get("/api/health", (req, res) => {
  res.json({ 
    status: "OK", 
    message: "Exam Timer Backend is running",
    timestamp: new Date().toISOString(),
    exams_count: exams.length
  });
});

app.get("/api/exams", (req, res) => {
  console.log("GET /api/exams - Returning", exams.length, "exams");
  res.json(exams);
});

app.get("/api/exams/:id", (req, res) => {
  const examId = parseInt(req.params.id);
  const exam = exams.find(e => e.id === examId);
  
  if (!exam) {
    return res.status(404).json({ error: "Exam not found" });
  }
  
  console.log(`GET /api/exams/${examId} - Returning exam:`, exam.title);
  res.json(exam);
});

app.post("/api/sessions", (req, res) => {
  const { exam_id, user_name, user_id } = req.body;
  
  console.log("Starting exam session:", { exam_id, user_name, user_id });
  
  res.json({ 
    session_id: Date.now(),
    exam_id,
    user_name,
    user_id,
    start_time: new Date().toISOString(),
    message: "Exam session started successfully"
  });
});

// Start server
app.listen(PORT, () => {
  console.log("🚀 =========================================");
  console.log("✅ Exam Timer Backend Server Started!");
  console.log(`📡 Running on: http://localhost:${PORT}`);
  console.log("🔗 Available endpoints:");
  console.log(`   • Health Check: http://localhost:${PORT}/api/health`);
  console.log(`   • Get All Exams: http://localhost:${PORT}/api/exams`);
  console.log(`   • Get Exam by ID: http://localhost:${PORT}/api/exams/1`);
  console.log("📊 Sample Exams:");
  exams.forEach(exam => {
    console.log(`   • ${exam.title}: ${exam.duration_minutes} minutes`);
  });
  console.log("🚀 =========================================");
});