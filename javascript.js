function glow(color) {
  document.getElementById("red").classList.remove("glow-red");
  document.getElementById("yellow").classList.remove("glow-yellow");
  document.getElementById("green").classList.remove("glow-green");

  document.getElementById(color).classList.add("glow-" + color);
}
