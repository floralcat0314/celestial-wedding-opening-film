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
                            <img src="../參考素材/去背/LOGO.png" alt="BD Logo">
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
                text: '<strong class="english-quote chiseled-animation">Bonded in Devotion</strong><br><span class="subtitle english-subtitle">Bites and Ding</span>'
            },
            {
                name: "分鏡 10 - 短句二 (Hellen & Henry)",
                duration: 4000,
                text: '<strong class="english-quote chiseled-animation">Here and Henceforth</strong><br><span class="subtitle english-subtitle">Hellen and Henry</span>'
            },
            {
                name: "分鏡 11 - 提醒一 (開場)",
                duration: 3500,
                text: '<strong>婚禮即將開始</strong><br><span class="subtitle">歡迎各位的蒞臨</span>',
                img: "../參考素材/去背/婚禮2.png"
            },
            {
                name: "分鏡 12 - 提醒二 (入座)",
                duration: 3500,
                text: '<strong>請優雅入席</strong><br><span class="subtitle">讓時間，為愛靜靜停駐</span>',
                img: "../參考素材/去背/入座1.png"
            },
            {
                name: "分鏡 13 - 提醒三 (靜音)",
                duration: 3500,
                text: '<strong>請將手機調至靜音</strong><br><span class="subtitle">讓每一句誓言，被完整聽見</span>',
                img: "../參考素材/去背/靜音2.png"
            },
            {
                name: "分鏡 14 - 提醒四 (喧嘩)",
                duration: 3500,
                text: '<strong>請將交談暫歇</strong><br><span class="subtitle">讓祝福，在靜默中抵達</span>',
                img: "../參考素材/去背/喧嘩2.png"
            },
            {
                name: "分鏡 15 - 提醒五 (拍攝)",
                duration: 3500,
                text: '<strong>歡迎留下此刻的影像</strong><br><span class="subtitle">也請將目光，留給眼前正在發生的一切</span>',
                img: "../參考素材/去背/攝影錄影1.png"
            },
            {
                name: "分鏡 16 - 提醒六 (佳餚)",
                duration: 3500,
                text: '<strong>請盡情品嚐美味佳餚</strong><br><span class="subtitle">享受我們用心為您安排的饗宴</span>',
                img: "../參考素材/去背/佳餚1.png"
            },
            {
                name: "分鏡 17 - 提醒七 (喝酒)",
                duration: 3500,
                text: '<strong>若今日舉杯 請勿駕車</strong><br><span class="subtitle">願每一段歸途，皆有平安相伴</span>',
                img: "../參考素材/去背/喝酒1.png"
            },
            {
                name: "分鏡 18 - 短句三 (AND NOW, THIS DAY)",
                duration: 3500,
                text: '<strong class="english-quote">AND NOW, THIS DAY</strong><br><span class="subtitle">接下來</span>'
            },
            {
                name: "分鏡 19 - 短句四 (LET US BEAR WITNESS)",
                duration: 3500,
                text: '<strong class="english-quote">LET US BEAR WITNESS</strong><br><span class="subtitle">讓我們共同見證</span>'
            },
            {
                name: "分鏡 20 - 短句五 (TWO LIVES)",
                duration: 3500,
                text: '<strong class="english-quote">TWO LIVES</strong><br><span class="subtitle">兩段人生</span>'
            },
            {
                name: "分鏡 21 - 短句六 (ONE PROMISE)",
                duration: 3500,
                text: '<strong class="english-quote">ONE PROMISE</strong><br><span class="subtitle">彼此相許</span>'
            },
            {
                name: "分鏡 22 - 短句七 (ONE FOREVER)",
                duration: 3500,
                text: '<strong class="english-quote">ONE FOREVER</strong><br><span class="subtitle">共伴此生</span>'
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
        const paths = new Set(["../參考素材/去背/LOGO.png"]);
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
