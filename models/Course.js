const { pool } = require('../config/db');

const columns = `id, course_id AS courseId, course_name AS courseName, duration, instructor_name AS instructorName, description, status, created_at AS createdAt, updated_at AS updatedAt`;

class Course {
  static async create(data) {
    const [result] = await pool.query(
      `INSERT INTO courses (course_id, course_name, duration, instructor_name, description, status)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [data.courseId, data.courseName, data.duration, data.instructorName, data.description || null, data.status || 'active']
    );
    return this.findById(result.insertId);
  }

  static async findAll() {
    const [rows] = await pool.query(`SELECT ${columns} FROM courses ORDER BY created_at DESC`);
    return rows;
  }

  static async findActive() {
    const [rows] = await pool.query(`SELECT ${columns} FROM courses WHERE status = 'active' ORDER BY created_at DESC`);
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query(`SELECT ${columns} FROM courses WHERE id = ?`, [id]);
    return rows[0];
  }

  static async update(id, data) {
    await pool.query(
      `UPDATE courses SET course_id=?, course_name=?, duration=?, instructor_name=?, description=?, status=? WHERE id=?`,
      [data.courseId, data.courseName, data.duration, data.instructorName, data.description || null, data.status || 'active', id]
    );
    return this.findById(id);
  }

  static async remove(id) {
    const [result] = await pool.query('DELETE FROM courses WHERE id = ?', [id]);
    return result.affectedRows;
  }
}

module.exports = Course;
