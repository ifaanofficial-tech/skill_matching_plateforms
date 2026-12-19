/* ============================================
   Mangaluru Workers Hub - AI Engine & Assistant
   Works out-of-the-box with Local Smart AI and
   upgrades to Google Gemini API via /api/ai
   ============================================ */

(function () {
    const MANGALURU_AREAS = [
        'kadri', 'bejai', 'surathkal', 'bantwal', 'falnir', 'kankanady',
        'hampankatta', 'pumpwell', 'bunder', 'derebail', 'ullal', 'valencia',
        'urwa', 'padil', 'kavoor', 'attavar', 'mallikatte', 'baikampady',
        'morgan\'s gate', 'morgans gate', 'bondel', 'mangaluru', 'mangalore'
    ];

    const CATEGORY_KEYWORDS = {
        'coconut-tree-climber': ['coconut', 'tree', 'climb', 'climber', 'harvest', 'palm', 'arecanut', 'thengu'],
        'painter': ['paint', 'painter', 'painting', 'wall', 'whitewash', 'texture', 'putty', 'emulsion'],
        'home-cleaner': ['clean', 'cleaner', 'cleaning', 'maid', 'mop', 'sweep', 'bathroom cleaning', 'kitchen cleaning', 'deep clean'],
        'cook': ['cook', 'chef', 'cooking', 'food', 'meal', 'meals', 'biryani', 'biriyani', 'catering', 'tiffin'],
        'salesman': ['sales', 'salesman', 'shop', 'showroom', 'retail', 'selling', 'counter'],
        'plumber': ['plumb', 'plumber', 'pipe', 'pipeline', 'tap', 'leak', 'leakage', 'leaking', 'water', 'sink', 'toilet', 'bathroom', 'tank'],
        'electrician': ['electric', 'electrician', 'wire', 'wiring', 'fan', 'light', 'switch', 'mcb', 'inverter', 'cctv', 'power'],
        'carpenter': ['carpent', 'carpenter', 'wood', 'furniture', 'cupboard', 'wardrobe', 'door', 'window', 'bed', 'kitchen'],
        'gardener': ['garden', 'gardener', 'lawn', 'plant', 'plants', 'grass', 'hedge', 'landscaping'],
        'driver': ['drive', 'driver', 'car', 'cab', 'outstation', 'airport', 'commute', 'vehicle'],
        'mason': ['mason', 'construction', 'brick', 'cement', 'tile', 'tiling', 'plaster', 'waterproof', 'compound', 'renovation'],
        'tailor': ['tailor', 'stitch', 'stitching', 'blouse', 'alter', 'alteration', 'saree', 'shirt', 'uniform', 'curtain'],
        'ac-technician': ['ac', 'air conditioner', 'cooling', 'split ac', 'window ac', 'gas refill', 'fridge', 'refrigerator'],
        'washing-ironing': ['wash', 'washing', 'iron', 'ironing', 'laundry', 'press', 'steam', 'clothes'],
        'security-guard': ['security', 'guard', 'watchman', 'night shift', 'gate'],
        'delivery-person': ['deliver', 'delivery', 'parcel', 'courier', 'pickup', 'drop'],
        'tutor': ['tutor', 'tuition', 'teach', 'teacher', 'maths', 'science', 'english', 'physics', 'cbse', 'exam', 'study'],
        'babysitter': ['baby', 'babysitter', 'nanny', 'child', 'children', 'kid', 'toddler', 'infant'],
        'elder-care': ['elder', 'elderly', 'senior', 'old age', 'caretaker', 'patient', 'companion'],
        'pest-control': ['pest', 'cockroach', 'termite', 'ant', 'ants', 'rodent', 'rat', 'bedbug', 'mosquito', 'fumigation'],
        'mechanic': ['mechanic', 'bike', 'scooter', 'engine', 'brake', 'puncture', 'repair', 'breakdown', 'oil change'],
        'welder': ['weld', 'welder', 'welding', 'grill', 'gate', 'steel', 'metal', 'fabrication', 'shutter', 'railing'],
        'event-helper': ['event', 'wedding', 'function', 'pandal', 'chair', 'decoration', 'birthday', 'housewarming'],
        'other': ['shift', 'shifting', 'moving', 'packing', 'handyman', 'tank cleaning', 'well', 'odd job', 'helper']
    };

    const TYPICAL_RATES = {
        'coconut-tree-climber': '400-500/day',
        'painter': '500-700/day',
        'home-cleaner': '350-450/day',
        'cook': '500-800/day',
        'salesman': '500-600/day',
        'plumber': '500-650/day',
        'electrician': '450-600/day',
        'carpenter': '650-850/day',
        'gardener': '400-500/day',
        'driver': '600-750/day',
        'mason': '750-900/day',
        'tailor': '450-600/day',
        'ac-technician': '500-700/visit',
        'washing-ironing': '350-450/day',
        'security-guard': '550-700/day',
        'delivery-person': '450-550/day',
        'tutor': '500-700/session',
        'babysitter': '450-600/day',
        'elder-care': '600-750/day',
        'pest-control': '600-800/service',
        'mechanic': '500-700/service',
        'welder': '650-850/day',
        'event-helper': '500-650/day',
        'other': '450-600/day'
    };

    function escapeHtml(value) {
        return String(value ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function getAllWorkers() {
        return JSON.parse(localStorage.getItem('workers') || '[]');
    }

    function getAllJobs() {
        return JSON.parse(localStorage.getItem('jobs') || '[]');
    }

    function extractQuerySignals(text) {
        const q = (text || '').toLowerCase();
        const categories = getCategories();

        const catScores = {};
        categories.forEach(c => {
            let score = 0;
            if (q.includes(c.name.toLowerCase()) || q.includes(c.id.replace(/-/g, ' '))) {
                score += 10;
            }
            const kws = CATEGORY_KEYWORDS[c.id] || [];
            kws.forEach(kw => {
                if (q.includes(kw)) {
                    score += kw.includes(' ') ? 5 : 3;
                }
            });
            if (score > 0) catScores[c.id] = score;
        });

        const sortedCats = Object.entries(catScores)
            .sort((a, b) => b[1] - a[1])
            .map(([id]) => id);

        let matchedArea = '';
        for (const area of MANGALURU_AREAS) {
            if (q.includes(area)) {
                matchedArea = area === 'mangalore' ? 'mangaluru' : area;
                break;
            }
        }

        let maxRate = null;
        const rateMatch = q.match(/(?:under|below|max|within|less than|upto|up to)\s*(?:rs\.?|₹)?\s*(\d{2,5})/i)
            || q.match(/(?:rs\.?|₹)\s*(\d{2,5})/i);
        if (rateMatch) {
            maxRate = Number(rateMatch[1]);
        }

        const isUrgent = /urgent|asap|today|immediately|emergency|now/.test(q);
        const wantsJobs = /\b(job|jobs|vacancy|vacancies|opening|openings|work available|hiring|owner)\b/.test(q);

        return { categoryIds: sortedCats, location: matchedArea, maxRate, isUrgent, wantsJobs };
    }

    function localMatchWorkers(query) {
        const signals = extractQuerySignals(query);
        const workers = getAllWorkers();
        const tokens = (query || '').toLowerCase().split(/[^a-z0-9]+/).filter(t => t.length > 2);

        const scored = workers.map(w => {
            let score = 0;
            const reasons = [];

            const catIdx = signals.categoryIds.indexOf(w.category);
            if (catIdx === 0) {
                score += 50;
            } else if (catIdx > 0) {
                score += 20;
            } else if (signals.categoryIds.length > 0) {
                return { worker: w, score: 0, reasons: [] };
            }

            if (signals.location && (w.location || '').toLowerCase().includes(signals.location)) {
                score += 20;
                reasons.push(`Near ${w.location}`);
            }

            const wRate = Number(w.rate);
            if (signals.maxRate && wRate > 0) {
                if (wRate <= signals.maxRate) {
                    score += 12;
                    reasons.push(`Within ₹${signals.maxRate}/day`);
                } else {
                    score -= 10;
                }
            }

            const hay = `${w.name} ${w.location} ${w.description}`.toLowerCase();
            tokens.forEach(tok => {
                if (hay.includes(tok)) score += 3;
            });

            return { worker: w, score, reasons };
        })
            .filter(item => item.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, 6);

        const topCatNames = signals.categoryIds.slice(0, 2)
            .map(id => getCategories().find(c => c.id === id)?.name)
            .filter(Boolean);

        let explanation = '';
        if (scored.length > 0) {
            const parts = [];
            if (topCatNames.length) parts.push(`category: ${topCatNames.join(', ')}`);
            if (signals.location) parts.push(`area: ${signals.location}`);
            if (signals.maxRate) parts.push(`budget ≤ ₹${signals.maxRate}/day`);
            explanation = `Found ${scored.length} matching worker${scored.length > 1 ? 's' : ''}${parts.length ? ' (' + parts.join(' · ') + ')' : ''}.`;
        } else {
            explanation = 'No exact match found. Try describing the service (e.g., plumber, coconut climber, painter) or a Mangaluru area like Kadri or Bejai.';
        }

        return {
            mode: 'local',
            categoryIds: signals.categoryIds,
            location: signals.location,
            maxRate: signals.maxRate,
            explanation,
            matches: scored
        };
    }

    function localMatchJobs(query) {
        const signals = extractQuerySignals(query);
        const jobs = getAllJobs();
        const tokens = (query || '').toLowerCase().split(/[^a-z0-9]+/).filter(t => t.length > 2);

        return jobs.map(j => {
            let score = 0;
            if (signals.categoryIds.includes(j.category)) score += 25;
            if (signals.location && (j.location || '').toLowerCase().includes(signals.location)) score += 15;
            if (signals.isUrgent && j.urgency === 'urgent') score += 15;
            const hay = `${j.title} ${j.description} ${j.location}`.toLowerCase();
            tokens.forEach(t => { if (hay.includes(t)) score += 3; });
            return { job: j, score };
        })
            .filter(x => x.score > 0 || signals.wantsJobs)
            .sort((a, b) => b.score - a.score)
            .slice(0, 4)
            .map(x => x.job);
    }

    function localGenerateWorkerDescription({ name, category, location, rate, currentDesc }) {
        const cat = getCategories().find(c => c.id === category);
        const catName = cat ? cat.name.toLowerCase() : 'local skilled worker';
        const areaText = location ? `in ${location} and nearby areas of Mangaluru` : 'across Mangaluru and Dakshina Kannada';
        const rateText = rate ? ` Affordable daily rate starting around ₹${rate}/day.` : '';
        const extra = currentDesc && currentDesc.trim().length > 4
            ? ` Specializes in ${currentDesc.trim().replace(/\.$/, '')}.`
            : '';

        const templates = {
            'coconut-tree-climber': `Experienced ${catName} offering safe coconut harvesting, tree cleaning, and palm maintenance ${areaText}.${extra}${rateText} Reliable and punctual service.`,
            'painter': `Skilled ${catName} available ${areaText} for interior, exterior, waterproofing, and texture wall painting.${extra}${rateText} Neat finish and timely completion.`,
            'home-cleaner': `Trusted ${catName} providing thorough home, kitchen, bathroom, and office cleaning ${areaText}.${extra}${rateText} Available for one-time deep cleaning or regular visits.`,
            'cook': `Experienced ${catName} specializing in authentic Mangalorean, South Indian, and home-style cooking ${areaText}.${extra}${rateText} Available for daily meals and family functions.`,
            'plumber': `Skilled ${catName} handling pipe leakages, tap/sanitary fittings, water tank connections, and bathroom repairs ${areaText}.${extra}${rateText} Quick response for urgent issues.`,
            'electrician': `Certified ${catName} for home wiring, switches, fan/light installation, inverter setup, and MCB troubleshooting ${areaText}.${extra}${rateText} Safe and dependable work.`
        };

        if (templates[category]) return templates[category];

        const prefix = name ? `${name} is a dedicated` : 'Dedicated';
        return `${prefix} ${catName} serving customers ${areaText}.${extra} Committed to quality workmanship, transparent pricing, and timely service.${rateText}`;
    }

    function localGenerateJobDraft({ title, category, location, budget, description }) {
        const combined = `${title || ''} ${description || ''}`.trim();
        const signals = extractQuerySignals(combined);
        const chosenCatId = category || signals.categoryIds[0] || 'other';
        const cat = getCategories().find(c => c.id === chosenCatId);
        const catName = cat ? cat.name : 'Skilled Worker';
        const area = location || (signals.location ? signals.location.replace(/\b\w/g, ch => ch.toUpperCase()) + ', Mangaluru' : 'Mangaluru');

        const cleanTitle = (title && title.trim())
            ? title.trim()
            : `Need ${catName} in ${area}`;

        const notesPart = description && description.trim()
            ? ` Specific requirements: ${description.trim().replace(/\.$/, '')}.`
            : '';

        const generatedDescription = `Looking for a reliable and experienced ${catName.toLowerCase()} in ${area}.${notesPart} Please call or WhatsApp with your availability, experience, and quote.`;

        return {
            category: chosenCatId,
            title: cleanTitle,
            location: area,
            description: generatedDescription,
            budget: (budget && budget.trim()) || TYPICAL_RATES[chosenCatId] || '500-700/day',
            urgency: signals.isUrgent ? 'urgent' : 'normal'
        };
    }

    function localChatResponse(message) {
        const signals = extractQuerySignals(message);
        const q = (message || '').toLowerCase();

        if (/^(hi|hello|hey|namaste|namaskara)\b/.test(q.trim())) {
            return {
                reply: 'Namaskara! I am Mangaluru AI. Ask me to find local workers (e.g., "Need a plumber in Falnir"), browse open jobs ("Any urgent jobs?"), or help estimate daily rates in Mangaluru.',
                workers: [],
                jobs: [],
                suggestedJob: null
            };
        }

        if (signals.wantsJobs) {
            const matchedJobs = localMatchJobs(message);
            return {
                reply: matchedJobs.length
                    ? `Here ${matchedJobs.length === 1 ? 'is' : 'are'} ${matchedJobs.length} matching job posting${matchedJobs.length > 1 ? 's' : ''} on the Job Board:`
                    : 'I could not find a specific job matching that. You can check all open listings on the Job Board page.',
                workers: [],
                jobs: matchedJobs,
                suggestedJob: null
            };
        }

        if (/\b(rate|cost|price|charge|charges|how much|salary)\b/.test(q) && signals.categoryIds.length > 0) {
            const cat = getCategories().find(c => c.id === signals.categoryIds[0]);
            const range = TYPICAL_RATES[signals.categoryIds[0]] || '450-700/day';
            const workerMatch = localMatchWorkers(message);
            return {
                reply: `In Mangaluru, typical rates for a ${cat ? cat.name : 'worker'} are around ₹${range} depending on the work scope. Here are available workers you can contact directly:`,
                workers: workerMatch.matches.slice(0, 3).map(m => m.worker),
                jobs: [],
                suggestedJob: null
            };
        }

        const workerMatch = localMatchWorkers(message);
        const topCat = signals.categoryIds[0] || '';
        const catObj = getCategories().find(c => c.id === topCat);
        const areaText = signals.location
            ? signals.location.replace(/\b\w/g, ch => ch.toUpperCase())
            : 'Mangaluru';

        const suggestedJob = topCat ? {
            title: `Need ${catObj ? catObj.name : 'Worker'} in ${areaText}`,
            category: topCat,
            location: areaText
        } : null;

        if (workerMatch.matches.length > 0) {
            return {
                reply: workerMatch.explanation,
                workers: workerMatch.matches.slice(0, 3).map(m => m.worker),
                jobs: [],
                suggestedJob
            };
        }

        return {
            reply: 'Try asking something like "Need a coconut tree climber in Kadri", "Plumber in Falnir", or "Show urgent jobs". You can also post a job request for workers to call you.',
            workers: [],
            jobs: [],
            suggestedJob: { title: message.slice(0, 60), category: '', location: areaText }
        };
    }

    async function callServerAi(task, payload) {
        const customKey = sessionStorage.getItem('geminiApiKey') || '';
        const headers = { 'Content-Type': 'application/json' };
        if (customKey) headers['x-gemini-key'] = customKey;

        const response = await fetch('/api/ai', {
            method: 'POST',
            headers,
            body: JSON.stringify({
                task,
                payload,
                context: {
                    categories: getCategories().map(c => ({ id: c.id, name: c.name })),
                    workers: getAllWorkers(),
                    jobs: getAllJobs()
                }
            })
        });
        return response.json();
    }

    // ============ Public AI APIs ============
    window.aiSmartFindWorkers = async function (query) {
        const local = localMatchWorkers(query);
        try {
            const res = await callServerAi('match_workers', { query });
            if (res && res.mode === 'gemini' && res.data && !res.fallback) {
                const allWorkers = getAllWorkers();
                const ids = Array.isArray(res.data.workerIds) ? res.data.workerIds : [];
                const geminiMatches = ids
                    .map(id => allWorkers.find(w => w.id === id))
                    .filter(Boolean)
                    .map(w => ({
                        worker: w,
                        score: 100,
                        reasons: ['Gemini AI Match']
                    }));
                if (geminiMatches.length > 0) {
                    return {
                        mode: 'gemini',
                        categoryIds: res.data.categoryIds || local.categoryIds,
                        location: res.data.location || local.location,
                        maxRate: res.data.maxRate || local.maxRate,
                        explanation: res.data.explanation || local.explanation,
                        matches: geminiMatches
                    };
                }
            }
        } catch {
            // Fall back silently to local smart AI
        }
        return local;
    };

    window.aiGenerateWorkerDescription = async function (details) {
        try {
            const cat = getCategories().find(c => c.id === details.category);
            const res = await callServerAi('generate_worker_desc', {
                ...details,
                categoryName: cat ? cat.name : details.category
            });
            if (res && res.mode === 'gemini' && res.data?.description) {
                return { mode: 'gemini', description: res.data.description };
            }
        } catch {
            // Fall back silently
        }
        return { mode: 'local', description: localGenerateWorkerDescription(details) };
    };

    window.aiGenerateJobDraft = async function (details) {
        try {
            const res = await callServerAi('generate_job_draft', details);
            if (res && res.mode === 'gemini' && res.data?.description) {
                return { mode: 'gemini', ...res.data };
            }
        } catch {
            // Fall back silently
        }
        return { mode: 'local', ...localGenerateJobDraft(details) };
    };

    window.aiMatchWorkersForJob = function (job) {
        const workers = getAllWorkers();
        const jobLoc = (job.location || '').toLowerCase();
        return workers
            .filter(w => w.category === job.category)
            .map(w => {
                let score = 10;
                const wLoc = (w.location || '').toLowerCase();
                if (wLoc && jobLoc && (jobLoc.includes(wLoc) || wLoc.includes(jobLoc.split(',')[0].trim()))) {
                    score += 10;
                }
                return { worker: w, score };
            })
            .sort((a, b) => b.score - a.score)
            .slice(0, 3)
            .map(x => x.worker);
    };

    // ============ Floating AI Assistant Widget ============
    let aiModeStatus = 'Local Smart AI';

    async function refreshAiStatus() {
        const customKey = sessionStorage.getItem('geminiApiKey');
        if (customKey) {
            aiModeStatus = 'Gemini AI (Browser Key)';
            updateStatusBadge();
            return;
        }
        try {
            const res = await fetch('/api/ai/status');
            if (res.ok) {
                const data = await res.json();
                aiModeStatus = data.geminiConfigured ? `Gemini AI (${data.model})` : 'Local Smart AI';
            }
        } catch {
            aiModeStatus = 'Local Smart AI';
        }
        updateStatusBadge();
    }

    function updateStatusBadge() {
        const badge = document.getElementById('aiStatusBadge');
        if (badge) {
            badge.textContent = aiModeStatus;
            badge.classList.toggle('gemini-live', aiModeStatus.startsWith('Gemini'));
        }
    }

    function injectAiWidget() {
        if (document.getElementById('aiWidgetRoot')) return;

        const root = document.createElement('div');
        root.id = 'aiWidgetRoot';
        root.innerHTML = `
            <button class="ai-fab" id="aiFabBtn" type="button" aria-label="Open Mangaluru AI Assistant">
                <i class="fas fa-wand-magic-sparkles"></i>
                <span>Ask AI</span>
            </button>

            <div class="ai-drawer" id="aiDrawer" aria-hidden="true">
                <div class="ai-drawer-header">
                    <div class="ai-header-title">
                        <span class="ai-avatar"><i class="fas fa-robot"></i></span>
                        <div>
                            <h4>Mangaluru AI Assistant</h4>
                            <span class="ai-status-badge" id="aiStatusBadge">Local Smart AI</span>
                        </div>
                    </div>
                    <div class="ai-header-actions">
                        <button type="button" class="ai-icon-btn" id="aiSettingsToggle" title="AI Settings">
                            <i class="fas fa-cog"></i>
                        </button>
                        <button type="button" class="ai-icon-btn" id="aiCloseBtn" title="Close">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                </div>

                <div class="ai-settings-panel" id="aiSettingsPanel" style="display:none;">
                    <p class="ai-settings-note">
                        Works offline with <strong>Local Smart AI</strong>. Optionally connect a Google Gemini API key for this browser session (or set <code>GEMINI_API_KEY</code> in <code>.env</code>).
                    </p>
                    <div class="ai-settings-row">
                        <input type="password" id="geminiKeyInput" placeholder="Paste Gemini API key (optional)">
                        <button type="button" class="btn btn-primary btn-sm" id="saveGeminiKeyBtn">Save</button>
                    </div>
                </div>

                <div class="ai-messages" id="aiMessages">
                    <div class="ai-msg ai-msg-bot">
                        <div class="ai-bubble">
                            Namaskara! Ask me to find workers in Mangaluru, check open jobs, or estimate service rates.
                        </div>
                    </div>
                </div>

                <div class="ai-quick-chips" id="aiQuickChips">
                    <button type="button" class="ai-chip" data-prompt="Need a coconut climber in Kadri">🌴 Coconut climber in Kadri</button>
                    <button type="button" class="ai-chip" data-prompt="Show urgent jobs">🔴 Urgent jobs</button>
                    <button type="button" class="ai-chip" data-prompt="Painter rate in Mangaluru">🎨 Painter rate</button>
                </div>

                <form class="ai-input-bar" id="aiChatForm">
                    <input type="text" id="aiChatInput" placeholder="Ask for a worker, job, or rate..." autocomplete="off">
                    <button type="submit" class="ai-send-btn" aria-label="Send">
                        <i class="fas fa-paper-plane"></i>
                    </button>
                </form>
            </div>
        `;
        document.body.appendChild(root);

        const drawer = document.getElementById('aiDrawer');
        const fab = document.getElementById('aiFabBtn');
        const closeBtn = document.getElementById('aiCloseBtn');
        const settingsToggle = document.getElementById('aiSettingsToggle');
        const settingsPanel = document.getElementById('aiSettingsPanel');
        const saveKeyBtn = document.getElementById('saveGeminiKeyBtn');
        const keyInput = document.getElementById('geminiKeyInput');
        const chatForm = document.getElementById('aiChatForm');
        const chatInput = document.getElementById('aiChatInput');

        keyInput.value = sessionStorage.getItem('geminiApiKey') || '';

        fab.addEventListener('click', () => {
            const open = drawer.classList.toggle('open');
            drawer.setAttribute('aria-hidden', String(!open));
            if (open) chatInput.focus();
        });

        closeBtn.addEventListener('click', () => {
            drawer.classList.remove('open');
            drawer.setAttribute('aria-hidden', 'true');
        });

        settingsToggle.addEventListener('click', () => {
            settingsPanel.style.display = settingsPanel.style.display === 'none' ? 'block' : 'none';
        });

        saveKeyBtn.addEventListener('click', () => {
            const val = keyInput.value.trim();
            if (val) {
                sessionStorage.setItem('geminiApiKey', val);
                showToast('Gemini API key saved for this session ✨');
            } else {
                sessionStorage.removeItem('geminiApiKey');
                showToast('Switched to server / Local Smart AI');
            }
            refreshAiStatus();
            settingsPanel.style.display = 'none';
        });

        document.querySelectorAll('.ai-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                const prompt = chip.getAttribute('data-prompt');
                if (prompt) handleUserChat(prompt);
            });
        });

        chatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = chatInput.value.trim();
            if (!text) return;
            chatInput.value = '';
            handleUserChat(text);
        });

        refreshAiStatus();
    }

    function appendChatMessage(role, htmlContent) {
        const container = document.getElementById('aiMessages');
        if (!container) return;
        const msg = document.createElement('div');
        msg.className = `ai-msg ${role === 'user' ? 'ai-msg-user' : 'ai-msg-bot'}`;
        msg.innerHTML = `<div class="ai-bubble">${htmlContent}</div>`;
        container.appendChild(msg);
        container.scrollTop = container.scrollHeight;
        return msg;
    }

    async function handleUserChat(message) {
        appendChatMessage('user', escapeHtml(message));
        const typingEl = appendChatMessage('bot', '<span class="ai-typing">Thinking...</span>');

        let result = null;
        try {
            const serverRes = await callServerAi('chat', { message });
            if (serverRes && serverRes.mode === 'gemini' && serverRes.data && !serverRes.fallback) {
                const allWorkers = getAllWorkers();
                const allJobs = getAllJobs();
                result = {
                    reply: serverRes.data.reply || 'Here is what I found:',
                    workers: (serverRes.data.workerIds || []).map(id => allWorkers.find(w => w.id === id)).filter(Boolean),
                    jobs: (serverRes.data.jobIds || []).map(id => allJobs.find(j => j.id === id)).filter(Boolean),
                    suggestedJob: serverRes.data.suggestedJob || null
                };
            }
        } catch {
            // Fall back to local
        }

        if (!result) {
            result = localChatResponse(message);
        }

        if (typingEl) typingEl.remove();

        let html = `<p>${escapeHtml(result.reply)}</p>`;

        if (result.workers && result.workers.length > 0) {
            html += '<div class="ai-result-list">';
            result.workers.forEach(w => {
                const cat = getCategories().find(c => c.id === w.category);
                html += `
                    <div class="ai-mini-card">
                        <div class="ai-mini-top">
                            <strong>${escapeHtml(w.name)}</strong>
                            <span>${cat ? cat.icon : ''} ${w.rate ? '₹' + escapeHtml(w.rate) + '/day' : ''}</span>
                        </div>
                        <div class="ai-mini-meta">${escapeHtml(w.location || 'Mangaluru')} · ${escapeHtml(cat ? cat.name : w.category)}</div>
                        <div class="ai-mini-actions">
                            <a href="tel:${escapeHtml(w.phone)}" class="ai-mini-link"><i class="fas fa-phone"></i> ${escapeHtml(w.phone)}</a>
                            <a href="workers.html#${escapeHtml(w.category)}" class="ai-mini-link">View Category</a>
                        </div>
                    </div>
                `;
            });
            html += '</div>';
        }

        if (result.jobs && result.jobs.length > 0) {
            html += '<div class="ai-result-list">';
            result.jobs.forEach(j => {
                html += `
                    <div class="ai-mini-card">
                        <div class="ai-mini-top">
                            <strong>${escapeHtml(j.title)}</strong>
                            <span>${j.urgency === 'urgent' ? '🔴 Urgent' : ''}</span>
                        </div>
                        <div class="ai-mini-meta">${escapeHtml(j.location)} ${j.budget ? '· ₹' + escapeHtml(j.budget) : ''}</div>
                        <div class="ai-mini-actions">
                            <a href="tel:${escapeHtml(j.contactPhone)}" class="ai-mini-link"><i class="fas fa-phone"></i> Call ${escapeHtml(j.contactName)}</a>
                            <a href="owners.html" class="ai-mini-link">Job Board</a>
                        </div>
                    </div>
                `;
            });
            html += '</div>';
        }

        if (result.suggestedJob && result.suggestedJob.title) {
            const params = new URLSearchParams({
                aiTitle: result.suggestedJob.title,
                aiCategory: result.suggestedJob.category || '',
                aiLocation: result.suggestedJob.location || 'Mangaluru'
            });
            html += `
                <a href="owners.html?${params.toString()}" class="ai-post-cta">
                    <i class="fas fa-magic"></i> Post this as a Job
                </a>
            `;
        }

        appendChatMessage('bot', html);
    }

    window.escapeAiHtml = escapeHtml;

    document.addEventListener('DOMContentLoaded', injectAiWidget);
})();
