(function (window) {
    function typewriterText(text, startDelay, step) {
        let html = "";
        let delay = startDelay;
        for (const char of text) {
            html += `<span class="tw-char" style="--delay: ${delay.toFixed(3)}s">${char === " " ? "&nbsp;" : char}</span>`;
            delay += step;
        }
        return html;
    }

    function typewriterHtml(htmlStr, startDelay = 0.2, subtitleStagger = 0) {
        let result = "";
        let inTag = false;
        let delay = startDelay;

        for (let i = 0; i < htmlStr.length; i++) {
            const char = htmlStr[i];
            if (char === "<") {
                inTag = true;
                result += char;
                if (subtitleStagger > 0 && htmlStr.slice(i, i + 21) === '<span class="subtitle') {
                    delay += subtitleStagger;
                }
            } else if (char === ">") {
                inTag = false;
                result += char;
            } else if (inTag) {
                result += char;
            } else {
                result += `<span class="tw-char" style="--delay: ${delay.toFixed(3)}s">${char === " " ? "&nbsp;" : char}</span>`;
                delay += 0.10;
            }
        }

        return result;
    }

    function introTitle(animated) {
        const lines = ["BONDED", "IN", "DEVOTION"];
        let delay = 0.5;

        return lines.map((line, lineIdx) => {
            const lineClass = lineIdx === 1 ? "intro-line-small" : "intro-line-large";
            const content = animated
                ? Array.from(line).map((char) => {
                    const html = `<span class="intro-tw-char" style="--delay: ${delay.toFixed(3)}s">${char}</span>`;
                    delay += 0.15;
                    return html;
                }).join("")
                : line;

            if (lineIdx < lines.length - 1) {
                delay += 0.35;
            }

            return `<div class="${lineClass}">${content}</div>`;
        }).join("");
    }

    function getDistancePage(title, dotsCount = 32, earthSize = 7.0, staggerSpan = 0.6, animated = true) {
        let dotSize = 0.5;
        if (dotsCount > 100) dotSize = 0.15;
        else if (dotsCount > 50) dotSize = 0.3;

        const leftPos = 3.5 - earthSize / 2;
        const titleHtml = animated
            ? Array.from(title).map((char, i) => {
                const delay = 0.2 + (i / Math.max(1, title.length - 1)) * staggerSpan;
                return `<span class="tw-char" style="--delay: ${delay.toFixed(3)}s">${char === " " ? "&nbsp;" : char}</span>`;
            }).join("")
            : title;

        return `
            <div class="distance-layout alignment-adjusted alignment-42">
                <strong>${titleHtml}</strong><br><span class="subtitle">&nbsp;</span>
                <div class="distance-graphic">
                    <div class="planet earth" style="width: ${earthSize}vw; height: ${earthSize}vw; left: ${leftPos}vw;"></div>
                    <div class="dots-container">
                        ${Array(dotsCount).fill(0).map((_, i) => {
                            const delay = 0.2 + (i / Math.max(1, dotsCount - 1)) * 2.0;
                            const leftPercent = (i / Math.max(1, dotsCount - 1)) * 100;
                            return `<div class="earth-dot" style="--delay: ${delay.toFixed(3)}s; left: ${leftPercent.toFixed(3)}%; width: ${dotSize}vw; height: ${dotSize}vw;"></div>`;
                        }).join("")}
                    </div>
                </div>
            </div>
        `;
    }

    function moreThanHalfPage(animated) {
        const titleHtml = animated
            ? `${typewriterText("MORE THAN HALF", 0.2, 0.06)}<br>${typewriterText("A LIFETIME", 1.04, 0.06)}`
            : "MORE THAN HALF<br>A LIFETIME";

        return `
            <div class="distance-layout alignment-adjusted alignment-42">
                <strong>${titleHtml}</strong>
                <span class="subtitle">&nbsp;</span>
                <div class="distance-graphic">
                    <div class="planet earth" style="left: 0vw;"></div>
                    <div class="dots-container">
                        ${Array(32).fill(0).map((_, i) => {
                            const delay = 0.2 + (i / 31) * 2.0;
                            const leftPercent = (i / 31) * 100;
                            return `<div class="earth-dot" style="--delay: ${delay.toFixed(3)}s; left: ${leftPercent.toFixed(3)}%;"></div>`;
                        }).join("")}
                    </div>
                </div>
            </div>
        `;
    }

    function buildSlides(options = {}) {
        const animated = options.animated !== false;
        const wrap = animated ? typewriterHtml : (html) => html;

        return [
            {
                name: "分鏡 01 - 開場首頁 (Logo Monogram)",
                duration: 4000,
                type: "custom",
                hideBackground: true,
                html: `
                    <div class="pre-intro-layout">
                        <div class="side-text left-side">${wrap("Bonded in Devotion")}</div>
                        <div class="center-monogram">
                            <img src="../LOGO.jpg" alt="BD Logo">
                        </div>
                        <div class="side-text right-side">${wrap("Here and Henceforth")}</div>
                    </div>
                `
            },
            {
                name: "分鏡 02 - 主標題 (Cascading Intro)",
                duration: 5500,
                type: "intro",
                hideBackground: true,
                html: `
                    <div class="intro-layout">
                        <div class="intro-date">2026.09.05</div>
                        <div class="intro-center-block">
                            <span class="name-left">Chen Chia Min</span>
                            <div class="intro-title">${introTitle(animated)}</div>
                            <span class="name-right">Lui Yeng Heng</span>
                        </div>
                        <div class="intro-footer">WITH LOVE</div>
                    </div>
                `
            },
            {
                name: "分鏡 03 - 軌跡一 (MORE THAN...)",
                duration: 4000,
                type: "custom",
                hideBackground: true,
                html: moreThanHalfPage(animated)
            },
            {
                name: "分鏡 04 - 軌跡二 (18 years)",
                duration: 4000,
                type: "custom",
                hideBackground: true,
                html: getDistancePage("18 years", 18, 5.60, 0.6, animated)
            },
            {
                name: "分鏡 05 - 軌跡三 (74 seasons)",
                duration: 4000,
                type: "custom",
                hideBackground: true,
                html: getDistancePage("74 seasons", 74, 4.48, 0.6, animated)
            },
            {
                name: "分鏡 06 - 軌跡四 (223 months)",
                duration: 4000,
                type: "custom",
                hideBackground: true,
                html: getDistancePage("223 months", 223, 3.98, 0.6, animated)
            },
            {
                name: "分鏡 07 - 軌跡五 (957 weeks)",
                duration: 4000,
                type: "custom",
                hideBackground: true,
                html: getDistancePage("957 weeks", 957, 3.58, 0.6, animated)
            },
            {
                name: "分鏡 08 - 軌跡六 (6,704 days)",
                duration: 4000,
                type: "custom",
                hideBackground: true,
                html: getDistancePage("6,704 days", 365, 2.87, 0.6, animated)
            },
            {
                name: "分鏡 09 - 短句一 (Bites & Ding)",
                duration: 4000,
                text: '<strong class="english-quote">Bonded in Devotion</strong><br><span class="subtitle english-subtitle">Bites and Ding</span>'
            },
            {
                name: "分鏡 10 - 短句二 (Hellen & Henry)",
                duration: 4000,
                text: '<strong class="english-quote">Here and Henceforth</strong><br><span class="subtitle english-subtitle">Hellen and Henry</span>'
            },
            {
                name: "分鏡 11 - 提醒一 (開場)",
                duration: 3500,
                text: '<strong>婚禮即將開始</strong><br><span class="subtitle">歡迎各位的蒞臨</span>',
                img: "../婚禮2.jpg"
            },
            {
                name: "分鏡 12 - 提醒二 (入座)",
                duration: 3500,
                text: '<strong>請各位賓客優雅入座</strong><br><span class="subtitle">儀式進行期間，請盡量避免走動</span>',
                img: "../入座1.png"
            },
            {
                name: "分鏡 13 - 提醒三 (靜音)",
                duration: 3500,
                text: '<strong>將手機調整至靜音</strong><br><span class="subtitle">避免鈴聲干擾儀式進行</span>',
                img: "../靜音2.jpg"
            },
            {
                name: "分鏡 14 - 提醒四 (喧嘩)",
                duration: 3500,
                text: '<strong>勿大聲喧嘩干擾儀式</strong><br><span class="subtitle">將您的目光與專注，留給即將展開的篇章</span>',
                img: "../喧嘩2.jpg"
            },
            {
                name: "分鏡 15 - 提醒五 (拍攝)",
                duration: 3500,
                text: '<strong>歡迎拍照錄影</strong><br><span class="subtitle">注意動線與安全，勿擋住攝影及錄影團隊</span>',
                img: "../攝影錄影1.jpg"
            },
            {
                name: "分鏡 16 - 提醒六 (佳餚)",
                duration: 3500,
                text: '<strong>請盡情品嚐美味佳餚</strong><br><span class="subtitle">享受我們用心為您安排的饗宴</span>',
                img: "../佳餚1.jpg"
            },
            {
                name: "分鏡 17 - 提醒七 (喝酒)",
                duration: 3500,
                text: '<strong>喝酒不開車 開車不喝酒</strong><br><span class="subtitle">開心出門，平安回家</span>',
                img: "../喝酒1.jpg"
            },
            {
                name: "分鏡 18 - 提醒八 (啟航)",
                duration: 3500,
                text: '<strong>接下來</strong><br><span class="subtitle">讓我們屏息以待</span>'
            },
            {
                name: "分鏡 19 - 提醒九 (見證)",
                duration: 3500,
                text: '<strong>讓我們共同見證</strong>'
            },
            {
                name: "分鏡 20 - 提醒十 (人生)",
                duration: 3500,
                text: '<strong>兩段人生</strong>'
            },
            {
                name: "分鏡 21 - 提醒十一 (走向未來)",
                duration: 3500,
                text: '<strong>自此，走向同一個未來</strong>'
            },
            {
                name: "分鏡 22 - 短句三 (TWO LIVES)",
                duration: 3500,
                text: '<strong class="english-quote">TWO LIVES</strong>'
            },
            {
                name: "分鏡 23 - 短句四 (ONE PROMISE)",
                duration: 3500,
                text: '<strong class="english-quote">ONE PROMISE</strong>'
            },
            {
                name: "分鏡 24 - 短句五 (ONE FOREVER)",
                duration: 3500,
                text: '<strong class="english-quote">ONE FOREVER</strong>'
            }
        ];
    }

    function renderSlideContent(slide, index, options = {}) {
        const animated = options.animated !== false;
        if (slide.type === "intro" || slide.type === "custom") {
            return slide.html;
        }

        let html = "";
        if (slide.img) {
            const iconClass = slide.img.split("/").pop().split(".")[0];
            html += `<img src="${slide.img}" class="message-icon icon-${iconClass}" alt="">`;
        }
        if (slide.text) {
            const stagger = index === 8 ? 1.5 : 0;
            const textHtml = animated ? typewriterHtml(slide.text, 0.2, stagger) : slide.text;
            html += `<div class="text-content">${textHtml}</div>`;
        }
        return html;
    }

    function imagePaths(slides) {
        const paths = new Set(["../LOGO.jpg"]);
        slides.forEach((slide) => {
            if (slide.img) paths.add(slide.img);
        });
        return Array.from(paths);
    }

    window.WeddingSlides = {
        buildSlides,
        renderSlideContent,
        imagePaths
    };
})(window);
