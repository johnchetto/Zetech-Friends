/* ============================================================
   ZETECH FRIENDS — memories.js
   Powers the Random Memory Generator on inside-jokes.html
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const generateBtn = document.getElementById('generate-memory');
  const memoryDisplay = document.getElementById('memory-display');

  if (!generateBtn || !memoryDisplay) return;

  // The list of memories! Feel free to add more to this array later.
  const memories = [
    "That time we spent 4 hours debugging a missing semicolon in JavaScript. 😭",
    "The legendary midnight runs to the kibanda for chapati and beans.",
    "When the Wi-Fi went down during a group project and we almost lost our minds.",
    "The day we presented our final Python project and it actually worked on the first try!",
    "Cramming for a CAT in the library and still finding time to laugh.",
    "The endless debates about which programming language is actually the best.",
    "Taking 50 photos just to get one good graduation shot."
  ];

  generateBtn.addEventListener('click', () => {
    // Pick a random memory
    const randomIndex = Math.floor(Math.random() * memories.length);
    
    // Add a fade-out effect
    memoryDisplay.style.opacity = 0;
    
    setTimeout(() => {
      // Change the text
      memoryDisplay.textContent = `"${memories[randomIndex]}"`;
      // Add a fade-in effect
      memoryDisplay.style.opacity = 1;
    }, 300);
  });
});