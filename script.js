
/* =====================================
   GOKULNATH PORTFOLIO JAVASCRIPT
===================================== */


/* SPACE BACKGROUND */

const canvas = document.getElementById("space");
const ctx = canvas.getContext("2d");

let stars = [];
let width = 0;
let height = 0;

function resizeSpace() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * ratio;
    canvas.height = height * ratio;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    stars = Array.from({ length: 180 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.5 + .2,
        speed: Math.random() * .35 + .08,
        alpha: Math.random() * .7 + .2
    }));
}

window.addEventListener("resize", resizeSpace);
resizeSpace();

function animateSpace() {
    ctx.clearRect(0, 0, width, height);

    for (const star of stars) {
        star.y -= star.speed;

        if (star.y < 0) {
            star.y = height;
            star.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(180,225,255,${star.alpha})`;
        ctx.fill();
    }

    requestAnimationFrame(animateSpace);
}

animateSpace();


/* CURSOR LIGHT */

const cursorGlow = document.getElementById("cursorGlow");

window.addEventListener("mousemove", event => {
    cursorGlow.style.left = event.clientX + "px";
    cursorGlow.style.top = event.clientY + "px";
});


/* HERO TYPING ANIMATION */

const typingText = document.getElementById("typingText");

const roles = [
    "AI & Data Science Student",
    "Frontend & Backend Developer",
    "Founder of Janova Technologies",
    "Technology Enthusiast",
    "Creative Problem Solver"
];

let roleIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeRole() {
    const currentRole = roles[roleIndex];

    if (!deleting) {
        typingText.textContent = currentRole.substring(0, letterIndex + 1);
        letterIndex++;

        if (letterIndex === currentRole.length) {
            deleting = true;
            setTimeout(typeRole, 1500);
            return;
        }
    } else {
        typingText.textContent = currentRole.substring(0, letterIndex - 1);
        letterIndex--;

        if (letterIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeRole, deleting ? 45 : 85);
}

typeRole();


/* AVATAR MOUSE MOVEMENT */

const humanAvatar = document.getElementById("humanAvatar");

window.addEventListener("mousemove", event => {
    if (window.innerWidth < 800) return;

    const x = (event.clientX / window.innerWidth - .5) * 12;
    const y = (event.clientY / window.innerHeight - .5) * 8;

    humanAvatar.style.transform =
        `translateY(-8px) rotateY(${x}deg) rotateX(${-y}deg)`;
});

humanAvatar.addEventListener("mouseleave", () => {
    humanAvatar.style.transform = "";
});


/* SCROLL CAMERA / SECTION REVEAL */

const sections = document.querySelectorAll(".section-camera");

const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: .12
});

sections.forEach(section => {
    sectionObserver.observe(section);
});


/* =====================================
   PERSONAL PORTFOLIO CHATBOT
===================================== */

const chatToggle = document.getElementById("chatToggle");
const chatWindow = document.getElementById("chatWindow");
const closeChat = document.getElementById("closeChat");
const clearChat = document.getElementById("clearChat");

const chatInput = document.getElementById("chatInput");
const sendBtn = document.getElementById("sendBtn");
const chatMessages = document.getElementById("chatMessages");
const voiceBtn = document.getElementById("voiceBtn");
const speakReplies = document.getElementById("speakReplies");

chatToggle.addEventListener("click", () => {
    chatWindow.classList.toggle("active");

    if (chatWindow.classList.contains("active")) {
        chatInput.focus();
    }
});

closeChat.addEventListener("click", () => {
    chatWindow.classList.remove("active");
});


/* PERSONAL PROFILE DATA */

const gokulProfile = {
    name: "D. Gokulnath",
    course: "B.Tech Artificial Intelligence and Data Science",
    year: "Third year",
    college: "RVS College of Engineering and Technology",
    cgpa: "7.8",
    role: "Student, Developer and Founder",
    company: "Janova Technologies",
    companyWebsite: "https://janovatech.in",
    email: "gokulnath8958@gmail.com",
    phone: "+91 9360248958",

    skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "Python",
        "C",
        "C++",
        "Frontend Development",
        "Backend Development",
        "AI-assisted Development",
        "Website Development",
        "Application Development"
    ],

    languages: ["Tamil", "English", "German A1"],

    projects: [
        "EMG Sensor and Muscle Activity Analysis",
        "HUMANITY WITH CREDIT"
    ],

    workshops: "Conducted three workshops for a company.",

    experience:
        "Participated in college events and activities and gained experience in teamwork, communication and technical presentations."
};


/* ADD CHAT MESSAGE */

function addChatMessage(message, sender) {
    const div = document.createElement("div");

    div.className = sender === "user"
        ? "user-message"
        : "bot-message";

    // textContent prevents HTML injection from user messages
    div.textContent = message;

    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}


/* CHATBOT KNOWLEDGE AND RESPONSE ENGINE */

function getBotResponse(question) {
    const q = question.toLowerCase().trim();

    if (!q) {
        return "Please type a question. I can tell you about Gokulnath's profile.";
    }

    if (
        q.includes("hello") ||
        q.includes("hi") ||
        q.includes("hey") ||
        q.includes("good morning") ||
        q.includes("good evening")
    ) {
        return "Hello! 👋 Welcome to Gokulnath's portfolio. I'm his personal assistant. What would you like to know about his education, skills, projects or experience?";
    }

    if (
        q.includes("who is") ||
        q.includes("about gokul") ||
        q.includes("about me") ||
        q.includes("introduce") ||
        q.includes("your name") ||
        q.includes("who are you")
    ) {
        return `${gokulProfile.name} is a ${gokulProfile.year} ${gokulProfile.course} student at ${gokulProfile.college}. He is a developer, technology enthusiast and founder of ${gokulProfile.company}. He enjoys building digital solutions using programming and AI tools.`;
    }

    if (
        q.includes("education") ||
        q.includes("college") ||
        q.includes("study") ||
        q.includes("degree") ||
        q.includes("course") ||
        q.includes("cgpa") ||
        q.includes("marks")
    ) {
        return `Gokulnath is pursuing ${gokulProfile.course} at ${gokulProfile.college}. He is currently in his ${gokulProfile.year}. His CGPA is ${gokulProfile.cgpa}.`;
    }

    if (
        q.includes("skill") ||
        q.includes("technical") ||
        q.includes("programming") ||
        q.includes("coding") ||
        q.includes("language")
    ) {
        return `Gokulnath's technical skills include ${gokulProfile.skills.join(", ")}. His communication languages are Tamil and English, and he has German A1 knowledge.`;
    }

    if (
        q.includes("project") ||
        q.includes("portfolio work") ||
        q.includes("built") ||
        q.includes("developed")
    ) {
        return `Gokulnath is working on these projects:\n\n1. EMG Sensor & Muscle Activity Analysis: An EMG signal and muscle activity analysis concept focused on paralysis-patient assistance.\n\n2. HUMANITY WITH CREDIT: A social-impact platform concept that encourages people to help humans and animals through community contributions and credits.`;
    }

    if (
        q.includes("emg") ||
        q.includes("sensor") ||
        q.includes("paralysis") ||
        q.includes("healthcare")
    ) {
        return "The EMG project explores electromyography signals and muscle activity analysis. Its concept focuses on using sensor information to support assessment for paralysis-patient assistance. It is a developing project, not a clinically validated medical product.";
    }

    if (
        q.includes("humanity") ||
        q.includes("animal") ||
        q.includes("helping") ||
        q.includes("social impact")
    ) {
        return "HUMANITY WITH CREDIT is a social-impact application concept. It aims to encourage users to help people and animals in need. Users can report situations, support assistance activities and receive credits for verified contributions.";
    }

    if (
        q.includes("janova") ||
        q.includes("company") ||
        q.includes("founder") ||
        q.includes("startup")
    ) {
        return `Gokulnath is the founder of ${gokulProfile.company}. Its tagline is "Innovate. Automate. Elevate." The company focuses on technology-driven digital solutions. Website: ${gokulProfile.companyWebsite}`;
    }

    if (
        q.includes("workshop") ||
        q.includes("seminar") ||
        q.includes("training")
    ) {
        return `Gokulnath has ${gokulProfile.workshops} These activities helped him develop presentation, communication and technical knowledge-sharing skills.`;
    }

    if (
        q.includes("experience") ||
        q.includes("event") ||
        q.includes("leadership") ||
        q.includes("participation")
    ) {
        return `Gokulnath has participated in various college events and activities. ${gokulProfile.experience} He has also conducted three workshops for a company.`;
    }

    if (
        q.includes("contact") ||
        q.includes("email") ||
        q.includes("phone") ||
        q.includes("number") ||
        q.includes("reach")
    ) {
        return `You can contact Gokulnath using these details:\n\nEmail: ${gokulProfile.email}\nPhone: ${gokulProfile.phone}\n\nYou can also use the contact section on this portfolio.`;
    }

    if (
        q.includes("resume") ||
        q.includes("cv")
    ) {
        return "You can download Gokulnath's resume using the Download My Resume button in the Contact section. Make sure the resume.pdf file is placed in the portfolio folder.";
    }

    if (
        q.includes("github") ||
        q.includes("linkedin") ||
        q.includes("social media")
    ) {
        return "You can find the GitHub and LinkedIn links in the Home and Contact sections. The current links are placeholders, so they should be replaced with Gokulnath's actual profile URLs.";
    }

    if (
        q.includes("goal") ||
        q.includes("future") ||
        q.includes("career") ||
        q.includes("ambition")
    ) {
        return "Gokulnath is interested in growing as a technology professional, developing practical AI and software solutions, and building innovative products through Janova Technologies.";
    }

    if (
        q.includes("thank") ||
        q.includes("thanks")
    ) {
        return "You're welcome! 😊 Feel free to ask me anything else about Gokulnath.";
    }

    if (
        q.includes("help") ||
        q.includes("what can you do") ||
        q.includes("options")
    ) {
        return "I can help you learn about Gokulnath's:\n\n• Personal profile\n• Education and CGPA\n• Technical skills\n• EMG project\n• HUMANITY WITH CREDIT project\n• Janova Technologies\n• Workshops and experience\n• Contact details and resume";
    }

    return "That's an interesting question! I currently know about Gokulnath's education, skills, projects, Janova Technologies, workshops and contact details. Try asking me about one of those topics.";
}


/* SEND MESSAGE */

function sendMessage() {
    const question = chatInput.value.trim();

    if (!question) return;

    addChatMessage(question, "user");
    chatInput.value = "";

    const loading = document.createElement("div");
    loading.className = "bot-message";
    loading.textContent = "Thinking...";
    chatMessages.appendChild(loading);

    chatMessages.scrollTop = chatMessages.scrollHeight;

    setTimeout(() => {
        const answer = getBotResponse(question);

        loading.remove();
        addChatMessage(answer, "bot");

        if (speakReplies.checked) {
            speakText(answer);
        }
    }, 350);
}

sendBtn.addEventListener("click", sendMessage);

chatInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        sendMessage();
    }
});


/* SUGGESTED CHAT QUESTIONS */

document.querySelectorAll(".chat-suggestions button").forEach(button => {
    button.addEventListener("click", () => {
        chatInput.value = button.dataset.question;
        sendMessage();
    });
});


/* CLEAR CHAT */

clearChat.addEventListener("click", () => {
    chatMessages.innerHTML = "";

    addChatMessage(
        "Chat cleared! 👋 Ask me about Gokulnath's profile, skills, projects or experience.",
        "bot"
    );

    window.speechSynthesis?.cancel();
});


/* VOICE OUTPUT */

function speakText(text) {
    if (!("speechSynthesis" in window)) {
        addChatMessage("Speech output is not supported in this browser.", "bot");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-IN";
    speech.rate = 1;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
}


/* VOICE INPUT */

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (SpeechRecognition) {
    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    voiceBtn.addEventListener("click", () => {
        try {
            recognition.start();
            voiceBtn.textContent = "…";
        } catch (error) {
            addChatMessage("Voice recognition is already running. Please try again.", "bot");
        }
    });

    recognition.onresult = event => {
        const transcript = event.results[0][0].transcript;
        chatInput.value = transcript;
        sendMessage();
    };

    recognition.onerror = () => {
        addChatMessage("I couldn't hear that clearly. Please try again or type your question.", "bot");
    };

    recognition.onend = () => {
        voiceBtn.textContent = "🎤";
    };
} else {
    voiceBtn.addEventListener("click", () => {
        addChatMessage("Voice input is not supported in this browser. Please use a recent version of Chrome.", "bot");
    });
}


/* =====================================
   LOCAL ADMIN DASHBOARD
===================================== */

const adminOpen = document.getElementById("adminOpen");
const adminModal = document.getElementById("adminModal");
const adminClose = document.getElementById("adminClose");
const saveAdmin = document.getElementById("saveAdmin");

const adminName = document.getElementById("adminName");
const adminHeadline = document.getElementById("adminHeadline");
const adminAbout = document.getElementById("adminAbout");
const adminStatus = document.getElementById("adminStatus");


/* Load saved profile changes */

function loadAdminProfile() {
    const savedName = localStorage.getItem("gokulName");
    const savedHeadline = localStorage.getItem("gokulHeadline");
    const savedAbout = localStorage.getItem("gokulAbout");

    if (savedName) {
        document.querySelector(".avatar-label strong").textContent = savedName.toUpperCase();
        document.querySelector(".about-main h3").textContent = "Hello, I'm " + savedName + ".";
        adminName.value = savedName;
    }

    if (savedHeadline) {
        document.querySelector(".typing-line").textContent = savedHeadline;
        adminHeadline.value = savedHeadline;
    }

    if (savedAbout) {
        document.querySelector(".about-main p").textContent = savedAbout;
        adminAbout.value = savedAbout;
    }
}

loadAdminProfile();


/* Open admin panel */

adminOpen.addEventListener("click", () => {
    const pin = prompt("Enter demo admin PIN:");

    if (pin === "1234") {
        adminModal.classList.add("active");
        adminStatus.textContent = "";
    } else if (pin !== null) {
        alert("Incorrect PIN.");
    }
});


/* Close admin panel */

adminClose.addEventListener("click", () => {
    adminModal.classList.remove("active");
});

adminModal.addEventListener("click", event => {
    if (event.target === adminModal) {
        adminModal.classList.remove("active");
    }
});


/* Save profile */

saveAdmin.addEventListener("click", () => {
    const name = adminName.value.trim();
    const headline = adminHeadline.value.trim();
    const about = adminAbout.value.trim();

    if (!name || !headline || !about) {
        adminStatus.textContent = "Please fill in all fields.";
        return;
    }

    localStorage.setItem("gokulName", name);
    localStorage.setItem("gokulHeadline", headline);
    localStorage.setItem("gokulAbout", about);

    loadAdminProfile();

    adminStatus.textContent = "Profile updated successfully in this browser!";
});


/* Update chatbot profile if the browser reloads after admin changes */

