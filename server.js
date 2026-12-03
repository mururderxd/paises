// CRUD de la tabla "paises" de la base Paises_7B
// Node.js + Express + MySQL (mysql2)

const express = require('express');
const mysql = require('mysql2/promise');
const path = require('path');

const app = express();
const PORT = 3000;

// Conexión a MySQL (usuario creado en paises_7b.sql)
const pool = mysql.createPool({
  socketPath: '/var/run/mysqld/mysqld.sock',
  user: 'paises_user',
  password: 'paises123',
  database: 'Paises_7B',
});

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// READ: listar todos los países
app.get('/api/paises', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM paises ORDER BY pais_id');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ: un país por id
app.get('/api/paises/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM paises WHERE pais_id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'País no encontrado' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE: agregar un país
app.post('/api/paises', async (req, res) => {
  const descripcion = (req.body.pais_descripcion || '').trim();
  if (!descripcion) return res.status(400).json({ error: 'La descripción es obligatoria' });
  try {
    const [result] = await pool.query('INSERT INTO paises (pais_descripcion) VALUES (?)', [descripcion]);
    res.status(201).json({ pais_id: result.insertId, pais_descripcion: descripcion });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE: modificar un país
app.put('/api/paises/:id', async (req, res) => {
  const descripcion = (req.body.pais_descripcion || '').trim();
  if (!descripcion) return res.status(400).json({ error: 'La descripción es obligatoria' });
  try {
    const [result] = await pool.query(
      'UPDATE paises SET pais_descripcion = ? WHERE pais_id = ?',
      [descripcion, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'País no encontrado' });
    res.json({ pais_id: Number(req.params.id), pais_descripcion: descripcion });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE: eliminar un país
app.delete('/api/paises/:id', async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM paises WHERE pais_id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'País no encontrado' });
    res.json({ mensaje: 'País eliminado' });
  } catch (err) {
    // Si el país tiene provincias cargadas, la clave foránea no deja borrarlo
    if (err.code === 'ER_ROW_IS_REFERENCED_2') {
      return res.status(409).json({ error: 'No se puede eliminar: el país tiene provincias cargadas' });
    }
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
