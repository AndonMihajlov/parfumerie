const express = require('express');
const router  = express.Router();
const pool    = require('../db');
const { requireAdmin } = require('../middleware/auth');

const PERFUME_SELECT = `
  SELECT p.*,
    COALESCE(ROUND(AVG(r.rating)::numeric, 1), p.rating) AS avg_rating,
    COUNT(r.id)::int AS review_count
  FROM perfumes p
  LEFT JOIN reviews r ON r.perfume_id = p.id
`;

router.get('/', async (_req, res) => {
  try {
    const result = await pool.query(
      PERFUME_SELECT + ' GROUP BY p.id ORDER BY p.created_at DESC'
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch perfumes' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query(
      PERFUME_SELECT + ' WHERE p.id=$1 GROUP BY p.id',
      [req.params.id]
    );
    if (!result.rows.length) return res.status(404).json({ error: 'Perfume not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch perfume' });
  }
});

router.post('/', requireAdmin, async (req, res) => {
  const {
    name, brand, price, category, description, image_url,
    in_stock, rating, volume_ml, fragrance_notes,
    is_on_sale, original_price, scent_family,
  } = req.body;
  if (!name || !brand || !price || !category)
    return res.status(400).json({ error: 'name, brand, price, and category are required' });
  try {
    const result = await pool.query(
      `INSERT INTO perfumes
         (name,brand,price,category,description,image_url,in_stock,rating,volume_ml,
          fragrance_notes,is_on_sale,original_price,scent_family)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) RETURNING *`,
      [name, brand, price, category, description || null, image_url || null,
       in_stock !== false, rating || 4.5, volume_ml || 100, fragrance_notes || null,
       is_on_sale || false, original_price || null, scent_family || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create perfume' });
  }
});

router.put('/:id', requireAdmin, async (req, res) => {
  const { id } = req.params;
  const {
    name, brand, price, category, description, image_url,
    in_stock, rating, volume_ml, fragrance_notes,
    is_on_sale, original_price, scent_family,
  } = req.body;
  if (!name || !brand || !price || !category)
    return res.status(400).json({ error: 'name, brand, price, and category are required' });
  try {
    const result = await pool.query(
      `UPDATE perfumes SET
         name=$1,brand=$2,price=$3,category=$4,description=$5,image_url=$6,
         in_stock=$7,rating=$8,volume_ml=$9,fragrance_notes=$10,
         is_on_sale=$11,original_price=$12,scent_family=$13
       WHERE id=$14 RETURNING *`,
      [name, brand, price, category, description || null, image_url || null,
       in_stock !== false, rating || 4.5, volume_ml || 100, fragrance_notes || null,
       is_on_sale || false, original_price || null, scent_family || null, id]
    );
    if (!result.rows.length) return res.status(404).json({ error: 'Perfume not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update perfume' });
  }
});

router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM perfumes WHERE id=$1 RETURNING *', [req.params.id]);
    if (!result.rows.length) return res.status(404).json({ error: 'Perfume not found' });
    res.json({ message: 'Perfume deleted', perfume: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete perfume' });
  }
});

module.exports = router;
