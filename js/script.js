document.addEventListener('DOMContentLoaded', () => {
  const colorBox = document.getElementById('color-box');
  const changeBtn = document.getElementById('change-color-btn');

  // Generate a random hexadecimal color string like #a1b2c3
  function getRandomColor() {
    const hexDigits = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += hexDigits[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  // Event handler for button click
  function handleChange() {
    const newColor = getRandomColor();
    colorBox.style.backgroundColor = newColor;
    colorBox.textContent = newColor; // show the hex code inside the box
  }

  // Attach listener
  changeBtn.addEventListener('click', handleChange);

  // Initialize the displayed color text to match the initial background
  // computed style may be rgb; set the initial text to the CSS default
  colorBox.textContent = '#3498db';
});