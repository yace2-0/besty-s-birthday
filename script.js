const canvas = document.querySelector('canvas.webgl');
const birthdayPrelude = document.getElementById('birthdayPrelude');
const preludeContinue = document.getElementById('preludeContinue');
const arrowHeartPrelude = document.getElementById('arrowHeartPrelude');
const interactivePreludeFrame = document.getElementById('interactivePreludeFrame');
const arrowHeartContinue = document.getElementById('arrowHeartContinue');
const gameUI = document.getElementById("gameUI");
const pauseBtn = document.getElementById("pauseBtn");
const hubBtn = document.getElementById("hubBtn");
const pauseMenu = document.getElementById("pauseMenu");
const resumeGame = document.getElementById("resumeGame");
const settingsMenu = document.getElementById("settingsMenu");
const settingsPanel = document.getElementById("settingsPanel");
const closeSettings = document.getElementById("closeSettings");
const welcomeOverlay = document.querySelector('#welcomeOverlay');
const welcomeMessage = document.querySelector('#welcomeMessage');
const startButton = document.querySelector('.start-button');
const welcomeInstruction = document.querySelector('.welcome-instruction');
const friendshipLoader = document.getElementById('friendshipLoader');
const friendshipChallenge = document.getElementById('friendshipChallenge');
const challengeQuestion = document.getElementById('challengeQuestion');
const challengeYes = document.getElementById('challengeYes');
const challengeNo = document.getElementById('challengeNo');
const challengeResponse = document.getElementById('challengeResponse');
const introOverlay = document.getElementById("introOverlay");
const introStart = document.querySelector(".intro-start");
const galaxyGift = document.getElementById("galaxyGift");
const cakeGift = document.getElementById("cakeGift");
const letterGift = document.getElementById("letterGift");
const blackHoleGift = document.getElementById("blackHoleGift");
const blackHoleExperience = document.getElementById("blackHoleExperience");
const closeBlackHole = document.getElementById("closeBlackHole");
const restartExperience = document.getElementById("restartExperience");
let giftRevealTimer = null;

const revealGift = (gift, openExperience) => {
    if (!gift || gift.classList.contains('is-revealing')) return;
    gift.classList.add('is-revealing');
    gift.setAttribute('aria-label', `${gift.querySelector('.gift-name')?.textContent || 'Cadeau'} — ${gift.querySelector('.gift-description')?.textContent || ''}`);
    giftRevealTimer = window.setTimeout(() => {
        giftRevealTimer = null;
        openExperience();
    }, 950);
};
const subtitleContainer = document.getElementById("subtitleContainer");
const sessionTimer = document.getElementById("sessionTimer");
const progressBarContainer = document.getElementById("progressBarContainer");
const progressBarFill = document.getElementById("progressBarFill");
const subtitleCheck = document.getElementById("subtitleCheck");
const fullscreenCheck = document.getElementById("fullscreenCheck");
const masterVolumeInput = document.getElementById("masterVolume");
const musicVolumeInput = document.getElementById("musicVolume");
const textSpeedInput = document.getElementById("textSpeed");
const textSizeInput = document.getElementById("textSize");
const animationStartDelay = 1.4;
let isPaused = false;
let experienceStartedAt = 0;
let hasStartedExperience = false;
let hasShownIntro = false;
let revealedLines = 1;
let currentSubtitleIndex = -1;
let subtitleLines = [];
let subtitlesEnabled = false;
let textSpeedSetting = 5;
let textSizeSetting = 24;
let isEnding = false;
let endingProgress = 0;
let endingStartedAt = 0;
let finalStar = null;
let finalStarMaterial = null;
let originalPositions = null;
let originalColors = null;
let endingTriggered = false;
let endingTimeoutSet = false;
let endingDuration = 25;
let finalStarPulse = 0;
let challengeYesScale = 1;
let challengeStage = 0;

const welcomeMessages = 
[   'Breffff☆*: .｡. o(≧▽≦)o .｡.:*☆',
    "You're finally here, Mouhamed Madicke Landing Sane. And I have a special surprise for you. 😏",
    'POLARIS salutes you, traveler. ✨',
    'noo in fact its just me your amazing best friend, the one and only, your favorite person in the world, your partner in crime😌', 
    'your ride or die, your best friend, your partner in crime, your teammate, your forever-bestie, your friend in everything😼',
    'your partner in crime, your partner in adventure, your partner in fun, your partner in mischief, your partner in everything that matters.😎 ✨',
    '"wesh le message il est long deh qui yabaté woul rek" (shui sure c sa tu te dit🤣) breff Welcome to POLARIS. 🌌',
    'A special project created to celebrate the birthday of a truly special person. 🎉',
    'Before we begin... I have just one question.🤨 ',
    'Are you ready?😑 ',
    'Because once you press "Start", there is no turning back. 🌚',
    'And by the way... I hope you\'re ready to see this through, because I spent way too much time creating all of this. 🙄😤',
    "And no... I'm not telling you what's waiting for you. You'll have to find out for yourself. 😏"];

if (welcomeOverlay) {
    welcomeOverlay.style.display = 'none';
}

if (birthdayPrelude) birthdayPrelude.style.display = 'none';
if (arrowHeartPrelude) arrowHeartPrelude.style.display = 'grid';

const continueFromBirthdayPrelude = () => {
    if (birthdayPrelude) birthdayPrelude.style.display = 'none';
    if (arrowHeartPrelude) {
        arrowHeartPrelude.classList.add('is-complete');
        arrowHeartPrelude.setAttribute('aria-hidden', 'true');
    }
    window.setTimeout(() => {
        if (arrowHeartPrelude) arrowHeartPrelude.style.display = 'none';
        if (friendshipChallenge) {
            friendshipChallenge.classList.add('is-visible');
            friendshipChallenge.setAttribute('aria-hidden', 'false');
        }
    }, 700);
};

const showBirthdayPrelude = () => {
    if (birthdayPrelude) {
        birthdayPrelude.style.display = 'grid';
        birthdayPrelude.setAttribute('aria-hidden', 'false');
    }
    if (arrowHeartContinue) arrowHeartContinue.style.display = 'none';
};

if (preludeContinue) {
    preludeContinue.addEventListener('click', continueFromBirthdayPrelude);
}

if (interactivePreludeFrame) {
    interactivePreludeFrame.addEventListener('load', () => {
        try {
            const frameStyle = interactivePreludeFrame.contentDocument.createElement('style');
            frameStyle.textContent = '.field,.flood,.bloom,.wish,.bar,.grade,.replay{display:none!important}.tree{left:0!important;right:0!important;width:100%!important;filter:hue-rotate(235deg) saturate(1.25)!important}.hero{z-index:3!important}';
            interactivePreludeFrame.contentDocument.head.appendChild(frameStyle);
        } catch (error) {
            console.warn('Impossible d adapter la scene interactive.', error);
        }
    });
}

if (arrowHeartContinue) {
    arrowHeartContinue.addEventListener('click', showBirthdayPrelude);
    window.setTimeout(() => arrowHeartContinue.classList.add('is-ready'), 9000);
}

if (interactivePreludeFrame) {
    const treeReadyCheck = window.setInterval(() => {
        try {
            if (interactivePreludeFrame.contentWindow.bdayDone) {
                window.clearInterval(treeReadyCheck);
                showBirthdayPrelude();
            }
        } catch (error) {
            // Le bouton de passage reste disponible si le navigateur bloque l'accès à l'iframe.
        }
    }, 250);
    interactivePreludeFrame.addEventListener('error', () => window.clearInterval(treeReadyCheck));
}

const revealNextLine = () => {
    // Si l'expérience a déjà démarré ou si le conteneur n'existe pas, on ne fait rien
    if (!welcomeOverlay || hasStartedExperience || !welcomeMessage) {
        return;
    }

    if (revealedLines < welcomeMessages.length) {
        welcomeMessage.classList.remove('is-visible');

        setTimeout(() => {
            welcomeMessage.textContent = welcomeMessages[revealedLines];
            welcomeMessage.classList.add('is-visible');
            revealedLines += 1;

            if (revealedLines === welcomeMessages.length) {
                if (welcomeInstruction) {
                    welcomeInstruction.textContent = "Press Start when you're ready... 🚀";
                }
                if (startButton) {
                    startButton.hidden = false;
                    startButton.classList.add('is-visible');
                    startButton.style.display = 'block'; // S'assure que le bouton est visible
                }
            }
        }, 220);
    }
};

if (welcomeOverlay) {
    welcomeOverlay.addEventListener('click', (event) => {
        // Empêcher de passer le texte si on clique directement sur le bouton Start
        if (event.target.closest('.start-button')) {
            return;
        }

        revealNextLine();
    });
}

window.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        revealNextLine();
    }
});

const soundtrackPath = `./assets/audio/polaris-intro.mp3?cache=${Date.now()}`;
const soundtrack = new Audio(soundtrackPath);
soundtrack.loop = false;
soundtrack.preload = 'auto';
soundtrack.autoplay = false;
soundtrack.volume = 1;
soundtrack.muted = false;

const soundtrackState = {
    started: false,
    targetVolume: 0.25,
    fadeDuration: 4.5,
    duration: null,
};

// Désactiver la boucle pour que la musique s'arrête à la fin
soundtrack.loop = false;

const fadeInAudio = () => {
    const start = performance.now();
    const fadeDuration = soundtrackState.fadeDuration * 1000;

    const updateVolume = (now) => {
        const progress = Math.min((now - start) / fadeDuration, 1);
        const master = masterVolumeInput ? masterVolumeInput.value / 100 : 1;
        const music = musicVolumeInput ? musicVolumeInput.value / 100 : 1;
        soundtrackState.targetVolume = master * music;
        // Démarrer depuis un volume audible (25% du target) pour éviter le silence
        soundtrack.volume = Math.max(0.05, soundtrackState.targetVolume * progress);

        if (progress < 1) {
            requestAnimationFrame(updateVolume);
        }
    };

    requestAnimationFrame(updateVolume);
};

const goToIntro = () => {
    if (hasShownIntro) {
        return;
    }

    hasShownIntro = true;

    if (friendshipLoader) {
        friendshipLoader.classList.add('is-visible');
    }

    window.setTimeout(() => {
        if (welcomeOverlay) {
            welcomeOverlay.style.display = 'none';
        }
        if (friendshipLoader) {
            friendshipLoader.classList.remove('is-visible');
        }
        if (introOverlay) {
            introOverlay.style.display = 'flex';
        }
    }, 1100);
};

const openGiftHub = () => {
    if (friendshipChallenge) {
        friendshipChallenge.classList.remove('is-visible');
        friendshipChallenge.setAttribute('aria-hidden', 'true');
    }
    if (introOverlay) {
        introOverlay.style.display = 'flex';
    }
};

if (challengeNo) {
    const moveNoButton = (event) => {
        event.preventDefault();
        const area = challengeNo.parentElement;
        const maxX = Math.max(0, area.clientWidth - challengeNo.offsetWidth);
        const maxY = Math.max(0, area.clientHeight - challengeNo.offsetHeight);
        challengeNo.style.position = 'absolute';
        const yesRect = challengeYes.getBoundingClientRect();
        const areaRect = area.getBoundingClientRect();
        let x = 0;
        let y = 0;
        for (let attempt = 0; attempt < 12; attempt++) {
            x = Math.random() * maxX;
            y = Math.random() * maxY;
            const candidate = {
                left: areaRect.left + x,
                right: areaRect.left + x + challengeNo.offsetWidth,
                top: areaRect.top + y,
                bottom: areaRect.top + y + challengeNo.offsetHeight,
            };
            const overlapsYes = candidate.left < yesRect.right && candidate.right > yesRect.left
                && candidate.top < yesRect.bottom && candidate.bottom > yesRect.top;
            if (!overlapsYes) break;
        }
        challengeNo.style.left = `${x}px`;
        challengeNo.style.top = `${y}px`;
        challengeNo.textContent = 'refuse si tu l\'ose (fais le vrm tu verras)';
        challengeYesScale = Math.min(challengeYesScale * 1.18, 1.8);
        challengeYes.style.transform = `scale(${challengeYesScale})`;
        if (challengeResponse) {
            challengeResponse.textContent = 'Ah, tu veux vraiment tenter ça ? 😌';
        }
    };
    challengeNo.addEventListener('pointerenter', moveNoButton);
    challengeNo.addEventListener('pointerdown', moveNoButton);
}

if (challengeYes) {
    challengeYes.addEventListener('click', () => {
        if (challengeStage === 0) {
            challengeStage = 1;
            if (challengeQuestion) {
                challengeQuestion.textContent = 'Avoue, c’est moi qui t’ai donné le meilleur cadeau d’anniversaire de ta vie 😏';
            }
            if (challengeResponse) {
                challengeResponse.textContent = 'Je savais que tu finirais par l’avouer 😌';
            }
            return;
        }

        window.setTimeout(() => {
            if (friendshipChallenge) {
                friendshipChallenge.classList.remove('is-visible');
                friendshipChallenge.setAttribute('aria-hidden', 'true');
            }
            if (welcomeOverlay) {
                welcomeOverlay.style.display = 'grid';
            }
        }, 800);
    });
}

const showHub = () => {
    if (birthdayPrelude) {
        birthdayPrelude.style.display = 'none';
    }
    if (arrowHeartPrelude) {
        arrowHeartPrelude.style.display = 'none';
    }
    if (welcomeOverlay) {
        welcomeOverlay.style.display = 'none';
    }
    if (friendshipChallenge) {
        friendshipChallenge.classList.remove('is-visible');
    }
    if (introOverlay) {
        introOverlay.style.display = 'flex';
    }
};

const startExperience = async () => {
    if (hasStartedExperience) {
        return;
    }

    hasStartedExperience = true;
    experienceStartedAt = performance.now();

    if (introOverlay) {
        introOverlay.style.display = 'none';
    }
    if (welcomeOverlay) {
        welcomeOverlay.style.display = 'none';
    }
    gameUI.style.display = "flex";

    setTimeout(() => {
        canvas.classList.add('is-visible');
    }, animationStartDelay * 1000);

    soundtrackState.started = true;

    try {
        soundtrack.currentTime = 0;
        await soundtrack.play();
        // Appliquer le volume depuis les sliders
        const master = masterVolumeInput ? masterVolumeInput.value / 100 : 1;
        const music = musicVolumeInput ? musicVolumeInput.value / 100 : 1;
        const target = Math.max(master * music, 0.15);
        soundtrackState.targetVolume = target;
        // Volume initial audible pour éviter le silence
        soundtrack.volume = Math.max(0.15, target);
        // Démarrer le fade-in
        fadeInAudio();
    } catch (error) {
        soundtrackState.started = false;
        soundtrack.muted = false;
        console.error('Erreur de lecture audio:', error);
    }
};

soundtrack.addEventListener('loadedmetadata', () => {
    soundtrackState.duration = Number.isFinite(soundtrack.duration)
        ? soundtrack.duration
        : null;
});

// ===== SYSTÈME DE SOUS-TITRES SYNCHRONISÉS =====

const lrcText = `[00:14.00] Before the first sunrise painted the endless sky
[00:19.00] before the galaxies learned how to shine
[00:24.00] thousands of tiny stars were dancing together in a silent spiral
[00:30.00] waiting for a story worthy of becoming a constellation
[00:36.00] Among billions of lights, one destiny was quietly being written... ours.
[00:44.00] It all began on March twenty-third, at exactly 11:20 PM
[00:52.00] I was surrounded by exercises, convinced something was missing
[00:59.00] from one impossible question
[01:04.00] I decided to take a short break and opened Snapchat
[01:10.00] never imagining that one simple flame would change my life
[01:17.00] I saw someone working on the very same exercise
[01:23.00] sent a message asking for help
[01:28.00] and what started as a conversation about homework
[01:34.00] became the beginning of the most unexpected story
[01:42.00] The next morning I discovered my solution had actually been right
[01:49.00] but the exercise was no longer the important part
[01:55.00] We kept talking. One conversation became another
[02:01.00] until talking to you simply became part of my days
[02:07.00] Soon we exchanged WhatsApp, then Instagram
[02:13.00] and little by little, a stranger became someone
[02:19.00] I couldn't imagine my routine without
[02:26.00] Our first phone call changed everything
[02:32.00] A voice replaced the messages. A laugh replaced the silence
[02:39.00] Somehow everything felt easier
[02:44.00] We studied together until three in the morning
[02:50.00] solved impossible problems, laughed at the smallest things
[02:56.00] and somehow turned homework into unforgettable memories
[03:03.00] We debated conspiracy theories, challenged each other's ideas
[03:10.00] and transformed ordinary conversations into adventures
[03:16.00] that could last for hours
[03:22.00] I still laugh remembering the day you secretly passed your friend the phone
[03:30.00] to explain an exercise and I instantly knew it wasn't you
[03:37.00] I remember our endless debates, our ridiculous jokes
[03:44.00] and the way my friends kept teasing me
[03:50.00] because I talked about you all the time
[03:56.00] They noticed your place in my life long before I admitted it myself
[04:04.00] Then came the day I got completely stuck on another exercise
[04:11.00] You patiently helped me understand everything
[04:17.00] without making me feel incapable
[04:22.00] Maybe it was just another problem for you
[04:28.00] but for me it became the day I realized
[04:34.00] I never wanted to lose someone like you
[04:41.00] Whenever mathematics discouraged me, you listened
[04:47.00] Whenever I doubted myself, you reminded me
[04:53.00] that I was stronger than my fears
[04:59.00] And whenever you needed help in French
[05:04.00] I was happy to be there for you too
[05:11.00] Our first real argument scared me
[05:17.00] because I hated the idea of losing what we had
[05:23.00] But instead of walking away, you called me
[05:29.00] encouraged me to tell you everything I was feeling
[05:35.00] listened without judging me, apologized sincerely
[05:41.00] and reminded me that honest conversations are stronger than silence
[05:49.00] That moment taught me what true friendship really means
[05:57.00] What makes you extraordinary isn't only your intelligence
[06:04.00] even though you're one of the smartest people I've ever met
[06:11.00] It's the way you understand people before they speak
[06:17.00] the way you notice when I'm lying, when I'm hiding something
[06:24.00] when I'm pretending to smile
[06:29.00] You're calm when everything feels chaotic
[06:35.00] humble despite knowing so much, funny without trying
[06:41.00] protective without controlling, honest even when the truth is difficult
[06:49.00] Your intelligence isn't only in your mind; it's in your heart
[06:57.00] Then came my birthday... and the six pages you wrote just for me
[07:05.00] Every word reminded me how lucky I was
[07:11.00] that a random message about an exercise
[07:17.00] had brought someone like you into my life
[07:23.00] That gift wasn't just a letter
[07:28.00] It became one of the brightest stars in my sky
[07:36.00] If Polaris exists today, it's because every memory we created
[07:44.00] became another star in our constellation
[07:50.00] Every laugh became a light
[07:55.00] Every late-night study session became a galaxy
[08:01.00] Every challenge became another reason to stay
[08:08.00] No matter how many years pass, when I look at the night sky
[08:16.00] I'll remember that among billions of stars
[08:22.00] destiny chose one simple message, one ordinary night
[08:29.00] and one extraordinary person to change my universe forever
[08:37.00] Thank you for being my brightest star
[08:44.00] my safest place, my favorite coincidence
[08:51.00] and the most beautiful constellation my life has ever known`;

const parseLRC = (lrcText) => {
    const lines = [];
    const regex = /\[(\d{2}):(\d{2})\.(\d{2,3})\](.*)/g;
    let match;

    while ((match = regex.exec(lrcText)) !== null) {
        const minutes = parseInt(match[1], 10);
        const seconds = parseInt(match[2], 10);
        const centiseconds = parseInt(match[3].padEnd(3, '0').slice(0, 3), 10);
        const time = minutes * 60 + seconds + centiseconds / 1000;
        const text = match[4].trim();

        if (text) {
            lines.push({ time, text });
        }
    }

    lines.sort((a, b) => a.time - b.time);
    return lines;
};

subtitleLines = parseLRC(lrcText);

const displaySubtitle = (line) => {
    if (!subtitleContainer || !subtitlesEnabled) {
        return;
    }

    const previousLine = subtitleContainer.querySelector('.subtitle-line');
    if (previousLine) {
        previousLine.remove();
    }

    if (!line) {
        return;
    }

    const subtitleElement = document.createElement('div');
    subtitleElement.className = 'subtitle-line';
    subtitleElement.textContent = line.text;
    subtitleElement.style.fontSize = `${textSizeSetting}px`;
    subtitleContainer.appendChild(subtitleElement);
};

const displayFinalMessage = (text) => {
    if (!subtitleContainer) {
        return;
    }

    const previousLine = subtitleContainer.querySelector('.subtitle-line');
    if (previousLine) {
        previousLine.remove();
    }

    const subtitleElement = document.createElement('div');
    subtitleElement.className = 'subtitle-line final-message';
    subtitleElement.textContent = text;
    subtitleElement.style.fontSize = "2.2rem";
    subtitleElement.style.fontWeight = "700";
    subtitleContainer.appendChild(subtitleElement);
};

const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

let loopCount = 0;
let lastLoopPosition = 0;


const updateProgressBar = () => {
    if (!progressBarFill || !hasStartedExperience) {
        return;
    }

    const duration = soundtrack.duration || soundtrackState.duration;
    if (!duration || duration <= 0) {
        return;
    }

    // Durée totale de l'expérience : chanson + 5s de délai + animation de fin (25s)
    const totalSessionTime = duration + 5 + endingDuration;
    const elapsed = (performance.now() - experienceStartedAt) / 1000;
    const sessionProgress = elapsed / totalSessionTime;
    const clamped = Math.min(1, Math.max(0, sessionProgress));
    progressBarFill.style.width = `${clamped * 100}%`;

    if (progressBarContainer) {
        progressBarContainer.classList.add('is-visible');
    }
};

const updateSessionTimer = () => {
    if (!sessionTimer || !hasStartedExperience) {
        return;
    }

    // Afficher le temps total écoulé de la session (ne revient pas à 0 à chaque boucle)
    const elapsed = (performance.now() - experienceStartedAt) / 1000;
    sessionTimer.textContent = formatTime(elapsed);
    sessionTimer.classList.add('is-visible');
};

const updateSubtitles = () => {
    if (!subtitlesEnabled || subtitleLines.length === 0) {
        return;
    }

    if (!soundtrackState.started || soundtrack.paused || !hasStartedExperience) {
        return;
    }

    const currentTime = soundtrack.currentTime;
    const totalDuration = soundtrackState.duration;

    // Synchronisation proportionnelle : convertir les timestamps en pourcentages
    // de la durée totale pour suivre la chanson même si elle est rapide ou lente
    if (totalDuration && totalDuration > 0) {
        const currentProgress = currentTime / totalDuration;

        // Gérer le looping : si on revient au début, on réinitialise
        if (subtitleLines.length > 0 && currentProgress < (subtitleLines[0].time / totalDuration) && currentSubtitleIndex >= 0) {
            currentSubtitleIndex = -1;
            displaySubtitle(null);
            return;
        }

        let activeIndex = -1;
        for (let i = 0; i < subtitleLines.length; i++) {
            const lineProgress = subtitleLines[i].time / totalDuration;
            if (currentProgress >= lineProgress) {
                activeIndex = i;
            } else {
                break;
            }
        }

        if (activeIndex !== currentSubtitleIndex) {
            currentSubtitleIndex = activeIndex;
            displaySubtitle(activeIndex >= 0 ? subtitleLines[activeIndex] : null);
        }
    } else {
        // Fallback : utiliser les timestamps absolus si la durée n'est pas connue
        if (subtitleLines.length > 0 && currentTime < subtitleLines[0].time && currentSubtitleIndex >= 0) {
            currentSubtitleIndex = -1;
            displaySubtitle(null);
            return;
        }

        let activeIndex = -1;
        for (let i = 0; i < subtitleLines.length; i++) {
            if (currentTime >= subtitleLines[i].time) {
                activeIndex = i;
            } else {
                break;
            }
        }

        if (activeIndex !== currentSubtitleIndex) {
            currentSubtitleIndex = activeIndex;
            displaySubtitle(activeIndex >= 0 ? subtitleLines[activeIndex] : null);
        }
    }
};

// ===== ANIMATION DE FIN : CONVERGENCE DES ÉTOILES =====

const triggerEnding = () => {
    if (endingTriggered || !points) {
        return;
    }

    endingTriggered = true;
    isEnding = true;
    endingStartedAt = performance.now();
    endingProgress = 0;

    // Sauvegarder les positions originales des étoiles
    const positionAttribute = points.geometry.getAttribute('position');
    originalPositions = new Float32Array(positionAttribute.array);
    originalColors = new Float32Array(points.geometry.getAttribute('color').array);

    // Créer la grande étoile finale à 5 branches (contour en fil de fer)
    const starPoints = 5;
    const outerRadius = 1.2;
    const innerRadius = 0.5;
    const starVertices = [];

    for (let i = 0; i < starPoints * 2; i++) {
        const angle = (i * Math.PI) / starPoints - Math.PI / 2;
        const radius = i % 2 === 0 ? outerRadius : innerRadius;
        starVertices.push(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
    }

    const finalStarGeometry = new THREE.BufferGeometry();
    finalStarGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
    finalStarMaterial = new THREE.LineBasicMaterial({
        color: '#0a2a6e',
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        linewidth: 2,
    });
    finalStar = new THREE.LineLoop(finalStarGeometry, finalStarMaterial);
    finalStar.position.set(0, 0, 0);
    scene.add(finalStar);

    // Faire disparaître les planètes et nébuleuses
    planets.forEach((planet) => {
        planet.material.opacity = 0;
    });
    nebulaClouds.forEach((cloud) => {
        cloud.material.opacity = 0;
    });
    if (sparkles) {
        sparkles.material.opacity = 0;
    }
};

const updateEnding = (elapsedTime) => {
    if (!isEnding || !points || !originalPositions) {
        return;
    }

    const now = performance.now();
    endingProgress = Math.min((now - endingStartedAt) / (endingDuration * 1000), 1);

    // Courbe d'accélération douce
    const eased = 1 - Math.pow(1 - endingProgress, 3);

    // Converger les étoiles vers le centre
    const positionAttribute = points.geometry.getAttribute('position');
    const positions = positionAttribute.array;

    for (let i = 0; i < positions.length; i += 3) {
        const origX = originalPositions[i];
        const origY = originalPositions[i + 1];
        const origZ = originalPositions[i + 2];

        positions[i] = origX * (1 - eased);
        positions[i + 1] = origY * (1 - eased);
        positions[i + 2] = origZ * (1 - eased);
    }

    positionAttribute.needsUpdate = true;

    // Réduire la taille des points au fur et à mesure
    points.material.size = parameters.size * (1 - eased * 0.7);

    // Faire apparaître la grande étoile
    if (finalStar && finalStarMaterial) {
        finalStarMaterial.opacity = eased;
        finalStarPulse = 1 + Math.sin(now * 0.0015) * 0.1;
        finalStar.scale.setScalar(finalStarPulse);
        finalStar.rotation.z += 0.001;
    }

    // Ralentir la rotation
    points.rotation.y *= 0.99;

    // Rapprocher la caméra de la grande étoile
    const targetCamPos = new THREE.Vector3(0, 0, 2.5);
    camera.position.lerp(targetCamPos, 0.02);
    controls.target.lerp(new THREE.Vector3(0, 0, 0), 0.05);
    camera.lookAt(controls.target);

    // Quand l'animation est terminée, afficher "Fin!" et réafficher la page de départ
    if (endingProgress >= 1) {
        isEnding = false;
        displayFinalMessage(`Fin!`);

        // Réafficher la page de départ après un court délai
        setTimeout(() => {
            if (welcomeOverlay) {
                welcomeOverlay.style.display = 'grid';
                if (welcomeMessage) {
                    welcomeMessage.textContent = 'Fin! ✨';
                    welcomeMessage.classList.add('is-visible');
                }
                if (welcomeInstruction) {
                    welcomeInstruction.textContent = 'Merci d\'avoir regardé cette expérience. 🌌';
                }
                if (startButton) {
                    startButton.style.display = 'none';
                }
            }
        }, 3000);
    }
};

if (startButton) {
    startButton.addEventListener('click', goToIntro);
}

if (galaxyGift) {
    galaxyGift.addEventListener('click', () => revealGift(galaxyGift, startExperience));
}

if (cakeGift) {
    cakeGift.addEventListener('click', () => {
        revealGift(cakeGift, () => {
            window.location.href = './Birthday Cake Animation/Birthday Cake Animation/index.html';
        });
    });
}

if (letterGift) {
    letterGift.addEventListener('click', () => {
        revealGift(letterGift, () => {
            window.location.href = './letter.html';
        });
    });
}

if (blackHoleGift) {
    blackHoleGift.addEventListener('click', () => {
        revealGift(blackHoleGift, () => {
            if (introOverlay) introOverlay.style.display = 'none';
            if (blackHoleExperience) {
                blackHoleExperience.classList.add('is-visible');
                blackHoleExperience.setAttribute('aria-hidden', 'false');
            }
        });
    });
}

if (closeBlackHole) {
    closeBlackHole.addEventListener('click', () => {
        if (blackHoleExperience) {
            blackHoleExperience.classList.remove('is-visible');
            blackHoleExperience.setAttribute('aria-hidden', 'true');
        }
        if (introOverlay) introOverlay.style.display = 'flex';
    });
}

if (restartExperience) {
    restartExperience.addEventListener('click', () => {
        window.location.href = './index.html';
    });
}

if (hubBtn) {
    hubBtn.addEventListener('click', () => {
        window.location.href = './index.html?hub=1';
    });
}

if (new URLSearchParams(window.location.search).has('hub')) {
    showHub();
}

// import { Geometry, TetrahedronGeometry } from 'three'

/**
 * Base
 */
// Debug

// Scene
const scene = new THREE.Scene()
scene.background = new THREE.Color('#000000')

//galaxy
const galaxyBlue = '#000033';
const insideBlue = '#000033';
const outsideBlue = '#0a2a6e';
const parameters = {}
parameters.count = 100000;
parameters.size = 0.01;
parameters.radius = 2.15; 
parameters.branches = 3; 
parameters.spin = 3;
parameters.randomness = 5;
parameters.randomnessPower = 4;
parameters.insideColor = insideBlue;
parameters.outsideColor = outsideBlue;

let material = null; 
let geometry = null; 
let points = null; 
let sparkles = null;
let nebulaClouds = [];
const planets = [];
const planetConfigs = [
    { size: 0.28, distance: 4.3, angle: 0.8, y: 1.3, speed: 0.26, color: '#4FC3F7' },
    { size: 0.24, distance: 5.0, angle: 1.9, y: -1.6, speed: 0.21, color: '#1E88E5' },
    { size: 0.22, distance: 5.9, angle: 3.1, y: 0.8, speed: 0.17, color: '#0D47A1' },
    { size: 0.26, distance: 4.6, angle: 4.2, y: -0.6, speed: 0.24, color: '#42A5F5' },
    { size: 0.21, distance: 6.2, angle: 5.4, y: 1.5, speed: 0.18, color: '#1565C0' },
    { size: 0.23, distance: 5.3, angle: 2.7, y: -2.1, speed: 0.2, color: '#64B5F6' },
    { size: 0.19, distance: 6.6, angle: 5.9, y: 0.2, speed: 0.14, color: '#1976D2' },
];

const starColors = [
    '#ffffff',
    '#b3d9ff',
    '#80b3ff',
    '#4d94ff',
    '#1a75ff',
];

const getStarColor = () => {
    const roll = Math.random();

    if (roll < 0.5) return starColors[0];
    if (roll < 0.73) return starColors[1];
    if (roll < 0.88) return starColors[2];
    if (roll < 0.96) return starColors[3];
    return starColors[4];
};

const generateGalaxy = () => {
    
if(points !== null){
    geometry.dispose();
    material.dispose();
    scene.remove(points);
}
material = new THREE.PointsMaterial({
    size: parameters.size,
    sizeAttenuation: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexColors: true,
    transparent: true,
    opacity: 0
})

    geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(parameters.count * 3);

    const colors = new Float32Array(parameters.count * 3);
    const colorInside = new THREE.Color(parameters.insideColor);
    const colorOutside = new THREE.Color(parameters.outsideColor);

    for(let i=0; i<parameters.count; i++){
        const i3 = i*3;
        const radius = Math.pow(Math.random()*parameters.randomness, Math.random()*parameters.radius);
        const spinAngle = radius*parameters.spin;
        const branchAngle = ((i%parameters.branches)/parameters.branches)*Math.PI*2;
        

        const negPos = [1,-1];
        const randomX = Math.pow(Math.random(), parameters.randomnessPower)*negPos[Math.floor(Math.random() * negPos.length)];
        const randomY = Math.pow(Math.random(), parameters.randomnessPower)*negPos[Math.floor(Math.random() * negPos.length)];
        const randomZ = Math.pow(Math.random(), parameters.randomnessPower)*negPos[Math.floor(Math.random() * negPos.length)];

        positions[i3] = Math.cos(branchAngle + spinAngle)*(radius) + randomX;
        positions[i3+1] = randomY;
        positions[i3+2] = Math.sin(branchAngle + spinAngle)*(radius) + randomZ;

        const mixedColor = colorInside.clone();
        mixedColor.lerp(colorOutside, Math.random()*radius/parameters.radius);

        colors[i3] = mixedColor.r;
        colors[i3+1] = mixedColor.g;
        colors[i3+2] = mixedColor.b;
        
        
    }
    geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));
    geometry.setAttribute('color',new THREE.BufferAttribute(colors,3));

    points = new THREE.Points(geometry, material);
    scene.add(points);

    const sparkleGeometry = new THREE.BufferGeometry();
    const sparkleCount = 1600;
    const sparklePositions = new Float32Array(sparkleCount * 3);
    const sparkleColors = new Float32Array(sparkleCount * 3);

    for (let i = 0; i < sparkleCount; i++) {
        const i3 = i * 3;
        sparklePositions[i3] = (Math.random() - 0.5) * 10;
        sparklePositions[i3 + 1] = (Math.random() - 0.5) * 10;
        sparklePositions[i3 + 2] = (Math.random() - 0.5) * 10;

        sparkleColors[i3] = 0.1 + Math.random() * 0.15;
        sparkleColors[i3 + 1] = 0.2 + Math.random() * 0.25;
        sparkleColors[i3 + 2] = 0.6 + Math.random() * 0.4;
    }

    sparkleGeometry.setAttribute('position', new THREE.BufferAttribute(sparklePositions, 3));
    sparkleGeometry.setAttribute('color', new THREE.BufferAttribute(sparkleColors, 3));

    const sparkleMaterial = new THREE.PointsMaterial({
        size: 0.022,
        sizeAttenuation: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        transparent: true,
        opacity: 0,
        vertexColors: true,
    });

    sparkles = new THREE.Points(sparkleGeometry, sparkleMaterial);
    scene.add(sparkles);

    nebulaClouds.forEach((cloud) => scene.remove(cloud));
    nebulaClouds = [];

const nebulaConfigs = [
    { count: 2600, color: '#000033', radius: 4.2, opacity: 0.22 },
    { count: 2300, color: '#0a2a6e', radius: 5.1, opacity: 0.19 },
    { count: 2100, color: '#000033', radius: 4.7, opacity: 0.19 },
];

    planetConfigs.forEach((config, index) => {
        const planetGeometry = new THREE.SphereGeometry(config.size, 16, 16);
        const planetMaterial = new THREE.MeshBasicMaterial({
            color: config.color,
            transparent: true,
            opacity: 0,
            blending: THREE.AdditiveBlending,
        });

        const planet = new THREE.Mesh(planetGeometry, planetMaterial);
        planet.userData = {
            ...config,
            seed: index * 1.7,
        };
        planet.position.set(
            Math.cos(config.angle) * config.distance,
            config.y,
            Math.sin(config.angle) * config.distance,
        );
        scene.add(planet);
        planets.push(planet);
    });

    nebulaConfigs.forEach((config, cloudIndex) => {
        const nebulaGeometry = new THREE.BufferGeometry();
        const nebulaPositions = new Float32Array(config.count * 3);
        const nebulaColors = new Float32Array(config.count * 3);
        const nebulaColor = new THREE.Color(config.color);

        for (let i = 0; i < config.count; i++) {
            const i3 = i * 3;
            const spread = config.radius * (0.45 + Math.random() * 0.75);
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);

            nebulaPositions[i3] = spread * Math.sin(phi) * Math.cos(theta) + (cloudIndex - 1) * 0.5;
            nebulaPositions[i3 + 1] = spread * Math.cos(phi) * 0.6;
            nebulaPositions[i3 + 2] = spread * Math.sin(phi) * Math.sin(theta);

            nebulaColors[i3] = nebulaColor.r;
            nebulaColors[i3 + 1] = nebulaColor.g;
            nebulaColors[i3 + 2] = nebulaColor.b;
        }

        nebulaGeometry.setAttribute('position', new THREE.BufferAttribute(nebulaPositions, 3));
        nebulaGeometry.setAttribute('color', new THREE.BufferAttribute(nebulaColors, 3));

        const nebulaMaterial = new THREE.PointsMaterial({
            size: 0.04,
            sizeAttenuation: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
            transparent: true,
            opacity: config.opacity,
            vertexColors: true,
        });

        const cloud = new THREE.Points(nebulaGeometry, nebulaMaterial);
        cloud.rotation.y = cloudIndex * 0.9;
        nebulaClouds.push(cloud);
        scene.add(cloud);
    });

}
generateGalaxy();

/**
 * Test cube
 */

/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () =>
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
// Base camera
const camera = new 
THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
const initialCameraPosition = new THREE.Vector3(3.2, 2.8, 3.2)
camera.position.copy(initialCameraPosition)
scene.add(camera)

// Controls
const controls = new THREE.OrbitControls(camera, canvas)
controls.enableDamping = true
controls.enablePan = false
controls.enableZoom = false
controls.dampingFactor = 0.045
controls.minDistance = 2.5
controls.maxDistance = 6

const cameraTarget = new THREE.Vector3(0, 0, 0)

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () =>
{ 
    if (isPaused) {
        renderer.render(scene, camera);
        window.requestAnimationFrame(tick);
        return;
    }

    const elapsedTime = hasStartedExperience
        ? (performance.now() - experienceStartedAt) / 1000
        : 0;
    const soundtrackProgress = soundtrackState.duration && soundtrack.currentTime
        ? soundtrack.currentTime / soundtrackState.duration
        : elapsedTime / 60;

    if (!hasStartedExperience) {
        camera.position.copy(initialCameraPosition);
        controls.target.copy(cameraTarget);
        camera.lookAt(controls.target);
        renderer.render(scene, camera);
        window.requestAnimationFrame(tick);
        return;
    }

    if (elapsedTime >= animationStartDelay) {
        canvas.classList.add('is-visible');
    }

    // Update subtitles based on current playback time
    updateSubtitles();

    // Update session timer
    updateSessionTimer();

    // Update progress bar
    updateProgressBar();

    /// Déclencher l'animation 5 secondes après la fin de la musique
    if (!endingTimeoutSet && soundtrack.ended) {
        endingTimeoutSet = true; // Empêche de re-déclencher le timeout à chaque frame
        setTimeout(() => {
            triggerEnding();
        }, 5000); // Attend 5 secondes après la fin du son
    }
   

    // Mettre à jour l'animation de fin
    if (isEnding) {
        updateEnding(elapsedTime);
    }

    // Update controls
    controls.update()

    const orbitRadiusBase = 3.2;
    const dramaticApproach = Math.max(0, Math.sin(elapsedTime * 0.82 + 0.2)) * 1.6;
    const travelLift = Math.sin(elapsedTime * 0.42 + 0.7) * 0.55;
    const diveStartDelay = 6.5;
    const divePhase = Math.max(0, elapsedTime - diveStartDelay);
    const diveWave = (Math.sin(divePhase * 0.34 + 1.1) + 1) * 0.5;
    const diveDepth = Math.pow(diveWave, 2.2) * 2.5;
    const orbitRadius = orbitRadiusBase - dramaticApproach * 0.68 + Math.sin(elapsedTime * 0.22) * 0.25;
    const pulse = 1 + Math.sin(elapsedTime * 0.9) * 0.06;
    const orbitAngle = elapsedTime * 0.07 + soundtrackProgress * Math.PI * 1.5 + Math.sin(elapsedTime * 0.19) * 1.35;
    const smoothX = Math.cos(orbitAngle) * orbitRadius + Math.sin(elapsedTime * 0.48) * 0.6;
    const smoothZ = Math.sin(orbitAngle) * orbitRadius + Math.cos(elapsedTime * 0.38) * 0.6;
    const smoothY = 2.2 + travelLift + Math.sin(elapsedTime * 0.35 + soundtrackProgress * 2.2) * 0.26 - diveDepth * 0.65;

    const targetPosition = new THREE.Vector3(smoothX, smoothY, smoothZ);
    camera.position.lerp(targetPosition, 0.018);
    controls.target.lerp(cameraTarget, 0.026);
    camera.lookAt(controls.target);

    planets.forEach((planet) => {
        const cycle = elapsedTime * planet.userData.speed + planet.userData.seed;
        const pulseRate = (Math.sin(cycle * 2.8) + 1) * 0.5;
        const show = pulseRate > 0.68;
        const opacity = show ? 0.3 + (pulseRate - 0.68) * 1.15 : 0;
        planet.material.opacity = opacity;
        planet.position.x = Math.cos(cycle + planet.userData.angle) * planet.userData.distance;
        planet.position.z = Math.sin(cycle + planet.userData.angle) * planet.userData.distance;
        planet.position.y = planet.userData.y + Math.sin(cycle * 1.8) * 0.35;
        planet.scale.setScalar(1 + Math.sin(cycle * 1.4) * 0.1);
    });

    if (points) {
        points.rotation.y += 0.0004 + soundtrackProgress * 0.0006;
        points.rotation.x = Math.sin(elapsedTime * 0.35) * 0.08;
        points.material.size = parameters.size * pulse;
        points.material.opacity = 1;
    }

    if (sparkles) {
        sparkles.rotation.y -= 0.0009;
        sparkles.rotation.x = Math.sin(elapsedTime * 0.25) * 0.15;
        sparkles.material.opacity = 0.85;
    }

    if (nebulaClouds.length > 0) {
        nebulaClouds.forEach((cloud, index) => {
            cloud.rotation.y += 0.00025 + index * 0.00005;
            cloud.rotation.z = Math.sin(elapsedTime * 0.15 + index) * 0.08;
        });
    }

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()

pauseBtn.addEventListener("click", () => {
    isPaused = !isPaused;
    if (isPaused) {
        pauseBtn.textContent = "▶️";
        pauseMenu.style.display = "flex";
        soundtrack.pause();
    } else {
        pauseBtn.textContent = "⏸️";
        pauseMenu.style.display = "none";
        soundtrack.play();
    }
});

resumeGame.addEventListener("click", () => {
    isPaused = false;
    pauseBtn.textContent = "⏸️";
    pauseMenu.style.display = "none";
    soundtrack.play();
});

settingsMenu.addEventListener("click", () => {
    pauseMenu.style.display = "none";
    settingsPanel.style.display = "flex";
});

closeSettings.addEventListener("click", () => {
    settingsPanel.style.display = "none";
    pauseMenu.style.display = "flex";
});

const quitGame = document.getElementById("quitGame");
quitGame.addEventListener("click", () => {
    location.reload();
});

const subtitleMenuBtn = document.getElementById("subtitleMenu");
if (subtitleMenuBtn) {
    subtitleMenuBtn.addEventListener("click", () => {
        subtitlesEnabled = !subtitlesEnabled;
        if (subtitleCheck) {
            subtitleCheck.checked = subtitlesEnabled;
        }
        if (!subtitlesEnabled && subtitleContainer) {
            subtitleContainer.innerHTML = "";
        }
        pauseMenu.style.display = "none";
        isPaused = false;
        pauseBtn.textContent = "⏸️";
        soundtrack.play();
    });
}

// ===== CONNEXION DES PARAMÈTRES =====

const applySettings = () => {
    if (soundtrackState.started) {
        const master = masterVolumeInput ? masterVolumeInput.value / 100 : 0.25;
        const music = musicVolumeInput ? musicVolumeInput.value / 100 : 0.25;
        soundtrackState.targetVolume = master * music;
    }
};

if (masterVolumeInput) {
    masterVolumeInput.addEventListener("input", () => {
        soundtrackState.targetVolume = (masterVolumeInput.value / 100) * (musicVolumeInput ? musicVolumeInput.value / 100 : 1);
    });
}

if (musicVolumeInput) {
    musicVolumeInput.addEventListener("input", () => {
        soundtrackState.targetVolume = (masterVolumeInput ? masterVolumeInput.value / 100 : 1) * (musicVolumeInput.value / 100);
    });
}

if (textSizeInput) {
    textSizeInput.addEventListener("input", () => {
        textSizeSetting = parseInt(textSizeInput.value, 10);
        const currentLine = subtitleContainer ? subtitleContainer.querySelector('.subtitle-line') : null;
        if (currentLine) {
            currentLine.style.fontSize = `${textSizeSetting}px`;
        }
    });
}

if (textSpeedInput) {
    textSpeedInput.addEventListener("input", () => {
        textSpeedSetting = parseInt(textSpeedInput.value, 10);
    });
}

if (subtitleCheck) {
    subtitleCheck.addEventListener("change", () => {
        subtitlesEnabled = subtitleCheck.checked;
        if (!subtitlesEnabled && subtitleContainer) {
            subtitleContainer.innerHTML = "";
        }
    });
}

if (fullscreenCheck) {
    fullscreenCheck.addEventListener("change", () => {
        if (fullscreenCheck.checked) {
            if (document.documentElement.requestFullscreen) {
                document.documentElement.requestFullscreen();
            }
        } else if (document.exitFullscreen) {
            document.exitFullscreen();
        }
    });

}
