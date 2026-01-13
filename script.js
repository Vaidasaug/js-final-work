const salesWrapper = document.getElementById("sales-wrapper");
const sortBtnLow = document.getElementById("sort-price-low-btn");
const sortBtnHigh = document.getElementById("sort-price-high-btn");

let salesData = [];
const renderSales = (sales) => {
  salesWrapper.innerHTML = "";

  sales.forEach((sale) => {
    const saleCard = document.createElement("a");
    saleCard.classList.add("sale-card");
    // saleCard.addEventListener("click", () => {
    //   console.log(sale.name);
    // });
    const link = `./one-item/index.html?id=${sale.id}`;
    saleCard.href = link;

    const name = document.createElement("h5");
    name.innerText = sale.name;

    const price = document.createElement("h5");
    price.innerText = `Price: ${sale.price} $`;

    const img = document.createElement("img");
    img.src = sale.imgUrl;

    saleCard.append(name, price, img);
    salesWrapper.append(saleCard);
  });
};

const loadData = async () => {
  const response = await fetch(
    "https://695e1e512556fd22f6776054.mockapi.io/sales"
  );
  salesData = await response.json();
  renderSales(salesData);
};

loadData();

sortBtnLow.addEventListener("click", () => {
  const sortedSales = [...salesData].sort(
    (a, b) => Number(a.price) - Number(b.price)
  );
  renderSales(sortedSales);
});

sortBtnHigh.addEventListener("click", () => {
  const sortedSales = [...salesData].sort(
    (a, b) => Number(b.price) - Number(a.price)
  );
  renderSales(sortedSales);
});
