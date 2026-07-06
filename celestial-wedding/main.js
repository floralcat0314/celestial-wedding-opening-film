try {
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const textContainer = document.getElementById('text-container');

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

let twHTML = "";
let twDelay = 0.2;
for (let char of "MORE THAN HALF") {
    twHTML += `<span class="tw-char" style="--delay: ${twDelay}s">${char === ' ' ? '&nbsp;' : char}</span>`;
    twDelay += 0.06;
}
twHTML += "<br>";
for (let char of "A LIFETIME") {
    twHTML += `<span class="tw-char" style="--delay: ${twDelay}s">${char === ' ' ? '&nbsp;' : char}</span>`;
    twDelay += 0.06;
}

let subTwHTML = "";
twDelay += 0.2; // Pause slightly before typing subtitle
for (let char of "18 years, 223 months, 957 weeks, 6704 days") {
    subTwHTML += `<span class="tw-char" style="--delay: ${twDelay}s">${char === ' ' ? '&nbsp;' : char}</span>`;
    twDelay += 0.04; // slightly faster
}

// Generate typewriter spans for intro title "BONDED IN DEVOTION"
let introTwHTML = "";
let introDelay = 0.5;
const introLines = ["BONDED", "IN", "DEVOTION"];
introLines.forEach((line, lineIdx) => {
    let lineClass = lineIdx === 1 ? 'intro-line-small' : 'intro-line-large';
    introTwHTML += `<div class="${lineClass}">`;
    for (let char of line) {
        introTwHTML += `<span class="intro-tw-char" style="--delay: ${introDelay}s">${char}</span>`;
        introDelay += 0.15;
    }
    introTwHTML += `</div>`;
    if (lineIdx < introLines.length - 1) {
        introDelay += 0.35; // Small pause between lines
    }
});

function wrapTypewriter(htmlStr, startDelay = 0.2, subtitleStagger = 0) {
    let result = '';
    let inTag = false;
    let delay = startDelay;
    for (let i = 0; i < htmlStr.length; i++) {
        let char = htmlStr[i];
        if (char === '<') {
            inTag = true;
            result += char;
            if (subtitleStagger > 0 && htmlStr.slice(i, i + 21) === '<span class="subtitle') {
                delay += subtitleStagger;
            }
        } else if (char === '>') {
            inTag = false;
            result += char;
        } else if (inTag) {
            result += char;
        } else {
            result += `<span class="tw-char" style="--delay: ${delay}s">${char === ' ' ? '&nbsp;' : char}</span>`;
            delay += 0.10;
        }
    }
    return result;
}

function getDistancePage(title, dotsCount = 32, earthSize = 7.0, staggerSpan = 0.6) {
    let dotSize = 0.5;
    if (dotsCount > 100) dotSize = 0.15;
    else if (dotsCount > 50) dotSize = 0.3;
    
    const startDelay = 0.2;
    
    // Distribute character typewriter delays evenly to allow smooth overlapping blooms
    let titleHTML = "";
    const len = title.length;
    for (let i = 0; i < len; i++) {
        let char = title[i];
        let delay = startDelay + (i / Math.max(1, len - 1)) * staggerSpan;
        titleHTML += `<span class="tw-char" style="--delay: ${delay.toFixed(3)}s">${char === ' ' ? '&nbsp;' : char}</span>`;
    }
    
    // Center alignment offset: original center is 3.5vw (first dot center)
    let leftPos = 3.5 - earthSize / 2;
    
    return {
        type: 'custom',
        hideBackground: true,
        html: `
            <div class="distance-layout alignment-adjusted alignment-42">
                <strong>${titleHTML}</strong><br><span class="subtitle">&nbsp;</span>
                <div class="distance-graphic">
                    <div class="planet earth" style="width: ${earthSize}vw; height: ${earthSize}vw; left: ${leftPos}vw;"></div>
                    <div class="dots-container">
                        ${Array(dotsCount).fill(0).map((_, i) => {
                            let delay = 0.2 + (i / Math.max(1, dotsCount - 1)) * 2.0;
                            let leftPercent = (i / Math.max(1, dotsCount - 1)) * 100;
                            return `<div class="earth-dot" style="--delay: ${delay.toFixed(3)}s; left: ${leftPercent.toFixed(3)}%; width: ${dotSize}vw; height: ${dotSize}vw;"></div>`;
                        }).join('')}
                    </div>
                </div>
            </div>
        `
    };
}

const messagesData = [
    {
        type: 'custom',
        hideBackground: true,
        html: `
            <div class="pre-intro-layout">
                <div class="side-text left-side">${wrapTypewriter("Bonded in Devotion")}</div>
                <div class="center-monogram">
                    <img src="../LOGO.jpg" alt="BD Logo">
                </div>
                <div class="side-text right-side">${wrapTypewriter("Here and Henceforth")}</div>
            </div>
        `
    },
    { 
        type: 'intro',
        hideBackground: true,
        html: `
            <div class="intro-layout">
                <div class="intro-date">2026.09.05</div>
                <div class="intro-center-block">
                    <span class="name-left">Chen Chia Min</span>
                    <div class="intro-title">${introTwHTML}</div>
                    <span class="name-right">Lui Yeng Heng</span>
                </div>
                <div class="intro-footer">WITH LOVE</div>
            </div>
        `
    },
    { 
        type: 'custom',
        hideBackground: true,
        html: `
            <div class="distance-layout alignment-adjusted alignment-42">
                <strong>${twHTML}</strong>
                <span class="subtitle">&nbsp;</span>
                <div class="distance-graphic">
                    <div class="planet earth" style="left: 0vw;"></div>
                    <div class="dots-container">
                        ${Array(32).fill(0).map((_, i) => {
                            let delay = 0.2 + (i / 31) * 2.0;
                            let leftPercent = (i / 31) * 100;
                            return `<div class="earth-dot" style="--delay: ${delay.toFixed(3)}s; left: ${leftPercent.toFixed(3)}%;"></div>`;
                        }).join('')}
                    </div>
                </div>
            </div>
        `
    },
    getDistancePage("18 years", 18, 5.60),   // 80% of 7.0vw
    getDistancePage("74 seasons", 74, 4.48), 
    getDistancePage("223 months", 223, 3.98), 
    getDistancePage("957 weeks", 957, 3.58),  
    getDistancePage("6,704 days", 365, 2.87),
    { text: "<strong class=\"english-quote\">Bonded in Devotion</strong><br><span class=\"subtitle english-subtitle\">Bites and Ding</span>", img: null },
    { text: "<strong class=\"english-quote\">Here and Henceforth</strong><br><span class=\"subtitle english-subtitle\">Hellen and Henry</span>", img: null },
    { text: "<strong>婚禮即將開始</strong><br><span class=\"subtitle\">歡迎各位的蒞臨</span>", img: "../婚禮2.jpg" },
    { text: "<strong>請各位賓客優雅入座</strong><br><span class=\"subtitle\">儀式進行期間，請盡量避免走動</span>", img: "../入座1.png" },
    { text: "<strong>將手機調整至靜音</strong><br><span class=\"subtitle\">避免鈴聲干擾儀式進行</span>", img: "../靜音2.jpg" },
    { text: "<strong>勿大聲喧嘩干擾儀式</strong><br><span class=\"subtitle\">將您的目光與專注，留給即將展開的篇章</span>", img: "../喧嘩2.jpg" },
    { text: "<strong>歡迎拍照錄影</strong><br><span class=\"subtitle\">注意動線與安全，勿擋住攝影及錄影團隊</span>", img: "../攝影錄影1.jpg" },
    { text: "<strong>請盡情品嚐美味佳餚</strong><br><span class=\"subtitle\">享受我們用心為您安排的饗宴</span>", img: "../佳餚1.jpg" },
    { text: "<strong>喝酒不開車 開車不喝酒</strong><br><span class=\"subtitle\">開心出門，平安回家</span>", img: "../喝酒1.jpg" },
    { text: "<strong>接下來</strong><br><span class=\"subtitle\">讓我們屏息以待</span>", img: null }
];



const messageElements = messagesData.map((data, idx) => {
    const div = document.createElement('div');
    div.className = 'message';
    if (data.type === 'custom') div.classList.add('custom-message');
    if (idx >= 2 && idx <= 17) div.classList.add('alignment-adjusted');
    if (idx >= 2 && idx <= 17) div.classList.add('alignment-42');
    
    if (data.type === 'intro' || data.type === 'custom') {
        div.innerHTML = data.html;
    } else {
        let html = '';
        if (data.img) {
            let iconClass = data.img.split('/').pop().split('.')[0];
            html += `<img src="${data.img}" class="message-icon icon-${iconClass}" />`;
        }
        if (data.text) {
            let stagger = 0;
            if (idx === 8) { // Index 8 is Slide 09 - 短句一 (Bites & Ding)
                stagger = 1.5;
            }
            html += `<div class="text-content">${wrapTypewriter(data.text, 0.2, stagger)}</div>`;
        }
        div.innerHTML = html;
    }
    
    textContainer.appendChild(div);
    return div;
});

let currentMessageIndex = 0;
let isPaused = false;
let autoPlayTimer;

function goToMessage(index) {
    const currentActive = document.querySelector('.message.active');
    if (currentActive) {
        currentActive.classList.remove('active');
        currentActive.classList.remove('exit');
    }

    messageElements[index].classList.add('active');
    
    const logo = document.getElementById('logo');
    if (logo) {
        if (index === 0) {
            logo.classList.add('hide-logo');
        } else {
            logo.classList.remove('hide-logo');
        }
    }
    
    window.hideBackground = !!messagesData[index].hideBackground;
    if (window.hideBackground) {
        document.body.classList.add('hide-bg');
    } else {
        document.body.classList.remove('hide-bg');
    }
    currentMessageIndex = (index + 1) % messagesData.length;
    
    if (autoPlayTimer) clearTimeout(autoPlayTimer);
    
    let displayTime = 3500; // Default rhythm for warning pages (Slides 11 to 18)
    if (index === 0) displayTime = 4000; // Pre-intro BD page
    else if (index === 1) displayTime = 5500; // Intro page needs time for cascading embellishments
    else if (index >= 2 && index <= 9) displayTime = 4000; // Distance slides & quote slides (Slides 03 to 10)
    
    if (!isPaused) {
        autoPlayTimer = setTimeout(showNextMessage, displayTime);
    }
}

function showNextMessage() {
    if (isPaused) return;
    goToMessage(currentMessageIndex);
}

// Start sequence
goToMessage(0);

// Keyboard controls for easier review
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.log(`Error enabling full-screen mode: ${err.message}`);
        });
    } else {
        document.exitFullscreen();
    }
}

window.addEventListener('dblclick', toggleFullscreen);

// Automatically hide mouse cursor when inactive during playback
let mouseTimer;
window.addEventListener('mousemove', () => {
    document.body.classList.remove('hide-cursor');
    clearTimeout(mouseTimer);
    mouseTimer = setTimeout(() => {
        if (!isPaused) {
            document.body.classList.add('hide-cursor');
        }
    }, 2000);
});

window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        isPaused = !isPaused;
        if (!isPaused) {
            // Resume play: calculate display time for the current slide and schedule the next transition
            if (autoPlayTimer) clearTimeout(autoPlayTimer);
            let currentIndex = (currentMessageIndex - 1 + messagesData.length) % messagesData.length;
            let displayTime = 3500;
            if (currentIndex === 0) displayTime = 4000;
            else if (currentIndex === 1) displayTime = 5500;
            else if (currentIndex >= 2 && currentIndex <= 9) displayTime = 4000;
            
            autoPlayTimer = setTimeout(showNextMessage, displayTime);
        } else {
            // Pause play: clear the active timer
            if (autoPlayTimer) clearTimeout(autoPlayTimer);
        }
        e.preventDefault();
    } else if (e.code === 'ArrowRight') {
        if (autoPlayTimer) clearTimeout(autoPlayTimer);
        goToMessage(currentMessageIndex);
    } else if (e.code === 'ArrowLeft') {
        if (autoPlayTimer) clearTimeout(autoPlayTimer);
        let targetIndex = (currentMessageIndex - 2 + messagesData.length) % messagesData.length;
        goToMessage(targetIndex);
    } else if (e.code === 'KeyF') {
        toggleFullscreen();
        e.preventDefault();
    }
});

class CelestialBody {
    constructor(x, y, radius, orbitRadius, speed, isCentral = false) {
        this.centerX = x;
        this.centerY = y;
        this.radius = radius;
        this.orbitRadius = orbitRadius;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = speed;
        this.isCentral = isCentral;
        
        this.baseRadius = radius;
    }

    update() {
        this.angle -= this.speed;
        this.radius = this.baseRadius; // Removed pulse effect for a calmer look
    }

    draw(ctx, width, height) {
        const systemCenterX = width / 2 + width * 0.2; // Shift system center 20% to the right
        const systemCenterY = height / 2;
        
        let x = systemCenterX;
        let y = systemCenterY;
        
        if (!this.isCentral) {
            x += Math.cos(this.angle) * this.orbitRadius;
            y += Math.sin(this.angle) * this.orbitRadius;
            
            ctx.beginPath();
            ctx.arc(systemCenterX, systemCenterY, this.orbitRadius, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
            ctx.lineWidth = 1;
            ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(x, y, this.radius, 0, Math.PI * 2);
        
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, this.radius);
        if (this.isCentral) {
            gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
            gradient.addColorStop(0.9, 'rgba(255, 255, 255, 1)');
            gradient.addColorStop(1, 'rgba(255, 255, 255, 0.9)');
        } else {
            gradient.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
            gradient.addColorStop(0.8, 'rgba(255, 255, 255, 0.3)');
            gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        }
        
        ctx.fillStyle = gradient;
        ctx.fill();
    }
}

const bodies = [];
bodies.push(new CelestialBody(0, 0, window.innerHeight * 0.15, 0, 0, true)); // Smaller solid white central Sun

const numPlanets = 7;
for (let i = 1; i <= numPlanets; i++) {
    const orbitRadius = window.innerHeight * 0.2 + i * 80 + Math.random() * 30; // Closer orbits
    const size = 3 + Math.random() * 12;
    const speed = ((0.002 / i) + Math.random() * 0.001) * 0.2; // 5x slower
    bodies.push(new CelestialBody(0, 0, size, orbitRadius, speed));
}

let stars = [];
const FOV = 400;
const STAR_COUNT = 600;

function initStars() {
    stars = [];
    for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
            x: (Math.random() - 0.5) * 3000,
            y: (Math.random() - 0.5) * 3000,
            z: Math.random() * 2000,
            alpha: 0.3 + Math.random() * 0.7
        });
    }
}
initStars();
window.addEventListener('resize', initStars);

let globalFade = 1;

function animate() {
    if (window.hideBackground) {
        globalFade = Math.max(0, globalFade - 0.05);
    } else {
        globalFade = Math.min(1, globalFade + 0.05);
    }
    
    if (globalFade <= 0) {
        ctx.fillStyle = '#1a1a1a'; // Use solid color to completely erase canvas ghosting/radial textures
    } else {
        ctx.fillStyle = 'rgba(26, 26, 26, 0.4)'; // Creates a trailing effect, matching #1a1a1a background
    }
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    
    stars.forEach(star => {
        // Forward warp movement (80% effect)
        star.z -= 1.5; 
        
        // Slight rotation (20% effect)
        const rotSpeed = 0.0003;
        const nx = star.x * Math.cos(rotSpeed) - star.y * Math.sin(rotSpeed);
        const ny = star.x * Math.sin(rotSpeed) + star.y * Math.cos(rotSpeed);
        star.x = nx;
        star.y = ny;

        // Reset if passed the camera
        if (star.z <= 0) {
            star.z = 2000;
            star.x = (Math.random() - 0.5) * 3000;
            star.y = (Math.random() - 0.5) * 3000;
        }

        // 3D Projection
        const scale = FOV / star.z;
        const px = centerX + star.x * scale;
        const py = centerY + star.y * scale;

        const size = Math.max(0.1, 1.5 * scale);
        
        // Fade in from distance
        const depthAlpha = Math.min(1, (2000 - star.z) / 800);

        if (px >= 0 && px <= canvas.width && py >= 0 && py <= canvas.height && globalFade > 0) {
            ctx.fillStyle = `rgba(255, 255, 255, ${depthAlpha * star.alpha * globalFade})`;
            ctx.beginPath();
            ctx.arc(px, py, size, 0, Math.PI * 2);
            ctx.fill();
        }
    });

    bodies.forEach(body => {
        body.update();
        if (globalFade > 0) {
            ctx.globalAlpha = globalFade;
            body.draw(ctx, canvas.width, canvas.height);
            ctx.globalAlpha = 1;
        }
    });

    requestAnimationFrame(animate);
}

animate();

} catch (err) {
    document.body.innerHTML = `<div style="color:red; font-size: 20px; background: white; padding: 20px; z-index: 9999; position: absolute; top:0; left:0; width: 100vw; height: 100vh;">JS Error: ${err.message}<br><pre>${err.stack}</pre></div>`;
}
