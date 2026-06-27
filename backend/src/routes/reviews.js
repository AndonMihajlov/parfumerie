const express = require('express');
const router  = express.Router({ mergeParams: true });
const pool    = require('../db');

router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM reviews WHERE perfume_id=$1 ORDER BY created_at DESC',
      [req.params.perfumeId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

router.post('/', async (req, res) => {
  const { reviewer_name, rating, comment } = req.body;
  if (!reviewer_name || !rating || !comment)
    return res.status(400).json({ error: 'reviewer_name, rating, and comment are required' });
  if (rating < 1 || rating > 5)
    return res.status(400).json({ error: 'Rating must be between 1 and 5' });
  try {
    const result = await pool.query(
      `INSERT INTO reviews (perfume_id, reviewer_name, rating, comment)
       VALUES ($1,$2,$3,$4) RETURNING *`,
      [req.params.perfumeId, reviewer_name.trim(), parseInt(rating), comment.trim()]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create review' });
  }
});

module.exports = router;
