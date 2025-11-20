let tree1 = undefined;
let tree2 = undefined;
let tree3 = undefined;
let tree4 = undefined;
let tree5 = undefined;
let tree6 = undefined;
let tree7 = undefined;
let tree8 = undefined;
let tree9 = undefined;
let tree10 = undefined;
let tree11 = undefined;
let tree12 = undefined;

let rectFill1 = 'rgb(138,138,138)';
let rectFill2 = 'rgb(138,138,138)';

let state = "angle1";

function preload(){
  tree1 = loadImage("assets/tree1.png");
  tree2 = loadImage("assets/tree2.png");
  tree3 = loadImage("assets/tree3.png");
  tree4 = loadImage("assets/tree4.png");
  tree5 = loadImage("assets/tree5.png");
  tree6 = loadImage("assets/tree6.png");
  tree7 = loadImage("assets/tree7.png");
  tree8 = loadImage("assets/tree8.png");
  tree9 = loadImage("assets/tree9.png");
  tree10 = loadImage("assets/tree10.png");
  tree11 = loadImage("assets/tree11.png");
  tree12 = loadImage("assets/tree12.png");
}

function setup() {
  noCursor()
  createCanvas(510, 530);
}

function draw() {
  background(110);
  
  treeSide();
  drawRectangle();
 
}

function keyReleased(){
  if(keyCode === 37){
     rectFill1 = 'rgb(138,138,138)';
    if(state === "angle1"){
      state = "angle2";
    } else if (state === "angle2"){
      state = "angle3";
    } else if(state === "angle3"){
      state = "angle4";
    }else if(state === "angle4"){
      state = "angle5";
    }else if(state === "angle5"){
      state = "angle6";
    }else if(state === "angle6"){
      state = "angle7";
    }else if(state === "angle7"){
      state = "angle8";
    }else if(state === "angle8"){
      state = "angle9";
    }else if(state === "angle9"){
      state = "angle10";
    }else if(state === "angle10"){
      state = "angle11";
    }else if(state === "angle11"){
      state = "angle12";
    }else if(state === "angle12"){
      state = "angle1";
    }
}else if(keyCode === 39){
  rectFill2 = 'rgb(138,138,138)';
    if(state === "angle1"){
      state = "angle12";
    } else if (state === "angle12"){
      state = "angle11";
    } else if(state === "angle11"){
      state = "angle10";
    }else if(state === "angle10"){
      state = "angle9";
    }else if(state === "angle9"){
      state = "angle8";
    }else if(state === "angle8"){
      state = "angle7";
    }else if(state === "angle7"){
      state = "angle6";
    }else if(state === "angle6"){
      state = "angle5";
    }else if(state === "angle5"){
      state = "angle4";
    }else if(state === "angle4"){
      state = "angle3";
    }else if(state === "angle3"){
      state = "angle2";
    }else if(state === "angle2"){
      state = "angle1";
    }
  }
}

function keyPressed(){
  if(keyCode === 37){
    rectFill1 = '#7F7F7F';
  }else if (keyCode === 39){
     rectFill2 = '#7F7F7F';
  }
}

function treeSide(){
  
       if (state === "angle1"){
  image(tree1,0,30);
  }
  
        if (state === "angle2"){
  image(tree2,0,30);
  }
  
        if (state === "angle3"){
  image(tree3,0,30);
  }
  
        if (state === "angle4"){
  image(tree4,0,30);
  }
  
        if (state === "angle5"){
  image(tree5,0,30);
  }
  
        if (state === "angle6"){
  image(tree6,0,30);
  }
  
          if (state === "angle7"){
  image(tree7,0,30);
  }
  
        if (state === "angle8"){
  image(tree8,0,30);
  }
  
        if (state === "angle9"){
  image(tree9,0,30);
  }
  
        if (state === "angle10"){
  image(tree10,0,30);
  }
  
        if (state === "angle11"){
  image(tree11,0,30);
  }
  
  if (state === "angle12"){
  image(tree12,0,30);
  }
}

function drawRectangle(){
  push();
  
  stroke('orange');
  fill('rgb(138,138,138)');
  rect(0,456,width, 74)
  pop();
  
  push();
  
  stroke('orange');
  fill(rectFill1);
  rect(0, 460, width/3, 74);
  fill(rectFill2);
  rect(2*width/3, 460, width/3, 74);
  pop();
  
  push();
    textSize(40);
  stroke('orange');
  strokeWeight(4);
  fill(rectFill1)
  text('<', 10, 500);
  fill(rectFill2)
  text('>', 470, 500);
  pop();
  
  push();
  fill('orange');
  textSize(20);
  text('⯳ 𝅦 𝅂𝅱𝇨 𝅦 𝄩𝇞𝇨𝇜𝇑𝇕𝇨𝇝𝇑𝅂𝅱 𝄩𝅀𝅀𝅘𝅥𝅲𝄩𝆋𝅀𝄇𝄡⯳ 𝅦 𝅂𝅱𝇨 𝅦 𝄩𝇞𝇨𝇜𝇑𝇕𝇨𝇝𝅘𝅥𝅲𝄩𝆋𝅀𝄇𝄡𝅀𝅀 ', 0, 465);
  textSize(15);
  text("a tree I found while stomping around in Mont-Royal.", 3, 20)
  pop();
}