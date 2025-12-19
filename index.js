
//Detection Button Pressed

var buttonsEvent = document.querySelectorAll(".drum");
for (let i = 0; i < buttonsEvent.length; i++) {
   buttonsEvent[i].addEventListener("click", function(){


    var buttonInnerHTML = this.innerHTML;

    makeSound(buttonInnerHTML);

    buttonAnimation(buttonInnerHTML);


   })
}


// Detecting Key Pressed

document.addEventListener("keydown", function(event){
    
    makeSound(event.key);

    buttonAnimation(event.key);

    
})

function makeSound(key) {


    switch (key) {
        case "w":
            var crash = new Audio("sounds/crash.mp3");
            crash.play();
        break;

        case "a":
            var kick = new Audio("sounds/kick-bass.mp3");
            kick.play();
        break;

        case "s":
            var snare = new Audio("sounds/snare.mp3");
            snare.play();
        break;

        case "d":
            var tom1 = new Audio("sounds/tom-1.mp3");
            tom1.play();
        break;

        case "j":
            var tom2 = new Audio("sounds/tom-2.mp3");
            tom2.play();
        break;

        case "k":
            var tom3 = new Audio("sounds/tom-3.mp3");
            tom3.play();
        break;

        case "l":
            var tom4 = new Audio("sounds/tom-4.mp3");
            tom4.play();
        break;

        default: console.log(buttonInnerHTML);
    }

}

//Button Animation

function buttonAnimation (currentKey) {

    var activeButton = document.querySelector("." + currentKey);

    activeButton.classList.add('pressed');

    setTimeout(function() {
        activeButton.classList.remove('pressed');
    },100);


}













/* function handleClic(){
    var audio = new Audio("sounds/tom-1.mp3");

    audio.play();
}

*/


/* var buttonCrash = document.querySelector(".w");

buttonCrash.addEventListener("click", crashSound);

var buttonKick = document.querySelector(".a");

buttonKick.addEventListener("click", kickSound);

var buttonSnare = document.querySelector(".s");

buttonSnare.addEventListener("click",snareSound);

var buttonTom1 = document.querySelector(".d");

buttonTom1.addEventListener("click", tom1Sound);

var buttonTom2 = document.querySelector(".j");

buttonTom2.addEventListener("click", tom2Sound);

var buttonTom3 = document.querySelector(".k");

buttonTom3.addEventListener("click", tom3Sound);

var buttonTom4 = document.querySelector(".l");

buttonTom4.addEventListener("click", tom4Sound);





function crashSound() {
    var audioCrash = new Audio("sounds/crash.mp3");
    audioCrash.play();
} 

function kickSound() {
    var audioKick = new Audio("sounds/kick-bass.mp3");
    audioKick.play();
}

function snareSound() {
    var audioSnare = new Audio("sounds/snare.mp3");
    audioSnare.play();
}

function tom1Sound() {
    var audioTom1 = new Audio("sounds/tom-1.mp3");
    audioTom1.play();
}

function tom2Sound() {
    var audioTom2 = new Audio("sounds/tom-2.mp3");
    audioTom2.play();
}

function tom3Sound() {
    var audioTom3 = new Audio("sounds/tom-3.mp3");
    audioTom3.play();
}

function tom4Sound() {
    var audioTom4 = new Audio("sounds/tom-4.mp3");
    audioTom4.play();
}

*/
