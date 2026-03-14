// Servidor local para desarrollo - ejecuta: node server.js o doble clic en start.bat
const http = require('http');
const fs = require('fs');
const path = require('path');

// Cargar .env si existe
try {
    const envPath = path.join(__dirname, '.env');
    if (fs.existsSync(envPath)) {
        const env = fs.readFileSync(envPath, 'utf8');
        env.split('\n').forEach(line => {
            const [key, ...vals] = line.split('=');
            if (key && vals.length) process.env[key.trim()] = vals.join('=').trim().replace(/\r/g, '');
        });
    }
} catch (e) {}

const GROQ_API_KEY = process.env.GROQ_API_KEY || '';

async function generateEmails(body) {
    const { producto, cliente, problema, tono } = body;
    const tonoText = { profesional: 'Professional and direct', cercano: 'Friendly and conversational', breve: 'Very short, 3-4 lines only' }[tono] || 'Professional and direct';
    const problemaText = problema ? ` Problem they have: ${problema}.` : '';
    const prompt = `You are an expert in B2B cold emails. Write exactly 10 different cold emails.

PRODUCT/SERVICE: ${producto}
TARGET CUSTOMER: ${cliente}${problemaText}
TONE: ${tonoText}

RULES:
- Each email must be 80-150 words, complete and ready to send
- Write ONLY the email body, no subject line
- Between each email write exactly: ###NEXT###
- No generic openings like "I hope this finds you well"
- Include a clear call to action
- Each email must be genuinely different (different angle or hook)`;

    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${GROQ_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: 'llama-3.1-8b-instant', messages: [{ role: 'user', content: prompt }], temperature: 0.8, max_tokens: 4000 })
    });
    const data = await res.json();
    if (data.error) throw new Error(data.error.message);
    const text = data.choices?.[0]?.message?.content || '';
    let emails = text.split('###NEXT###').map(e => e.trim().replace(/^(Email \d+[:.]?|^\d+[.)]\s*)/, '')).filter(e => e.length > 60);
    if (emails.length < 3) emails = text.split(/\n\n+/).map(e => e.trim()).filter(e => e.length > 60);
    if (emails.length === 0) emails = [text];
    return { emails: emails.slice(0, 10) };
}

const mimes = { '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript', '.ico': 'image/x-icon', '.json': 'application/json' };

const server = http.createServer(async (req, res) => {
    if (req.method === 'POST' && req.url === '/api/generate') {
        let body = '';
        for await (const chunk of req) body += chunk;
        try {
            const result = await generateEmails(JSON.parse(body || '{}'));
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(result));
        } catch (e) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: e.message }));
        }
        return;
    }
    const file = req.url === '/' ? '/index.html' : req.url;
    const filePath = path.join(__dirname, file.split('?')[0]);
    if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
        res.writeHead(404);
        res.end('404');
        return;
    }
    res.writeHead(200, { 'Content-Type': mimes[path.extname(filePath)] || 'text/plain' });
    res.end(fs.readFileSync(filePath));
});

const port = process.env.PORT || 3000;
server.listen(port, () => {
    console.log(`ReplyRocket listo en http://localhost:${port}`);
    if (!GROQ_API_KEY) console.log('Aviso: configura GROQ_API_KEY en .env para la IA');
});
