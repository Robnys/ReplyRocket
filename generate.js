// Vercel Serverless Function - Genera emails fríos con Groq (gratis)
export default async function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') return res.status(200).end();

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Método no permitido' });
    }

    const GROQ_API_KEY = process.env.GROQ_API_KEY;
    if (!GROQ_API_KEY) {
        return res.status(500).json({ error: 'Configura GROQ_API_KEY en Vercel. Gratis en console.groq.com' });
    }

    const { producto, cliente, problema, tono } = req.body || {};
    if (!producto || !cliente) {
        return res.status(400).json({ error: 'Faltan producto y cliente' });
    }

    const tonoText = {
        profesional: 'Professional and direct',
        cercano: 'Friendly and conversational',
        breve: 'Very short, 3-4 lines only'
    }[tono] || 'Professional and direct';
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

    try {
        const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${GROQ_API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: 'llama-3.1-8b-instant',
                messages: [{ role: 'user', content: prompt }],
                temperature: 0.8,
                max_tokens: 4000
            })
        });

        const data = await groqRes.json();
        if (data.error) {
            return res.status(500).json({ error: data.error.message || 'Error de Groq' });
        }

        const text = data.choices?.[0]?.message?.content || '';
        let emails = text.split('###NEXT###').map(e => e.trim().replace(/^(Email \d+[:.]?|^\d+[.)]\s*)/, '')).filter(e => e.length > 60);
        if (emails.length < 3) emails = text.split(/\n\n+/).map(e => e.trim()).filter(e => e.length > 60);
        if (emails.length === 0) emails = [text];

        return res.status(200).json({ emails: emails.slice(0, 10) });
    } catch (err) {
        return res.status(500).json({ error: err.message || 'Error al conectar con la IA' });
    }
}
