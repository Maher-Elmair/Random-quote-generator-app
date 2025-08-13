function generateQuote() {
  var randomNumber = Math.floor(Math.random() * quotes.length);
  var quote = quotes[randomNumber];
  document.getElementById("author").textContent = quote.author;
  if (quotes === quotes_En) {
    document.getElementById("quote").textContent = "❝ " + quote.quote + " ❞";
  }
  if (quotes === quotes_Ar) {
    document.getElementById("quote").textContent = " ❞ " + quote.quote + " ❝ ";
  }
}

document.getElementById("en").onclick = () => {
  quotes = quotes_En;
  generateQuote();
  document.querySelector(".app").style.display = "flex";
  document.querySelector(".choose").remove();
};
document.getElementById("ar").addEventListener("click", () => {
  quotes = quotes_Ar;
  generateQuote();
  document.getElementById("quote").style.cssText = `direction: rtl;`;
  document.querySelector(
    ".app"
  ).style.cssText = `font-family: "Aref Ruqaa", serif;  display: flex;`;
  document.querySelector(".choose").remove();
});
