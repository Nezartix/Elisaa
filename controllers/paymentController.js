const pool = require('../database');

// CREATE
exports.makePayment = async (req, res) => {
  const { ticket_id, amount } = req.body;
  try {
    const conn = await pool.getConnection();
    await conn.query(
      'INSERT INTO Payment (ticket_id, amount, status) VALUES (?, ?, ?)',
      [ticket_id, amount, 'PAID']
    );
    conn.release();
    res.send('Payment successful');
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// READ
exports.getPayments = async (req, res) => {
  try {
    const conn = await pool.getConnection();
    const rows = await conn.query('SELECT * FROM Payment');
    conn.release();
    res.json(rows);
  } catch (err) {
    res.status(500).send(err.message);
  }
};