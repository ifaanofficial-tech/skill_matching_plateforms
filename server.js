const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const portArgIdx = process.argv.indexOf('--port');
const cliPort = portArgIdx !== -1 ? Number(process.argv[portArgIdx + 1]) : 0;
const PORT = cliPort || Number(process.env.PORT) || 3000;

// Load simple .env file if present (without external dependencies)
function loadEnvFile() {
    const envPath = path.join(ROOT, '.env');
    if (!fs.existsSync(envPath)) return;
    const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
    for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const eqIdx = trimmed.indexOf('=');
        if (eqIdx === -1) continue;
        const key = trimmed.slice(0, eqIdx).trim();
        let val = trimmed.slice(eqIdx + 1).trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
            val = val.slice(1, -1);
        }
        if (key && !(key in process.env)) {
            process.env[key] = val;
        }
    }
}

loadEnvFile();

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.webp': 'image/webp',
    '.woff2': 'font/woff2',
    '.woff': 'font/woff',
    '.ttf': 'font/ttf'
};

function sendJson(res, status, data) {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(data));
}

function readJsonBody(req, maxBytes = 1024 * 1024) {
    return new Promise((resolve, reject) => {
        let size = 0;
        const chunks = [];
        req.on('data', (chunk) => {
            size += chunk.length;
            if (size > maxBytes) {
                reject(new Error('Request body too large'));
                req.destroy();
                return;
            }
            chunks.push(chunk);
        });
        req.on('end', () => {
            try {
                const raw = Buffer.concat(chunks).toString('utf8');
                resolve(raw ? JSON.parse(raw) : {});
            } catch (err) {
                reject(new Error('Invalid JSON body'));
            }
        });
        req.on('error', reject);
    });
}

async function callGemini({ apiKey, model, systemPrompt, userPrompt, expectJson }) {
    const targetModel = model || process.env.GEMINI_MODEL || 'gemini-2.5-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(targetModel)}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const body = {
        systemInstruction: {
            parts: [{ text: systemPrompt }]
        },
        contents: [
            {
                role: 'user',
                parts: [{ text: userPrompt }]
            }
        ],
        generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 700,
            ...(expectJson ? { responseMimeType: 'application/json' } : {})
        }
    };

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
            signal: controller.signal
        });
        const data = await response.json();
        if (!response.ok) {
            const msg = data?.error?.message || `Gemini API error (${response.status})`;
            throw new Error(msg);
        }
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        return { text, model: targetModel };
    } finally {
        clearTimeout(timer);
    }
}

function buildPrompts(task, payload, context) {
    const categories = (context?.categories || []).map(c => `${c.id} (${c.name})`).join(', ');
    const workersSummary = (context?.workers || []).slice(0, 60).map(w => ({
        id: w.id,
        name: w.name,
        category: w.category,
        location: w.location || 'Mangaluru',
        rate: w.rate || '',
        description: (w.description || '').slice(0, 140)
    }));
    const jobsSummary = (context?.jobs || []).slice(0, 30).map(j => ({
        id: j.id,
        title: j.title,
        category: j.category,
        location: j.location || 'Mangaluru',
        budget: j.budget || '',
        urgency: j.urgency || 'normal'
    }));

    if (task === 'match_workers') {
        return {
            expectJson: true,
            systemPrompt: `You are the AI matching engine for Mangaluru Workers Hub in Karnataka, India. Match the user's request against available workers and categories. Respond ONLY with valid JSON: {"categoryIds": string[], "location": string, "maxRate": number|null, "workerIds": string[], "explanation": string}.`,
            userPrompt: `User query: "${payload.query || ''}"\nCategories: ${categories}\nWorkers: ${JSON.stringify(workersSummary)}`
        };
    }

    if (task === 'generate_worker_desc') {
        return {
            expectJson: true,
            systemPrompt: `You write concise, trustworthy 2-3 sentence service descriptions for local skilled workers in Mangaluru, Karnataka. Respond ONLY with JSON: {"description": string}.`,
            userPrompt: `Worker details: Name=${payload.name || 'Worker'}, Category=${payload.categoryName || payload.category || ''}, Location=${payload.location || 'Mangaluru'}, DailyRate=${payload.rate || 'negotiable'}, Notes=${payload.currentDesc || ''}.`
        };
    }

    if (task === 'generate_job_draft') {
        return {
            expectJson: true,
            systemPrompt: `You help property owners and businesses in Mangaluru, Karnataka write clear job postings and pick the right worker category from: ${categories}. Respond ONLY with JSON: {"category": string, "title": string, "description": string, "budget": string, "urgency": "normal"|"urgent"|"flexible"}.`,
            userPrompt: `Current form inputs: Title="${payload.title || ''}", Category="${payload.category || ''}", Location="${payload.location || 'Mangaluru'}", Budget="${payload.budget || ''}", Notes="${payload.description || ''}".`
        };
    }

    return {
        expectJson: true,
        systemPrompt: `You are Mangaluru AI, a helpful assistant for Mangaluru Workers Hub (local workers & owner job board in Mangaluru, Karnataka). Use ONLY the provided workers and jobs when recommending real people or listings. Respond ONLY with valid JSON: {"reply": string, "workerIds": string[], "jobIds": string[], "suggestedJob": {"title": string, "category": string, "location": string}|null}. Keep replies concise and friendly.`,
        userPrompt: `User message: "${payload.message || ''}"\nCategories: ${categories}\nWorkers: ${JSON.stringify(workersSummary)}\nOpen Jobs: ${JSON.stringify(jobsSummary)}`
    };
}

async function handleApi(req, res, urlPath) {
    if (urlPath === '/api/ai/status' && req.method === 'GET') {
        const geminiConfigured = Boolean(process.env.GEMINI_API_KEY);
        return sendJson(res, 200, {
            geminiConfigured,
            model: process.env.GEMINI_MODEL || 'gemini-2.5-flash'
        });
    }

    if (urlPath === '/api/ai' && req.method === 'POST') {
        try {
            const body = await readJsonBody(req);
            const headerKey = req.headers['x-gemini-key'];
            const apiKey = (typeof headerKey === 'string' && headerKey.trim()) || process.env.GEMINI_API_KEY;

            if (!apiKey) {
                return sendJson(res, 200, { mode: 'local', fallback: true, reason: 'No Gemini API key configured' });
            }

            const { task = 'chat', payload = {}, context = {} } = body;
            const prompts = buildPrompts(task, payload, context);
            const result = await callGemini({
                apiKey,
                model: body.model,
                systemPrompt: prompts.systemPrompt,
                userPrompt: prompts.userPrompt,
                expectJson: prompts.expectJson
            });

            let parsed = null;
            try {
                parsed = JSON.parse(result.text);
            } catch {
                parsed = { reply: result.text };
            }

            return sendJson(res, 200, {
                mode: 'gemini',
                model: result.model,
                fallback: false,
                data: parsed
            });
        } catch (err) {
            return sendJson(res, 200, {
                mode: 'local',
                fallback: true,
                reason: err.message || 'AI request failed'
            });
        }
    }

    return sendJson(res, 404, { error: 'API route not found' });
}

const server = http.createServer((req, res) => {
    const rawUrl = (req.url || '/').split('?')[0];

    if (rawUrl.startsWith('/api/')) {
        handleApi(req, res, rawUrl);
        return;
    }

    let relPath = decodeURIComponent(rawUrl === '/' ? '/index.html' : rawUrl);
    const filePath = path.resolve(ROOT, '.' + relPath);

    // Prevent path traversal and block reading dotfiles like .env
    const baseName = path.basename(filePath);
    if (!filePath.startsWith(path.resolve(ROOT)) || baseName.startsWith('.env') || baseName === 'server.js') {
        res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Forbidden');
        return;
    }

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Not found');
            return;
        }
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
        res.end(data);
    });
});

server.listen(PORT, '127.0.0.1', () => {
    console.log(`Mangaluru Workers Hub running at http://localhost:${PORT}`);
});
