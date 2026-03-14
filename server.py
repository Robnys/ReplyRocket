# ReplyRocket - Servidor en Python (alternativa si no tienes Node.js)
import http.server
import json
import os
import urllib.request
import ssl

# Cargar API key desde .env
try:
    with open('.env', 'r') as f:
        for line in f:
            if '=' in line and not line.strip().startswith('#'):
                key, val = line.split('=', 1)
                os.environ[key.strip()] = val.strip().replace('\r', '')
except:
    pass

GROQ_KEY = os.environ.get('GROQ_API_KEY', '')

def generate_emails(producto, cliente, problema='', tono='profesional'):
    tono_text = {'profesional': 'Professional and direct', 'cercano': 'Friendly and conversational', 'breve': 'Very short, 3-4 lines only'}.get(tono, 'Professional and direct')
    problema_text = f' Problem they have: {problema}.' if problema else ''
    prompt = f"""You are an expert in B2B cold emails. Write exactly 10 different cold emails.

PRODUCT/SERVICE: {producto}
TARGET CUSTOMER: {cliente}{problema_text}
TONE: {tono_text}

RULES:
- Each email must be 80-150 words, complete and ready to send
- Write ONLY the email body, no subject line
- Between each email write exactly: ###NEXT###
- No generic openings like "I hope this finds you well"
- Include a clear call to action
- Each email must be genuinely different (different angle or hook)"""
    
    req = urllib.request.Request(
        'https://api.groq.com/openai/v1/chat/completions',
        data=json.dumps({
            'model': 'llama-3.1-8b-instant',
            'messages': [{'role': 'user', 'content': prompt}],
            'temperature': 0.8,
            'max_tokens': 4000
        }).encode(),
        headers={
            'Authorization': f'Bearer {GROQ_KEY}',
            'Content-Type': 'application/json'
        },
        method='POST'
    )
    ctx = ssl.create_default_context()
    with urllib.request.urlopen(req, context=ctx) as resp:
        data = json.loads(resp.read())
    text = data.get('choices', [{}])[0].get('message', {}).get('content', '')
    import re
    emails = [re.sub(r'^(Email \d+[:.]?|^\d+[.)]\s*)', '', e.strip()) for e in text.split('###NEXT###') if len(e.strip()) > 60]
    if len(emails) < 3:
        emails = [e.strip() for e in text.split('\n\n') if len(e.strip()) > 60]
    if not emails:
        emails = [text]
    return {'emails': emails[:10]}

class Handler(http.server.BaseHTTPRequestHandler):
    def do_OPTIONS(self):
        self.send_response(200)
        self.end_headers()
    
    def do_POST(self):
        if self.path == '/api/generate':
            length = int(self.headers.get('Content-Length', 0))
            body = json.loads(self.rfile.read(length).decode() if length else '{}')
            try:
                result = generate_emails(
                    body.get('producto', ''),
                    body.get('cliente', ''),
                    body.get('problema', ''),
                    body.get('tono', 'profesional')
                )
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps(result).encode())
            except Exception as e:
                self.send_response(500)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({'error': str(e)}).encode())
            return
        
        self.send_response(404)
        self.end_headers()
    
    def do_GET(self):
        path = self.path.split('?')[0] or '/'
        if path == '/':
            path = '/index.html'
        filepath = os.path.join(os.path.dirname(__file__), path.lstrip('/'))
        if os.path.isfile(filepath):
            self.send_response(200)
            ext = os.path.splitext(filepath)[1]
            mimes = {'.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript'}
            self.send_header('Content-Type', mimes.get(ext, 'text/plain'))
            self.end_headers()
            with open(filepath, 'rb') as f:
                self.wfile.write(f.read())
        else:
            self.send_response(404)
            self.end_headers()

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 3000))
    print(f'ReplyRocket listo en http://localhost:{port}')
    if not GROQ_KEY:
        print('Aviso: configura GROQ_API_KEY en .env')
    http.server.HTTPServer(('', port), Handler).serve_forever()
