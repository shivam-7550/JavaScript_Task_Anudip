const btn = document.getElementById("changeColorBtn");
const colorCode = document.getElementById("colorCode");

// Function to generate a random hex color
function getRandomColor() {
  let letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

btn.addEventListener("click", () => {
  const randomColor = getRandomColor();
  document.body.style.backgroundColor = randomColor;
  colorCode.textContent = `Current Color: ${randomColor}`;
});
