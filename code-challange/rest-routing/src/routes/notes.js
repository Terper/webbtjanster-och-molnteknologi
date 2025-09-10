const express = require('express')
const router = express.Router()

router.get('/', (req, res) => {
    console.log('Fetching all notes');
    res.status(200).json({ message: 'Fetched all notes' });
});

router.post('/', (req, res) => {
    const { body } = req;
    console.log('Creating note:', body);
    res.status(200).json({ message: 'Note created', note: body });
});

router.delete('/:id', (req, res) => {
    const { id } = req.params;
    console.log(`Deleting note with id: ${id}`);
    res.status(200).json({ message: `Note with id ${id} deleted` });
});

router.patch('/:id', (req, res) => {
    const { id } = req.params;
    const { body } = req;
    console.log(`Updating note with id: ${id}`, body);
    res.status(200).json({ message: `Note with id ${id} updated`, updatedFields: body });
});

module.exports = router;