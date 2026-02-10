const pool = require("../database");

//CREATE

exports.addBus = async(req, res) => {
    const { bus_number, route } = req.body;
    try {
        const conn = await pool.getConnection();
        await conn.query('INSERT INTO Bus (bus_number, route) VALUES (?,?)',[bus_number, route]);
        conn.release();
        res.send('Bus added');
    } catch (err) {
        res.status(500).send(err.message);
    }
};

// READ
exports.getBuses = async (req, res) => {
  try {
    const conn = await pool.getConnection();
    const rows = await conn.query('SELECT * FROM Bus');
    conn.release();
    res.json(rows);
  } catch (err) {
    res.status(500).send(err.message);
  }
};
