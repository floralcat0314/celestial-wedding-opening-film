try {
const textContainer = document.getElementById("text-container");
const logo = document.getElementById("logo");
const params = new URLSearchParams(window.location.search);
const slides = window.WeddingSlides.buildSlides({ animated: true });

const requestedSlide = parseSlideParam(params.get("slide"));
const isExportMode = params.has("export") && params.get("export") !== "0";
const isSingleSlidePreview = requestedSlide !== null && !isExportMode && params.get("autoplay") !== "1";

let currentMessageIndex = 0;
let isPaused = isSingleSlidePreview || params.get("paused") === "1";
let autoPlayTimer;

if (isExportMode) {
    document.body.classList.add("export-mode", "hide-cursor");
}

function parseSlideParam(value) {
    if (!value) return null;
    const parsed = Number.parseInt(value, 10);
    if (!Number.isFinite(parsed)) return null;
    return Math.min(Math.max(parsed, 1), slides.length) - 1;
}

function preloadImages(paths) {
    return Promise.all(paths.map((path) => new Promise((resolve) => {
        const img = new Image();
        img.onload = resolve;
        img.onerror = resolve;
        img.src = path;
    })));
}

function waitForAssets() {
    const imagesReady = preloadImages(window.WeddingSlides.imagePaths(slides));
    const fontsReady = document.fonts ? document.fonts.ready.catch(() => undefined) : Promise.resolve();
    return Promise.all([imagesReady, fontsReady]);
}

const messageElements = slides.map((slide, idx) => {
    const div = document.createElement("div");
    div.className = "message";
    if (slide.type === "custom") div.classList.add("custom-message");
    if (idx >= 2 && idx <= 23) div.classList.add("alignment-adjusted", "alignment-42");
    div.innerHTML = window.WeddingSlides.renderSlideContent(slide, idx, { animated: true });
    textContainer.appendChild(div);
    return div;
});

function slideDuration(index) {
    return slides[index].duration || 3500;
}

function goToMessage(index) {
    const safeIndex = (index + slides.length) % slides.length;
    const currentActive = document.querySelector(".message.active");
    if (currentActive) {
        currentActive.classList.remove("active", "exit");
    }

    messageElements[safeIndex].classList.remove("active");
    void messageElements[safeIndex].offsetWidth;
    messageElements[safeIndex].classList.add("active");

    if (logo) {
        logo.classList.toggle("hide-logo", safeIndex === 0);
    }

    document.body.classList.toggle("hide-bg", !!slides[safeIndex].hideBackground);
    currentMessageIndex = (safeIndex + 1) % slides.length;

    if (autoPlayTimer) clearTimeout(autoPlayTimer);
    if (!isPaused) {
        autoPlayTimer = setTimeout(showNextMessage, slideDuration(safeIndex));
    }
}

function showNextMessage() {
    if (isPaused) return;
    goToMessage(currentMessageIndex);
}

function setPaused(nextPaused) {
    isPaused = nextPaused;
    if (autoPlayTimer) clearTimeout(autoPlayTimer);

    if (!isPaused) {
        const currentIndex = (currentMessageIndex - 1 + slides.length) % slides.length;
        autoPlayTimer = setTimeout(showNextMessage, slideDuration(currentIndex));
    }
}

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch((err) => {
            console.log(`Error enabling full-screen mode: ${err.message}`);
        });
    } else {
        document.exitFullscreen();
    }
}

window.addEventListener("dblclick", toggleFullscreen);

let mouseTimer;
window.addEventListener("mousemove", () => {
    if (isExportMode) return;
    document.body.classList.remove("hide-cursor");
    clearTimeout(mouseTimer);
    mouseTimer = setTimeout(() => {
        if (!isPaused) {
            document.body.classList.add("hide-cursor");
        }
    }, 2000);
});

window.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
        setPaused(!isPaused);
        e.preventDefault();
    } else if (e.code === "ArrowRight") {
        if (autoPlayTimer) clearTimeout(autoPlayTimer);
        goToMessage(currentMessageIndex);
    } else if (e.code === "ArrowLeft") {
        if (autoPlayTimer) clearTimeout(autoPlayTimer);
        const targetIndex = (currentMessageIndex - 2 + slides.length) % slides.length;
        goToMessage(targetIndex);
    } else if (e.code === "KeyF") {
        toggleFullscreen();
        e.preventDefault();
    }
});

waitForAssets().then(() => {
    goToMessage(requestedSlide ?? 0);
});

} catch (err) {
    document.body.innerHTML = `<div style="color:red; font-size: 20px; background: white; padding: 20px; z-index: 9999; position: absolute; top:0; left:0; width: 100vw; height: 100vh;">JS Error: ${err.message}<br><pre>${err.stack}</pre></div>`;
}
