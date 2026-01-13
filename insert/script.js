const inputWrapper = document.getElementById("input-wrapper");
const returnBtn = document.getElementById("return-btn");
const uploadBtn = document.getElementById("upload-btn");

const nameInput = document.getElementById("name");
const priceInput = document.getElementById("price");
const productDescriptionInput = document.getElementById("product-description");
const locationInput = document.getElementById("location");
const imgUrlInput = document.getElementById("img-url");

uploadBtn.addEventListener("click", async () => {
  const sale = {
    name: nameInput.value.trim(),
    price: priceInput.value.trim(),
    productDescription: productDescriptionInput.value.trim(),
    location: locationInput.value.trim(),
    imgUrl: imgUrlInput.value.trim(),
  };

  const nameRegex = /^.{3,}$/;
  const priceRegex = /^\d+(\.\d{1,2})?$/;
  const descriptionRegex = /^.{10,}$/;
  const locationRegex = /^[A-Za-zÀ-ž\s]{2,}$/;
  const imgUrlRegex = /^https?:\/\/.+\.(jpg|jpeg|png|webp)$/i;

  if (
    !nameRegex.test(sale.name) ||
    !priceRegex.test(sale.price) ||
    !descriptionRegex.test(sale.productDescription) ||
    !locationRegex.test(sale.location) ||
    !imgUrlRegex.test(sale.imgUrl)
  ) {
    alert("Įveskite teisingus duomenis į visus laukus.");
    return;
  }

  console.log(sale);
  const response = await fetch(
    `https://695e1e512556fd22f6776054.mockapi.io/sales`,
    {
      method: "POST",
      body: JSON.stringify(sale),
      headers: { "Content-Type": "application/json" },
    }
  );

  inputWrapper.innerText = "";

  const message = document.createElement("p");
  message.innerText = "Prekė buvo sėkmingai įkelta į katalogą";

  inputWrapper.append(message);
});

returnBtn.addEventListener("click", () => {
  window.location.replace("../index.html");
});
