export function initGame(api) {
  const {
    setLegend, setBackground, setMap, setSolids, setPushables,
    onInput, afterInput, getFirst, getAll, getTile, tilesWith,
    addSprite, clearTile, addText, clearText, playTune,
    bitmap, map, tune, color, width, height
  } = api;

  const player = "p";
  const guard1 = "f";
  const guard2 = "g";
  const guard3 = "h";
  const guard4 = "k";
  const guard5 = "v";
  const guard6 = "z";
  const guard7 = "y";

  const door = "d";
  const startbackground = "b";
  const background = "c";

  let currentlevel = 0; 
  let music = null; 
  let musicPlaying = true;

  // Guard movement state variables defined before resetGuards
  // Each guard walks in its direction until it reaches the edge of the map,
  // then turns around, so it covers every column of its row at any map width.
  let dir = 1;          
  let dir2 = 1;          
  let dir3 = 1;    
  let dir4 = -1;   
  let dir5 = -1;  
  let dir6 = -1;  
  let dir7 = -1;  

  function resetGuards() {                    
    dir = 1;   
    dir2 = 1; 
    dir3 = 1;                      
    dir4 = -1;                     
    dir5 = -1;
  }

  function patrol(guard, d) {
    const next = guard.x + d;
    if (next < 0 || next > width() - 1) d = -d;
    guard.x += d;
    return d;
  }

  onInput("w", () => {
     if (currentlevel !== 1) return;
     const p = getFirst(player);
     if (p) p.y -= 1; 
  });

  onInput("a", () => {
     if (currentlevel !== 1) return;
     const p = getFirst(player);
     if (p) p.x -= 1;  
  });

  onInput("d", () => {
   if (currentlevel !== 1) return;
    const p = getFirst(player);
    if (p) p.x += 1;  
  });

  onInput("s", () => {
     if (currentlevel !== 1) return; 
     const p = getFirst(player); 
     if (p) p.y += 1;  
  });

  // Music toggle using valid Sprig input key "l"
  onInput("l", () => {
    if (musicPlaying === true) {
      if (music) music.end();
      music = null;
      musicPlaying = false;
    } else {
      music = playTune(backgroundMusic, Infinity); 
      musicPlaying = true; 
    }
  });
  
const levels = [
    map`
..........
..........
..........
..........
..........
..........
..........
..........`, 
    map`
....p.....
...f......
....g.....
.....k....
...h......
....d.....
..v.......` , 
    map`
................
................
................
................
................
................
................
................` 
  ];

  setLegend(
    [player, bitmap`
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
    [guard1, bitmap`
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
    [ door, bitmap `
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
    [startbackground, bitmap `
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
    [background, bitmap `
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
    [guard2, bitmap`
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
    [guard3, bitmap`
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
    [guard4, bitmap`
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
    [guard5, bitmap`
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

  const backgroundMusic = tune`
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

  onInput("i", () => {
    clearText();
    if (music) music.end();                      
    if (musicPlaying) {
      music = playTune(backgroundMusic, Infinity); 
    }
    currentlevel = 1;
    resetGuards();                               
    setMap(levels[1]);
    setBackground(background);                   
  });

  function movetostart() {
    setMap(levels[0]);
    setBackground(startbackground); 

    addText("Welcome to", { x: 4, y: 4, color: color`9` });
    addText("Past The Patrol!", { x: 2, y: 6, color: color`9` });
    addText("To start, press i", { x: 2, y: 9, color: color`2` });
    addText("For help, press j", { x: 2, y: 12, color: color`2` });
    addText("By: Nivedh Govil", { x: 2, y: 14, color: color`2` });
  }
   
  movetostart();

  onInput("j", () => {
    clearText();
    if (music) music.end();          
    music = null;                    
    setMap(levels[0]);
    setBackground(startbackground);  
    currentlevel = 0;
    
    addText("Dodge the guards", { x: 2, y: 1, color: color`2` });
    addText("to reach the door", { x: 2, y: 3, color: color`2` });
    addText("w: move up", { x: 2, y: 5, color: color`2` });
    addText("s: move down", { x: 2, y: 7, color: color`2` });
    addText("a: move left", { x: 2, y: 9, color: color`2` });
    addText("d: move right", { x: 2, y: 11, color: color`2` });
    addText("Press i to start", { x: 2, y: 13, color: color`2` });
    addText("l to toggle music", { x: 2, y: 15, color: color`2` });
  });

  setInterval(() => {
    if (currentlevel !== 1) return;  
    const f = getFirst(guard1);      
    if (!f) return;                  
    dir = patrol(f, dir);
  }, 100);                          

  setInterval(() => {
    if (currentlevel !== 1) return;  
    const g = getFirst(guard2);      
    if (!g) return;                  
    dir2 = patrol(g, dir2);
  }, 100);                          

  setInterval(() => {                 
    if (currentlevel !== 1) return;    
    const h = getFirst(guard3);        
    if (!h) return;                    
    dir3 = patrol(h, dir3);
  }, 100);                            

  setInterval(() => {                 
    if (currentlevel !== 1) return;    
    const k = getFirst(guard4);        
    if (!k) return;                    
    dir4 = patrol(k, dir4);
  }, 100);  

    setInterval(() => {                 
    if (currentlevel !== 1) return;    
    const v = getFirst(guard5);        
    if (!v) return;                    
    dir5 = patrol(v, dir5);
  }, 100);                            

  

  setInterval(() => { 
    if (currentlevel !== 1) return; 

    const guardcaught =
      tilesWith(player, guard1).length > 0 || 
      tilesWith(player, guard2).length > 0 || 
      tilesWith(player, guard3).length > 0 ||
      tilesWith(player, guard4).length > 0 ||
      tilesWith(player, guard5).length > 0;

    if (guardcaught) {
      setMap(levels[2]);
      setBackground(startbackground); 
      currentlevel = 2;
      addText("You Lose!", { x: 6, y: 4, color: color`9` });
      addText("To start again,", { x: 3, y: 8, color: color`9` });
      addText("press i", { x: 6, y: 10, color: color`9` });
    }
  }, 100);

  afterInput(() => {
    if (currentlevel !== 1) return;                 
    if (tilesWith(player, door).length > 0) {      
      setMap(levels[2]);
      setBackground(startbackground);               
      addText("You win!", { x: 6, y: 4, color: color`4` });
      addText("If you want to ", { x: 4, y: 6, color: color`4` });
      addText("play again ", { x: 4, y: 8, color: color`4` });    
      addText("Press i ", { x: 6, y: 12, color: color`4` });
      currentlevel = 2;                            
    }
  });

  setMap(levels[0]);
}
