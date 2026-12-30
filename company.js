const form = document.querySelector("#productForm");
const list = document.querySelector("#companyProductList");
const message = document.querySelector("#productMessage");
const products = JSON.parse(localStorage.getItem("dejaf-company-products")) || [];

function showProducts() {
    list.innerHTML = "";
    products.forEach((product) => {
        const card = document.createElement("div");
        card.className = "card";
        card.dataset.category = product.category;

        const picture = document.createElement("div");
        picture.className = "picture";
        const image = document.createElement("img");
        image.className = "picture1";
        image.src = product.image;
        image.alt = product.name;
        picture.appendChild(image);

        const title = document.createElement("h3");
        title.textContent = product.name;

        const company = document.createElement("p");
        company.className = "company";
        company.textContent = product.company + " · ";
        const open = document.createElement("span");
        open.className = "open";
        open.textContent = "Open";
        company.appendChild(open);

        const price = document.createElement("p");
        price.className = "price";
        price.textContent = product.price + " ETB";

        const stock = document.createElement("p");
        stock.className = "stock";
        stock.textContent = "In stock";

        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "remove-product";
        remove.textContent = "Remove";
        remove.addEventListener("click", () => {
            const index = products.findIndex((item) => item.id === product.id);
            if (index !== -1) {
                products.splice(index, 1);
                localStorage.setItem("dejaf-company-products", JSON.stringify(products));
                showProducts();
                message.textContent = "Product removed.";
            }
        });

        card.append(picture, title, company, price, stock, remove);
        list.appendChild(card);
    });
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const imageInput = document.querySelector("#productImage");
    const file = imageInput.files[0];

    if (!file) {
        message.textContent = "Please select a product image.";
        return;
    }

    const reader = new FileReader();
    reader.onload = () => {
        products.push({
            id: Date.now(),
            name: document.querySelector("#productName").value,
            company: document.querySelector("#productCompany").value,
            price: document.querySelector("#productPrice").value,
            category: document.querySelector("#productCategory").value,
            image: reader.result
        });
        localStorage.setItem("dejaf-company-products", JSON.stringify(products));
        message.textContent = "Product added. The admin can now see it.";
        form.reset();
        showProducts();
    };
    reader.readAsDataURL(file);
});

showProducts();
