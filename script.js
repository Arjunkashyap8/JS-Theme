let modeBtn = document.querySelector("#mode");
let currMode = "Light";
modeBtn.addEventListener("click", () => {
  if (currMode === "Light") {
    currMode = "dark";
    document.body.style.backgroundColor = "Black";
  } else {
    currMode = "Light";
    document.body.style.backgroundColor = "White";
  }
});
