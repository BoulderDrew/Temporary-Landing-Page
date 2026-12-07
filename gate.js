/* Courtesy gate only, NOT security: the hash is visible in this file.
   Change the code with:  node set-code.mjs "newcode"  */
(function(){
var HASH="df9377aa2517a1708cb780d80d9d11fbec8b63cd143a1cb5a004c2b54973108c";
var DEST="https://certain-aquamarine-pigeon-14.hostingersite.com";
var gate=document.getElementById("gate"),form=document.getElementById("gate-form"),
    input=document.getElementById("gate-input"),msg=document.getElementById("gate-msg");
if(!gate)return;
var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
/* Intro: nebula fade ends ~5.0s, star lands ~3.8s. Show the box once everything has settled. */
setTimeout(function(){gate.classList.add("gate-on")},reduce?600:5600);
async function sha(t){var b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));
 return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,"0")}).join("")}
function say(t){msg.textContent=t;msg.classList.add("show");clearTimeout(say.t);say.t=setTimeout(function(){msg.classList.remove("show")},4000)}
form.addEventListener("submit",async function(e){
 e.preventDefault();
 var v=input.value.trim().toLowerCase().replace(/\s+/g," ");
 if(!v){say("Enter your access code.");return}
 try{
  if(await sha(v)===HASH){say("Welcome.");setTimeout(function(){location.href=DEST},500)}
  else{say("That code doesn't match. Please try again.");input.select()}
 }catch(err){say("Something went wrong. Please try again.")}
});
})();
