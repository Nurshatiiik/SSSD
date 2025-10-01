const express = require('express');
const bodyParser = require('body-parser');
const app = express();

const SECRET_KEY = "supersecret_js_key";

app.use(bodyParser.text({ type: '*/*' })); 

app.get('/', (req, res) => {
    res.send('Demo server (vulnerable)');
});

app.post('/load', (req, res) => {
    const raw = req.body || '';
    try {
        const obj = eval('(' + raw + ')'); 
        res.json({ loaded: obj });
    } catch (e) {
        throw e; 
    }
});

app.get('/boom', (req, res) => {
    throw new Error('Intentional crash for demo');
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Vulnerable demo running on http://localhost:${port}`);
    console.log('Note: run with NODE_ENV=development to see stack traces (default)');
});