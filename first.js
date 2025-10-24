 const quotes = [
      "Happy life the best life.",
      "Hard work leads to success.",
      "Kindness is never wasted.",
      "Respect others to be respected.",
      "Patience is a virtue.",
      "Sharing makes you caring.",
      "Courage conquers fear.",
      "Accept your mistakes.",
      "Gratitude brings happiness.",
      "Be helpful to everyone.",
      "Good manners matter.",
      "Forgive and forget.",
      "Listen before you speak.",
      "Never give up.",
      "Value your time.",
      "Keep your promises.",
      "Be fair and just.",
      "Help those in need.",
      "Stay positive.",
      "Learning never ends."
    ];

    const button = document.querySelector('button');
    const quote = document.querySelector('h1');

    button.addEventListener('click', ()=>{
        const index = Math.floor(Math.random() *20);
        quote.textContent = quotes[index];

    })