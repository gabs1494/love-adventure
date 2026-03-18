// ÉCRANS
const homeScreen = document.getElementById("home-screen");
const startBtn = document.getElementById("start-btn");
const gameScreen = document.getElementById("game-screen");

// ÉLÉMENTS JEU
const player = document.getElementById("player");
const message = document.getElementById("message");
const map = document.getElementById("map");
const viewport = document.getElementById("viewport");
const tiles = document.querySelectorAll(".tile");

let x=50, y=50;
let moveInterval = null;
const speed = 5;

// START
startBtn.addEventListener("click", ()=>{
  homeScreen.classList.remove("active");
  gameScreen.classList.add("active");
  centerViewport();
});

// COLLISION SIMPLE
function checkCollision(nx, ny){
  for(const t of tiles){
    const tx = parseInt(t.style.left);
    const ty = parseInt(t.style.top);
    if(Math.abs(nx - tx) < 50 && Math.abs(ny - ty) < 50){
      if(t.classList.contains("heart-tile")){
        message.innerText="Bonne journée Je t'aime (t'es belle quand tu dorsss xo)";
      }
      return t.classList.contains("obstacle"); // bloque si obstacle
    }
  }
  message.innerText="";
  return false;
}

// MOVE FUNCTION
function move(dx, dy){
  let nx = x + dx;
  let ny = y + dy;
  if(nx<0) nx=0; if(ny<0) ny=0;
  if(nx>950) nx=950; if(ny>950) ny=950;

  if(!checkCollision(nx, ny)){
    x = nx; y = ny;
    player.style.left = x+"px";
    player.style.top = y+"px";
    centerViewport();
  }
}

// VIEWPORT SUIT LE JOUEUR
function centerViewport(){
  const vw = viewport.clientWidth/2;
  const vh = viewport.clientHeight/2;
  let offsetX = -x + vw - player.clientWidth/2;
  let offsetY = -y + vh - player.clientHeight/2;

  // limites map
  if(offsetX>0) offsetX=0;
  if(offsetY>0) offsetY=0;
  if(offsetX<viewport.clientWidth - map.clientWidth) offsetX = viewport.clientWidth - map.clientWidth;
  if(offsetY<viewport.clientHeight - map.clientHeight) offsetY = viewport.clientHeight - map.clientHeight;

  map.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
}

// PAD APPUI LONG
document.querySelectorAll("#pad button").forEach(btn=>{
  const dir = btn.dataset.dir;
  let dx=0, dy=0;
  if(dir=="up") dy=-speed;
  if(dir=="down") dy=speed;
  if(dir=="left") dx=-speed;
  if(dir=="right") dx=speed;

  btn.addEventListener("mousedown", ()=> moveInterval=setInterval(()=>move(dx,dy),40));
  btn.addEventListener("mouseup", ()=> clearInterval(moveInterval));
  btn.addEventListener("mouseleave", ()=> clearInterval(moveInterval));
});

// CLAVIER CONTINU
let keys={};
document.addEventListener("keydown",e=>keys[e.key]=true);
document.addEventListener("keyup",e=>keys[e.key]=false);
setInterval(()=>{
  if(keys["ArrowUp"]) move(0,-speed);
  if(keys["ArrowDown"]) move(0,speed);
  if(keys["ArrowLeft"]) move(-speed,0);
  if(keys["ArrowRight"]) move(speed,0);
},40);