CREATE DATABASE IF NOT EXISTS tasks_db;
USE tasks_db;

CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    completed TINYINT(1) DEFAULT 0,
    due_date DATE
);