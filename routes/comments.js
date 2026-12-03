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


const MAX_NAME = 50;
const MAX_MESSAGE = 500;

function escapeHtml(text) {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

router.post('/', function (req, res) {
    const body = req.body || {};
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!name || !message) {
        return res.status(400).json({ error: 'Please enter both your name and a comment.' });
    }
    if (name.length > MAX_NAME) {
        return res.status(400).json({ error: `Name must be ${MAX_NAME} characters or fewer.` });
    }
    if (message.length > MAX_MESSAGE) {
        return res.status(400).json({ error: `Comments must be ${MAX_MESSAGE} characters or fewer.` });
    }

    const safeName = escapeHtml(name);
    const safeMessage = escapeHtml(message);
    const fError = { error: 'We could not save your comment right now. Please try again.' };

    try {
        req.db.query(
            'INSERT INTO comments (name, message) VALUES (?, ?);',
            [safeName, safeMessage],
            (err, result) => {
                if (err) {
                    console.error('Error saving comment:', err);
                    return res.status(500).json(fError);
                }
                res.status(201).json({ id: result.insertId });
            }
        );
    } catch (error) {
        console.error('Comments POST failed:', error);
        res.status(500).json(fError);
    }
});


module.exports = router;