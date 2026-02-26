// ========================================
// THEME MANAGER  (dark / light mode)
// ========================================
(function initTheme() {
    const saved = localStorage.getItem('dental-theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
})();

function setupThemeToggle() {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;
    btn.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const next = isDark ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('dental-theme', next);
        btn.title = next === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    });
}

// ========================================
// APPLICATION STATE
// ========================================
let currentState = {
    selectedDate: null,
    selectedTime: null,
    selectedService: null,
    reservationType: 'consultation',
    currentMonthIndex: 0,  // index into monthKeys array
    chatHistory: [],
    isTyping: false
};

// ========================================
// UTILITIES
// ========================================
function getTime() {
    const now = new Date();
    return now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

// ========================================
// TOAST NOTIFICATION
// ========================================
function showToast(title, message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastTitle = toast.querySelector('.toast-title');
    const toastMsg = document.getElementById('toastMessage');
    const toastIcon = toast.querySelector('.toast-icon');

    toastTitle.textContent = title;
    toastMsg.textContent = message;
    toastIcon.textContent = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️';
    toast.style.borderLeftColor = type === 'success' ? 'var(--green)' : type === 'error' ? 'var(--red)' : 'var(--primary)';

    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

document.getElementById('toastClose').addEventListener('click', () => {
    document.getElementById('toast').classList.remove('show');
});

// ========================================
// BOOKING MODAL
// ========================================
function openBookingModal() {
    const modal = document.getElementById('bookingModal');
    const subtitle = document.getElementById('modalSubtitle');
    const summaryDate = document.getElementById('summaryDate');
    const summaryTime = document.getElementById('summaryTime');
    const summaryService = document.getElementById('summaryService');

    // Populate summary
    const monthData = availabilityData[monthKeys[currentState.currentMonthIndex]];
    summaryDate.textContent = currentState.selectedDate
        ? `${currentState.selectedDate.day}, ${monthData.label.split(' ')[0]} ${currentState.selectedDate.date}`
        : '—';
    summaryTime.textContent = currentState.selectedTime || '—';
    summaryService.textContent = currentState.selectedService
        ? servicesData[currentState.selectedService].name
        : 'General Appointment';
    subtitle.textContent = currentState.selectedDate && currentState.selectedTime
        ? `${currentState.selectedDate.day} · ${currentState.selectedTime} · ${servicesData[currentState.selectedService]?.name || 'General'}`
        : 'Fill in your details to confirm';

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Focus the name field
    setTimeout(() => document.getElementById('patientName').focus(), 300);
}

function closeBookingModal() {
    document.getElementById('bookingModal').classList.remove('active');
    document.body.style.overflow = '';
}

function confirmBooking() {
    const name = document.getElementById('patientName').value.trim();
    const phone = document.getElementById('patientPhone').value.trim();

    if (!name) {
        document.getElementById('patientName').focus();
        document.getElementById('patientName').style.borderColor = 'var(--red)';
        setTimeout(() => document.getElementById('patientName').style.borderColor = '', 2000);
        return;
    }
    if (!phone) {
        document.getElementById('patientPhone').focus();
        document.getElementById('patientPhone').style.borderColor = 'var(--red)';
        setTimeout(() => document.getElementById('patientPhone').style.borderColor = '', 2000);
        return;
    }

    const monthData = availabilityData[monthKeys[currentState.currentMonthIndex]];
    const dateStr = currentState.selectedDate
        ? `${currentState.selectedDate.day}, ${monthData.label.split(' ')[0]} ${currentState.selectedDate.date}`
        : 'your selected date';
    const timeStr = currentState.selectedTime || 'your selected time';
    const serviceStr = currentState.selectedService ? servicesData[currentState.selectedService].name : 'General Appointment';

    closeBookingModal();

    showToast(
        'Appointment Confirmed! 🎉',
        `${serviceStr} booked for ${dateStr} at ${timeStr}. See you soon, ${name}!`
    );

    // Chat confirmation
    setTimeout(() => {
        addAIMessage(`✅ Your **${serviceStr}** appointment has been confirmed for **${dateStr}** at **${timeStr}**. We'll see you then, ${name}! A confirmation will be sent to your phone. Is there anything else I can help you with?`);
    }, 800);

    // Reset form
    document.getElementById('patientName').value = '';
    document.getElementById('patientPhone').value = '';
    document.getElementById('patientEmail').value = '';
    document.getElementById('patientNotes').value = '';

    // Reset selected time slot UI
    document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
    currentState.selectedTime = null;
}

// Modal event listeners
document.getElementById('modalClose').addEventListener('click', closeBookingModal);
document.getElementById('modalCancel').addEventListener('click', closeBookingModal);
document.getElementById('modalConfirm').addEventListener('click', confirmBooking);
document.getElementById('bookingModal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeBookingModal();
});
// Hero book button
document.getElementById('heroBookBtn').addEventListener('click', openBookingModal);

// Schedule collapse
document.getElementById('scheduleCollapseBtn').addEventListener('click', () => {
    const content = document.getElementById('scheduleContent');
    const btn = document.getElementById('scheduleCollapseBtn');
    const isHidden = content.style.display === 'none';
    content.style.display = isHidden ? 'grid' : 'none';
    btn.classList.toggle('collapsed', !isHidden);
});

// Theme toggle
setupThemeToggle();

// ========================================
// CALENDAR FUNCTIONALITY
// ========================================
function renderCalendar() {
    const calendarDays = document.getElementById('calendarDays');
    const calendarMonth = document.getElementById('calendarMonth');
    calendarDays.innerHTML = '';

    const monthKey = monthKeys[currentState.currentMonthIndex];
    const monthData = availabilityData[monthKey];
    calendarMonth.textContent = monthData.label;

    // Reset selected date when changing months
    currentState.selectedDate = null;
    currentState.selectedTime = null;
    document.getElementById('timeSlots').innerHTML = '<p class="no-slots-msg">← Select a date to view available times</p>';

    monthData.days.forEach((dayData, index) => {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';

        // Auto-select first day
        if (index === 0) {
            dayElement.classList.add('selected');
            currentState.selectedDate = dayData;
        }

        dayElement.innerHTML = `
            <span class="day-name">${dayData.day}</span>
            <span class="day-number">${dayData.date}</span>
        `;

        dayElement.addEventListener('click', () => selectDate(dayData, dayElement));
        calendarDays.appendChild(dayElement);
    });

    updateTimeSlots();
}

function initializeCalendar() {
    // Navigation buttons
    document.getElementById('calPrev').addEventListener('click', () => {
        if (currentState.currentMonthIndex > 0) {
            currentState.currentMonthIndex--;
            renderCalendar();
        } else {
            showToast('No Earlier Months', 'September 2026 is the first available month.', 'info');
        }
    });

    document.getElementById('calNext').addEventListener('click', () => {
        if (currentState.currentMonthIndex < monthKeys.length - 1) {
            currentState.currentMonthIndex++;
            renderCalendar();
        } else {
            showToast('No Later Months', 'No more months available for booking.', 'info');
        }
    });

    renderCalendar();
}

function selectDate(dayData, element) {
    document.querySelectorAll('.calendar-day').forEach(day => day.classList.remove('selected'));
    element.classList.add('selected');
    currentState.selectedDate = dayData;
    currentState.selectedTime = null;
    updateTimeSlots();
}

function updateTimeSlots() {
    const timeSlotsContainer = document.getElementById('timeSlots');

    if (!currentState.selectedDate) {
        timeSlotsContainer.innerHTML = '<p class="no-slots-msg">← Select a date first</p>';
        return;
    }

    timeSlotsContainer.innerHTML = '<div class="time-slot-grid"></div>';
    const grid = timeSlotsContainer.querySelector('.time-slot-grid');

    currentState.selectedDate.slots.forEach((time, index) => {
        const slotElement = document.createElement('div');
        slotElement.className = 'time-slot';
        slotElement.textContent = time;

        if (currentState.reservationType === 'emergency' && index === 0) {
            slotElement.classList.add('emergency-slot');
        }

        slotElement.addEventListener('click', () => selectTimeSlot(time, slotElement));
        grid.appendChild(slotElement);
    });
}

function selectTimeSlot(time, element) {
    document.querySelectorAll('.time-slot').forEach(slot => slot.classList.remove('selected'));
    element.classList.add('selected');
    currentState.selectedTime = time;

    const monthData = availabilityData[monthKeys[currentState.currentMonthIndex]];
    const monthName = monthData.label.split(' ')[0];
    const serviceStr = currentState.selectedService ? ` for **${servicesData[currentState.selectedService].name}**` : '';

    addAIMessage(`Perfect! I've noted **${time}** on **${currentState.selectedDate.day}, ${monthName} ${currentState.selectedDate.date}**${serviceStr}. Click **Book Appointment** or fill in your details to confirm this ${currentState.reservationType} appointment.`);

    // Auto-open modal after a short delay
    setTimeout(openBookingModal, 500);
}

// ========================================
// SERVICE CARDS
// ========================================
function initializeServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card');

    serviceCards.forEach(card => {
        card.addEventListener('click', () => {
            const service = card.dataset.service;

            // Toggle selected state
            const wasSelected = card.classList.contains('selected');
            serviceCards.forEach(c => c.classList.remove('selected'));

            if (!wasSelected) {
                card.classList.add('selected');
                currentState.selectedService = service;

                const serviceInfo = servicesData[service];
                addAIMessage(`I see you're interested in **${serviceInfo.name}** (${serviceInfo.price}). ${chatResponses.procedures[service]}`);
                scrollChatToBottom();
            } else {
                currentState.selectedService = null;
            }
        });
    });
}

// ========================================
// RESERVATION TYPE
// ========================================
function initializeReservationType() {
    const radioButtons = document.querySelectorAll('input[name="reservation"]');

    radioButtons.forEach(radio => {
        radio.addEventListener('change', (e) => {
            currentState.reservationType = e.target.value;
            updateTimeSlots();

            if (e.target.value === 'emergency') {
                addAIMessage(chatResponses.emergency);
                scrollChatToBottom();
            }
        });
    });
}

// ========================================
// CHATBOT FUNCTIONALITY
// ========================================
function initializeChatbot() {
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendBtn');
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotContent = document.getElementById('chatbotContent');
    const quickActionBtns = document.querySelectorAll('.quick-action-btn');

    sendBtn.addEventListener('click', sendMessage);

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    chatbotToggle.addEventListener('click', () => {
        const isCollapsed = chatbotContent.classList.contains('collapsed');
        chatbotContent.classList.toggle('collapsed');
        chatbotToggle.classList.toggle('collapsed', !isCollapsed);
        chatbotToggle.title = isCollapsed ? 'Collapse' : 'Expand';
    });

    quickActionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.textContent.toLowerCase();

            if (action.includes('schedule')) {
                addUserMessage('I want to schedule an appointment');
                setTimeout(() => addAIMessage(chatResponses.booking), 600);
            } else if (action.includes('procedures') || action.includes('dental')) {
                addUserMessage('Tell me about dental procedures');
                setTimeout(() => addAIMessage('I can explain any of our services: **Bleaching**, **Implants**, **Brackets**, **Repairs**, **X-Rays**, **Consultations**, and **Gold Crowns**. Which service would you like to know about?'), 600);
            } else if (action.includes('history')) {
                addUserMessage('What about my past medical history?');
                setTimeout(() => addAIMessage('Please bring your complete medical history and current medication list to your appointment. This helps Dr. Doe provide the safest, most effective care. Any allergies or health conditions are especially important to note!'), 600);
            } else if (action.includes('post-treatment') || action.includes('care')) {
                addUserMessage('How do I care for my teeth after treatment?');
                setTimeout(() => addAIMessage('Post-treatment care varies by procedure. Generally: avoid hard foods for 24 hours, take prescribed medications as directed, use ice packs for any swelling, maintain gentle oral hygiene, and attend follow-up appointments. I can provide specific instructions for any procedure!'), 600);
            }

            scrollChatToBottom();
        });
    });

    // Greeting after short delay
    setTimeout(() => {
        addAIMessage(chatResponses.greetings[0]);
        setTimeout(() => addAIMessage(chatResponses.disclaimer), 1200);
    }, 600);
}

function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const message = chatInput.value.trim();
    if (!message) return;

    addUserMessage(message);
    chatInput.value = '';

    showTypingIndicator();

    setTimeout(() => {
        hideTypingIndicator();
        const response = generateAIResponse(message);
        addAIMessage(response);
    }, 900 + Math.random() * 800);
}

function generateAIResponse(message) {
    const msg = message.toLowerCase();

    if (msg.match(/\b(hi|hello|hey|greetings|morning|afternoon|evening)\b/))
        return chatResponses.greetings[Math.floor(Math.random() * chatResponses.greetings.length)];

    if (msg.match(/\b(hurt|pain|painful|sore|sensitive|ache|aching|uncomfortable)\b/))
        return chatResponses.pain;

    if (msg.match(/\b(prepare|preparation|ready|before|eat|drink|fast)\b/))
        return chatResponses.preparation;

    if (msg.match(/\b(emergency|urgent|asap|now|immediate|severe|swollen|swelling|bleeding|broken|cracked|knocked)\b/)) {
        currentState.reservationType = 'emergency';
        const emergencyRadio = document.querySelector('input[value="emergency"]');
        if (emergencyRadio) { emergencyRadio.checked = true; updateTimeSlots(); }
        return chatResponses.emergency;
    }

    if (msg.match(/\b(book|schedule|appointment|reserve|available|availability|when|slot|time)\b/))
        return chatResponses.booking;

    if (msg.match(/\b(confirm|confirmed|done|finalize|complete)\b/))
        return chatResponses.confirm;

    if (msg.match(/\b(cost|price|fee|how much|expensive|cheap|afford|insurance)\b/))
        return 'Our prices vary by service. Bleaching starts at $300, consultations from $50 (often waived with treatment), X-rays from $25, fillings from $150, implants from $1,500, braces from $3,000, and gold crowns from $800. Many procedures are covered by insurance — please check with your provider!';

    if (msg.match(/\b(doctor|dentist|dr|specialist|who)\b/))
        return 'Our team includes **Dr. Michael Doe** (Cosmetic & General, 10 yrs), **Dr. Sarah Smith** (Orthodontics, 8 yrs), and **Dr. Kevin Chen** (Oral Surgery & Implants, 12 yrs). All are highly rated specialists. Which one would you like to see?';

    if (msg.match(/\b(hour|open|close|office|location|address|parking|direction)\b/))
        return 'Our clinic is open Monday–Friday 8AM–6PM and Saturday 10AM–3PM. We are located at 123 Dental Ave, Suite 200. Free parking is available. Would you like to schedule a visit?';

    // Check specific services in message
    if (msg.includes('bleach') || msg.includes('whiten')) { currentState.selectedService = 'bleaching'; return chatResponses.procedures.bleaching; }
    if (msg.includes('implant')) { currentState.selectedService = 'implant'; return chatResponses.procedures.implant; }
    if (msg.includes('brace') || msg.includes('bracket') || msg.includes('align')) { currentState.selectedService = 'brackets'; return chatResponses.procedures.brackets; }
    if (msg.includes('repair') || msg.includes('fill') || msg.includes('cavity') || msg.includes('decay')) { currentState.selectedService = 'repair'; return chatResponses.procedures.repair; }
    if (msg.includes('x-ray') || msg.includes('xray') || msg.includes('scan') || msg.includes('image')) { currentState.selectedService = 'xray'; return chatResponses.procedures.xray; }
    if (msg.includes('consult') || msg.includes('check') || msg.includes('exam')) { currentState.selectedService = 'consultation'; return chatResponses.procedures.consultation; }
    if (msg.includes('crown') || msg.includes('gold')) { currentState.selectedService = 'goldcrowns'; return chatResponses.procedures.goldcrowns; }

    // Check all procedure keywords
    for (const [key, value] of Object.entries(chatResponses.procedures)) {
        if (msg.includes(key)) { currentState.selectedService = key; return value; }
    }

    if (msg.match(/\b(thank|thanks|thank you|appreciate|great|awesome|perfect|excellent)\b/))
        return "You're very welcome! 😊 I'm always here if you have more questions. Don't forget to book your appointment if you haven't already — we'd love to see your smile!";

    return chatResponses.fallback;
}

function addUserMessage(text) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'chat-message user-message';
    messageDiv.innerHTML = `
        <img src="https://i.pravatar.cc/40?img=33" alt="You" class="message-avatar">
        <div class="message-content">
            <div class="message-header">
                <span class="message-author">You</span>
                <span class="message-time">${getTime()}</span>
            </div>
            <p class="message-text">${text}</p>
        </div>
    `;
    chatMessages.appendChild(messageDiv);
    scrollChatToBottom();
    currentState.chatHistory.push({ role: 'user', text });
}

function addAIMessage(text) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'chat-message ai-message';
    // Convert **bold** markdown to <strong>
    const formattedText = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    messageDiv.innerHTML = `
        <img src="https://i.pravatar.cc/40?img=49" alt="AI" class="message-avatar">
        <div class="message-content">
            <div class="message-header">
                <span class="message-author">AI Consultant</span>
                <span class="message-time">${getTime()}</span>
            </div>
            <p class="message-text">${formattedText}</p>
        </div>
    `;
    chatMessages.appendChild(messageDiv);
    scrollChatToBottom();
    currentState.chatHistory.push({ role: 'ai', text });
}

function showTypingIndicator() {
    if (document.getElementById('typingIndicator')) return;
    const chatMessages = document.getElementById('chatMessages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'chat-message ai-message';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = `
        <img src="https://i.pravatar.cc/40?img=49" alt="AI" class="message-avatar">
        <div class="message-content">
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        </div>
    `;
    chatMessages.appendChild(typingDiv);
    scrollChatToBottom();
}

function hideTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) indicator.remove();
}

function scrollChatToBottom() {
    const chatMessages = document.getElementById('chatMessages');
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// ========================================
// SEARCH BUTTON
// ========================================
function initializeSearch() {
    document.getElementById('searchBtn').addEventListener('click', () => {
        const type = currentState.reservationType;

        if (type === 'emergency') {
            updateTimeSlots();
            addAIMessage("🚨 I've highlighted the **earliest available time slot** for your emergency appointment. Please select it to proceed immediately.");
        } else if (!currentState.selectedDate) {
            addAIMessage(`Please select a date from the calendar to see available **${type}** appointment slots.`);
        } else {
            addAIMessage(`Showing available **${type}** slots for **${currentState.selectedDate.day}, ${currentState.selectedDate.date}**. Select a time to continue.`);
        }

        scrollChatToBottom();
    });
}

// ========================================
// DOCTORS SECTION
// ========================================
function initializeDoctors() {
    const grid = document.getElementById('doctorsGrid');
    if (!grid) return;

    doctorsData.forEach(doc => {
        const stars = '★'.repeat(Math.round(doc.rating)) + '☆'.repeat(5 - Math.round(doc.rating));
        const tagsHTML = doc.tags.map(t => `<span class="doctor-tag">${t}</span>`).join('');
        const card = document.createElement('div');
        card.className = 'doctor-card';
        card.innerHTML = `
            <div class="doctor-top">
                <img src="${doc.avatar}" alt="${doc.name}" class="doctor-avatar">
                <div>
                    <div class="doctor-name">${doc.name}</div>
                    <div class="doctor-specialty">${doc.specialty}</div>
                    <div class="doctor-rating">
                        <span class="stars">${stars}</span>
                        <span>${doc.rating} (${doc.reviews} reviews)</span>
                    </div>
                </div>
            </div>
            <div class="doctor-tags">${tagsHTML}</div>
            <div class="doctor-footer">
                <span class="doctor-availability">${doc.available}</span>
                <button class="btn-book-doctor" data-doctor="${doc.id}">Book</button>
            </div>
        `;
        grid.appendChild(card);
    });

    // Book buttons on doctor cards
    grid.querySelectorAll('.btn-book-doctor').forEach(btn => {
        btn.addEventListener('click', () => {
            const docId = btn.dataset.doctor;
            const doctor = doctorsData.find(d => d.id === docId);
            addAIMessage(`Great choice! **${doctor.name}** specializes in ${doctor.specialty}. Please select a date and time slot from the calendar above, and I'll help you book with them.`);
            scrollChatToBottom();
            // Scroll up to calendar
            document.querySelector('.schedule-section').scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// ========================================
// NAV ACTIVE STATE
// ========================================
function initializeNav() {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
            item.classList.add('active');
        });
    });
}

// ========================================
// INITIALIZATION
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    initializeCalendar();
    initializeServiceCards();
    initializeReservationType();
    initializeChatbot();
    initializeSearch();
    initializeDoctors();
    initializeNav();

    console.log('🦷 Bright Smile Dental Booking System initialized!');
    console.log('📅 Calendar ready —', monthKeys.length, 'months available');
    console.log('💬 AI Chatbot ready');
    console.log('👨‍⚕️ Doctors loaded:', doctorsData.length);
});
