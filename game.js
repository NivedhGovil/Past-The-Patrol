// game.js
const player = "p";
const guard1 = "f";
const guard2 = "g";
const guard3 = "h";
const guard4 = "k";

const door = "d";
const startbackground = "b";
const background = "c";

let currentlevel = 0; 
let music = null; 

window.onInput("w", () => {
   if (currentlevel !== 1) return;
   const p = window.getFirst(player);
   if (p) p.y -= 1; 
});

window.onInput("a", () => {
   if (currentlevel !== 1) return;
   const p = window.getFirst(player);
   if (p) p.x -= 1;  
});

window.onInput("d", () => {
 if (currentlevel !== 1) return;
  const p = window.getFirst(player);
  if (p) p.x += 1;  
});

window.onInput("s", () => {
   if (currentlevel !== 1) return; 
   const p = window.getFirst(player); 
   if (p) p.y += 1;  
});

const levels = [
  window.map`
..........
..........
..........
..........
..........
..........
..........
..........`, 
  window.map`
..p.
.f..
..g.
...k
h...
.d..` , 
  window.map`
................
................
................
................
................
................
................
................` 
];

window.setLegend(
  [player, window.bitmap`
2222222222222222
2222222022222222
2222220202222222
2222022022022222
2222000000022222
2222222022222222
2222220202222222
2222220202222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222`],
  [guard1, window.bitmap`
2222222222222222
2222222222222222
2222222252222222
2222222525222222
2222222252222222
2222222252222222
2222222252222222
2222222525222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222`],
  [ door, window.bitmap `
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
222CCCCCCCCC2222
222CCCCCCCCC2222`],
  [startbackground, window.bitmap `
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000`],
  [background, window.bitmap `
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222`],
  [guard2, window.bitmap`
2222222222222222
2222222222222222
2222222252222222
2222222525222222
2222222252222222
2222222252222222
2222222252222222
2222222525222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222`],
  [guard3, window.bitmap`
2222222222222222
2222222222222222
2222222252222222
2222222525222222
2222222252222222
2222222252222222
2222222252222222
2222222525222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222`],
  [guard4, window.bitmap`
2222222222222222
2222222222222222
2222222252222222
2222222525222222
2222222252222222
2222222252222222
2222222252222222
2222222525222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222
2222222222222222`]
);

const backgroundMusic = window.tune`
227.27272727272728,
227.27272727272728: C4~227.27272727272728 + B4^227.27272727272728,
227.27272727272728: D5^227.27272727272728 + G4~227.27272727272728 + E5~227.27272727272728,
227.27272727272728: G5~227.27272727272728 + F4~227.27272727272728 + D4^227.27272727272728,
227.27272727272728: F4~227.27272727272728 + D4^227.27272727272728,
227.27272727272728: A4~227.27272727272728 + A5^227.27272727272728 + G5~227.27272727272728,
227.27272727272728: D5~227.27272727272728 + E5~227.27272727272728 + E4~227.27272727272728,
227.27272727272728,
227.27272727272728: B4~227.27272727272728 + F5^227.27272727272728,
227.27272727272728: E4~227.27272727272728 + A5^227.27272727272728,
227.27272727272728: E5~227.27272727272728 + E4~227.27272727272728 + G4~227.27272727272728,
227.27272727272728: B4~227.27272727272728,
227.27272727272728: D4^227.27272727272728 + G5~227.27272727272728,
227.27272727272728: F5~227.27272727272728 + G4~227.27272727272728 + F4~227.27272727272728,
227.27272727272728: D5~227.27272727272728,
227.27272727272728: G4~227.27272727272728,
227.27272727272728: F4^227.27272727272728 + B4~227.27272727272728,
227.27272727272728: A4~227.27272727272728 + F5^227.27272727272728,
227.27272727272728: E5~227.27272727272728 + F4~227.27272727272728,
227.27272727272728: B4~227.27272727272728 + C5~227.27272727272728,
227.27272727272728: D4~227.27272727272728 + C5~227.27272727272728,
227.27272727272728: F4^227.27272727272728 + A5^227.27272727272728,
227.27272727272728: A4~227.27272727272728 + E5~227.27272727272728 + D4~227.27272727272728,
227.27272727272728: G5~227.27272727272728 + E4~227.27272727272728,
227.27272727272728: D5~227.27272727272728 + C5~227.27272727272728,
227.27272727272728: B4^227.27272727272728,
227.27272727272728: A4~227.27272727272728 + F5^227.27272727272728,
227.27272727272728: F5~227.27272727272728 + E4~227.27272727272728,
227.27272727272728: A4~227.27272727272728 + F5^227.27272727272728 + B4~227.27272727272728 + E4~227.27272727272728,
227.27272727272728: G5~227.27272727272728,
227.27272727272728: E4~227.27272727272728 + B4~227.27272727272728 + D4~227.27272727272728,
227.27272727272728: D4~227.27272727272728`;

window.onInput("i", () => {
  window.clearText();
  if (music) music.end();                      
  music = window.playTune(backgroundMusic, Infinity); 
  currentlevel = 1;
  resetGuards();                               
  window.setMap(levels[1]);
  window.setBackground(background);                   
});

function movetostart() {
  window.setMap(levels[0]);
  window.setBackground(startbackground); 

  window.addText("Welcome to", { x: 4, y: 4, color: window.color`9` });
  window.addText("Past The Patrol!", { x: 2, y: 6, color: window.color`9` });
  window.addText("To start, press i", { x: 2, y: 9, color: window.color`2` });
  window.addText("For help, press j", { x: 2, y: 12, color: window.color`2` });
}
 
movetostart();

window.onInput("j", () => {
  window.clearText();
  if (music) music.end();          
  music = null;                    
  window.setMap(levels[0]);
  window.setBackground(startbackground);  
  currentlevel = 0;
  
  window.addText("Dodge the guards", { x: 2, y: 2, color: window.color`2` });
  window.addText("to reach the door", { x: 2, y: 4, color: window.color`2` });
  window.addText("w: move up", { x: 2, y: 6, color: window.color`2` });
  window.addText("s: move down", { x: 2, y: 8, color: window.color`2` });
  window.addText("a: move left", { x: 2, y: 10, color: window.color`2` });
  window.addText("d: move right", { x: 2, y: 12, color: window.color`2` });
  window.addText("Press i to start", { x: 2, y: 14, color: window.color`2` });
});

let dir = 1;          
let steps = 2;      
let firstStretch = true;  

let dir2 = 1;          
let steps2 = 1;     
let firstStretch2 = true;  

function resetGuards() {                    
  dir = 1; steps = 2; firstStretch = true;   
  dir2 = 1; steps2 = 1; firstStretch2 = true; 
  dir3 = 1; steps3 = 3;                      
  dir4 = -1; steps4 = 3;                     
}                                

setInterval(() => {
  if (currentlevel !== 1) return;  
  const f = window.getFirst(guard1);      
  if (!f) return;                  
  f.x += dir;                      
  steps -= 1;                      
  if (steps === 0) {              
    if (firstStretch) {
      firstStretch = false;        
      dir = -1;                    
      steps = 3;                   
    } else {
      dir = -dir;                  
      steps = 3;                   
    }
  }
}, 500);                          

setInterval(() => {
  if (currentlevel !== 1) return;  
  const g = window.getFirst(guard2);      
  if (!g) return;                  
  g.x += dir2;                     
  steps2 -= 1;                      
  if (steps2 === 0) {              
    if (firstStretch2) {
      firstStretch2 = false;        
      dir2 = -1;                    
      steps2 = 3;                   
    } else {
      dir2 = -dir2;                  
      steps2 = 3;                   
    }
  }
}, 450);                          

let dir3 = 1;    
let steps3 = 3;  

setInterval(() => {                 
  if (currentlevel !== 1) return;    
  const h = window.getFirst(guard3);        
  if (!h) return;                    
  h.x += dir3;                       
  steps3 -= 1;                       
  if (steps3 === 0) {               
    dir3 = -dir3;                    
    steps3 = 3;                      
  }
}, 450);                            

let dir4 = -1;   
let steps4 = 3;  

setInterval(() => {                 
  if (currentlevel !== 1) return;    
  const k = window.getFirst(guard4);        
  if (!k) return;                    
  k.x += dir4;                       
  steps4 -= 1;                       
  if (steps4 === 0) {               
    dir4 = -dir4;                    
    steps4 = 3;                      
  }
}, 300);                             

setInterval(() => { 
  if (currentlevel !== 1) return; 

  const guardcaught =
    window.tilesWith(player, guard1).length > 0 || 
    window.tilesWith(player, guard2).length > 0 || 
    window.tilesWith(player, guard3).length > 0 ||
    window.tilesWith(player, guard4).length > 0;

  if (guardcaught) {
    window.setMap(levels[2]);
    window.setBackground(startbackground); 
    currentlevel = 2;
    window.addText("You Lose!", { x: 6, y: 4, color: window.color`9` });
    window.addText("To start again,", { x: 3, y: 8, color: window.color`9` });
    window.addText("press i", { x: 6, y: 10, color: window.color`9` });
  }
}, 100);

window.afterInput(() => {
  if (currentlevel !== 1) return;                 
  if (window.tilesWith(player, door).length > 0) {      
    window.setMap(levels[2]);
    window.setBackground(startbackground);               
    window.addText("You win!", { x: 6, y: 4, color: window.color`4` });
    window.addText("If you want to ", { x: 4, y: 6, color: window.color`4` });
    window.addText("play again ", { x: 4, y: 8, color: window.color`4` });    
    window.addText("Press i ", { x: 6, y: 12, color: window.color`4` });
    currentlevel = 2;                            
  }
});

window.setMap(levels[0]);
