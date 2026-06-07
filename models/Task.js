const { pool } = require('../config/db');

const joinedColumns = `t.id, t.task_id AS taskId, t.course_id AS courseId, c.course_id AS courseCode, c.course_name AS courseName, t.title, t.description, t.due_date AS dueDate, t.priority, t.status, t.created_at AS createdAt, t.updated_at AS updatedAt`;

class Task {
  static async create(data) {
    const [result] = await pool.query(
      `INSERT INTO tasks (task_id, course_id, title, description, due_date, priority, status) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [data.taskId, data.courseId, data.title, data.description, data.dueDate, data.priority || 'medium', data.status || 'active']
    );
    return this.findById(result.insertId);
  }

  static async findAll() {
    const [rows] = await pool.query(`SELECT ${joinedColumns} FROM tasks t JOIN courses c ON t.course_id = c.id ORDER BY t.created_at DESC`);
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query(`SELECT ${joinedColumns} FROM tasks t JOIN courses c ON t.course_id = c.id WHERE t.id = ?`, [id]);
    return rows[0];
  }

  static async findByCourse(courseId) {
    const [rows] = await pool.query(`SELECT ${joinedColumns} FROM tasks t JOIN courses c ON t.course_id = c.id WHERE t.course_id = ? ORDER BY t.created_at DESC`, [courseId]);
    return rows;
  }

  static async findForStudent(studentId) {
    const [rows] = await pool.query(
      `SELECT DISTINCT ${joinedColumns}
       FROM tasks t
       JOIN courses c ON t.course_id = c.id
       JOIN enrollments e ON e.course_id = t.course_id
       WHERE e.student_id = ? AND e.status = 'active' AND t.status = 'active'
       ORDER BY t.created_at DESC`,
      [studentId]
    );
    return rows;
  }

  static async update(id, data) {
    await pool.query(
      `UPDATE tasks SET task_id=?, course_id=?, title=?, description=?, due_date=?, priority=?, status=? WHERE id=?`,
      [data.taskId, data.courseId, data.title, data.description, data.dueDate, data.priority || 'medium', data.status || 'active', id]
    );
    return this.findById(id);
  }

  static async remove(id) {
    const [result] = await pool.query('DELETE FROM tasks WHERE id = ?', [id]);
    return result.affectedRows;
  }
}

module.exports = Task;
