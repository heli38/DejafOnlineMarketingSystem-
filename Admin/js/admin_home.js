const products = [
    { name: "Leather Hand Bag", shopkeeper: "Abc Leather" },
    { name: "Wireless Headphones", shopkeeper: "City Electronics" },
    { name: "Coffee Cup Set", shopkeeper: "Home Craft" },
    { name: "Casual Sneakers", shopkeeper: "Step Shoes" }
];

const companyProducts = JSON.parse(localStorage.getItem("dejaf-company-products")) || [];
const allProducts = products.concat(
    companyProducts.map((product) => ({
        name: product.name,
        shopkeeper: product.company
    }))
);

const shopkeepers = [
    { name: "Abc Leather", count: 1 },
    { name: "City Electronics", count: 1 },
    { name: "Home Craft", count: 1 },
    { name: "Step Shoes", count: 1 }
];

const cart = JSON.parse(localStorage.getItem("dejaf-cart")) || [];
const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
const allShopkeepers = shopkeepers.concat(
    companyProducts.map((product) => ({
        name: product.company,
        count: 1
    }))
);

document.querySelector("#count-products").textContent = allProducts.length;
document.querySelector("#count-orders").textContent = cartCount;
document.querySelector("#count-customers").textContent = "3";
document.querySelector("#count-carts").textContent = cart.length;
document.querySelector("#count-added").textContent = allProducts.length;

document.querySelector("#shopkeeper-counts").innerHTML =
    allShopkeepers.map((shopkeeper) =>
        `<tr><td>${shopkeeper.name}</td><td>${shopkeeper.count}</td></tr>`
    ).join("");

document.querySelector("#product-list").innerHTML =
    allProducts.map((product) =>
        `<tr><td>${product.name}</td><td>${product.shopkeeper}${product.status ? " - " + product.status : ""}</td></tr>`
    ).join("");

document.querySelector("#order-list").innerHTML =
    cart.length === 0
        ? "<tr><td>No orders yet</td></tr>"
        : cart.map((item) =>
            `<tr><td>${item.name} - ${item.quantity} x ${item.price} ETB</td></tr>`
        ).join("");
