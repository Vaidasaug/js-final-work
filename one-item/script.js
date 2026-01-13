const saleWrapper = document.getElementById("sale-wrapper");
const deleteBtn = document.getElementById("delete-btn");
const returnBtn = document.getElementById("return-btn");

const url = new URL(window.location.href);
const id = url.searchParams.get("id");

const loadData = async () => {
  const response = await fetch(
    `https://695e1e512556fd22f6776054.mockapi.io/sales/${id}`
  );
  const sale = await response.json();

  console.log(sale);

  const saleCard = document.createElement("div");
  saleCard.classList.add("sale-card");

  const img = document.createElement("img");
  img.src = sale.imgUrl;

  const name = document.createElement("h3");
  name.innerText = sale.name;

  const price = document.createElement("h4");
  price.innerText = `Price: ${sale.price} $`;

  const productDescription = document.createElement("p");
  productDescription.innerText = sale.productDescription;

  const location = document.createElement("h4");
  location.innerText = sale.location;

  saleCard.append(img, name, price, productDescription, location);
  saleWrapper.append(saleCard);
};

loadData();

returnBtn.addEventListener("click", () => {
  window.location.replace("../index.html");
});

deleteBtn.addEventListener("click", async () => {
  const response = await fetch(
    `https://695e1e512556fd22f6776054.mockapi.io/sales/${id}`,
    {
      method: "DELETE",
    }
  );
  saleWrapper.innerText = "";

  const message = document.createElement("p");
  message.innerText = "Prekė buvo pašalinta iš katalogo";

  saleWrapper.append(message);

  deleteBtn.style.display = "none";

  const sale = await response.json();

  console.log(sale);
});
