CREATE DATABASE IF NOT EXISTS exam_timer;
USE exam_timer;

CREATE TABLE exams (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    duration_minutes INT NOT NULL,
    subject VARCHAR(100),
    instructions TEXT,
    total_marks INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE exam_sessions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    exam_id INT,
    user_id INT,
    start_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    end_time TIMESTAMP NULL,
    status ENUM('active', 'completed', 'terminated') DEFAULT 'active',
    FOREIGN KEY (exam_id) REFERENCES exams(id)
);

INSERT INTO exams (title, duration_minutes, subject, instructions, total_marks) VALUES
('Mathematics Final Exam', 120, 'Mathematics', 'Answer all questions. Show your working. Calculators allowed.', 100),
('Physics Midterm', 90, 'Physics', 'Multiple choice and problem solving questions.', 75),
('Chemistry Quiz', 60, 'Chemistry', 'Periodic table provided. Show chemical equations.', 50);