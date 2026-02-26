// ========================================
// DATA - Extended with doctors & Oct 2026
// ========================================

const servicesData = {
    bleaching: {
        name: "Bleaching",
        description: "Professional teeth whitening to brighten your smile by several shades.",
        duration: "60-90 minutes",
        preparation: "Avoid coffee, tea, and red wine 24 hours before. Brush and floss thoroughly.",
        price: "$300-500",
        painLevel: "Minimal - slight sensitivity may occur",
        process: "We apply a protective gel to your gums, then use a whitening solution activated by LED light."
    },
    implant: {
        name: "Dental Implant",
        description: "Permanent tooth replacement that looks and functions like a natural tooth.",
        duration: "Multiple visits over 3-6 months",
        preparation: "Consultation required. May need bone grafting. Avoid smoking.",
        price: "$1,500-3,000 per tooth",
        painLevel: "Moderate - local anesthesia used, post-op pain managed with medication",
        process: "A titanium post is surgically placed in the jawbone, then topped with a crown after healing."
    },
    brackets: {
        name: "Brackets (Braces)",
        description: "Orthodontic treatment to straighten teeth and correct bite issues.",
        duration: "12-24 months average",
        preparation: "Dental cleaning recommended. X-rays and impressions needed.",
        price: "$3,000-7,000",
        painLevel: "Mild - discomfort after adjustments, manageable with over-the-counter pain relief",
        process: "Brackets are bonded to teeth and connected with wires, adjusted monthly to gradually shift teeth."
    },
    repair: {
        name: "Tooth Repair",
        description: "Fillings, crowns, or bonding to restore damaged teeth.",
        duration: "30-90 minutes",
        preparation: "Brush before appointment. Inform us of any allergies.",
        price: "$150-1,200 depending on extent",
        painLevel: "Minimal to moderate - local anesthesia used for most procedures",
        process: "Decay is removed, tooth is cleaned, and filling material or crown is applied and shaped."
    },
    xray: {
        name: "X-Ray",
        description: "Diagnostic imaging to detect cavities, bone loss, and other issues.",
        duration: "10-15 minutes",
        preparation: "Remove jewelry and metal objects. Inform us if pregnant.",
        price: "$25-200",
        painLevel: "None - completely painless",
        process: "A sensor is placed in your mouth while images are captured from outside."
    },
    consultation: {
        name: "Consultation",
        description: "Comprehensive oral examination and treatment planning.",
        duration: "30-45 minutes",
        preparation: "Bring medical history and list of current medications.",
        price: "$50-150 (often waived with treatment)",
        painLevel: "None - just examination and discussion",
        process: "Dr. Doe examines your teeth, gums, and jaw, discusses concerns, and recommends treatment."
    },
    goldcrowns: {
        name: "Gold Crowns",
        description: "Durable gold alloy crowns for long-lasting tooth restoration.",
        duration: "2 visits over 2-3 weeks",
        preparation: "Tooth preparation required. Temporary crown placed initially.",
        price: "$800-2,500 per crown",
        painLevel: "Moderate - local anesthesia used during preparation",
        process: "Tooth is shaped, impression taken, temporary crown placed. Final gold crown cemented at second visit."
    }
};

const availabilityData = {
    september2026: {
        label: "September 2026",
        days: [
            { date: 10, day: "Mon", slots: ["8:00", "9:00", "10:00", "11:00", "1:00", "2:00", "3:00", "4:00"] },
            { date: 11, day: "Tue", slots: ["8:30", "9:30", "10:30", "11:30", "1:30", "2:30", "3:30"] },
            { date: 12, day: "Wed", slots: ["8:00", "9:00", "10:00", "2:00", "3:00", "4:00"] },
            { date: 13, day: "Thu", slots: ["9:00", "10:00", "11:00", "1:00", "2:00", "3:00", "4:00", "5:00"] },
            { date: 14, day: "Fri", slots: ["9:30", "10:00", "10:30", "11:00", "2:00", "3:00", "4:00"] },
            { date: 15, day: "Sat", slots: ["10:00", "11:00", "1:00", "2:00"] },
            { date: 16, day: "Sun", slots: ["10:30", "11:30", "1:00", "2:00"] },
            { date: 17, day: "Mon", slots: ["8:00", "9:00", "10:00", "11:00", "1:00", "2:00", "3:00"] },
            { date: 18, day: "Tue", slots: ["9:00", "10:00", "11:00", "1:00", "2:00", "3:00", "4:00", "5:00"] },
            { date: 19, day: "Wed", slots: ["8:30", "9:30", "10:30", "2:00", "3:00"] },
            { date: 20, day: "Thu", slots: ["8:00", "9:00", "10:00", "11:00", "1:00", "2:00"] }
        ]
    },
    october2026: {
        label: "October 2026",
        days: [
            { date: 1, day: "Thu", slots: ["8:00", "9:00", "10:00", "11:00", "2:00", "3:00"] },
            { date: 2, day: "Fri", slots: ["9:00", "10:00", "11:00", "1:00", "2:00", "3:00", "4:00"] },
            { date: 5, day: "Mon", slots: ["8:00", "9:30", "10:30", "1:00", "2:00", "4:00"] },
            { date: 6, day: "Tue", slots: ["8:30", "9:30", "11:00", "1:30", "2:30", "3:30"] },
            { date: 7, day: "Wed", slots: ["9:00", "10:00", "11:00", "2:00", "3:00", "5:00"] },
            { date: 8, day: "Thu", slots: ["8:00", "9:00", "10:00", "1:00", "2:00", "3:00", "4:00"] },
            { date: 9, day: "Fri", slots: ["9:30", "10:30", "11:30", "2:00", "3:00"] },
            { date: 12, day: "Mon", slots: ["8:00", "9:00", "10:00", "11:00", "1:00", "4:00"] },
            { date: 13, day: "Tue", slots: ["9:00", "10:00", "2:00", "3:00", "4:00", "5:00"] },
            { date: 14, day: "Wed", slots: ["8:30", "9:30", "10:30", "1:00", "2:00"] },
            { date: 15, day: "Thu", slots: ["8:00", "9:00", "10:00", "11:00", "3:00", "4:00"] }
        ]
    },
    november2026: {
        label: "November 2026",
        days: [
            { date: 2, day: "Mon", slots: ["8:00", "9:00", "10:00", "2:00", "3:00"] },
            { date: 3, day: "Tue", slots: ["9:30", "10:30", "11:30", "1:00", "2:30"] },
            { date: 4, day: "Wed", slots: ["8:00", "9:00", "10:00", "11:00", "4:00"] },
            { date: 5, day: "Thu", slots: ["9:00", "10:00", "1:00", "2:00", "3:00", "5:00"] },
            { date: 6, day: "Fri", slots: ["8:30", "9:30", "10:30", "2:00", "3:30"] },
            { date: 9, day: "Mon", slots: ["8:00", "9:00", "11:00", "1:00", "2:00", "3:00"] },
            { date: 10, day: "Tue", slots: ["9:00", "10:00", "10:30", "1:30", "2:30", "4:00"] },
            { date: 11, day: "Wed", slots: ["8:30", "9:30", "10:30", "2:00", "3:00", "5:00"] },
            { date: 12, day: "Thu", slots: ["8:00", "9:00", "10:00", "11:00", "2:00", "3:00"] },
            { date: 13, day: "Fri", slots: ["9:30", "10:30", "1:00", "2:00", "3:00"] }
        ]
    }
};

// Ordered keys for navigation
const monthKeys = ["september2026", "october2026", "november2026"];

const testimonialsData = [
    {
        name: "Ryan Carter",
        avatar: "https://i.pravatar.cc/50?img=12",
        rating: 5,
        text: "Great experience! The dentist was very professional and gentle, explained every step clearly, and made the whole visit comfortable. Highly recommend!"
    },
    {
        name: "Sarah Johnson",
        avatar: "https://i.pravatar.cc/50?img=45",
        rating: 5,
        text: "Dr. Doe is amazing! I was nervous about my implant procedure, but he made me feel at ease. The results are perfect and the recovery was smooth."
    },
    {
        name: "Michael Chen",
        avatar: "https://i.pravatar.cc/50?img=33",
        rating: 5,
        text: "Best dental experience I've ever had. The office is modern, staff is friendly, and Dr. Doe really knows his stuff. My teeth have never looked better!"
    },
    {
        name: "Emily Rodriguez",
        avatar: "https://i.pravatar.cc/50?img=28",
        rating: 5,
        text: "I've been coming here for 3 years and wouldn't go anywhere else. Professional, caring, and always on time. The bleaching treatment gave me incredible results!"
    },
    {
        name: "David Thompson",
        avatar: "https://i.pravatar.cc/50?img=15",
        rating: 5,
        text: "Excellent service from start to finish. The consultation was thorough, and the treatment plan was explained perfectly. Very happy with my new crowns!"
    }
];

const doctorsData = [
    {
        id: "doe",
        name: "Dr. Michael Doe",
        specialty: "Cosmetic & General Dentistry",
        avatar: "https://i.pravatar.cc/80?img=11",
        rating: 4.9,
        reviews: 312,
        experience: "10 yrs",
        tags: ["Bleaching", "Implants", "Crowns"],
        available: "Available Today"
    },
    {
        id: "smith",
        name: "Dr. Sarah Smith",
        specialty: "Orthodontics",
        avatar: "https://i.pravatar.cc/80?img=47",
        rating: 4.8,
        reviews: 198,
        experience: "8 yrs",
        tags: ["Braces", "Aligners", "Retainers"],
        available: "Available Tomorrow"
    },
    {
        id: "chen",
        name: "Dr. Kevin Chen",
        specialty: "Oral Surgery & Implants",
        avatar: "https://i.pravatar.cc/80?img=53",
        rating: 4.9,
        reviews: 274,
        experience: "12 yrs",
        tags: ["Implants", "Extractions", "Surgery"],
        available: "Available Today"
    }
];

const chatResponses = {
    greetings: [
        "Hello! I'm the Bright Smile AI Consultant. How can I assist you with your dental needs today?",
        "Welcome to Bright Smile! I'm here to help answer your questions and schedule appointments. What can I do for you?",
        "Hi there! I'm your AI dental assistant. Feel free to ask me about our services or book an appointment!"
    ],

    procedures: {
        implant: "Dental implants are a permanent solution for missing teeth. The process involves surgically placing a titanium post in your jawbone, which acts as a tooth root. After healing (3-6 months), a crown is attached. It's done under local anesthesia, so discomfort is minimal. Would you like to schedule a consultation?",
        bleaching: "Teeth bleaching is a safe, effective way to brighten your smile! We use professional-grade whitening gel activated by LED light. The procedure takes 60-90 minutes and can lighten teeth by several shades. You may experience slight sensitivity afterward. Interested in booking?",
        brackets: "Braces (brackets) gradually straighten your teeth over 12-24 months. We'll bond brackets to your teeth and connect them with wires, adjusting monthly. There's mild discomfort after adjustments, but it's very manageable. Ready to start your journey to a perfect smile?",
        repair: "Tooth repairs include fillings, crowns, and bonding to fix cavities or damage. We use local anesthesia to keep you comfortable. Most repairs take 30-90 minutes. The sooner we address issues, the better! Would you like to check Dr. Doe's availability?",
        xray: "X-rays are quick, painless, and essential for detecting hidden dental issues. They take just 10-15 minutes and use very low radiation. Please remove jewelry and inform us if you're pregnant. Need to schedule one?",
        consultation: "A consultation includes a comprehensive exam where Dr. Doe checks your teeth, gums, and jaw. We'll discuss any concerns and create a personalized treatment plan. It's the perfect first step! Shall I show you available times?",
        goldcrowns: "Gold crowns are incredibly durable and long-lasting! They require two visits: first for tooth preparation and temporary crown, then final placement 2-3 weeks later. Gold is gentle on opposing teeth and rarely causes allergic reactions. Interested?"
    },

    pain: "Most dental procedures involve minimal discomfort thanks to modern anesthesia. For procedures like implants or repairs, we use local anesthesia so you won't feel pain during treatment. Some procedures may cause mild sensitivity afterward, which is easily managed with over-the-counter pain relief. Dr. Doe prioritizes your comfort!",

    preparation: "Preparation varies by procedure. Generally: brush and floss before your appointment, avoid eating 2 hours before if anesthesia is used, bring your medical history and medication list, and inform us of any allergies. For specific procedures, I can provide detailed instructions!",

    emergency: "I see this is an emergency! Let me prioritize the earliest available time slot for you. Emergency cases are seen as quickly as possible. Can you describe your symptoms? (severe pain, broken tooth, bleeding, etc.)",

    booking: "Great! To book your appointment, please: 1️⃣ Select a service above, 2️⃣ Choose a date from the calendar, 3️⃣ Pick a time slot, and 4️⃣ Confirm your details in the booking form. Or I can help you directly — which service are you interested in?",

    confirm: "Your appointment details look great! Click **Confirm Booking** in the form above, and I'll send you a confirmation right away. Is there anything else you need to know before your visit?",

    disclaimer: "⚠️ Please note: This AI advice does not replace a physical examination by Dr. Michael Doe. For accurate diagnosis and treatment, please schedule an in-person consultation.",

    fallback: "I'm here to help with dental inquiries, procedure explanations, and appointment booking. You can ask me about: specific treatments (implants, bleaching, etc.), pain management, preparation tips, or scheduling. What would you like to know?"
};

// Export for Node environments (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { servicesData, availabilityData, monthKeys, testimonialsData, doctorsData, chatResponses };
}
