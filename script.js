function flipCoin() {
  const coin = document.getElementById('coin');
  
  // Randomly decide heads or tails (0 or 1)
  const isHeads = Math.random() < 0.5;
  
  // Trigger animation
  coin.classList.remove('animate-flip');
  void coin.offsetWidth; // Force reflow to allow re-triggering animation
  coin.classList.add('animate-flip');
  
  // Set rotation based on result
  // If result is tails, we add 180deg to the 1800deg spin
  setTimeout(() => {
    coin.style.transform = isHeads ? 'rotateY(0deg)' : 'rotateY(180deg)';
  }, 2000);
}
<script>
function flipCoin() {
    const coin = document.querySelector('.coin'); // यह आपके सिक्के को ढूंढेगा
    
    // सिक्का घूमने का एनीमेशन
    coin.style.transition = "transform 1s";
    coin.style.transform = "rotateY(1800deg)";
    
    // 1 सेकंड बाद वापस अपनी जगह पर
    setTimeout(() => {
        coin.style.transition = "none";
        coin.style.transform = "rotateY(0deg)";
        alert("सिक्का उछला!"); // यहाँ आप अपना लॉजिक डाल सकते हैं
    }, 1000);
}
</script>