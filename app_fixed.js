const express = require('express');
const bodyParser = require('body-parser');
const app = express();

const SECRET_KEY = process.env.SECRET_KEY || 'no-secret-set';

app.use(bodyParser.json()); 

app.get('/', (req, res) => {
    res.send('Demo server (fixed)');
});

app.post('/load', (req, res) => {
    const data = req.body;
    if (!data) {
        return res.status(400).json({ error: 'invalid json' });
    }
    res.json({ loaded: data });
});

app.use((err, req, res, next) => {
    console.error(err && err.stack ? err.stack : err);
    res.status(500).send('Произошла ошибка, обратитесь к администратору');
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Fixed demo running on http://localhost:${port}`);
});