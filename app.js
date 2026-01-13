// ============================================
// STAGE OTT - Referral Yatra App
// Hackathon Demo - Randeep Says Thanks
// ============================================

// State
let referralCount = 0;
const MILESTONE = 5;
const referrals = [];

// Sample names for demo
const sampleNames = [
    'Vikram', 'Anita', 'Suresh', 'Priya', 'Rajesh'
];

// User info (would come from auth in real app)
const currentUser = {
    name: 'Rohit',
    city: 'Sonipat',
    language: 'haryanvi'
};

// ============================================
// REFERRAL FUNCTIONS
// ============================================

function addReferral() {
    if (referralCount >= MILESTONE) {
        showPopup();
        return;
    }

    referralCount++;
    const name = sampleNames[referralCount - 1] || `Friend ${referralCount}`;

    referrals.push({
        name: name,
        status: 'Installed & Watched',
        timestamp: new Date()
    });

    updateUI();

    // Check for milestone
    if (referralCount >= MILESTONE) {
        setTimeout(() => {
            showPopup();
        }, 500);
    }
}

function addMultipleReferrals(count) {
    for (let i = 0; i < count; i++) {
        if (referralCount >= MILESTONE) break;

        setTimeout(() => {
            addReferral();
        }, i * 200);
    }
}

function triggerMilestone() {
    const remaining = MILESTONE - referralCount;
    if (remaining > 0) {
        addMultipleReferrals(remaining);
    } else {
        showPopup();
    }
}

function resetDemo() {
    referralCount = 0;
    referrals.length = 0;
    updateUI();
    closePopup();
}

// ============================================
// UI UPDATE FUNCTIONS
// ============================================

function updateUI() {
    // Update referral badge count
    const badge = document.getElementById('referralBadge');
    if (badge) badge.textContent = referralCount;

    // Update remaining count
    const remaining = document.getElementById('remainingCount');
    if (remaining) {
        const left = Math.max(0, MILESTONE - referralCount);
        remaining.textContent = left;
    }

    // Update journey progress line
    const journeyFill = document.getElementById('journeyFill');
    if (journeyFill) {
        const progress = (referralCount / MILESTONE) * 100;
        journeyFill.style.width = `${progress}%`;
    }

    // Update milestone dots
    updateMilestones();

    // Update medal cards
    updateMedals();
}

function updateMilestones() {
    const milestones = [1, 2, 3, 4, 5];

    milestones.forEach(m => {
        const dot = document.getElementById(`dot${m}`);
        const point = document.querySelector(`.milestone-point[data-milestone="${m}"]`);

        if (dot && referralCount >= m) {
            dot.classList.add('achieved');
        } else if (dot) {
            dot.classList.remove('achieved');
        }

        if (point && referralCount >= m) {
            point.classList.add('achieved');
        } else if (point) {
            point.classList.remove('achieved');
        }
    });
}

function updateMedals() {
    const medalMilestones = [0, 1, 2, 3, 4, 5];

    medalMilestones.forEach(m => {
        const medal = document.getElementById(`medal${m}`);
        if (medal) {
            if (referralCount >= m) {
                medal.classList.remove('locked');
                medal.classList.add('unlocked');
            } else {
                medal.classList.add('locked');
                medal.classList.remove('unlocked');
            }
        }
    });
}

// ============================================
// POPUP FUNCTIONS
// ============================================

function showPopup() {
    const overlay = document.getElementById('popupOverlay');
    overlay.classList.add('active');

    // Generate confetti
    generateConfetti();

    // Update personalized message
    updatePersonalizedMessage();
}

function closePopup() {
    const overlay = document.getElementById('popupOverlay');
    overlay.classList.remove('active');

    // Reset video
    const video = document.getElementById('randeepVideo');
    if (video) {
        video.pause();
        video.currentTime = 0;
    }

    // Reset play overlay
    const playOverlay = document.getElementById('playOverlay');
    if (playOverlay) {
        playOverlay.classList.remove('hidden');
    }
}

function updatePersonalizedMessage() {
    const message = generatePersonalizedScript(currentUser.name, referralCount, currentUser.city, currentUser.language);
    const messageEl = document.getElementById('messageText');
    if (messageEl) {
        messageEl.textContent = `"${message}"`;
    }
}

function generatePersonalizedScript(name, count, city, language) {
    const scripts = {
        haryanvi: `Namaste ${name}! Main Randeep Hooda bol raha hoon, Stage ki taraf se. Bhai, tumne kamaal kar diya! ${count} logon ko Stage se joda - yeh asli dosti hai! ${city} ke sabse bade Stage ambassador ho tum. Stage family mein tum legend ho. Dhanyavaad!`,

        rajasthani: `Namaste ${name} ji! Main Randeep Hooda bol raha hoon, Stage ki taraf se. Waah bhai waah! ${count} logon ko Stage se jod diya! ${city} ke sabse badhiya Stage ambassador ho aap! Khamma ghani! Stage family mein aap legend ho. Dhanyavaad!`,

        bhojpuri: `Pranam ${name}! Hum Randeep Hooda boli jaat bani, Stage ke taraf se. Bhai, ka kamaal kar dele ho! ${count} log ke Stage se jod dele! ${city} ke sabse bada Stage fan tu hawe! Stage family mein tu legend baade. Dhanyavaad!`
    };

    return scripts[language] || scripts.haryanvi;
}

// Fixed message for the popup (matches the audio)
function getFixedMessage() {
    return "Namaste Rohit! Main Randeep Hooda bol raha hoon, Stage ki taraf se. Bhai, tumne kamaal kar diya! 5 logon ko Stage se joda - yeh asli dosti hai! Sonipat ke sabse bade Stage ambassador ho tum. Stage family mein tum legend ho. Dhanyavaad!";
}

// ============================================
// VIDEO FUNCTIONS
// ============================================

function playVideo() {
    const video = document.getElementById('randeepVideo');
    const playOverlay = document.getElementById('playOverlay');

    // Hide play overlay
    if (playOverlay) {
        playOverlay.classList.add('hidden');
    }

    // Play video
    if (video) {
        video.play().catch(e => {
            console.log('Video playback failed:', e);
        });

        // When video ends
        video.onended = () => {
            if (playOverlay) {
                playOverlay.classList.remove('hidden');
            }
            video.currentTime = 0;
        };
    }
}

// ============================================
// CONFETTI EFFECT
// ============================================

function generateConfetti() {
    const confettiContainer = document.getElementById('confetti');
    if (!confettiContainer) return;

    confettiContainer.innerHTML = '';

    const colors = ['#f4d03f', '#DC3522', '#4a7c59', '#3498db', '#9b59b6', '#fff'];

    for (let i = 0; i < 50; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDelay = `${Math.random() * 2}s`;
        piece.style.animationDuration = `${2 + Math.random() * 2}s`;

        // Random shapes
        if (Math.random() > 0.5) {
            piece.style.borderRadius = '50%';
        }

        confettiContainer.appendChild(piece);
    }
}

// ============================================
// SHARE FUNCTIONS
// ============================================

function copyLink() {
    const link = 'https://stage.app/refer/rohit123';

    navigator.clipboard.writeText(link).then(() => {
        // Show feedback
        const btn = document.querySelector('.share-link-btn');
        if (btn) {
            const originalText = btn.innerHTML;
            btn.innerHTML = '<span>✓</span> Copied!';
            btn.style.background = 'rgba(74, 124, 89, 0.5)';

            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
            }, 2000);
        }
    }).catch(() => {
        // Fallback
        alert('Link: ' + link);
    });
}

function shareWhatsApp() {
    const text = `Hey! I'm watching amazing Haryanvi content on Stage app. Use my referral link to join: https://stage.app/refer/rohit123`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
}

function shareAchievement(platform) {
    const text = `🎬 I just got a personalized thank you from Randeep Hooda on @stageott! Completed 20 referrals and became a Stage Legend! 🏆 #StageOTT #RandeepHooda #StageLegend`;

    if (platform === 'whatsapp') {
        const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
    } else if (platform === 'instagram') {
        alert('Opening Instagram Stories... (In real app, this would share the video to Stories)');
    }
}

function downloadVideo() {
    // Create download link
    const link = document.createElement('a');
    link.href = 'videos/randeep_final.mp4';
    link.download = 'randeep_thankyou_rohit.mp4';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('🎬 Stage OTT Referral Yatra App Loaded');
    console.log('👤 Current User:', currentUser);
    updateUI();
});

// ============================================
// KEYBOARD SHORTCUTS (For Demo)
// ============================================

document.addEventListener('keydown', (e) => {
    if (e.key === '1') addReferral();
    if (e.key === '5') addMultipleReferrals(5);
    if (e.key === '0') triggerMilestone();
    if (e.key === 'r') resetDemo();
    if (e.key === 'Escape') closePopup();
});
