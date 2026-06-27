const express = require('express');
const router  = express.Router();
const pool    = require('../db');
const { requireAdmin } = require('../middleware/auth');

// GET /api/admin/stats
router.get('/stats', requireAdmin, async (_req, res) => {
  try {
    const [
      perfumesRes, usersRes, reviewsRes,
      saleRes, outOfStockRes, topBrandsRes,
      lastPerfumesRes, recentReviewsRes,
    ] = await Promise.all([
      pool.query("SELECT COUNT(*)::int AS total FROM perfumes"),
      pool.query("SELECT COUNT(*)::int AS total FROM users WHERE role='customer'"),
      pool.query("SELECT COUNT(*)::int AS total FROM reviews"),
      pool.query("SELECT COUNT(*)::int AS total FROM perfumes WHERE is_on_sale=true"),
      pool.query("SELECT COUNT(*)::int AS total FROM perfumes WHERE in_stock=false"),
      pool.query("SELECT brand, COUNT(*)::int AS count FROM perfumes GROUP BY brand ORDER BY count DESC LIMIT 5"),
      pool.query("SELECT id, name, brand, price, in_stock, created_at FROM perfumes ORDER BY created_at DESC LIMIT 10"),
      pool.query(`
        SELECT r.id, r.reviewer_name, r.rating, r.comment, r.created_at, p.name AS perfume_name
        FROM reviews r
        JOIN perfumes p ON p.id = r.perfume_id
        ORDER BY r.created_at DESC
        LIMIT 5
      `),
    ]);

    res.json({
      totalPerfumes:  perfumesRes.rows[0].total,
      totalCustomers: usersRes.rows[0].total,
      totalReviews:   reviewsRes.rows[0].total,
      onSale:         saleRes.rows[0].total,
      outOfStock:     outOfStockRes.rows[0].total,
      topBrands:      topBrandsRes.rows,
      lastPerfumes:   lastPerfumesRes.rows,
      recentReviews:  recentReviewsRes.rows,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

module.exports = router;
