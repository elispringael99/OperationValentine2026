// Elements
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".btn[alt='Yes']");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");

//music
const finalText = document.getElementById("final-text");

const bgMusic = document.getElementById("bg-music");
const victoryMusic = document.getElementById("victory-music");

// Create audio context
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
let audioBuffer;



fetch("error/baser.wav")
  .then(response => response.arrayBuffer())
  .then(data => audioCtx.decodeAudioData(data))
  .then(buffer => {
    audioBuffer = buffer;
  });

// Start background music immediately
window.addEventListener("load", () => {
    bgMusic.volume = 0.3;
    bgMusic.play().catch(() => {
        console.log("Autoplay blocked by browser");
    });
});


// Giraffe pop up

const giraffeImages = [
    "sad/sad.png",
    "sad/sad2.jpg",
    "sad/sad3.webp",
    "sad/sad4.jpg",
    "sad/shock2.avif",
    "sad/sad5.jpg",
    "sad/sad6.webp",
    "sad/sad7.webp",
    "sad/sad8.jpeg",
    "sad/sad9.jpg",
    "sad/sad10.jpg",
    "sad/sad11.jpeg"
];

let giraffeIndex = 0;

const giraffeImg = document.getElementById("giraffe-img");

// Click Envelope

envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";

    bgMusic.volume = 0.3;
    bgMusic.play().catch(() => {});

    setTimeout(() => {
        document.querySelector(".letter-window").classList.add("open");
    }, 50);
});

// Logic to move the NO btn

noBtn.addEventListener("mouseover", () => {
    const min = 200;
    const max = 200;

    const distance = Math.random() * (max - min) + min;
    const angle = Math.random() * Math.PI * 2;

    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    noBtn.style.transition = "transform 0.3s ease";
    noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;


    if (!audioBuffer) return; // wait until loaded

    const source = audioCtx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(audioCtx.destination);

    // play from 0s for 0.15s
    source.start(0, 0, 0.15);

    // ---- Giraffe logic ----
   // ---- Giraffe logic ----
    giraffeImg.src = giraffeImages[giraffeIndex];

    // Reset animation
    giraffeImg.classList.remove("show");
    void giraffeImg.offsetWidth; // force reflow

    giraffeImg.classList.add("show");

    giraffeIndex++;
    if (giraffeIndex >= giraffeImages.length) {
        giraffeIndex = 0;
    }


    
}); 
// Logic to make YES btn to grow

// let yesScale = 1;

// yesBtn.style.position = "relative"
// yesBtn.style.transformOrigin = "center center";
// yesBtn.style.transition = "transform 0.3s ease";

// noBtn.addEventListener("click", () => {
//     yesScale += 2;

//     if (yesBtn.style.position !== "fixed") {
//         yesBtn.style.position = "fixed";
//         yesBtn.style.top = "50%";
//         yesBtn.style.left = "50%";
//         yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
//     }else{
//         yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
//     }
// });

// YES is clicked

const yesMessages = [
    "Are you really sure?",
    "Really?",
    "OMG 😳",
    "Are you serious?",
    "Come on…",
    "For real?",
    "I can't believe it!",
    "Are you kidding me?",
    "This is happening?!",
    "Okay… let's do it! 🥰",
    "You are really sure tho???",
    "No take-backs!",
    "Double check your heart ❤️",
    "Think about it… carefully",
    "This is a huge deal!",
    "Last chance to say no 😅",
    "Are you absolutely positive?",
    "Promise you won't regret it?",
    "Do you want to continue?",
    "Seriously, are you sure?",
    "You do realize what you're agreeing to?",
    "Think again… really think",
    "No pressure, but… 😳",
    "Are you actually okay with this?",
    "You’ve thought this through, right?",
    "Don't chicken out now 🐥",
    "This is getting intense!",
    "Hold up… last warning!",
    "For real, 100% sure?",
    "Alright, I trust you… maybe?",
    "Wow you really have some patience",
    "Okay but really really REALLY sure right?",
    "No way back now!!!",
    "LAST CHANCE TO SAY NO",
    "KIDDING, here is another chance 😇",
    "Okay, now its really yes! lETS GO",
    "Wait… did you even read the previous ones? 😅",
    "Still clicking? Brave or crazy? 🤭",
    "Alright, you’re really committed now… 😇",
    "Deep breath… are you ready? 😳",
    "I admire your courage 🥺",
    "Almost there… I swear this is the last one!",
    "This is not a drill! 😱",
    "Final warning… seriously! 😬",
    "Okay, you’ve earned it… 🎉",
    "IN YOUR DREAMS",
    "NOW IT’S REALLY HAPPENING! 🥳💖",
    "Did you really think I’d stop here? 😏",
    "Nope… one more click needed! 😇",
    "Are you still with me? 😳",
    "Almost… just a bit more patience… 🥺",
    "I see your determination… impressive! 😅",
    "You’re braver than I thought 🤭",
    "Hold on… hold on… ⏳",
    "This is getting serious! 😬",
    "Hold on… almost there! 😅",
    "Are you sure you’re ready for this? 😳",
    "Wait… take a deep breath 🥺",
    "This is your final countdown ⏳",
    "OMG… still clicking?! 😱",
    "GO SHARMEEN GO",
    "Are you even counting the clicks? 🤭",
    "Almost… I promise! 😇",
    "You’ve come so far… don’t stop now! 💖",
    "Think carefully… last chance! 😬",
    "Your heart must be racing! 😳",
    "Hold tight… the end is near ⏱️",
    "IM ACTUALLY ROOTING FOR YOU",
    "This is getting intense! 😅",
    "Don’t chicken out now! 🐥",
    "OMG… just one more step! 😏",
    "Deep breath… you can do it 😌",
    "Still here? I’m impressed! 😳",
    "Wait… are you serious right now? 🤭",
    "Almost… just a bit more patience 🥺",
    "Your courage is adorable 😇",
    "GOOOOOOOO SHARMEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAN",
    "Stop and think… are you ready? 😬",
    "This is getting kinda crazy! 😱",
    "OMG… you’re really doing it 😅",
    "Almost there… don’t blink! ⏳",
    "Keep going… the finale is near! 💖",
    "Hold on… last steps! 😏",
    "You can do this… I believe in you! 😇",
    "Are you prepared? Almost there! 😳",
    "This is the true final test! 🤭",
    "OMG… you’re unstoppable 😱",
     "DIDNT THINK YOU WOULD GET THIS FAR THO",
    "Can you feel the suspense building? 😳",
    "Almost there… keep going! 🥺",
    "Your determination is unmatched! 💖",
    "Hold your breath… the end is near ⏱️",
    "I can’t believe you’re still clicking! 😅",
    "Just a few more… you got this 😇",
    "OMG… are you ready yet? 🤭",
    "This is it… almost time! 😬",
    "Don’t faint now… you’re so close! 😱",
    "Can you handle the excitement? 😏",
    "OR ARE YOU BORED ALREADY OF ME 🥺🥺",
    "JUST PREPARING YOU OKAY DONT GET MAD AT ME",
    "YOU WILL HAVE TO DEAL WITH THIS ON DAILY BASIS IN THE FUTURE",
    "Wow....",
    "Actually still here? 🥺🥺🥺",
    "For me 🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺",
    ".....",
    "Okay....",
    "................",
    "...........Anyways........",
    ".......................",
    "WANT TO BE MY VALENTINE????? 🥺🥺🥺🥺🥺🥺🥺🥺"

];
let yesIndex = 0;

yesBtn.addEventListener("click", () => {
    if (yesIndex < yesMessages.length) {
        // Show the next message
        title.textContent = yesMessages[yesIndex];
        yesIndex++;
    } else {
        // After last message → victory screen
        // Reset background music
        bgMusic.pause();
        bgMusic.currentTime = 0;

        // Play victory music
        victoryMusic.currentTime = 0;
        victoryMusic.volume = 0.5;
        victoryMusic.play();

        // Victory visual changes
        title.textContent = "Yippeeee! 🥳🎉";
        catImg.src = "happygir.gif";
        document.querySelector(".letter-window").classList.add("final");
        buttons.style.display = "none";
        finalText.style.display = "block";

        const tinyNote = document.querySelector(".tiny-note");
        tinyNote.classList.remove("fade-out");
        tinyNote.style.display = "block";
        tinyNote.style.opacity = "0.6";

        setTimeout(() => {
            tinyNote.textContent = "nvm that was too cringy";
            setTimeout(() => {
                tinyNote.classList.add("fade-out");
                setTimeout(() => {
                    tinyNote.style.display = "none";
                }, 5000);
            }, 5000);
        }, 3000);

        const partyContainer = document.getElementById("giraffe-party");
        for (let i = 0; i < 20; i++) {
            const giraffe = document.createElement("img");
            giraffe.src = "happygir.gif";
            giraffe.classList.add("party-giraffe");
            giraffe.style.left = Math.random() * 100 + "vw";
            giraffe.style.animationDuration = (4 + Math.random() * 4) + "s";
            giraffe.style.width = (60 + Math.random() * 60) + "px";
            partyContainer.appendChild(giraffe);
        }
    }
});