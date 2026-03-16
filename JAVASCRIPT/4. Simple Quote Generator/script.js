const quotes = [
"Success is not final, failure is not fatal.",
"Believe you can and you're halfway there.",
"Dream big and dare to fail.",
"Your time is limited, so don't waste it.",
"Push yourself because no one else will do it for you.",
"Great things never come from comfort zones."
];

function generateQuote(){
    let randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").innerText = quotes[randomIndex];
}
