// ========================================
// THEME MANAGER
// ========================================
(function initTheme() {
    const saved = localStorage.getItem('dental-theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
})();

// ========================================
// PROFILE — load saved details from settings
// ========================================
function loadProfileFromStorage() {
    const raw = localStorage.getItem('dental-profile');
    if (!raw) return;
    const p = JSON.parse(raw);
    const fullName = 'Dr. ' + (p.firstName || '') + ' ' + (p.lastName || '');

    // Sidebar
    const sName = document.getElementById('sidebarName');
    const sSpec = document.getElementById('sidebarSpec');
    const sAvatar = document.getElementById('sidebarAvatar');
    if (sName) sName.textContent = fullName.trim();
    if (sSpec) sSpec.textContent = p.specialization || '';
    if (sAvatar && p.avatar) sAvatar.src = p.avatar;

    // Header
    const hName = document.getElementById('headerName');
    const hRole = document.getElementById('headerRole');
    const hAvatar = document.getElementById('headerAvatar');
    if (hName) hName.textContent = fullName.trim();
    if (hRole) hRole.textContent = p.specialization || 'Dentist';
    if (hAvatar && p.avatar) hAvatar.src = p.avatar;

    // Banner greeting
    const banner = document.querySelector('.doc-banner-title span');
    if (banner) banner.textContent = 'Dr. ' + (p.firstName || 'Michael') + '!';
}

// ========================================
// DATA
// ========================================
const todayAppointments = [
    { id: 1, time: '09:15', duration: '30 min', name: 'James Miller', avatar: 'https://i.pravatar.cc/60?img=8', service: '🦷 Dental Check-up', meta: 'Male · 34 yrs · 5th visit', status: 'completed' },
    { id: 2, time: '09:50', duration: '45 min', name: 'Emily Carter', avatar: 'https://i.pravatar.cc/60?img=5', service: '✨ Teeth Whitening', meta: 'Female · 26 yrs · 2nd visit', status: 'completed' },
    { id: 3, time: '10:45', duration: '60 min', name: 'Robert Davis', avatar: 'https://i.pravatar.cc/60?img=3', service: '🔧 Root Canal Treatment', meta: 'Male · 45 yrs · Regular', status: 'completed' },
    { id: 4, time: '11:50', duration: '30 min', name: 'Linda Thompson', avatar: 'https://i.pravatar.cc/60?img=47', service: '🦷 Cavity Filling', meta: 'Female · 38 yrs · 3rd visit', status: 'completed' },
    { id: 5, time: '12:30', duration: '45 min', name: 'Sarah Johnson', avatar: 'https://i.pravatar.cc/60?img=31', service: '✨ Teeth Whitening', meta: 'Female · 28 yrs · First visit', status: 'in-progress' },
    { id: 6, time: '13:30', duration: '30 min', name: 'Chris Anderson', avatar: 'https://i.pravatar.cc/60?img=15', service: '😁 Braces Consultation', meta: 'Male · 22 yrs · First visit', status: 'upcoming' },
    { id: 7, time: '14:15', duration: '45 min', name: 'Jessica Wilson', avatar: 'https://i.pravatar.cc/60?img=44', service: '🦷 Dental Implant', meta: 'Female · 52 yrs · Regular', status: 'upcoming' },
    { id: 8, time: '15:00', duration: '30 min', name: 'Mark Robinson', avatar: 'https://i.pravatar.cc/60?img=17', service: '🔵 Deep Cleaning', meta: 'Male · 41 yrs · 4th visit', status: 'upcoming' },
    { id: 9, time: '16:00', duration: '60 min', name: 'Anna Martinez', avatar: 'https://i.pravatar.cc/60?img=29', service: '💎 Veneers Consultation', meta: 'Female · 31 yrs · First visit', status: 'upcoming' },
    { id: 10, time: '09:00', duration: '30 min', name: 'Tom Harris', avatar: 'https://i.pravatar.cc/60?img=11', service: '🦷 Emergency Check-up', meta: 'Male · 55 yrs · Walk-in', status: 'cancelled' },
];

const queueData = [
    { num: 1, name: 'Sarah Johnson', avatar: 'https://i.pravatar.cc/60?img=31', service: 'Whitening', time: 'Now' },
    { num: 2, name: 'Chris Anderson', avatar: 'https://i.pravatar.cc/60?img=15', service: 'Braces', time: '13:30' },
    { num: 3, name: 'Jessica Wilson', avatar: 'https://i.pravatar.cc/60?img=44', service: 'Implant', time: '14:15' },
    { num: 4, name: 'Mark Robinson', avatar: 'https://i.pravatar.cc/60?img=17', service: 'Deep Clean', time: '15:00' },
];

const weekData = [
    { day: 'Mon', count: 8, max: 14 },
    { day: 'Tue', count: 11, max: 14 },
    { day: 'Wed', count: 9, max: 14 },
    { day: 'Thu', count: 12, max: 14, today: true },
    { day: 'Fri', count: 7, max: 14 },
    { day: 'Sat', count: 4, max: 14 },
];

let openApptId = null;

// ========================================
// RENDER FUNCTIONS
// ========================================
function renderQueue() {
    const list = document.getElementById('queueList');
    list.innerHTML = queueData.map(q => `
        <div class="queue-item">
            <span class="q-num">${q.num}</span>
            <img src="${q.avatar}" alt="${q.name}" class="q-avatar">
            <div class="q-info">
                <span class="q-name">${q.name}</span>
                <span class="q-service">${q.service}</span>
            </div>
            <span class="q-time">${q.time}</span>
        </div>
    `).join('');
}

function renderAppointments(filter = 'all') {
    const list = document.getElementById('appointmentsList');
    const filtered = filter === 'all'
        ? todayAppointments
        : todayAppointments.filter(a => a.status === filter);

    if (filtered.length === 0) {
        list.innerHTML = '<div style="text-align:center;padding:32px;color:var(--text-gray);font-size:0.85rem;">No appointments match this filter.</div>';
        return;
    }

    list.innerHTML = filtered.map(a => {
        const statusLabel = {
            upcoming: '⏰ Upcoming',
            'in-progress': '▶ In Progress',
            completed: '✅ Completed',
            cancelled: '✕ Cancelled',
        }[a.status] || a.status;
        const badgeClass = `appt-status badge-${a.status.replace(' ', '-')}`;

        return `
        <div class="appt-item status-${a.status.replace(' ', '-')}" data-id="${a.id}">
            <div class="appt-time">
                <span class="appt-time-val">${a.time}</span>
                <span class="appt-time-dur">${a.duration}</span>
            </div>
            <img src="${a.avatar}" alt="${a.name}" class="appt-avatar">
            <div class="appt-info">
                <div class="appt-name">${a.name}</div>
                <div class="appt-service">${a.service}</div>
                <div class="appt-meta">${a.meta}</div>
            </div>
            <span class="${badgeClass}">${statusLabel}</span>
            <div class="appt-actions">
                <button class="appt-btn" onclick="openPatientModal(${a.id}, event)">📋 View</button>
                ${a.status === 'upcoming' ? `<button class="appt-btn" onclick="markComplete(${a.id}, event)">✔ Done</button>` : ''}
                ${a.status === 'upcoming' ? `<button class="appt-btn danger" onclick="cancelAppt(${a.id}, event)">✕</button>` : ''}
            </div>
        </div>
        `;
    }).join('');
}

function renderWeekBars() {
    const container = document.getElementById('weekBars');
    container.innerHTML = weekData.map(d => {
        const pct = Math.round((d.count / d.max) * 100);
        return `
        <div class="wc-bar-wrap">
            <span class="wc-bar-val">${d.count}</span>
            <div class="wc-bar${d.today ? ' today' : ''}" style="height:${pct}%" title="${d.count} appointments on ${d.day}"></div>
        </div>
        `;
    }).join('');
}

// ========================================
// APPOINTMENT ACTIONS
// ========================================
function openPatientModal(id, event) {
    if (event) event.stopPropagation();
    const appt = todayAppointments.find(a => a.id === id);
    if (!appt) return;
    openApptId = id;

    document.getElementById('modalPatientName').textContent = appt.name;
    document.getElementById('modalPatientMeta').textContent = `${appt.service} · ${appt.time}`;
    document.getElementById('patientModal').classList.add('active');

    // Reset tabs
    document.querySelectorAll('.ptab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(t => t.classList.add('hidden'));
    document.querySelector('[data-tab="history"]').classList.add('active');
    document.getElementById('tabHistory').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('patientModal').classList.remove('active');
    openApptId = null;
}

function markComplete(id, event) {
    if (event) event.stopPropagation();
    const appt = todayAppointments.find(a => a.id === id);
    if (!appt) return;
    appt.status = 'completed';
    renderAppointments(document.getElementById('apptFilter').value);
    updateStats();
    showToast('✅ Done!', `${appt.name}'s appointment marked as completed.`);
}

function cancelAppt(id, event) {
    if (event) event.stopPropagation();
    const appt = todayAppointments.find(a => a.id === id);
    if (!appt) return;
    appt.status = 'cancelled';
    renderAppointments(document.getElementById('apptFilter').value);
    updateStats();
    showToast('✕ Cancelled', `${appt.name}'s appointment was cancelled.`);
}

function updateStats() {
    const done = todayAppointments.filter(a => a.status === 'completed').length;
    const pending = todayAppointments.filter(a => a.status === 'upcoming' || a.status === 'in-progress').length;
    document.getElementById('statDone').textContent = done;
    document.getElementById('statPending').textContent = pending;
    document.getElementById('pendingBadge').textContent = pending;
}

// ========================================
// TOAST
// ========================================
function showToast(title, msg) {
    const toast = document.getElementById('toast');
    document.getElementById('toastTitle').textContent = title;
    document.getElementById('toastMsg').textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3500);
}

// ========================================
// LIVE CLOCK
// ========================================
function updateClock() {
    const el = document.getElementById('liveTime');
    if (!el) return;
    const now = new Date();
    el.textContent = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

// ========================================
// THEME TOGGLE
// ========================================
function setupTheme() {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;
    btn.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-theme');
        const next = cur === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('dental-theme', next);
    });
}

// ========================================
// TABS (Patient Modal)
// ========================================
function setupTabs() {
    document.querySelectorAll('.ptab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.ptab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(t => t.classList.add('hidden'));
            tab.classList.add('active');
            document.getElementById('tab' + capitalise(tab.dataset.tab)).classList.remove('hidden');
        });
    });
}
function capitalise(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

// ========================================
// SIDEBAR NAVIGATION
// ========================================

// Map data-section values to the page element that should be scrolled into view
const sectionMap = {
    overview: '.stats-row',
    appointments: '.appointments-section',
    patients: '.appointments-section',
    schedule: '.doctor-banner',
    notes: '.quick-notes-card',
    earnings: '.stats-row',
    settings: '.header',
};

function setupNav() {
    document.querySelectorAll('.nav-item[data-section]').forEach(item => {
        item.addEventListener('click', (e) => {
            // Allow real hrefs (e.g. ai-report.html) to navigate normally
            const href = item.getAttribute('href');
            if (href && href !== '#') return;
            e.preventDefault();

            // Highlight clicked item
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            // Scroll to the matching section
            const section = item.getAttribute('data-section');
            const selector = sectionMap[section];
            if (selector) {
                const target = document.querySelector(selector);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
}

// ========================================
// INIT
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    loadProfileFromStorage();
    renderQueue();
    renderAppointments();
    renderWeekBars();
    setupTheme();
    setupTabs();
    setupNav();
    updateClock();
    setInterval(updateClock, 1000);

    // Modal close
    document.getElementById('modalClose').addEventListener('click', closeModal);
    document.getElementById('modalCancel').addEventListener('click', closeModal);
    document.getElementById('patientModal').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeModal();
    });

    // Mark complete from modal
    document.getElementById('modalComplete').addEventListener('click', () => {
        if (openApptId) { markComplete(openApptId); closeModal(); }
    });

    // Filter appointments
    document.getElementById('apptFilter').addEventListener('change', (e) => {
        renderAppointments(e.target.value);
    });

    // Add appointment button
    document.getElementById('addApptBtn').addEventListener('click', () => {
        showToast('📅 New Appointment', 'Appointment creation form coming soon!');
    });

    // Start session / block time
    document.getElementById('startSessionBtn').addEventListener('click', () => {
        showToast('▶ Session Started', 'Your session is now active. Good luck!');
    });
    document.getElementById('blockTimeBtn').addEventListener('click', () => {
        showToast('🔒 Time Blocked', 'Selected time slot has been blocked.');
    });

    // View notes / start appointment
    document.getElementById('viewNotesBtn').addEventListener('click', () => {
        openPatientModal(5);
        setTimeout(() => {
            document.querySelector('[data-tab="notes"]').click();
        }, 50);
    });
    document.getElementById('startApptBtn').addEventListener('click', () => {
        showToast('▶ Started', "Sarah Johnson's appointment session has begun.");
    });

    // Quick notes add
    document.getElementById('addNoteBtn').addEventListener('click', () => {
        const text = prompt('Add a quick note:');
        if (text && text.trim()) {
            const list = document.getElementById('notesList');
            const colors = ['blue', 'orange', 'green'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            const item = document.createElement('div');
            item.className = 'qn-item';
            item.innerHTML = `<span class="qn-dot qn-dot--${color}"></span><span>${text.trim()}</span>`;
            list.appendChild(item);
            showToast('📝 Note Added', 'Your quick note was saved.');
        }
    });

    // Save clinical notes
    document.querySelector('.btn-save-notes').addEventListener('click', () => {
        showToast('💾 Saved', 'Clinical notes have been saved successfully.');
    });

    // ── Notification Panel ──────────────────────
    const notifBtn = document.getElementById('notifBtn');
    const notifPanel = document.getElementById('notifPanel');
    const notifBadge = document.getElementById('notifBadge');
    const markAllBtn = document.getElementById('markAllRead');

    function countUnread() {
        return document.querySelectorAll('#notifList .notif-unread').length;
    }

    function updateBadge() {
        const n = countUnread();
        if (notifBadge) {
            notifBadge.textContent = n;
            notifBadge.style.display = n > 0 ? '' : 'none';
        }
    }

    // Toggle panel open/closed
    notifBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notifPanel.classList.toggle('open');
    });

    // Click individual item → mark as read
    document.getElementById('notifList').addEventListener('click', (e) => {
        const item = e.target.closest('.notif-item');
        if (!item) return;
        if (item.classList.contains('notif-unread')) {
            item.classList.remove('notif-unread');
            const dot = item.querySelector('.notif-dot');
            if (dot) dot.remove();
            updateBadge();
        }
    });

    // Mark all read
    markAllBtn.addEventListener('click', () => {
        document.querySelectorAll('#notifList .notif-unread').forEach(item => {
            item.classList.remove('notif-unread');
            const dot = item.querySelector('.notif-dot');
            if (dot) dot.remove();
        });
        updateBadge();
    });

    // Close when clicking outside the panel
    document.addEventListener('click', (e) => {
        if (!e.target.closest('#notifWrapper')) {
            notifPanel.classList.remove('open');
        }
    });

    updateBadge();
});

/* ================================================================
   SUITE VOICE ASSISTANT  —  real Web Speech API
   ================================================================ */
(function setupVoiceAssistant() {
    /* ── element refs ── */
    const micBtn = document.getElementById('vaMicBtn');
    const kbBtn = document.getElementById('vaKeyboardBtn');
    const inputRow = document.getElementById('vaInputRow');
    const vaInput = document.getElementById('vaInput');
    const sendBtn = document.getElementById('vaSendBtn');
    const bubbleTxt = document.getElementById('vaBubbleText');
    const bubble = document.getElementById('vaBubble');
    if (!micBtn) return;

    /* ── personalise greeting ── */
    let docName = 'Doctor';
    const raw = localStorage.getItem('dental-profile');
    if (raw) {
        try { const p = JSON.parse(raw); if (p.firstName) docName = p.firstName; } catch (_) { }
    }
    bubbleTxt.textContent = `Hi Dr. ${docName}, how can I assist you today?`;

    /* ── speech synthesis helper ── */
    const synth = window.speechSynthesis;
    function speak(text) {
        synth.cancel();
        const utt = new SpeechSynthesisUtterance(text);
        utt.rate = 1.02;
        utt.pitch = 1.05;
        utt.volume = 1;
        // prefer a natural voice when available
        const voices = synth.getVoices();
        const preferred = voices.find(v =>
            /Google US English|Samantha|Karen|Fiona|Alex/i.test(v.name)
        ) || voices[0];
        if (preferred) utt.voice = preferred;
        synth.speak(utt);
    }

    /* ── bubble reply helper ── */
    function reply(text, alsoSpeak = true) {
        bubble.style.opacity = '0';
        setTimeout(() => {
            bubbleTxt.textContent = text;
            bubble.style.opacity = '1';
        }, 180);
        if (alsoSpeak) speak(text);
    }

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       INTENT ENGINE
       ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    function getResponse(text) {
        const t = text.toLowerCase().trim();

        /* live dashboard data */
        const patientsToday = document.getElementById('statPatients')?.textContent || '12';
        const pending = document.getElementById('statPending')?.textContent || '4';
        const completed = document.getElementById('statDone')?.textContent || '8';
        const revenue = document.getElementById('statRevenue')?.textContent || '$2,840';
        const nextPt = document.getElementById('nextPatientCard')
            ?.querySelector('.np-name')?.textContent || 'Sarah Johnson';
        const nextTime = document.getElementById('nextTime')?.textContent || '10:30 AM';

        /* ── greetings ── */
        if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(t))
            return `Hello Dr. ${docName}! I'm here to help. Ask me about your schedule, patients, revenue, or notes.`;

        /* ── appointments ── */
        if (/\b(appointment|appointments|schedule|booking)\b/.test(t)) {
            if (/next/.test(t) || /who'?s? next/.test(t) || /upcoming/.test(t))
                return `Your next appointment is at ${nextTime} with ${nextPt}.`;
            if (/how many|count|total/.test(t))
                return `You have ${patientsToday} appointments today — ${completed} completed, ${pending} still upcoming.`;
            if (/cancel/.test(t))
                return `Tom Harris cancelled his Emergency Check-up today at 4 PM. No other cancellations.`;
            return `Today you have ${patientsToday} appointments. ${completed} done, ${pending} remaining. Next: ${nextPt} at ${nextTime}.`;
        }

        /* ── patients ── */
        if (/\b(patient|patients|who)\b/.test(t)) {
            if (/next|first/.test(t))
                return `Your next patient is ${nextPt} at ${nextTime} for Teeth Whitening.`;
            if (/how many|count/.test(t))
                return `You have ${patientsToday} patients scheduled today.`;
            if (/sarah|johnson/.test(t))
                return `Sarah Johnson, 28 years old. Today's service: Teeth Whitening at 12:30 PM. Allergy note: latex gloves.`;
            if (/james|miller/.test(t))
                return `James Miller's routine check-up was completed today. Clinical notes have been saved.`;
            if (/chris|anderson/.test(t))
                return `Chris Anderson's appointment starts soon. He's booked for a standard check-up.`;
            if (/emily|carter/.test(t))
                return `Emily Carter's AI smile analysis is ready with a 94% confidence score.`;
            if (/tom|harris/.test(t))
                return `Tom Harris cancelled his Emergency Check-up scheduled for 4 PM today.`;
            return `You have ${patientsToday} patients today. Next is ${nextPt} at ${nextTime}.`;
        }

        /* ── revenue / earnings ── */
        if (/\b(revenue|earning|earn|money|income|payment|pay)\b/.test(t))
            return `Today's revenue is ${revenue}, which is 18% above your weekly average. Great work, Doctor!`;

        /* ── AI / reports ── */
        if (/\b(ai|analysis|report|scan|xray|x-ray|smile)\b/.test(t))
            return `Emily Carter's AI smile analysis is ready — confidence 94%. Weekly AI batch for 12 patients is also complete. Check AI Analysis in the sidebar.`;

        /* ── notes ── */
        if (/\b(note|notes|prescription|record|records)\b/.test(t))
            return `Quick notes active: Sarah Johnson is allergic to latex gloves. Stock of composite resin is low. Staff training meeting Friday at 5 PM.`;

        /* ── time / clock ── */
        if (/\b(time|clock|what time|current time)\b/.test(t)) {
            const now = new Date();
            return `The current time is ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}.`;
        }

        /* ── date ── */
        if (/\b(date|today|day)\b/.test(t)) {
            const now = new Date();
            return `Today is ${now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}.`;
        }

        /* ── pending / incomplete ── */
        if (/\b(pending|waiting|queue|remaining)\b/.test(t))
            return `There are ${pending} patients still waiting. Your queue looks manageable — keep it up, Dr. ${docName}!`;

        /* ── completed ── */
        if (/\b(completed|done|finished|seen)\b/.test(t))
            return `You've completed ${completed} appointments today. Excellent progress, Dr. ${docName}!`;

        /* ── help ── */
        if (/\b(help|what can you|commands|options|what do)\b/.test(t))
            return `I can help with: appointments, next patient, revenue, AI reports, clinical notes, time, date, and patient details. Just ask!`;

        /* ── thanks ── */
        if (/\b(thank|thanks|thank you|cheers)\b/.test(t))
            return `You're welcome, Dr. ${docName}! Let me know if you need anything else.`;

        /* ── default ── */
        return `I heard: "${text}". I'm not sure about that yet. Try asking about your appointments, patients, revenue, or notes.`;
    }

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       SPEECH RECOGNITION
       ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition = null;
    let listening = false;

    if (SpeechRecognition) {
        recognition = new SpeechRecognition();
        recognition.lang = 'en-US';
        recognition.interimResults = true;
        recognition.continuous = false;

        recognition.onstart = () => {
            listening = true;
            micBtn.classList.add('va-listening');
            reply('Listening… please speak now.', false);
        };

        recognition.onresult = (event) => {
            let interim = '', final = '';
            for (const res of event.results) {
                if (res.isFinal) final += res[0].transcript;
                else interim += res[0].transcript;
            }
            /* show live interim transcript */
            if (interim) {
                bubble.style.opacity = '1';
                bubbleTxt.textContent = `🎙️ "${interim}"`;
            }
            /* when we have a final result, answer it */
            if (final.trim()) {
                const answer = getResponse(final.trim());
                setTimeout(() => reply(answer), 300);
            }
        };

        recognition.onerror = (e) => {
            listening = false;
            micBtn.classList.remove('va-listening');
            if (e.error === 'not-allowed')
                reply('Microphone access was denied. Please allow microphone permissions in your browser.', false);
            else if (e.error === 'no-speech')
                reply(`I didn't hear anything. Tap the mic and speak clearly.`, false);
            else
                reply(`Oops — speech error: ${e.error}. Please try again.`, false);
        };

        recognition.onend = () => {
            listening = false;
            micBtn.classList.remove('va-listening');
        };

        micBtn.addEventListener('click', () => {
            if (listening) {
                recognition.stop();
            } else {
                try { recognition.start(); }
                catch (err) { console.warn('Recognition start error:', err); }
            }
        });

    } else {
        /* Browser doesn't support SpeechRecognition */
        micBtn.addEventListener('click', () => {
            reply(`Your browser doesn't support voice input. Please use the keyboard button to type your question.`, false);
            inputRow.style.display = 'flex';
            vaInput.focus();
        });
    }

    /* ── keyboard toggle ── */
    kbBtn.addEventListener('click', () => {
        const open = inputRow.style.display === 'flex';
        inputRow.style.display = open ? 'none' : 'flex';
        if (!open) vaInput.focus();
    });

    /* ── send typed message ── */
    function sendMessage() {
        const q = vaInput.value.trim();
        if (!q) return;
        vaInput.value = '';
        inputRow.style.display = 'none';
        reply(getResponse(q));
    }

    sendBtn.addEventListener('click', sendMessage);
    vaInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') sendMessage();
    });

    /* ── image button placeholder ── */
    document.getElementById('vaImageBtn')?.addEventListener('click', () => {
        reply(`Image analysis coming soon! For now, you can view patient X-rays via the patient modal.`);
    });
})();

/* ================================================================
   AI CHATBOT ASSISTANT  —  powered by ChatGPT (OpenAI API)
   ================================================================ */
(function setupChatbot() {
    const input = document.getElementById('cbInput');
    const sendBtn = document.getElementById('cbSendBtn');
    const messages = document.getElementById('cbMessages');
    const modelBtn = document.getElementById('cbModelBtn');
    const modelDrop = document.getElementById('cbModelDropdown');
    const modelLabel = document.getElementById('cbModelLabel');
    const modelOpts = document.querySelectorAll('.cb-model-opt');
    const attachBtn = document.getElementById('cbAttachBtn');
    const fileInput = document.getElementById('cbFileInput');
    const shareBtn = document.getElementById('cbShareBtn');
    const cbDocName = document.getElementById('cbDocName');
    const keyBtn = document.getElementById('cbKeyBtn');
    const keyModal = document.getElementById('cbKeyModal');
    const keyInput = document.getElementById('cbKeyInput');
    const keySave = document.getElementById('cbKeySave');
    const keyClear = document.getElementById('cbKeyClear');
    const keyCancel = document.getElementById('cbKeyCancel');
    const keyStatus = document.getElementById('cbKeyStatus');
    if (!input) return;

    /* ── state ── */
    let docName = 'Michael';
    let activeModel = 'gpt-4o';
    let pendingFile = null;
    let chatHistory = [];   // {role, content}[]

    /* ── personalise greeting ── */
    const raw = localStorage.getItem('dental-profile');
    if (raw) {
        try { const p = JSON.parse(raw); if (p.firstName) { docName = p.firstName; if (cbDocName) cbDocName.textContent = p.firstName; } } catch (_) { }
    }

    /* ── API key helpers ── */
    function getKey() { return localStorage.getItem('openai-api-key') || ''; }
    function setKey(k) { localStorage.setItem('openai-api-key', k); }
    function clearKey() { localStorage.removeItem('openai-api-key'); }
    function updateKeyUI() {
        const k = getKey();
        if (keyStatus) keyStatus.textContent = k ? '✓ Connected' : 'Set Key';
        if (keyBtn) keyBtn.classList.toggle('cb-key-connected', !!k);
    }
    updateKeyUI();

    /* ── API key modal ── */
    keyBtn?.addEventListener('click', () => {
        if (keyInput) keyInput.value = getKey();
        keyModal?.classList.add('open');
    });
    keySave?.addEventListener('click', () => {
        const v = keyInput?.value.trim();
        if (v) {
            setKey(v); updateKeyUI(); keyModal?.classList.remove('open');
            addAIMsg(`<p>🔑 API key saved! You're now connected to <span class="cb-hi">ChatGPT (${activeModel})</span>.</p><p class="cb-meta-line">All your messages will be sent to OpenAI. Ask me anything!</p>`);
        }
    });
    keyClear?.addEventListener('click', () => { clearKey(); updateKeyUI(); if (keyInput) keyInput.value = ''; keyModal?.classList.remove('open'); });
    keyCancel?.addEventListener('click', () => keyModal?.classList.remove('open'));
    keyModal?.addEventListener('click', e => { if (e.target === keyModal) keyModal.classList.remove('open'); });

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       CHATGPT API CALL
       ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    const SYSTEM_PROMPT = `You are an expert AI Dental & Medical Assistant embedded in a doctor's dashboard for Dr. ${docName}.
You help with:
- Dental diagnoses (cavities, root canals, X-ray findings, tooth numbering)
- Treatment planning (composite restorations, fluoride therapy, extractions)
- Patient records summary (patients: Sarah Johnson, James Miller, Chris Anderson, Emily Carter, Tom Harris)
- Drug interactions, alergy flags, prescriptions
- Radiology and imaging interpretation
- General scheduling and productivity on the doctor's dashboard

Context: Today's appointments: 12 patients. Revenue: $2,840. Next patient: Sarah Johnson at 10:30 AM (Teeth Whitening). Allergy note: Sarah Johnson is allergic to latex gloves and penicillin.

Always respond concisely, professionally, and in a clinical tone. Format responses clearly with line breaks. Keep confidence scores where relevant (e.g. "Confidence: 92%").`;

    async function callChatGPT(userMessage) {
        const apiKey = getKey();
        if (!apiKey) {
            return `<p>⚠️ No API key set. <span class="cb-hi">Click "Set Key"</span> in the toolbar to add your OpenAI API key and unlock real ChatGPT responses.</p><p class="cb-meta-line">Your key is stored only in your browser.</p>`;
        }

        /* keep last 10 exchanges */
        chatHistory.push({ role: 'user', content: userMessage });
        if (chatHistory.length > 20) chatHistory = chatHistory.slice(-20);

        try {
            const res = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`
                },
                body: JSON.stringify({
                    model: activeModel,
                    messages: [
                        { role: 'system', content: SYSTEM_PROMPT },
                        ...chatHistory
                    ],
                    max_tokens: 512,
                    temperature: 0.55
                })
            });

            if (!res.ok) {
                const err = await res.json().catch(() => ({}));
                if (res.status === 401)
                    return `<p>❌ <span class="cb-hi">Invalid API key.</span> Please update it via the 🔑 button.</p>`;
                if (res.status === 429)
                    return `<p>⏳ <span class="cb-hi">Rate limit reached.</span> Please wait a moment and try again.</p>`;
                return `<p>❌ OpenAI error <span class="cb-hi">${res.status}</span>: ${err?.error?.message || 'Unknown error'}</p>`;
            }

            const data = await res.json();
            const reply = data.choices?.[0]?.message?.content?.trim() || '…';
            chatHistory.push({ role: 'assistant', content: reply });

            /* format plain text → HTML with line breaks + highlights */
            const html = reply
                .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
                .replace(/\*\*(.+?)\*\*/g, '<span class="cb-hi">$1</span>')
                .replace(/`(.+?)`/g, '<code>$1</code>')
                .replace(/\n\n/g, '</p><p class="cb-meta-line">')
                .replace(/\n/g, '<br>');

            const model = data.model || activeModel;
            return `<p>${html}</p><p class="cb-confidence"><span class="cb-hi">${model}</span> · ${data.usage?.total_tokens || '?'} tokens</p>`;

        } catch (netErr) {
            return `<p>🌐 <span class="cb-hi">Network error.</span> Check your connection and try again.</p><p class="cb-meta-line">${netErr.message}</p>`;
        }
    }

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       UI HELPERS
       ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    function scrollToBottom() { messages.scrollTop = messages.scrollHeight; }

    function addUserMsg(text) {
        const row = document.createElement('div');
        row.className = 'cb-msg cb-msg--user';
        row.innerHTML = `<div class="cb-user-bubble">${escapeHtml(text)}</div>`;
        messages.appendChild(row);
        scrollToBottom();
    }

    function showTyping() {
        const row = document.createElement('div');
        row.className = 'cb-msg cb-msg--ai';
        row.id = 'cbTypingRow';
        row.innerHTML = `<div class="cb-ai-avatar"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg></div><div class="cb-ai-bubble cb-typing"><span></span><span></span><span></span></div>`;
        messages.appendChild(row);
        scrollToBottom();
    }

    function addAIMsg(html) {
        document.getElementById('cbTypingRow')?.remove();
        const row = document.createElement('div');
        row.className = 'cb-msg cb-msg--ai';
        row.innerHTML = `<div class="cb-ai-avatar"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg></div><div class="cb-ai-bubble">${html}</div>`;
        row.style.opacity = '0';
        messages.appendChild(row);
        scrollToBottom();
        requestAnimationFrame(() => { row.style.transition = 'opacity .25s'; row.style.opacity = '1'; });
    }

    function escapeHtml(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

    /* ── send flow ── */
    async function send() {
        const q = input.value.trim();
        if (!q && !pendingFile) return;

        if (q) addUserMsg(q);

        if (pendingFile) {
            const row = document.createElement('div');
            row.className = 'cb-msg cb-msg--user';
            row.innerHTML = `<div class="cb-user-bubble"><div class="cb-attach-preview"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>${escapeHtml(pendingFile.name)}</div></div>`;
            messages.appendChild(row);
        }

        const f = pendingFile;
        input.value = '';
        pendingFile = null;
        if (attachBtn) attachBtn.classList.remove('has-file');

        showTyping();

        const prompt = f ? `[File attached: ${f.name}] ${q || 'Please analyze this file.'}` : q;
        const responseHtml = await callChatGPT(prompt);
        addAIMsg(responseHtml);
    }

    sendBtn.addEventListener('click', send);
    input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) send(); });

    /* ── model switcher ── */
    const modelDisplayNames = { 'gpt-4o': 'GPT-4o', 'gpt-4o-mini': 'GPT-4o Mini', 'gpt-4-turbo': 'GPT-4 Turbo', 'gpt-3.5-turbo': 'GPT-3.5' };
    modelBtn.addEventListener('click', e => { e.stopPropagation(); modelDrop.classList.toggle('open'); });
    modelOpts.forEach(opt => {
        opt.addEventListener('click', () => {
            activeModel = opt.dataset.model;
            modelLabel.textContent = modelDisplayNames[activeModel] || activeModel;
            modelOpts.forEach(o => o.classList.remove('active'));
            opt.classList.add('active');
            modelDrop.classList.remove('open');
            chatHistory = [];   // reset context when switching model
            addAIMsg(`<p>Switched to <span class="cb-hi">${modelDisplayNames[activeModel] || activeModel}</span>. Conversation context reset.</p>`);
        });
    });
    document.addEventListener('click', e => { if (!e.target.closest('#cbModelWrap')) modelDrop.classList.remove('open'); });

    /* ── file attachment ── */
    attachBtn?.addEventListener('click', () => fileInput.click());
    fileInput?.addEventListener('change', () => {
        if (fileInput.files[0]) {
            pendingFile = fileInput.files[0];
            attachBtn.classList.add('has-file');
            input.placeholder = `📎 ${pendingFile.name} — add a note or press Send`;
            input.focus();
        }
        fileInput.value = '';
    });

    /* ── export / share ── */
    shareBtn?.addEventListener('click', () => {
        const lines = [];
        messages.querySelectorAll('.cb-msg').forEach(msg => {
            const isUser = msg.classList.contains('cb-msg--user');
            const text = msg.querySelector('[class*="bubble"]')?.innerText?.trim();
            if (text) lines.push((isUser ? `Dr. ${docName}: ` : 'ChatGPT: ') + text);
        });
        const blob = new Blob([`Chatbot Session — ${new Date().toLocaleString()}\n\n` + lines.join('\n\n')], { type: 'text/plain' });
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
        a.download = `gpt-session-${new Date().toISOString().slice(0, 10)}.txt`;
        a.click(); URL.revokeObjectURL(a.href);
    });
})();
