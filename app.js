const books = [
  {
    title: "Der Vorleser",
    author: "Bernhard Schlink",
    isbn: "9783423130086"
  },
  {
    title: "Harry Potter und der Stein der Weisen",
    author: "J. K. Rowling",
    isbn: "9783551551672"
  }
];

function search() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const resultsDiv = document.getElementById("results");

  resultsDiv.innerHTML = "";

  const results = books.filter(b =>
    b.title.toLowerCase().includes(input) ||
    b.author.toLowerCase().includes(input) ||
    b.isbn.includes(input)
  );

  if (results.length === 0) {
    resultsDiv.innerHTML = "<p>Kein Treffer</p>";
    return;
  }

  results.forEach(book => {
    const priceMomox = (Math.random() * 5).toFixed(2);
    const priceRebuy = (Math.random() * 5).toFixed(2);

    const div = document.createElement("div");
    div.className = "result";

    div.innerHTML = `
      <strong>${book.title}</strong><br>
      ${book.author}<br><br>
      momox: ${priceMomox} €<br>
      rebuy: ${priceRebuy} €
    `;

    resultsDiv.appendChild(div);
  });
}
