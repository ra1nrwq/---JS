const items = [
  { name: "яблоко", image: "apple.jpg", price: 1.99, numberInCart: 0 },
  { name: "банан", image: "banana.jpg", price: 0.99, numberInCart: 0 },
  { name: "апельсин", image: "orange.jpg", price: 1.49, numberInCart: 0 }
];

let selectedItem = items[0];
let totalPrice = 0;

function displayItemDetails() {
  document.getElementById("item-name").textContent = selectedItem.name;
  const img = document.getElementById("item-image");
  img.src = selectedItem.image;
  img.alt = selectedItem.name;
  document.getElementById("item-price").textContent = selectedItem.price;
  document.getElementById("item-number-in-cart").textContent = selectedItem.numberInCart;
}

function addCartItemMessageToList(item) {
  const li = document.createElement("li");
  li.className = "cart-item-message item";
  li.textContent = `${item.numberInCart} ${item.name}(я), цена $${item.price} за штуку`;
  document.getElementById("cart-list").appendChild(li);
  totalPrice += item.price * item.numberInCart;
}

function addToCart() {
  selectedItem.numberInCart++;
  document.getElementById("item-number-in-cart").textContent = selectedItem.numberInCart;
  totalPrice = 0;
  document.getElementById("cart-message").textContent = "Следующие товары находятся в вашей корзине:";
  document.getElementById("cart-list").innerHTML = "";
  items.forEach(item => {
    if (item.numberInCart > 0) addCartItemMessageToList(item);
  });
  document.getElementById("total-price-message").textContent = "Общая стоимость составит $" + totalPrice.toFixed(2);
}

document.getElementById("add-to-cart").addEventListener("click", addToCart);

document.getElementById("item-select").addEventListener("change", e => {
  selectedItem = items.find(item => item.name === e.target.value);
  displayItemDetails();
});

displayItemDetails();
