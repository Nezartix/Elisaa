const pool = require('../database');

// CREATE
exports.createTicket = async (req, res) => {
  const { passenger_id, bus_id, travel_date } = req.body;
  try {
    const conn = await pool.getConnection();
    await conn.query(
      'INSERT INTO Ticket (passenger_id, bus_id, travel_date) VALUES (?, ?, ?)',
      [passenger_id, bus_id, travel_date]
    );
    conn.release();
    res.send('Ticket issued');
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// READ
exports.getTickets = async (req, res) => {
  try {
    const conn = await pool.getConnection();
    const rows = await conn.query('SELECT * FROM Ticket');
    conn.release();
    res.json(rows);
  } catch (err) {
    res.status(500).send(err.message);
  }
};