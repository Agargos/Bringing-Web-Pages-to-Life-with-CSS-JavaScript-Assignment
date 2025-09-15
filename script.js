let count = 0;

function addNumbers(a, b) {
  return a + b;
}

function animateBox() {
  const box = document.getElementById("box");
  box.classList.remove("slide-animation"); // reset
  void box.offsetWidth; // reflow
  box.classList.add("slide-animation");
}

function incrementCount() {
  let localCount = 5;
  count += 1;
  console.log("Local:", localCount, "Global:", count);
}

document.getElementById("animateBtn").addEventListener("click", () => {
  animateBox();
  console.log("Sum:", addNumbers(3, 7));
  incrementCount();
});
