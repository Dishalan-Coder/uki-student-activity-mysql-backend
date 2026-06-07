const { pool } = require('../config/db');

const joinedColumns = `s.id, s.student_id AS studentId, u.name AS studentName, s.task_id AS taskId, t.task_id AS taskCode, t.title AS taskTitle, s.course_id AS courseId, c.course_id AS courseCode, c.course_name AS courseName, s.submission_text AS submissionText, s.submission_link AS submissionLink, s.submitted_date AS submittedDate, s.marks, s.feedback, s.result_status AS resultStatus, s.created_at AS createdAt, s.updated_at AS updatedAt`;

class TaskSubmission {
  static async create(data) {
    const [result] = await pool.query(
      `INSERT INTO task_submissions (student_id, task_id, course_id, submission_text, submission_link, result_status)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [data.studentId, data.taskId, data.courseId, data.submissionText || null, data.submissionLink || null, 'Submitted']
    );
    return this.findById(result.insertId);
  }

  static async findAll() {
    const [rows] = await pool.query(`SELECT ${joinedColumns} FROM task_submissions s JOIN users u ON s.student_id = u.id JOIN tasks t ON s.task_id = t.id JOIN courses c ON s.course_id = c.id ORDER BY s.created_at DESC`);
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query(`SELECT ${joinedColumns} FROM task_submissions s JOIN users u ON s.student_id = u.id JOIN tasks t ON s.task_id = t.id JOIN courses c ON s.course_id = c.id WHERE s.id = ?`, [id]);
    return rows[0];
  }

  static async findByStudent(studentId) {
    const [rows] = await pool.query(`SELECT ${joinedColumns} FROM task_submissions s JOIN users u ON s.student_id = u.id JOIN tasks t ON s.task_id = t.id JOIN courses c ON s.course_id = c.id WHERE s.student_id = ? ORDER BY s.created_at DESC`, [studentId]);
    return rows;
  }

  static async findByTask(taskId) {
    const [rows] = await pool.query(`SELECT ${joinedColumns} FROM task_submissions s JOIN users u ON s.student_id = u.id JOIN tasks t ON s.task_id = t.id JOIN courses c ON s.course_id = c.id WHERE s.task_id = ? ORDER BY s.created_at DESC`, [taskId]);
    return rows;
  }

  static async updateReview(id, data) {
    await pool.query(
      `UPDATE task_submissions SET marks=?, feedback=?, result_status=? WHERE id=?`,
      [data.marks ?? null, data.feedback || null, data.resultStatus || 'Reviewed', id]
    );
    return this.findById(id);
  }

  static async remove(id) {
    const [result] = await pool.query('DELETE FROM task_submissions WHERE id = ?', [id]);
    return result.affectedRows;
  }
}

module.exports = TaskSubmission;
