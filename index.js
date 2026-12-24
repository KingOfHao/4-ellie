const lightSwitch = new Audio('media/lightSwitchSound.mp3');
const theme = new Audio('media/theme.mp3');
theme.preload = 'auto';

const a1a = document.getElementById("a1a");
let started = false;

function notification(text){
    document.getElementById("notification").textContent = text;
}
function text(element, text) {document.getElementById(element).textContent = text;}
function removeElementOpacity(element) {document.getElementById(element).style.opacity = 0;}
function removeElement(element) {
    const el = document.getElementById(element);
    if (el) el.remove();
}
// iOS/Safari chỉ cho phát nhạc nếu play() được gọi ngay lúc người dùng chạm:
// phát tắt tiếng một nhịp để "mở khóa", đến giây 7.6 mới phát thật
function unlockAudio(audio) {
    audio.muted = true;
    const p = audio.play();
    if (p) p.then(() => {
        if (audio.muted) {
            audio.pause();
            audio.currentTime = 0;
        }
    }).catch(() => {});
}
function main() {
    unlockAudio(theme);
    a1a.style.opacity = 0;
    document.getElementById("a1b").style.opacity = 0;
    setTimeout(() => {
        removeElementOpacity("upper");
        removeElementOpacity("text");
        removeElementOpacity("verify");
        setTimeout(() => {
            removeElement("upper");
            removeElement("text");
            removeElement("verify");
            removeElement("login");
            text("a1b", "Hello ellie")
            a1a.style.display = "block";
            setTimeout(() => {
                document.getElementById("a1b").style.opacity = 1;
            }, 1300);
        }, 500);
    }, 800);
    setTimeout(() => {document.getElementById("a1b").style.opacity = 0;}, 5600);
    setTimeout(() => {
        text("a1a", "Currently, Im takin the final examinations so after Jan 3 Ima be in ur area, maybe at Highlands r Gongcha on D7 street in the morning. Ima have some drinks there and do ma job. Hopefully Ima see ur figure somewhere around there.. Ngl its harsh to decide either chasing u again r simply leave u ur own space cuz I can hardly see ur present feelings for me... Im sry but if ur reading ts, js know that Ima be there and still always be by ur side tho.");
    }, 2000);
    setTimeout(() => {
        theme.muted = false;
        const playing = theme.play();
        if (playing) playing.catch(() => {});
        a1a.style.opacity = 1;
        // chờ chữ hiện xong (transition 0.5s) rồi nút mới trượt vào
        setTimeout(() => document.getElementById("noel").classList.add("show"), 500);
    }, 7600);
}
function openLetter() {
    const noel = document.getElementById("noel");
    noel.disabled = true;
    noel.classList.remove("show");      // nút trượt ra khỏi màn hình
    a1a.style.opacity = 0;              // chữ cũ mờ đi
    setTimeout(() => {
        text("a1a", "processing...");
        a1a.style.opacity = 1;
        setTimeout(goToLink, 1500);
    }, 800);
}
function goToLink() {
    window.location.href = "https://thu-giang-sinh.vercel.app/";
}
// bấm "Quay lại" từ trang thư: tải lại trang để không kẹt ở "processing..."
window.addEventListener("pageshow", (event) => {
    if (event.persisted) window.location.reload();
});
let wrongTimer;
function wrong() {
    notification("Incorrect, please try again!");
    clearTimeout(wrongTimer);
    wrongTimer = setTimeout(() => notification(""), 2500);
}

function verify() {
    if (started) return;    // chặn bấm hai lần làm chạy trùng
    const value = document.getElementById("bornon").value.trim();
    const e = Array.from(value, c => String.fromCharCode(c.charCodeAt(0) - 1)).join("");
    if (/^[Ee][Ss][Tt]1?$/.test(e)) {
        started = true;
        main();
    } else {
        wrong();
    }
}
document.getElementById("bornon").addEventListener("keydown", (event) => {
    if (event.key === "Enter") verify();
});
