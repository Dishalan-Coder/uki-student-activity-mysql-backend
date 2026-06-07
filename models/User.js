const { pool } = require('../config/db');

const publicColumns = `id, student_id AS studentId, name, email, phone, address, batch, role, status, created_at AS createdAt, updated_at AS updatedAt`;

class User {
  static async create(data) {
    const [result] = await pool.query(
      `INSERT INTO users (student_id, name, email, password, phone, address, batch, role, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [data.studentId || null, data.name, data.email, data.password, data.phone || null, data.address || null, data.batch || null, data.role || 'student', data.status || 'active']
    );
    return this.findById(result.insertId);
  }

  static async findByEmail(email) {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  }

  static async findById(id) {
    const [rows] = await pool.query(`SELECT ${publicColumns} FROM users WHERE id = ?`, [id]);
    return rows[0];
  }

  static async findAll() {
    const [rows] = await pool.query(`SELECT ${publicColumns} FROM users ORDER BY created_at DESC`);
    return rows;
  }

  static async update(id, data) {
    await pool.query(
      `UPDATE users SET student_id=?, name=?, email=?, phone=?, address=?, batch=?, role=?, status=? WHERE id=?`,
      [data.studentId || null, data.name, data.email, data.phone || null, data.address || null, data.batch || null, data.role || 'student', data.status || 'active', id]
    );
    return this.findById(id);
  }

  static async remove(id) {
    const [result] = await pool.query('DELETE FROM users WHERE id = ?', [id]);
    return result.affectedRows;
  }
}

module.exports = User;
