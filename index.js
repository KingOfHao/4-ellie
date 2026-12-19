// window.alert('This is a test version');


let x = 0;
let y;
let z;
var lightSwitch = new Audio('media/lightSwitchSound.mp3');
var theme = new Audio('media/theme.mp3');

const a1a = document.getElementById("a1a");

function notification(text){
    document.getElementById("notification").textContent = text;
}
function text(element, text) {document.getElementById(element).textContent = text;}
function removeElementOpacity(element) {document.getElementById(element).style.opacity = 0;}
function removeElement(element) {
    const el = document.getElementById(element);
    if (el) el.remove();
}
function endAudio(audio) {
    audio.pause();
    audio.currentTime = 0;
}
function createElement(element, id, parent) {
    var el = document.createElement(element);
    el.setAttribute("id", id);
    document.getElementById(parent).append(el);
}
function main() {
    theme.play().then(() => {
        theme.pause();
        theme.currentTime = 0;
    }).catch(() => {});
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
        theme.play().catch(err => console.log("Lỗi phát nhạc:", err));
        a1a.style.opacity = 1;
    }, 7600);
}
function wrong() {
    notification("Incorrect, please try again!");
    setTimeout(() => notification(""), 2500);
}

function verify() {
    z = document.getElementById("bornon").value;
    console.log(z)
    if (z.length === 3 || z.length === 4) {
        let e = "";
        for (let i = 0; i < z.length; i++) {
            e += String.fromCharCode(z.charCodeAt(i) - 1);
        }

        const hopLe1 = [69, 101];
        const hopLe2 = [83, 115];
        const hopLe3 = [84, 116];
        const hopLe4 = [49];

        let flag = false;
        if (hopLe1.includes(e.charCodeAt(0))) {
            if (hopLe2.includes(e.charCodeAt(1))) {
                if (hopLe3.includes(e.charCodeAt(2))) {
                    if(e.length == 4){
                        if (hopLe4.includes(e.charCodeAt(3))) {
                            main();
                        }
                        else {
                            wrong();
                        }
                    }
                    else{
                        main();
                    }
                }
                else {
                    wrong();
                }
            }
            else {
                wrong();
            }
        }
        else {
            wrong();
        }
    }
    else {
        wrong();
    }
}
