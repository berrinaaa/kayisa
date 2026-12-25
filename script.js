document.addEventListener('DOMContentLoaded', function () {

    // FUNGSI PINDAH SCENE
    function goToScene(sceneId) {
        document.querySelectorAll('.scene').forEach(scene => {
            scene.classList.remove('active');
        });

        const nextScene = document.getElementById(sceneId);
        if (nextScene) {
            nextScene.classList.add('active');
            nextScene.scrollTop = 0;
        }

        if (sceneId === 'scene-4') {
            resetScene4State();
            setTimeout(() => {
                document.getElementById('proposal-plate')?.classList.add('slide-up');
            }, 250);
        }
    }


    // ==========================================
    // SCENE 1: AMPLOP UNDANGAN & KARTU FINE DINING
    // ==========================================
    const openSealBtn = document.getElementById('open-seal-btn');
    const envelope = document.getElementById('envelope');
    const envelopeStage = document.getElementById('envelope-stage');
    const scene1Header = document.getElementById('scene-1-header');
    const scene1Hint = document.getElementById('scene-1-hint');
    const bgMusic = document.getElementById('bg-music');

    let isOpening = false;

    document.getElementById('scene-1')?.classList.add('active');

    function handleOpenEnvelope(event) {
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }

        if (isOpening) return;
        isOpening = true;

        scene1Header?.classList.add('hide-text');
        scene1Hint?.classList.add('hide-text');

        if (bgMusic) {
            bgMusic.play().catch(() => {});
        }

        envelope?.classList.add('is-open');

        setTimeout(() => {
            envelope?.classList.add('card-rising');
            envelopeStage?.classList.add('shifted-down');
        }, 250);

        setTimeout(() => {
            envelope?.classList.add('card-in-front');
        }, 850);

        setTimeout(() => {
            goToScene('scene-2');
        }, 4500);
    }

    if (openSealBtn) {
        openSealBtn.addEventListener('click', handleOpenEnvelope);
        openSealBtn.addEventListener('pointerup', handleOpenEnvelope);
    }


    // ==========================================
    // SCENE 2: 5 POLAROID FOTO BERTUMPUK
    // ==========================================
    const polaroids = document.querySelectorAll('.polaroid');
    const prevBtn = document.getElementById('prev-photo');
    const nextBtn = document.getElementById('next-photo');
    const counter = document.getElementById('photo-counter');
    const dots = document.querySelectorAll('#photo-dots .dot');
    const scene3Btn = document.getElementById('to-scene-3');

    let currentPhoto = 0;
    const visited = new Set([0]);

    function renderPolaroids() {
        const total = polaroids.length;

        polaroids.forEach((card, index) => {
            card.className = 'polaroid';

            if (index === currentPhoto) {
                card.classList.add('active');
            } else if (index === currentPhoto + 1) {
                card.classList.add('stack-next');
            } else if (index === currentPhoto + 2) {
                card.classList.add('stack-next-2');
            }
        });

        if (counter) {
            counter.textContent = `${currentPhoto + 1} / ${total}`;
        }

        if (prevBtn) prevBtn.disabled = currentPhoto === 0;
        if (nextBtn) nextBtn.disabled = currentPhoto === total - 1;

        visited.add(currentPhoto);

        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentPhoto);
            dot.classList.toggle('visited', visited.has(index));
        });

        if (visited.size === total && scene3Btn) {
            scene3Btn.classList.add('show');
        }
    }

    nextBtn?.addEventListener('click', () => {
        if (currentPhoto < polaroids.length - 1) {
            currentPhoto++;
            renderPolaroids();
        }
    });

    prevBtn?.addEventListener('click', () => {
        if (currentPhoto > 0) {
            currentPhoto--;
            renderPolaroids();
        }
    });

    scene3Btn?.addEventListener('click', () => {
        goToScene('scene-3');
        startScene3FastStagger();
    });

    renderPolaroids();


    // ==========================================
    // SCENE 3: 100 THINGS WHY I'M IN LOVE WITH YOU
    // ==========================================
    const reasonsList = document.getElementById('reasons-list');
    const scene3Wrapper = document.getElementById('scene-3');
    const scene4Btn = document.getElementById('to-scene-4');

    const reasonsSample = [
        "You always make me smile.",
        "The way your eyes light up when you talk about things you love.",
        "Your laugh is my favorite sound in the world.",
        "How naturally you make ordinary moments feel warm.",
        "Your kindness even in small, quiet ways.",
        "The calm feeling I get whenever I'm around you.",
        "Your cute expressions when you're thinking.",
        "How genuine and honest your heart is.",
        "The way you listen without making me feel rushed.",
        "Simply the fact that it's you.",
        "The warmth of your hugs that makes everything feel okay.",
        "How you remember the little details I thought nobody noticed.",
        "The way you softly say my name.",
        "Your resilience when things don't go as planned.",
        "How you always check in to make sure I got home safely.",
        "The sparkle in your eyes when you're genuinely happy.",
        "Your terrible jokes that somehow still make me laugh.",
        "The way you care so deeply for your friends and family.",
        "How comfortable the silence feels when we're together.",
        "Your passion for the things that matter most to you.",
        "The cute scrunched nose you make when you're confused.",
        "How you effortlessly brighten up any room you walk into.",
        "The patience you show even when I'm being stubborn.",
        "Your unique perspective on life and the world.",
        "How you inspire me to become a better version of myself.",
        "The way you play with your hair when you're nervous or focused.",
        "Your sweet messages that instantly turn a bad day around.",
        "How forgiving and understanding your soul is.",
        "The excitement you get over small surprises.",
        "Your honesty, even when the truth isn't easy to say.",
        "How you make me feel truly seen and heard.",
        "The way you look out for stray animals and little creatures.",
        "Your adorable sleepy voice in the morning or late at night.",
        "How graceful you are under pressure.",
        "The trust you place in me with your thoughts and fears.",
        "Your creativity and the way you express yourself.",
        "How you never fail to appreciate the little things in life.",
        "The way you smile with your whole face.",
        "Your gentle touch that immediately eases my worries.",
        "How supportive you are of my dreams and goals.",
        "The funny little habits that make you uniquely you.",
        "Your courage to stand up for what you believe in.",
        "How you make even boring errands feel like an adventure.",
        "The way you notice when I'm feeling down before I even say a word.",
        "Your impeccable taste in music and movies.",
        "How you carry yourself with such quiet confidence.",
        "The warmth of your hand holding mine.",
        "Your curiosity about how things work and why people feel the way they do.",
        "How you always manage to find the silver lining.",
        "The way you cheer up everyone around you without even trying.",
        "Your loyalty to the people you love.",
        "How adorable you look when you're genuinely surprised.",
        "The thoughtful questions you ask during our deep talks.",
        "Your ability to laugh at yourself when things get awkward.",
        "How safe my heart feels in your hands.",
        "The way you dance when you think nobody is watching.",
        "Your compassion toward strangers.",
        "How you celebrate my small wins like they're huge victories.",
        "The peace I feel just hearing your voice after a long day.",
        "Your determination when you set your mind on a goal.",
        "How you always smell so comforting and lovely.",
        "The way you look right into my eyes when we're talking.",
        "Your sincerity in every compliment you give.",
        "How you embrace both your strengths and your imperfections.",
        "The way you tilt your head when you're curious.",
        "Your playful side that keeps things fun and lighthearted.",
        "How easy it is to be completely myself around you.",
        "The love and effort you put into everything you do.",
        "Your wisdom beyond your years.",
        "How you turn simple conversations into memories I keep forever.",
        "The way your mood lifts the moment you see good food.",
        "Your quiet strength during tough times.",
        "How you apologize sincerely when you make a mistake.",
        "The way you encourage me whenever I doubt myself.",
        "Your infectious enthusiasm for new experiences.",
        "How softly you treat the things and people you cherish.",
        "The way you look at the sky, sunsets, or stars with wonder.",
        "Your humility despite how amazing you truly are.",
        "How you always know the exact right words to comfort me.",
        "The cute happy dance you do when you're excited.",
        "Your thoughtfulness when picking out gifts or gestures.",
        "How you respect my boundaries and individuality.",
        "The way you make time for me even on your busiest days.",
        "Your radiant energy that draws people toward you.",
        "How deeply you feel and how beautifully you express your emotions.",
        "The way you hum or sing along to your favorite songs.",
        "Your unshakeable empathy for others.",
        "How you never let me feel alone in anything I face.",
        "The way you smile right before you're about to tease me.",
        "Your authenticity in a world where so many people pretend.",
        "How proud I am to know you and walk beside you.",
        "The way you turn awkward moments into our favorite inside jokes.",
        "Your soft-hearted nature that I always want to protect.",
        "How you remind me what real warmth feels like.",
        "The way you stay true to yourself no matter what.",
        "Your gentle reminders to take care of myself.",
        "How effortlessly you became my favorite person to talk to.",
        "The way my heart still skips a beat when I see your name pop up.",
        "Every memory we've built together and all the ones yet to come.",
        "Because loving you feels like coming home."
    ];

    function build100Reasons() {
        if (!reasonsList || reasonsList.children.length > 0) return;

        for (let i = 1; i <= 100; i++) {
            const card = document.createElement('div');
            card.className = 'reason-card';
            const phrase = reasonsSample[(i - 1) % reasonsSample.length];
            const numLabel = String(i).padStart(2, '0');

            card.innerHTML = `
                <span class="reason-number">${numLabel}.</span>
                <p class="reason-text">${phrase}</p>
            `;

            reasonsList.appendChild(card);
        }
    }

    let staggerTimer = null;

    function revealVisibleAndUpcomingCards() {
        const cards = Array.from(document.querySelectorAll('.reason-card'));
        const pending = cards.filter(card => !card.classList.contains('pop-in'));
        if (!pending.length) return;

        clearInterval(staggerTimer);
        let idx = 0;

        staggerTimer = setInterval(() => {
            if (idx >= pending.length) {
                clearInterval(staggerTimer);
                return;
            }
            pending[idx].classList.add('pop-in');
            idx++;
        }, 45);
    }

    function startScene3FastStagger() {
        build100Reasons();
        revealVisibleAndUpcomingCards();
    }

    build100Reasons();

    scene3Wrapper?.addEventListener('scroll', () => {
        if (scene3Wrapper.classList.contains('active')) {
            revealVisibleAndUpcomingCards();
        }
    }, { passive: true });

    scene4Btn?.addEventListener('click', () => {
        goToScene('scene-4');
    });


    // ==========================================
    // SCENE 4: CORET JAWABAN DI PIRING (KLIK & GESER)
    // ==========================================
    const choiceYes = document.getElementById('choice-yes');
    const choiceNo = document.getElementById('choice-no');
    const toScene5Btn = document.getElementById('to-scene-5');

    let choiceLocked = false;

    function resetScene4State() {
        choiceLocked = false;
        choiceYes?.classList.remove('crossed');
        choiceNo?.classList.remove('crossed');
        toScene5Btn?.classList.remove('show');
    }

    function triggerStrikeYes() {
        if (choiceLocked || !choiceYes) return;
        choiceLocked = true;

        choiceYes.classList.add('crossed');

        setTimeout(() => {
            goToScene('scene-its-okay');
        }, 900);
    }

    function triggerStrikeNo() {
        if (choiceLocked || !choiceNo) return;
        choiceLocked = true;

        choiceNo.classList.add('crossed');

        setTimeout(() => {
            if (toScene5Btn) {
                toScene5Btn.classList.add('show');
            }
        }, 1450);
    }

    function attachStrikeInteraction(element, onStrike) {
        if (!element) return;

        let startX = null;
        let struckBySwipe = false;

        element.addEventListener('pointerdown', (e) => {
            if (choiceLocked) return;
            startX = e.clientX;
            struckBySwipe = false;
        });

        element.addEventListener('pointermove', (e) => {
            if (choiceLocked || startX === null || struckBySwipe) return;
            if (Math.abs(e.clientX - startX) >= 14) {
                struckBySwipe = true;
                onStrike();
            }
        });

        element.addEventListener('pointerup', () => {
            startX = null;
        });

        element.addEventListener('pointercancel', () => {
            startX = null;
        });

        element.addEventListener('click', () => {
            if (!struckBySwipe) {
                onStrike();
            }
        });
    }

    attachStrikeInteraction(choiceYes, triggerStrikeYes);
    attachStrikeInteraction(choiceNo, triggerStrikeNo);

    if (toScene5Btn) {
        toScene5Btn.addEventListener('click', () => {
            goToScene('scene-5');
        });
    }


    // ==========================================
    // SCENE 5: BUKET MAWAR MERAH 3D & SURAT
    // ==========================================
    const bouquetNote = document.getElementById('bouquet-note');
    const letterModal = document.getElementById('letter-modal');
    const todayDateEl = document.getElementById('today-date');
    const replyBtn = document.getElementById('reply-btn');

    if (todayDateEl) {
        const now = new Date();
        todayDateEl.textContent = now.toLocaleDateString('id-ID', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    }

    bouquetNote?.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        letterModal?.classList.remove('hidden');
    });

    letterModal?.addEventListener('click', (event) => {
        if (event.target === letterModal) {
            letterModal.classList.add('hidden');
        }
    });

    replyBtn?.addEventListener('click', () => {
        const message = encodeURIComponent("You really know how to make me smile. After reading your note, the answer is definitely yes!");
        window.open(`https://t.me/informativka?text=${message}`, '_blank');
    });

});