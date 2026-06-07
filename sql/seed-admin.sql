USE uki_activity_db;

-- Password: Admin@123
INSERT INTO users (student_id, name, email, password, role, status)
VALUES (
  'ADMIN001',
  'System Admin',
  'admin@uki.com',
  '$2a$10$g5uwfO0N5mErd0vw6Yw1q.l9QgQXidmuYfhB2/JD4wXW4egamSH3C',
  'admin',
  'active'
)
ON DUPLICATE KEY UPDATE email = email;
