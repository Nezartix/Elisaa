const pool = require('../database');

exports.addPassenger = async (req, res) => {
  const { name, phone } = req.body;

  if (!name || !phone) {
    return res.status(400).send('Missing data');
  }

  try {
    const conn = await pool.getConnection();
    await conn.query(
      'INSERT INTO Passenger (name, phone) VALUES (?, ?)',
      [name, phone]
    );
    conn.release();
    res.status(201).send('Passenger added successfully');
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.getPassengers = async (req, res) => {
  try {
    const conn = await pool.getConnection();
    const rows = await conn.query('SELECT * FROM Passenger');
    conn.release();
    res.json(rows);
  } catch (err) {
    res.status(500).send(err.message);
  }
};
