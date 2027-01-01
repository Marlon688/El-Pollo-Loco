let canvas;
let world;
let keyboard = new Keyboard();

function init() {
     canvas = document.getElementById("canvas");
  world = new World(canvas, keyboard);
  

  console.log("My Character is", world.character);
}


window.addEventListener("keydown", (e) => {
  if (event.keyCode == 39) {
    keyboard.RIGHT = true;
  }

  if (event.keyCode == 38) {
    keyboard.UP = true;
  }
  
  if (event.keyCode == 37) {
    keyboard.LEFT = true;
  }

  if (event.keyCode == 40) {
    keyboard.DOWN = true;
  }

  if (event.keyCode == 32) {
    keyboard.Space = true;
  }

  if (event.keyCode == 68) {
    keyboard.D = true;
  }

});

window.addEventListener("keyup", (e) => {
  if (event.keyCode == 39) {
    keyboard.RIGHT = false;
  }
  
if (event.keyCode == 38) {
    keyboard.UP = false;
  }

  if (event.keyCode == 37) {
    keyboard.LEFT = false;
  }

  if (event.keyCode == 40) {
    keyboard.DOWN = false;
  }

  if (event.keyCode == 32) {
    keyboard.Space = false;
  }

  if (event.keyCode == 68) {
    keyboard.D = false;
  }
console.log(e);
});


function toggleFullscreen(){
  let container = document.getElementById('fullscreen');
  if (!document.fullscreenElement) {
  enterFullscreen(container);
  } else {
    exitFullscreen();
  }
}

function enterFullscreen(elem) {
  if (elem.requestFullscreen) {
    elem.requestFullscreen();
  } else if (elem.webkitRequestFullscreen) { /* Safari */
    elem.webkitRequestFullscreen();
  } else if (elem.msRequestFullscreen) { /* IE11 */
    elem.msRequestFullscreen();
  }
}

function exitFullscreen() {
  if (document.exitFullscreen) {
    document.exitFullscreen();
  } else if (document.webkitExitFullscreen) { /* Safari */
    document.webkitExitFullscreen();
  } else if (document.msExitFullscreen) { /* IE11 */
    document.msExitFullscreen();
  }
}


function updateFullscreenIcon() {
  let icon =document.getElementById('fullscreenIcon');
  if (document.fullscreenElement) {
    icon.src = 'img/icons/fullscreen_exit.svg';
  } else {
    icon.src = 'img/icons/fullscreen.svg';
  }
}
document.addEventListener('fullscreenchange', updateFullscreenIcon);