const express = require('express');
const multer = require('multer');
const csv = require('csv-parser');
const stream = require('stream');

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/', upload.single('file'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No file provided' });
    }

    const results = [];
    const bufferStream = new stream.PassThrough();
    bufferStream.end(req.file.buffer);

    bufferStream
        .pipe(csv())
        .on('data', (data) => results.push(data))
        .on('end', () => {
            res.status(200).json({
                filename: req.file.originalname,
                totalRows: results.length,
                data: results,
            });
        })
        .on('error', () => {
            res.status(500).json({ error: 'Failed to process CSV data' });
        });
});

module.exports = router;