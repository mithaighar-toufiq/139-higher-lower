"use strict";
var DATA=[{"name": "Cristiano Ronaldo", "value": 630}, {"name": "Lionel Messi", "value": 504}, {"name": "Selena Gomez", "value": 425}, {"name": "Kylie Jenner", "value": 398}, {"name": "Dwayne Johnson", "value": 395}, {"name": "Ariana Grande", "value": 380}, {"name": "Kim Kardashian", "value": 364}, {"name": "Beyonce", "value": 319}, {"name": "Khloe Kardashian", "value": 306}, {"name": "Kendall Jenner", "value": 294}, {"name": "Justin Bieber", "value": 294}, {"name": "Taylor Swift", "value": 282}, {"name": "Jennifer Lopez", "value": 251}, {"name": "Nicki Minaj", "value": 227}, {"name": "Neymar Jr", "value": 224}, {"name": "Virat Kohli", "value": 266}, {"name": "National Geographic", "value": 283}, {"name": "Nike", "value": 306}, {"name": "Real Madrid", "value": 163}, {"name": "FC Barcelona", "value": 137}, {"name": "NASA", "value": 96}, {"name": "Billie Eilish", "value": 111}, {"name": "Shakira", "value": 90}, {"name": "Priyanka Chopra", "value": 91}, {"name": "Narendra Modi", "value": 91}, {"name": "Drake", "value": 143}, {"name": "Eminem", "value": 42}, {"name": "MrBeast", "value": 61}, {"name": "LeBron James", "value": 159}, {"name": "Serena Williams", "value": 17}, {"name": "Roger Federer", "value": 13}, {"name": "Sachin Tendulkar", "value": 49}, {"name": "MS Dhoni", "value": 46}, {"name": "Alia Bhatt", "value": 85}, {"name": "Deepika Padukone", "value": 79}, {"name": "Shah Rukh Khan", "value": 46}, {"name": "Tom Cruise", "value": 13}, {"name": "Will Smith", "value": 69}, {"name": "Rihanna", "value": 152}, {"name": "Zendaya", "value": 184}];
var COLORS=["#b7791f","#1d6f5f","#8c3b2e","#31517d","#6b4e9e","#a03d63","#3f6212","#0f766e"];
var a,b,score=0,streak=0,round=1,locked=false,used=[];
var best=Number(localStorage.getItem("tousi139best")||0);
function el(id){return document.getElementById(id)}
function initials(n){return n.split(" ").map(function(w){return w[0]}).slice(0,2).join("")}
function pick(exclude){
  var pool=DATA.filter(function(x){return x!==exclude&&used.indexOf(x.name)<0});
  if(!pool.length){used=exclude?[exclude.name]:[];pool=DATA.filter(function(x){return x!==exclude})}
  var x=pool[Math.floor(Math.random()*pool.length)];used.push(x.name);return x;
}
function render(reveal){
  [["cardA",a],["cardB",b]].forEach(function(pair,i){
    var c=el(pair[0]),x=pair[1];
    c.innerHTML='<div class="avatar" style="background:'+COLORS[(x.name.length+i)%COLORS.length]+'">'+initials(x.name)+'</div><h2>'+x.name+'</h2>'+(reveal?'<div class="value">'+x.value+'M</div><p>approx. followers</p>':'<p>approx. followers: ?</p>');
    c.disabled=locked;
  });
  el("score").textContent=score;el("streak").textContent=streak;el("best").textContent=best;el("round").textContent=round;
}
function start(){
  score=0;streak=0;round=1;locked=false;used=[];a=pick(null);b=pick(a);
  el("msg").textContent="";el("restart").hidden=true;render(false);
}
function guess(chosen,other){
  if(locked)return;locked=true;render(true);
  if(chosen.value>=other.value){
    score++;streak++;round++;
    if(score>best){best=score;localStorage.setItem("tousi139best",String(best))}
    el("msg").textContent="Correct. "+chosen.name+" ("+chosen.value+"M) vs "+other.name+" ("+other.value+"M).";
    render(true);
    setTimeout(function(){a=chosen;b=pick(a);locked=false;el("msg").textContent="";render(false)},1400);
  }else{
    streak=0;render(true);
    el("msg").textContent="Game over. "+other.name+" has more ("+other.value+"M vs "+chosen.value+"M). Final score: "+score+".";
    el("restart").hidden=false;
  }
}
el("cardA").onclick=function(){guess(a,b)};
el("cardB").onclick=function(){guess(b,a)};
el("restart").onclick=start;
start();
