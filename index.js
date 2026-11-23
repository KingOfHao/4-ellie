// window.alert('This is a test version');


let x = 0;
let y;
let z;
var lightSwitch = new Audio('media/lightSwitchSound.mp3');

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
    lightSwitch.currentTime = 0;
    a1a.style.opacity = 0;
    document.getElementById("a1b").style.opacity = 0;
    setTimeout(() => removeElementOpacity("upper"), 1000);
    setTimeout(() => lightSwitch.play(), 1000);
    setTimeout(() => endAudio(lightSwitch), 1900);
    setTimeout(() => removeElementOpacity("text"), 3000);
    setTimeout(() => lightSwitch.play(), 3000);
    setTimeout(() => endAudio(lightSwitch), 3900);
    setTimeout(() => {
        removeElementOpacity("verify");
        setTimeout(() => {
            removeElement("upper");
            removeElement("text");
            removeElement("verify");
            removeElement("login");
            text("a1b", "Hello ellie")
            a1a.style.display = "block";
        }, 500);
    }, 4000);
    setTimeout(() => {document.getElementById("a1b").style.opacity = 1;}, 8000);
    setTimeout(() => {
        document.getElementById("a1b").style.opacity = 0;
        setTimeout(() => {
            text("a1a", "And if you are still here, Ellie,\n\nI do not want to say if we can get back or something; just to be clear, we should not get back together right now.\n\nForgive me if I have always done you wrong. Regret makes me feel down right now; I already knew that I should have treated you badly. And even when I had a chance, I slipped it out. Obviously, I am too immature, and at the same time, I love you too much, so I could not handle my emotions. The distance is just one of those factors.\nI feel like my brain is overloading and my heart is being squeezed; I want to breathe and am in need of feeling joy or happiness. However, I will take these feelings and learn to balance them instead of ignoring them because I want to see this as a major lesson of my life.\nI am missing you, but I force myself to not check your profile or anything relating to it. And I hope you are doing the same if you still miss me. As long as you hate me, it might be just your anger. Whether you fall in love with someone, do not choose them with a lower standard due to what you have gotten harmed. The most important thing is to live your own life and be happy.\n\nNo, I am not hoping; I just stay here. You can stay or go; it does not really matter anymore, but if you have a boyfriend, just let everyone know, including me, so I will not look dumb.\n\n- self-expression");
        }, 2000);
        setTimeout(() => {
            a1a.style.opacity = 1;
        }, 3000);
    }, 10000);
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
