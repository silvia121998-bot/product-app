const form = document.getElementById("productForm");
const container = document.getElementById("productContainer");

const DISCOUNT_CODE = "DESC50";

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const image = document.getElementById("image").value;
  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const price = parseFloat(document.getElementById("price").value);
  const coupon = document.getElementById("coupon").value;

  let finalPrice = price;

  if (coupon === DISCOUNT_CODE) {
    finalPrice = price * 0.5;
  }

  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <img src="${image}" width="100%">
    <h3>${title}</h3>
    <p>${description}</p>
    <p>Precio: $${finalPrice}</p>
    <button onclick="this.parentElement.remove()">Eliminar</button>
  `;

  container.appendChild(card);

  form.reset();
});
