const { pool } = require('../config/db');

const joinedColumns = `e.id, e.student_id AS studentId, u.name AS studentName, u.email AS studentEmail, e.course_id AS courseId, c.course_id AS courseCode, c.course_name AS courseName, e.enrollment_date AS enrollmentDate, e.status, e.created_at AS createdAt, e.updated_at AS updatedAt`;

class Enrollment {
  static async create(data) {
    const [result] = await pool.query(
      `INSERT INTO enrollments (student_id, course_id, enrollment_date, status) VALUES (?, ?, COALESCE(?, CURRENT_DATE), ?)`,
      [data.studentId, data.courseId, data.enrollmentDate || null, data.status || 'active']
    );
    return this.findById(result.insertId);
  }

  static async findAll() {
    const [rows] = await pool.query(`SELECT ${joinedColumns} FROM enrollments e JOIN users u ON e.student_id = u.id JOIN courses c ON e.course_id = c.id ORDER BY e.created_at DESC`);
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query(`SELECT ${joinedColumns} FROM enrollments e JOIN users u ON e.student_id = u.id JOIN courses c ON e.course_id = c.id WHERE e.id = ?`, [id]);
    return rows[0];
  }

  static async findByStudent(studentId) {
    const [rows] = await pool.query(`SELECT ${joinedColumns} FROM enrollments e JOIN users u ON e.student_id = u.id JOIN courses c ON e.course_id = c.id WHERE e.student_id = ? ORDER BY e.created_at DESC`, [studentId]);
    return rows;
  }

  static async findByCourse(courseId) {
    const [rows] = await pool.query(`SELECT ${joinedColumns} FROM enrollments e JOIN users u ON e.student_id = u.id JOIN courses c ON e.course_id = c.id WHERE e.course_id = ? ORDER BY e.created_at DESC`, [courseId]);
    return rows;
  }

  static async update(id, data) {
    await pool.query(`UPDATE enrollments SET student_id=?, course_id=?, enrollment_date=?, status=? WHERE id=?`, [data.studentId, data.courseId, data.enrollmentDate, data.status || 'active', id]);
    return this.findById(id);
  }

  static async remove(id) {
    const [result] = await pool.query('DELETE FROM enrollments WHERE id = ?', [id]);
    return result.affectedRows;
  }
}

module.exports = Enrollment;
