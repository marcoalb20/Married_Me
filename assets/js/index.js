const btnNo = document.getElementById("btn-no");
const btnYes = document.getElementById("btn-yes");
const image = document.getElementById("phone-img");
const textBody = document.getElementById("phone-qs");
const btnReset = document.getElementById("reset");

let actPos = 0;
let maxTop = 450;
let minTop = 80;

function movePos() {
  maxLeft = 110;
  minLeft = 0;

  posActTop = Math.random() * (maxTop - minTop) + minTop;
  actPos = posActTop;
  posActLeft = Math.random() * maxLeft;

  btnNo.style.top = "-" + posActTop + "px";
  btnNo.style.left = "-" + posActLeft + "px";
}

function clear() {
  textBody.innerText = "Sabía Que Aceptarías!";
  btnNo.style.top = "0";
  btnReset.style.top = "0";
  btnNo.style.left = "0";
  image.src =
    "https://raw.githubusercontent.com/Marco-c18/gif-recursos/main/sn_answer.gif";
}

function resetAll() {
  textBody.innerText = "Te Casarías Conmigo?";
  btnNo.style.top = "0";
  btnReset.style.top = "-100%";
  btnNo.style.left = "0";
  image.src =
    "https://raw.githubusercontent.com/Marco-c18/gif-recursos/main/sn_ask.gif";
}

btnNo.addEventListener("mouseover", movePos);
btnNo.addEventListener("click", movePos);

btnYes.addEventListener("click", clear);

btnReset.addEventListener("click", resetAll);
