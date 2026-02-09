// Cyber Safety Awareness App - Main Application Logic
// Simple, story-based cyber safety education

// ============================================
// GLOBAL STATE
// ============================================
let currentLanguage = 'en';
let currentSection = 'home';

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Check if user already selected language
    const savedLang = localStorage.getItem('cyberSafetyLang');
    if (savedLang && ['en', 'ta', 'hi'].includes(savedLang)) {
        currentLanguage = savedLang;
        showApp();
    } else {
        // Show language modal
        document.getElementById('languageModal').classList.remove('hidden');
    }
    
    // Load content based on language
    updateContent();
});

// ============================================
// LANGUAGE FUNCTIONS
// ============================================
function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('cyberSafetyLang', lang);
    showApp();
    updateContent();
    showToast(getTranslation('toast', 'languageChanged'));
}

function showLanguageModal() {
    document.getElementById('languageModal').classList.remove('hidden');
}

function showApp() {
    document.getElementById('languageModal').classList.add('hidden');
    document.getElementById('app').classList.remove('hidden');
    updateContent();
}

// ============================================
// TRANSLATION HELPER
// ============================================
function getTranslation(obj, key) {
    if (cyberSafetyData[obj] && cyberSafetyData[obj][key]) {
        return cyberSafetyData[obj][key][currentLanguage] || cyberSafetyData[obj][key]['en'];
    }
    return key;
}

// ============================================
// NAVIGATION
// ============================================
function showSection(sectionName) {
    currentSection = sectionName;
    
    // Update nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('onclick').includes(sectionName)) {
            btn.classList.add('active');
        }
    });
    
    // Update sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionName).classList.add('active');
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// ============================================
// CONTENT UPDATE
// ============================================
function updateContent() {
    // Update header
    document.getElementById('appTitle').textContent = getTranslation('appTitle', currentLanguage);
    document.getElementById('currentLangName').textContent = cyberSafetyData.languages[currentLanguage].toUpperCase();
    
    // Update navigation
    updateNavigation();
    
    // Update home section
    updateHomeSection();
    
    // Update stories section
    updateStoriesSection();
    
    // Update red flags section
    updateRedFlagsSection();
    
    // Update help section
    updateHelpSection();
    
    // Update footer
    document.getElementById('footerText').textContent = 
        currentLanguage === 'en' ? "Stay Safe. Stay Informed. Share with Family! 💙" :
        currentLanguage === 'ta' ? "பாதுகாப்பாக இருக்கவும். அறிந்து கொள்ளவும். குடும்பத்துடன் பகிர்ந்துகொள்ளவும்! 💙" :
        "सुरक्षित रहें। जानकारी रखें। परिवार के साथ साझा करें! 💙";
}

function updateNavigation() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        const langKey = btn.getAttribute('data-' + currentLanguage);
        if (langKey) {
            btn.querySelector('span').textContent = langKey;
        }
    });
}

function updateHomeSection() {
    document.getElementById('welcomeText').textContent = getTranslation('home', 'welcome');
    document.getElementById('homeSubtitle').textContent = getTranslation('home', 'subtitle');
    document.getElementById('tagline').textContent = getTranslation('home', 'tagline');
    document.getElementById('learnBtn').textContent = getTranslation('home', 'startBtn');
    document.getElementById('helpBtn').textContent = currentLanguage === 'en' ? "Get Help" : 
        currentLanguage === 'ta' ? "உதவி பெற" : "मदद लें";
    document.getElementById('msgText').textContent = 
        currentLanguage === 'en' ? "Share this app with your family and friends!" :
        currentLanguage === 'ta' ? "உங்கள் குடும்பத்தினருக்கும் நண்பர்களுக்கும் இந்த பயன்பாட்டைப் பகிருங்கள்!" :
        "इस ऐप को अपने परिवार और दोस्तों के साथ साझा करें!";
    document.getElementById('shareBtn').textContent = 
        currentLanguage === 'en' ? "Share Now" :
        currentLanguage === 'ta' ? "இப்போது பகிர்" : "अभी साझा करें";
    
    // Update stats labels
    document.getElementById('statStories').textContent = 
        currentLanguage === 'en' ? "Scam Stories" :
        currentLanguage === 'ta' ? "ஏமாற்று கதைகள்" : "धोखाधड़ी की कहानियाँ";
    document.getElementById('statFlags').textContent = 
        currentLanguage === 'en' ? "Red Flags" :
        currentLanguage === 'ta' ? "எச்சரிக்கைகள்" : "लाल झंडे";
    document.getElementById('statHelps').textContent = 
        currentLanguage === 'en' ? "Emergency Contacts" :
        currentLanguage === 'ta' ? "அவசர தொடர்புகள்" : "आपातकालीन संपर्क";
}

// ============================================
// STORIES SECTION
// ============================================
function updateStoriesSection() {
    document.getElementById('storiesTitle').textContent = getTranslation('stories', 'title');
    document.getElementById('storiesSubtitle').textContent = getTranslation('stories', 'subtitle');
    
    const container = document.getElementById('storiesContainer');
    container.innerHTML = '';
    
    const storyKeys = ['story1', 'story2', 'story3'];
    
    storyKeys.forEach((storyKey, index) => {
        const story = cyberSafetyData.stories[storyKey];
        const card = document.createElement('div');
        card.className = 'story-card';
        card.onclick = () => openStoryModal(storyKey);
        
        card.innerHTML = `
            <div class="story-card-header">
                <span class="story-icon">${story.icon}</span>
                <h3 class="story-title">${story.title[currentLanguage]}</h3>
            </div>
            <p class="story-preview">${story.preview[currentLanguage]}</p>
            <span class="read-more">
                📖 ${currentLanguage === 'en' ? "Read Full Story" : 
                   currentLanguage === 'ta' ? "முழு கதையைப் படிக்க" : "पूरी कहानी पढ़ें"}
                <span>→</span>
            </span>
        `;
        
        container.appendChild(card);
    });
}

function openStoryModal(storyKey) {
    const story = cyberSafetyData.stories[storyKey];
    
    document.getElementById('modalStoryIcon').textContent = story.icon;
    document.getElementById('modalStoryTitle').textContent = story.title[currentLanguage];
    document.getElementById('modalStoryContent').textContent = story.fullStory[currentLanguage];
    document.getElementById('lessonText').textContent = story.lesson[currentLanguage];
    document.getElementById('gotItBtn').textContent = 
        currentLanguage === 'en' ? "Got It!" :
        currentLanguage === 'ta' ? "புரிந்தது!" : "समझ गया!";
    
    document.getElementById('storyModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeStoryModal() {
    document.getElementById('storyModal').classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// ============================================
// RED FLAGS SECTION
// ============================================
function updateRedFlagsSection() {
    document.getElementById('redFlagsTitle').textContent = getTranslation('redFlags', 'title');
    document.getElementById('redFlagsSubtitle').textContent = getTranslation('redFlags', 'subtitle');
    
    const container = document.getElementById('redFlagsContainer');
    container.innerHTML = '';
    
    const redFlags = cyberSafetyData.redFlags.flags;
    
    redFlags.forEach(flag => {
        const card = document.createElement('div');
        card.className = `redflag-card ${flag.priority}-priority`;
        
        card.innerHTML = `
            <div class="redflag-header">
                <span class="redflag-icon">${flag.icon}</span>
                <h3 class="redflag-title">${flag.title[currentLanguage]}</h3>
            </div>
            <p class="redflag-message">${flag.message[currentLanguage]}</p>
            <div class="redflag-action">
                <span>✅</span>
                <span>${flag.action[currentLanguage]}</span>
            </div>
        `;
        
        container.appendChild(card);
    });
    
    document.getElementById('reminderText').textContent = 
        currentLanguage === 'en' ? "Remember: If someone asks for OTP, it's ALWAYS a scam!" :
        currentLanguage === 'ta' ? "நினைவில் கொள்ளுங்கள்: யாரேனும் OTP கேட்டால், அது எப்பொழுதும் ஏமாற்று!" :
        "याद रखें: अगर कोई OTP मांगे, तो यह हमेशा धोखा है!";
}

// ============================================
// HELP SECTION
// ============================================
function updateHelpSection() {
    document.getElementById('helpTitle').textContent = getTranslation('help', 'title');
    document.getElementById('helpSubtitle').textContent = getTranslation('help', 'subtitle');
    
    // Emergency card
    document.getElementById('moneyStolenTitle').textContent = 
        currentLanguage === 'en' ? "Money Stolen?" :
        currentLanguage === 'ta' ? "பணம் திருடப்பட்டதா?" : "पैसे चोरी हो गए?";
    
    const steps = cyberSafetyData.help.emergency.steps[currentLanguage];
    const stepsContainer = document.getElementById('emergencySteps');
    stepsContainer.innerHTML = '';
    steps.forEach(step => {
        const p = document.createElement('p');
        p.textContent = step;
        stepsContainer.appendChild(p);
    });
    
    document.getElementById('callBtnText').textContent = 
        currentLanguage === 'en' ? "Call 1930 Now" :
        currentLanguage === 'ta' ? "1930 ஐ இப்போது அழைக்கவும்" : "1930 को अभी कॉल करें";
    
    // Quick contacts
    document.getElementById('quickHelpTitle').textContent = 
        currentLanguage === 'en' ? "Quick Help Numbers" :
        currentLanguage === 'ta' ? "விரைவு உதவி எண்கள்" : "त्वरित सहायता संख्याएं";
    
    const contactsContainer = document.getElementById('contactsContainer');
    contactsContainer.innerHTML = '';
    
    const contacts = cyberSafetyData.help.quickHelp;
    contacts.forEach(contact => {
        const card = document.createElement('div');
        card.className = 'contact-card';
        card.onclick = () => callNumber(contact.number);
        
        card.innerHTML = `
            <span class="contact-icon">${contact.icon}</span>
            <div class="contact-info">
                <div class="contact-title">${contact.title[currentLanguage]}</div>
                <div class="contact-number">${contact.number}</div>
                <div class="contact-desc">${contact.description[currentLanguage]}</div>
            </div>
            <button class="contact-action">${contact.action[currentLanguage]}</button>
        `;
        
        contactsContainer.appendChild(card);
    });
    
    // Prevention tips
    document.getElementById('staySafeTitle').textContent = 
        currentLanguage === 'en' ? "How to Stay Safe" :
        currentLanguage === 'ta' ? "எப்படி பாதுகாப்பாக இருக்க வேண்டும்" : "कैसे सुरक्षित रहें";
    
    const tips = cyberSafetyData.help.prevention.tips[currentLanguage];
    const tipsContainer = document.getElementById('preventionTips');
    tipsContainer.innerHTML = '';
    tips.forEach(tip => {
        const p = document.createElement('p');
        p.textContent = tip;
        tipsContainer.appendChild(p);
    });
}

// ============================================
// HELPLINE & CALLING
// ============================================
function callHelpline() {
    const phoneNumber = '1930';
    window.location.href = `tel:${phoneNumber}`;
}

function callNumber(number) {
    // Remove any non-numeric characters except +
    const cleanNumber = number.replace(/[^+\d]/g, '');
    window.location.href = `tel:${cleanNumber}`;
}

// ============================================
// SHARING
// ============================================
function shareApp() {
    const shareText = 
        currentLanguage === 'en' ? 
            "🛡️ Cyber Safety App - Learn to protect yourself from online scams!\n\nSimple stories, real examples. Share with your family! 📱" :
        currentLanguage === 'ta' ?
            "🛡️ சைபர் பாதுகாப்பு பயன்பாடு - ஆன்லைன் ஏமாற்றுதல்களில் இருந்து உங்களைப் பாதுகாக்க கற்றுக்கொள்ளுங்கள்!\n\nஎளிய கதைகள், உண்மையான எடுத்துக்காட்டுகள். உங்கள் குடும்பத்துடன் பகிர்ந்துகொள்ளுங்கள்! 📱" :
        "🛡️ साइबर सुरक्षा ऐप - ऑनलाइन धोखाधड़ी से खुद को बचाना सीखें!\n\nआसान कहानियाँ, असली उदाहरण। अपने परिवार के साथ साझा करें! 📱";
    
    if (navigator.share) {
        navigator.share({
            title: 'Cyber Safety App',
            text: shareText,
            url: window.location.href
        }).catch(console.error);
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(shareText).then(() => {
            showToast(
                currentLanguage === 'en' ? "Text copied! Share with family & friends!" :
                currentLanguage === 'ta' ? "உரை நகலெடுக்கப்பட்டது! குடும்பத்தினருக்கும் நண்பர்களுக்கும் பகிருங்கள்!" :
                "टेक्स्ट कॉपी हुआ! परिवार और दोस्तों के साथ साझा करें!"
            );
        }).catch(() => {
            showToast(
                currentLanguage === 'en' ? "Share this app with your family! 💙" :
                "इस ऐप को अपने परिवार के साथ साझा करें! 💙"
            );
        });
    }
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message;
    toast.classList.remove('hidden');
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}

// ============================================
// KEYBOARD NAVIGATION
// ============================================
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeStoryModal();
    }
});

// ============================================
// SWIPE NAVIGATION (Mobile)
// ============================================
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        const sections = ['home', 'stories', 'redflags', 'help'];
        const currentIndex = sections.indexOf(currentSection);
        
        if (diff > 0 && currentIndex < sections.length - 1) {
            // Swipe left - go to next section
            showSection(sections[currentIndex + 1]);
        } else if (diff < 0 && currentIndex > 0) {
            // Swipe right - go to previous section
            showSection(sections[currentIndex - 1]);
        }
    }
}

// ============================================
// SERVICE WORKER (For PWA functionality)
// ============================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Service worker can be added for offline functionality
        console.log('Cyber Safety App loaded successfully!');
    });
}
