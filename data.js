// Cyber Safety Awareness App - Scam Stories Database
// All content in 3 languages: English, Tamil, Hindi

const cyberSafetyData = {
    // Language names for selector
    languages: {
        en: "English",
        ta: "தமிழ்",
        hi: "हिंदी"
    },

    // App title and navigation
    appTitle: {
        en: "Cyber Safety",
        ta: "சைபர் பாதுகாப்பு",
        hi: "साइबर सुरक्षा"
    },

    nav: {
        home: { en: "Home", ta: "முகப்பு", hi: "होम" },
        stories: { en: "Scam Stories", ta: "ஏமாற்று கதைகள்", hi: "धोखाधड़ी की कहानियाँ" },
        redFlags: { en: "Red Flags", ta: "சிவப்பு காவிகள்", hi: "लाल झंडे" },
        help: { en: "Help", ta: "உதவி", hi: "मदद" }
    },

    // Home screen content
    home: {
        welcome: {
            en: "Welcome Friend!",
            ta: "வணக்கம் நண்பரே!",
            hi: "नमस्ते दोस्त!"
        },
        subtitle: {
            en: "Learn to stay safe from online scams",
            ta: "ஆன்லைன் ஏமாற்றுதல்களில் இருந்து பாதுகாக்க கற்றுக்கொள்",
            hi: "ऑनलाइन धोखाधड़ी से बचने का सीखें"
        },
        tagline: {
            en: "Simple stories. Real examples. Stay safe!",
            ta: "எளிய கதைகள். உண்மையான எடுத்துக்காட்டுகள். பாதுகாப்பாக இரு!",
            hi: "आसान कहानियाँ। असली उदाहरण। सुरक्षित रहें!"
        },
        startBtn: {
            en: "Let's Learn!",
            ta: "கற்றுக்கொள்வோம்!",
            hi: "सीखना शुरू करें!"
        }
    },

    // Scam Stories Section
    stories: {
        title: {
            en: "Real Scam Stories",
            ta: "உண்மையான ஏமாற்று கதைகள்",
            hi: "असली धोखाधड़ी की कहानियाँ"
        },
        subtitle: {
            en: "These really happened. Learn from others' mistakes!",
            ta: "இவை உண்மையில் நடந்தவை. மற்றவர்களின் தவறுகளில் இருந்து கற்றுக்கொள்!",
            hi: "ये सच में हुई थी। दूसरों की गलतियों से सीखें!"
        },
        
        // Story 1: Ravi's fake bank call
        story1: {
            title: {
                en: "Ravi's ₹25,000 Loss",
                ta: "ரவியின் ₹25,000 இழப்பு",
                hi: "रवी की 25,000 रुपये की हानि"
            },
            preview: {
                en: "A phone call that cost ₹25,000...",
                ta: "₹25,000 இழப்புக்கு காரணமான தொலைபேசி அழைப்பு...",
                hi: "एक फोन कॉल जिसकी कीमत 25,000 रुपये थी..."
            },
            fullStory: {
                en: `📞 THE STORY OF RAVI

Ravi, a 28-year-old working in Chennai, received a call from a "bank manager."

The caller said:
🔴 "Your account is in danger!"
🔴 "We need to verify your identity"
🔴 "Tell us your OTP number"

Ravi got scared and shared the OTP.

💰 RESULT: ₹25,000 was stolen from his account!

😰 Ravi was devastated. He worked hard for that money.

🎯 WHAT WE LEARN:
• Banks NEVER ask for OTP
• Never share OTP with anyone
• If someone asks OTP → IT'S A SCAM!

✅ WHAT RAVI SHOULD HAVE DONE:
1. Hang up immediately
2. Call bank directly using official number
3. Report to 1930 cyber crime helpline`,
                
                ta: `📞 ரவியின் கதை

சென்னையில் வேலை செய்யும் 28 வயது ரவிக்கு ஒரு "வங்கி மேலாளர்" அழைப்பு வந்தது.

அழைப்பவர் கூறினார்:
🔴 "உங்கள் கணக்கு ஆபத்தில் இருக்கிறது!"
🔴 "உங்கள் அடையாளத்தை சரிபார்க்க வேண்டும்"
🔴 "உங்கள் OTP எண்ணை சொல்லுங்கள்"

ரவி பயந்து OTP ஐப் பகிர்ந்தார்.

💰 முடிவு: ₹25,000 அவரது கணக்கில் இருந்து திருடப்பட்டது!

😰 ரவி மிகவும் மனமழந்தார். அவர் அந்த பணத்துக்காக கடினமாக உழைத்தார்.

🎯 நாம் கற்றுக்கொள்ள வேண்டியது:
• வங்கிகள் ஒருபோதும் OTP கேட்பதில்லை
• யாரிடமும் OTP பகிர்ந்திடாதீர்கள்
• யாரேனும் OTP கேட்டால் → அது ஏமாற்று!

✅ ரவி செய்ய வேண்டியது:
1. உடனடியாக தொலைபேசியை வைத்துவிடுங்கள்
2. அதிகாரப்பூர்வ எண்ணைப் பயன்படுத்தி வங்கியை தொடர்பு கொள்ளுங்கள்
3. 1930 சைபர் குற்றம் ஹெல்ப்லைனைத் தொடர்பு கொள்ளுங்கள்`,
                
                hi: `📞 रवी की कहानी

चेन्नई में काम करने वाले 28 साल के रवी को एक "बैंक मैनेजर" से फोन आया।

फोन करने वाले ने कहा:
🔴 "आपका खाता खतरे में है!"
🔴 "हमें आपकी पहचान सत्यापित करनी है"
🔴 "हमें OTP नंबर बताइए"

रवी डर गया और OTP साझा कर दिया।

💰 परिणाम: उसके खाते से 25,000 रुपये चोरी हो गए!

😰 रवी बहुत दुखी था। उसने उस पैसे के लिए बहुत मेहनत की थी।

🎯 हमें क्या सीखना है:
• बैंक कभी OTP नहीं मांगते
• कभी किसी को OTP न बताएं
• अगर कोई OTP मांगे → यह धोखा है!

✅ रवी को क्या करना चाहिए था:
1. तुरंत फोन काट दें
2. आधिकारिक नंबर से बैंक को कॉल करें
3. 1930 साइबर क्राइम हेल्पलाइन पर रिपोर्ट करें`
            },
            lesson: {
                en: "Never share OTP with anyone!",
                ta: "யாரிடமும் OTP பகிர்ந்திடாதீர்கள்!",
                hi: "कभी किसी को OTP न बताएं!"
            },
            icon: "📞",
            color: "red"
        },

        // Story 2: UPI Scam
        story2: {
            title: {
                en: "The UPI Payment Scam",
                ta: "UPI பேமெண்ட் ஏமாற்று",
                hi: "UPI भुगतान धोखाधड़ी"
            },
            preview: {
                en: "Money vanished in seconds...",
                ta: "நேரத்தில் பணம் மறைந்துவிட்டது...",
                hi: "पैसे एक पल में गायब हो गए..."
            },
            fullStory: {
                en: `💸 THE UPI SCAM STORY

Priya, a shop owner in Coimbatore, got a message:

"Congratulations! You won ₹50,000"
"Just click this link and claim your prize"
"Limited time offer!"

Priya was excited and clicked the link.
It looked like a real UPI payment app.

She entered her UPI PIN.

💰 RESULT: ₹50,000 was stolen IMMEDIATELY!

😰 The "prize" was actually a fake app!

🎯 WHAT WE LEARN:
• Never click unknown links
• You can't "win" money without entering contests
• Fake apps steal your UPI PIN

✅ PROTECT YOURSELF:
1. Don't click random links
2. Only use official apps (PhonePe, GPay, Paytm)
3. Remember: If it sounds too good to be true → IT IS!`,
                
                ta: `💸 UPI ஏமாற்று கதை

கோயம்புத்தூரில் ஷாப் ஓனர் பிரியாவுக்கு இந்த செய்தி வந்தது:

"வாழ்த்துகள்! நீங்கள் ₹50,000 வெற்றியாளர்!"
"இந்த லிங்கை கிளிக் செய்து பரிசைப் பெற்றுக்கொள்ளுங்கள்"
"குறிப்பிட்ட நேர சலுகை!"

பிரியா மகிழ்வுடன் லிங்கை கிளிக் செய்தார்.
அது உண்மையான UPI பேமென்ட் போல் தெரிந்தது.

அவர் தனது UPI PIN உள்ளிட்டார்.

💰 முடிவு: உடனடியாக ₹50,000 திருடப்பட்டது!

😰 "பரிசு" உண்மையில் போலி பயன்பாடு!

🎯 நாம் கற்றுக்கொள்ள வேண்டியது:
• அறியப்படாத லிங்கை கிளிக் செய்ய வேண்டாம்
• போட்டிகளில் நுழையாமல் "வெற்றி" பெற முடியாது
• போலி பயன்பாடுகள் உங்கள் UPI PIN திருடும்

✅ உங்களைப் பாதுகாத்துக்கொள்ளுங்கள்:
1. சீரற்ற லிங்கை கிளிக் செய்ய வேண்டாம்
2. அதிகாரப்பூர்வ பயன்பாடுகளை மட்டும் பயன்படுத்துங்கள் (PhonePe, GPay, Paytm)
3. நினைவில் கொள்ளுங்கள்: நன்றாக இருந்தால் உண்மையாக இருக்காது → அது ஏமாற்று!`,
                
                hi: `💸 UPI धोखाधड़ी की कहानी

कोयंबटूर में दुकानदार प्रिया को यह संदेश आया:

"बधाई हो! आपने 50,000 रुपये जीते"
"बस इस लिंक पर क्लिक करें और अपनी प्राइज़ लें"
"सीमित समय का ऑफर!"

प्रिया उत्साहित हुई और लिंक पर क्लिक किया।
यह एक असली UPI पेमेंट ऐप जैसा दिख रहा था।

उसने अपना UPI PIN डाला।

💰 परिणाम: ₹50,000 तुरंत चोरी हो गए!

😰 "प्राइज़" असल में एक फर्जी ऐप थी!

🎯 हमें क्या सीखना है:
• अज्ञात लिंक पर क्लिक कभी न करें
• बिना प्रतियोगिता में भाग लिए आप "नहीं जीत सकते"
• फर्जी ऐप्स आपका UPI PIN चुरा लेते हैं

✅ खुद को बचाएं:
1. रैंडम लिंक पर क्लिक न करें
2. केवल आधिकारिक ऐप्स इस्तेमाल करें (PhonePe, GPay, Paytm)
3. याद रखें: अगर बहुत अच्छा लगे → यह धोखा है!`
            },
            lesson: {
                en: "If it sounds too good to be true → IT IS!",
                ta: "நன்றாக இருந்தால் உண்மையாக இருக்காது → ஏமாற்று!",
                hi: "अगर बहुत अच्छा लगे → यह धोखा है!"
            },
            icon: "💸",
            color: "orange"
        },

        // Story 3: Fake Job Offer
        story3: {
            title: {
                en: "Fake Job Offer",
                ta: "போலி வேலை வாய்ப்பு",
                hi: "नौकरी का फर्जी ऑफर"
            },
            preview: {
                en: "A dream job that was a nightmare...",
                ta: "ஒரு கனவு வேலை பயமுற்றக்கூடியதாக மாறியது...",
                hi: "एक सपनों की नौकरी जो बुरे सपने बन गई..."
            },
            fullStory: {
                en: `💼 THE FAKE JOB SCAM

Arun, a fresh graduate, received a message:

"Congratulations! You are selected for a bank job"
"Salary: ₹50,000 per month"
"Just pay ₹2,000 for processing fee"

Arun was so happy! He paid the fee.
Then they asked for more money...

💰 TOTAL LOST: ₹15,000!

😰 There was no job. Just criminals!

🎯 WHAT WE LEARN:
• Real jobs don't ask for money before joining
• Always verify with official websites
• Don't trust unknown job messages

✅ SAFE JOB SEARCHING:
1. Check company official website
2. Never pay for "processing fee"
3. If it seems easy money → SUSPICIOUS!`,
                
                ta: `💼 போலி வேலை ஏமாற்று

புது பட்டதாரி அருணுக்கு இந்த செய்தி வந்தது:

"வாழ்த்துகள்! நீங்கள் வங்கி வேலைக்குத் தேர்ந்தெடுக்கப்பட்டுள்ளீர்கள்"
"சம்பளம்: ₹50,000 மாதம்"
"பிராசசிங் கட்டணமாக ₹2,000 தாமே"

அருண் மிகவும் மகிழ்ந்தார்! அவர் கட்டணம் செலுத்தினார்.
பின் அவர்கள் மேலும் பணம் கேட்டார்கள்...

💰 மொத்த இழப்பு: ₹15,000!

😰 வேலை இல்லை. குற்றவாளிகள் மட்டுமே!

🎯 நாம் கற்றுக்கொள்ள வேண்டியது:
• உண்மையான வேலைகள் சேர்வதற்கு முன்பு பணம் கேட்பதில்லை
• எப்பொழுதும் அதிகாரப்பூர்வ வெப்சைட்டில் சரிபார்க்கவும்
• அறியப்படாத வேலை செய்திகளை நம்ப வேண்டாம்

✅ பாதுகாப்பான வேலை தேடல்:
1. நிறுவனத்தின் அதிகாரப்பூர்வ வெப்சைட்டை சரிபார்க்கவும்
2. "பிராசசிங் கட்டணம்"க்கு பணம் கொடுக்க வேண்டாம்
3. எளிதாக பணம் வருமென்றால் → சந்தேகமாக!`,
                
                hi: `💼 नौकरी की फर्जी धोखाधड़ी

ताज़ा स्नातक अरुण को यह मैसेज आया:

"बधाई हो! आपको बैंक की नौकरी मिल गई"
"सैलरी: 50,000 रुपये महीना"
"बस प्रोसेसिंग फीस के लिए 2,000 रुपये दें"

अरुण बहुत खुश हुआ! उसने पैसे दे दिए।
फिर उन्होंने और पैसे मांगे...

💰 कुल खोया: 15,000 रुपये!

😰 नौकरी नहीं थी। सिर्फ अपराधी थे!

🎯 हमें क्या सीखना है:
• असली नौकरी जॉइन करने से पहले पैसे नहीं मांगती
• हमेशा आधिकारिक वेबसाइट से सत्यापित करें
• अज्ञात नौकरी संदेशों पर विश्वास न करें

✅ सुरक्षित नौकरी खोज:
1. कंपनी की आधिकारिक वेबसाइट जांचें
2. "प्रोसेसिंग फीस" के लिए पैसे कभी न दें
• अगर आसान लगे → संदेहास्पद है!`
            },
            lesson: {
                en: "Real jobs don't ask for money upfront!",
                ta: "உண்மையான வேலைகள் முன்பணம் கேட்பதில்லை!",
                hi: "असली नौकरी पहले पैसे नहीं मांगती!"
            },
            icon: "💼",
            color: "purple"
        }
    },

    // Red Flags Section
    redFlags: {
        title: {
            en: "🚨 Red Flags - Danger Signs!",
            ta: "🚨 சிவப்பு காவிகள் - ஆபத்து சைகைகள்!",
            hi: "🚨 लाल झंडे - खतरे के संकेत!"
        },
        subtitle: {
            en: "If you see these → STOP and THINK!",
            ta: "இவைகளை பார்த்தால் → நிறுத்து மற்றும் சிந்தி!",
            hi: "ये देखें → रुकें और सोचें!"
        },
        
        flags: [
            {
                icon: "🔢",
                title: { en: "Asking for OTP", ta: "OTP கேட்பது", hi: "OTP मांगना" },
                message: { en: "🚫 REAL BANKS NEVER ASK OTP!", ta: "🚫 உண்மையான வங்கிகள் ஒருபோதும் OTP கேட்பதில்லை!", hi: "🚫 असली बैंक कभी OTP नहीं मांगते!" },
                action: { en: "Hang up immediately!", ta: "உடனடியாக தொலைபேசியை வைத்துவிடுங்கள்!", hi: "तुरंत फोन काट दें!" },
                priority: "high"
            },
            {
                icon: "🔗",
                title: { en: "Unknown Links", ta: "அறியப்படாத லிங்குகள்", hi: "अज्ञात लिंक" },
                message: { en: "🚫 DON'T CLICK RANDOM LINKS!", ta: "🚫 சீரற்ற லிங்கை கிளிக் செய்ய வேண்டாம்!", hi: "🚫 अज्ञात लिंक पर क्लिक न करें!" },
                action: { en: "Delete the message!", ta: "செய்தியை நீக்கிவிடுங்கள்!", hi: "मैसेज हटा दें!" },
                priority: "high"
            },
            {
                icon: "💰",
                title: { en: "Money for Prize", ta: "பரிசுக்காக பணம்", hi: "इनाम के पैसे" },
                message: { en: "🚫 YOU CAN'T WIN WITHOUT ENTERING!", ta: "🚫 நுழையாமல் வெல்ல முடியாது!", hi: "🚫 बिना भाग लिए नहीं जीत सकते!" },
                action: { en: "It's a scam! Ignore!", ta: "அது ஏமாற்று! புறக்கணித்துவிடுங்கள்!", hi: "यह धोखा है! नज़रअंदाज़ करें!" },
                priority: "high"
            },
            {
                icon: "📱",
                title: { en: "Remote Access Apps", ta: "ரிமோட் அக்சஸ் பயன்பாடுகள்", hi: "रिमोट एक्सेस ऐप्स" },
                message: { en: "🚫 DON'T INSTALL ANYDESK, TEAMVIEWER!", ta: "🚫 ANYDESK, TEAMVIEWER பயன்படுத்த வேண்டாம்!", hi: "🚫 ANYDESK, TEAMVIEWER इस्तेमाल न करें!" },
                action: { en: "Refuse to install!", ta: "நிறுவ த refuses செய்யுங்கள்!", hi: "इंस्टॉल करने से मना करें!" },
                priority: "high"
            },
            {
                icon: "🏦",
                title: { en: "Urgent Bank Actions", ta: "அவசர வங்கி நடவடிக்கைகள்", hi: "तुरंत बैंक कार्रवाई" },
                message: { en: "🚫 BANKS DON'T THREATEN YOU!", ta: "🚫 வங்கிகள் உங்களை அச்சுறுத்தாது!", hi: "🚫 बैंक आपको धमकाते नहीं!" },
                action: { en: "Call bank on official number!", ta: "அதிகாரப்பூர்வ எண்ணில் வங்கியை அழைக்கவும்!", hi: "आधिकारिक नंबर पर बैंक को कॉल करें!" },
                priority: "medium"
            },
            {
                icon: "👤",
                title: { en: "Unknown Callers", ta: "அறியப்படாத அழைப்பவர்கள்", hi: "अज्ञात कॉलर" },
                message: { en: "🚫 DON'T TRUST STRANGERS!", ta: "🚫 அந்நியர்களை நம்ப வேண்டாம்!", hi: "🚫 अजनबियों पर भरोसा न करें!" },
                action: { en: "Verify before believing!", ta: "நம்புவதற்கு முன்பு சரிபார்க்கவும்!", hi: "विश्वास करने से पहले जांचें!" },
                priority: "medium"
            }
        ]
    },

    // Help/Emergency Section
    help: {
        title: {
            en: "🆘 Need Help? One-Tap Actions!",
            ta: "🆘 உதவி வேண்டும்? ஒரு-டாப் செயல்கள்!",
            hi: "🆘 मदद चाहिए? एक-टैप कार्रवाई!"
        },
        subtitle: {
            en: "Don't panic! Here's what to do...",
            ta: "பயப்பட வேண்டாம்! இங்கே என்ன செய்ய வேண்டும்...",
            hi: "घबराइए नहीं! यह करें..."
        },

        emergency: {
            title: { en: "🚨 MONEY STOLEN?", ta: "🚨 பணம் திருடப்பட்டதா?", hi: "🚨 पैसे चोरी हो गए?" },
            steps: {
                en: [
                    "1. Call 1930 (Cyber Crime Helpline) IMMEDIATELY",
                    "2. Block your bank account",
                    "3. File complaint on cybercrime.gov.in",
                    "4. Save all screenshots as evidence"
                ],
                ta: [
                    "1. உடனடியாக 1930 (சைபர் குற்றம் ஹெல்ப்லைன்) அழைக்கவும்",
                    "2. உங்கள் வங்கி கணக்கை முடக்கவும்",
                    "3. cybercrime.gov.in இல் புகார் பதிவு செய்யவும்",
                    "4. அனைத்து ஸ்கிரீன்ஷாட்களையும் ஆதாரமாக சேமிக்கவும்"
                ],
                hi: [
                    "1. तुरंत 1930 (साइबर क्राइम हेल्पलाइन) पर कॉल करें",
                    "2. अपना बैंक खाता ब्लॉक करें",
                    "3. cybercrime.gov.in पर शिकायत दर्ज करें",
                    "4. सभी स्क्रीनशॉट साक्ष्य के रूप में सहेजें"
                ]
            },
            callBtn: { en: "📞 Call 1930 Now", ta: "📞 1930 ஐ இப்போது அழைக்கவும்", hi: "📞 1930 को अभी कॉल करें" }
        },

        quickHelp: [
            {
                icon: "📞",
                title: { en: "Cyber Crime Helpline", ta: "சைபர் குற்றம் ஹெல்ப்லைன்", hi: "साइबर क्राइम हेल्पलाइन" },
                number: "1930",
                description: { en: "24/7 Free Helpline", ta: "24/7 இலவச ஹெல்ப்லைன்", hi: "24/7 मुफ्त हेल्पलाइन" },
                action: { en: "Call Now", ta: "இப்போது அழைக்கவும்", hi: "अभी कॉल करें" }
            },
            {
                icon: "🌐",
                title: { en: "Report Online", ta: "ஆன்லைனில் புகார் செய்யவும்", hi: "ऑनलाइन रिपोर्ट करें" },
                number: "cybercrime.gov.in",
                description: { en: "File your complaint", ta: "உங்கள் புகாரை பதிவு செய்யவும்", hi: "शिकायत दर्ज करें" },
                action: { en: "Open Website", ta: "வெப்சைட் திறக்கவும்", hi: "वेबसाइट खोलें" }
            },
            {
                icon: "🚔",
                title: { en: "Police Emergency", ta: "போலீஸ் அவசரநிலை", hi: "पुलिस आपातकाल" },
                number: "112",
                description: { en: "All India Emergency", ta: "அகில இந்தியா அவசரநிலை", hi: "अखिल भारत आपातकाल" },
                action: { en: "Call 112", ta: "112 அழைக்கவும்", hi: "112 कॉल करें" }
            },
            {
                icon: "💬",
                title: { en: "WhatsApp Help", ta: "வாட்ஸ்அப் உதவி", hi: "व्हाट्सएप्प मदद" },
                number: "WhatsApp 97178-97178",
                description: { en: "Cyber safety queries", ta: "சைபர் பாதுகாப்பு கேள்விகள்", hi: "साइबर सुरक्षा प्रश्न" },
                action: { en: "Message on WhatsApp", ta: "வாட்ஸ்அப்பில் செய்தி", hi: "व्हाट्सएप्प पर संदेश" }
            }
        ],

        prevention: {
            title: { en: "🛡️ How to Stay Safe", ta: "🛡️ எப்படி பாதுகாப்பாக இருக்க வேண்டும்", hi: "🛡️ कैसे सुरक्षित रहें" },
            tips: {
                en: [
                    "✓ Use strong passwords (mix of letters, numbers, symbols)",
                    "✓ Enable 2FA on all important accounts",
                    "✓ Never share OTP with anyone - not even bank staff",
                    "✓ Only download apps from official stores (Play Store/App Store)",
                    "✓ Verify before clicking any link",
                    "✓ Keep your phone updated"
                ],
                ta: [
                    "✓ வலுவான கடவுச்சொற்கள் பயன்படுத்தவும் (எழுத்து, எண், சின்னங்கள் கலவை)",
                    "✓ முக்கிய கணக்குகளில் 2FA இயக்கவும்",
                    "✓ யாரிடமும் OTP பகிர்ந்திடாதீர்கள் - வங்கி ஊழியர்களுக்கும் கூட இல்லை",
                    "✓ அதிகாரப்பூர்வ கடைகளில் (Play Store/App Store) மட்டும் பயன்பாடுகளை பதிவிறக்கவும்",
                    "✓ கிளிக் செய்வதற்கு முன்பு சரிபார்க்கவும்",
                    "✓ உங்கள் போனை புதுப்பித்து வைத்திருக்கவும்"
                ],
                hi: [
                    "✓ मजबूत पासवर्ड इस्तेमाल करें (अक्षर, नंबर, चिह्न मिलाकर)",
                    "✓ महत्वपूर्ण खातों पर 2FA सक्षम करें",
                    "✓ किसी को भी OTP न बताएं - बैंक कर्मचारियों को भी नहीं",
                    "✓ केवल आधिकारिक स्टोर (Play Store/App Store) से ऐप्स डाउनलोड करें",
                    "✓ क्लिक करने से पहले जांच लें",
                    "✓ अपना फोन अपडेट रखें"
                ]
            }
        }
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = cyberSafetyData;
}
