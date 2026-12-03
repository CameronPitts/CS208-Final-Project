const express = require('express');
const router = express.Router();

const PAGE_SIZE = 10;

router.get('/', function (req, res) {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const offset = (page - 1) * PAGE_SIZE;
    const fError = { error: 'We could not load comments right now. Please try again.' };

    try {
        req.db.query('SELECT COUNT(*) AS total FROM comments;', (err, countRows) => {
            if (err) {
                console.error('Error counting comments:', err);
                return res.status(500).json(fError);
            }
            const total = countRows[0].total;
            const totalPages = Math.max(Math.ceil(total / PAGE_SIZE), 1);

            req.db.query(
                'SELECT id, name, message, created_at FROM comments ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?;',
                [PAGE_SIZE, offset],
                (err, rows) => {
                    if (err) {
                        console.error('Error fetching comments:', err);
                        return res.status(500).json(fError);
                    }
                    res.json({ comments: rows, page, totalPages, total });
                }
            );
        });
    } catch (error) {
        console.error('Comments GET failed:', error);
        res.status(500).json(fError);
    }
});

module.exports = router;