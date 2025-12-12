let t=60;
let final=null;

function prng(){
  return Math.floor(Math.random()*6)+1;
}

function start(){
  t=60;
  final={
    num: prng(),
    size: Math.random()>0.5?'BIG':'SMALL',
    color: ['RED','GREEN','BLUE','YELLOW'][Math.floor(Math.random()*4)]
  };
  tick();
}

function tick(){
  document.getElementById('timer').innerText=t;

  if(t===40){ 
    show(final);
  }
  if(t===0){
    show(final);
    return;
  }
  t--;
  setTimeout(tick,1000);
}

function show(res){
  document.getElementById('num').innerText=res.num;
  document.getElementById('size').innerText=res.size;
  document.getElementById('color').innerText=res.color;
}

start();
