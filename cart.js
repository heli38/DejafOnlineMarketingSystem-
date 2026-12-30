const cartKey = "dejaf-cart";

function getCart() {
    return JSON.parse(localStorage.getItem(cartKey)) || [];
}

function saveCart(cart) {
    localStorage.setItem(cartKey, JSON.stringify(cart));
}

function updateCartCount() {
    const count = document.querySelector("#cart-count");
    if (count) {
        const total = getCart().reduce((sum, item) => sum + item.quantity, 0);
        count.textContent = total;
    }
}

const addButtons = document.querySelectorAll("#products .card button");

addButtons.forEach((button) => {
    if (!button.disabled) {
        button.addEventListener("click", () => {
            const card = button.closest(".card");
            const name = card.querySelector("h3").textContent;
            const priceText = card.querySelector(".price").textContent;
            const price = Number(priceText.replace(/[^0-9]/g, ""));
            const image = card.querySelector("img").getAttribute("src");

            const cart = getCart();
            const existingItem = cart.find((item) => item.name === name);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ name, price, image, quantity: 1 });
            }

            saveCart(cart);
            updateCartCount();
            button.textContent = "Added";

            setTimeout(() => {
                button.textContent = "Add to Cart";
            }, 800);
        });
    }
});

updateCartCount();

const cartItems = document.querySelector("#cart-items");

if (cartItems) {
    function showCart() {
        const cart = getCart();
        cartItems.innerHTML = "";

        if (cart.length === 0) {
            cartItems.innerHTML = "<p class=\"empty-cart\">Your cart is empty.</p>";
        } else {
            cart.forEach((item, index) => {
                const row = document.createElement("div");
                row.className = "cart-item";
                row.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
                    <h3>${item.name}</h3>
                    <p>${item.price} ETB</p>
                    <div class="quantity">
                        <button type="button" data-action="minus" data-index="${index}">-</button>
                        <span>${item.quantity}</span>
                        <button type="button" data-action="plus" data-index="${index}">+</button>
                    </div>
                    <button type="button" class="remove" data-action="remove" data-index="${index}">Remove</button>
                `;
                cartItems.appendChild(row);
            });
        }

        const total = cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );
        document.querySelector("#cart-total").textContent = total + " ETB";
    }

    cartItems.addEventListener("click", (event) => {
        const button = event.target.closest("button");
        if (!button) return;

        const cart = getCart();
        const index = Number(button.dataset.index);

        if (button.dataset.action === "plus") {
            cart[index].quantity += 1;
        } else if (button.dataset.action === "minus") {
            cart[index].quantity -= 1;
            if (cart[index].quantity === 0) {
                cart.splice(index, 1);
            }
        } else if (button.dataset.action === "remove") {
            cart.splice(index, 1);
        }

        saveCart(cart);
        showCart();
    });

    showCart();
}
