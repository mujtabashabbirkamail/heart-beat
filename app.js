particlesJS('particles-js', {
    particles: {
        number: { value: 80, density: { enable: true, value_area: 800 } },
        color: { value: "#ff6b9d" },
        shape: { type: "circle" },
        opacity: { value: 0.5, random: true },
        size: { value: 3, random: true },
        line_linked: {
            enable: true,
            distance: 150,
            color: "#ff6b9d",
            opacity: 0.4,
            width: 1
        },
        move: {
            enable: true,
            speed: 2,
            direction: "none",
            random: true,
            straight: false,
            out_mode: "out",
            bounce: false
        }
    },
    interactivity: {
        detect_on: "canvas",
        events: {
            onhover: { enable: true, mode: "repulse" },
            onclick: { enable: true, mode: "push" }
        }
    }
});
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: 'smooth'
    });
}
function openEnvelope() {
    const envelope = document.querySelector('.envelope');
    envelope.style.transform = 'rotateY(180deg) scale(1.1)';
    
    setTimeout(() => {
        envelope.style.transform = 'rotateY(0deg) scale(1.1)';
    }, 600);
}
function showResponse(type) {
    const modal = document.getElementById('responseModal');
    const modalMessage = document.getElementById('modalMessage');
    
    let message = '';
    if (type === 'yes') {
        message = `
            <div class="happy-response">
                <div style="font-size: 4rem; margin-bottom: 1rem;">🎉💖</div>
                <h3>That's amazing!</h3>
                <p>How about we plan for this weekend? You can message me whenever you're free!</p>
                <p><small>P.S. This made my day! 😊</small></p>
            </div>
        `;
    } else {
        message = `
            <div class="maybe-response">
                <div style="font-size: 4rem; margin-bottom: 1rem;">☕✨</div>
                <h3>No problem at all!</h3>
                <p>Whenever you feel comfortable, I'll be here. Take your time!</p>
                <p><small>Thanks for being honest 😊</small></p>
            </div>
        `;
    }
    
    modalMessage.innerHTML = message;
    modal.style.display = 'flex';
    sendNotification(type);
}
function closeModal() {
    document.getElementById('responseModal').style.display = 'none';
}
function sendNotification(type) {
    const responses = {
        'yes': ['Yay! Looking forward to it!', 'Best news all day!', 'Coffee time! ☕'],
        'maybe': ['No rush at all!', 'Whenever works for you!', 'Thanks for considering!']
    };
    
    const randomMsg = responses[type][Math.floor(Math.random() * responses[type].length)];
    const notif = document.createElement('div');
    notif.className = 'notification';
    notif.textContent = randomMsg;
    notif.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${type === 'yes' ? '#4CAF50' : '#FF9800'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideInRight 0.5s ease;
    `;
    
    document.body.appendChild(notif);
    
    setTimeout(() => {
        notif.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => notif.remove(), 500);
    }, 3000);
}
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 5px 30px rgba(255, 107, 157, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(255, 105, 180, 0.1)';
    }
});
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.moment-card, .photo-item');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
});
function handleProposalResponse(response) {
    const modal = document.createElement('div');
    modal.className = 'proposal-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 3000;
        animation: fadeIn 0.3s ease;
    `;
    
    let message = '';
    let emoji = '';
    let color = '';
    
    switch(response) {
        case 'yes':
            message = `
                <div style="font-size: 6rem; margin-bottom: 1rem;">🎉💍💖</div>
                <h2 style="color: #ff6b9d; font-family: 'Dancing Script', cursive; font-size: 3rem;">
                    You Said YES!
                </h2>
                <p style="font-size: 1.2rem; margin: 1rem 0;">
                    This is the happiest moment of my life! ❤️
                </p>
                <p style="font-size: 1.2rem;">
                    I promise to cherish you forever and make you the happiest!
                </p>
                <div style="margin-top: 2rem;">
                    <button onclick="celebrate()" style="
                        background: linear-gradient(45deg, #ff6b9d, #ff8e6b);
                        color: white;
                        border: none;
                        padding: 1rem 2rem;
                        border-radius: 50px;
                        font-size: 1.2rem;
                        cursor: pointer;
                        margin: 1rem;
                    ">
                        Let's Celebrate! 🎊
                    </button>
                </div>
            `;
            color = '#ff6b9d';
            break;
            
        case 'time':
            message = `
                <div style="font-size: 6rem; margin-bottom: 1rem;">⏳💭</div>
                <h2 style="color: #FF9800; font-family: 'Dancing Script', cursive;">
                    I Understand
                </h2>
                <p style="font-size: 1.2rem; margin: 1rem 0;">
                    Take all the time you need. I'll be here, waiting patiently.
                </p>
                <p style="font-size: 1.2rem;">
                    Thank you for being honest with me. 💝
                </p>
            `;
            color = '#FF9800';
            break;
            
        case 'friend':
            message = `
                <div style="font-size: 6rem; margin-bottom: 1rem;">🤝💝</div>
                <h2 style="color: #2196F3; font-family: 'Dancing Script', cursive;">
                    Always Your Friend
                </h2>
                <p style="font-size: 1.2rem; margin: 1rem 0;">
                    I respect your decision completely.
                </p>
                <p style="font-size: 1.2rem;">
                    Our friendship means the world to me, and that will never change.
                </p>
                <p style="font-style: italic; margin-top: 1rem;">
                    Thank you for being in my life.
                </p>
            `;
            color = '#2196F3';
            break;
    }
    
    modal.innerHTML = `
        <div style="
            background: white;
            padding: 3rem;
            border-radius: 30px;
            max-width: 500px;
            width: 90%;
            text-align: center;
            animation: popIn 0.5s ease;
            border-top: 10px solid ${color};
        ">
            ${message}
            <button onclick="this.closest('.proposal-modal').remove()" style="
                margin-top: 2rem;
                background: #f5f5f5;
                border: none;
                padding: 0.8rem 2rem;
                border-radius: 50px;
                cursor: pointer;
            ">
                Close
            </button>
        </div>
    `;
    
    document.body.appendChild(modal);
    sendProposalNotification(response);
}
function celebrate() {
    for(let i = 0; i < 50; i++) {
        createFirework();
    }
    const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-happy-birthday-horn-576.mp3');
    audio.play().catch(e => console.log("Audio play failed"));
    createConfetti();
}

function createFirework() {
    const firework = document.createElement('div');
    firework.innerHTML = '✨';
    firework.style.cssText = `
        position: fixed;
        font-size: 2rem;
        z-index: 4000;
        pointer-events: none;
        animation: firework 1s ease-out forwards;
    `;
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;
    
    firework.style.left = `${x}px`;
    firework.style.top = `${y}px`;
    
    document.body.appendChild(firework);
    
    setTimeout(() => firework.remove(), 1000);
}

function createConfetti() {
    const colors = ['#ff6b9d', '#ff8e6b', '#4CAF50', '#2196F3', '#FFEB3B'];
    
    for(let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            top: -20px;
            z-index: 4000;
            border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
            animation: confettiFall ${Math.random() * 3 + 2}s linear forwards;
        `;
        
        confetti.style.left = `${Math.random() * 100}vw`;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 5000);
    }
}
const proposalStyles = document.createElement('style');
proposalStyles.textContent = `
    @keyframes firework {
        0% { transform: scale(0); opacity: 1; }
        100% { transform: scale(1); opacity: 0; }
    }
    
    @keyframes confettiFall {
        0% { transform: translateY(0) rotate(0deg); opacity: 1; }
        100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;
document.head.appendChild(proposalStyles);

function sendProposalNotification(response) {
    const messages = {
        'yes': ['YESSSS! 🎉', 'My heart is dancing! 💃', 'Best day ever! 🥳'],
        'time': ['I understand completely 💝', 'Take your time ⏳', 'Patiently waiting 😊'],
        'friend': ['Friends forever 🤝', 'Our bond remains 💞', 'Always here for you 🌟']
    };
    
    const notif = document.createElement('div');
    notif.className = 'proposal-notif';
    notif.textContent = messages[response][Math.floor(Math.random() * messages[response].length)];
    notif.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${response === 'yes' ? '#4CAF50' : response === 'time' ? '#FF9800' : '#2196F3'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        z-index: 4000;
        animation: slideInRight 0.5s ease;
    `;
    
    document.body.appendChild(notif);
    
    setTimeout(() => {
        notif.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => notif.remove(), 500);
    }, 4000);
}
window.addEventListener('load', () => {
    setTimeout(() => {
        if(window.scrollY > document.body.scrollHeight * 0.6) {
            document.getElementById('proposal')?.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }
    }, 30000); 
});
async function sendEmailNotification(answer, userMessage = "") {
    const templateParams = {
        to_name: "mujtaba", 
        from_name: "yumna", 
        answer: answer,
        message: userMessage || "No additional message",
        time: new Date().toLocaleString(),
        page_url: window.location.href
    };

    try {
        await emailjs.send(
            "service_id", 
            "template_id",
            templateParams
        );
        console.log("Email sent successfully!");
    } catch (error) {
        console.error("Email send failed:", error);
        saveToLocalStorage(answer, userMessage);
    }
}
function saveToLocalStorage(answer, message) {
    const responses = JSON.parse(localStorage.getItem('proposalResponses') || '[]');
    responses.push({
        answer,
        message,
        timestamp: new Date().toISOString(),
        ip: await getIP() 
    });
    localStorage.setItem('proposalResponses', JSON.stringify(responses));
}
if(prompt("Enter admin password:") === "ILoveYou2024") {
    showAdminPanel();
}