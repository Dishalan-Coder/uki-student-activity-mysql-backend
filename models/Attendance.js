const { pool } = require('../config/db');

const joinedColumns = `a.id, a.student_id AS studentId, u.name AS studentName, a.course_id AS courseId, c.course_id AS courseCode, c.course_name AS courseName, a.date, a.status, a.remarks, a.created_at AS createdAt, a.updated_at AS updatedAt`;

class Attendance {
  static async create(data) {
    const [result] = await pool.query(
      `INSERT INTO attendance (student_id, course_id, date, status, remarks) VALUES (?, ?, ?, ?, ?)`,
      [data.studentId, data.courseId, data.date, data.status, data.remarks || null]
    );
    return this.findById(result.insertId);
  }

  static async findAll() {
    const [rows] = await pool.query(`SELECT ${joinedColumns} FROM attendance a JOIN users u ON a.student_id = u.id JOIN courses c ON a.course_id = c.id ORDER BY a.date DESC`);
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query(`SELECT ${joinedColumns} FROM attendance a JOIN users u ON a.student_id = u.id JOIN courses c ON a.course_id = c.id WHERE a.id = ?`, [id]);
    return rows[0];
  }

  static async findByStudent(studentId) {
    const [rows] = await pool.query(`SELECT ${joinedColumns} FROM attendance a JOIN users u ON a.student_id = u.id JOIN courses c ON a.course_id = c.id WHERE a.student_id = ? ORDER BY a.date DESC`, [studentId]);
    return rows;
  }

  static async findByCourse(courseId) {
    const [rows] = await pool.query(`SELECT ${joinedColumns} FROM attendance a JOIN users u ON a.student_id = u.id JOIN courses c ON a.course_id = c.id WHERE a.course_id = ? ORDER BY a.date DESC`, [courseId]);
    return rows;
  }

  static async update(id, data) {
    await pool.query(`UPDATE attendance SET student_id=?, course_id=?, date=?, status=?, remarks=? WHERE id=?`, [data.studentId, data.courseId, data.date, data.status, data.remarks || null, id]);
    return this.findById(id);
  }

  static async remove(id) {
    const [result] = await pool.query('DELETE FROM attendance WHERE id = ?', [id]);
    return result.affectedRows;
  }
}

module.exports = Attendance;
