// str='Batch81'

// localStorage.setItem('batch',str)
// str2=localStorage.getItem('batch')
// console.log(str2)

// objBatch={
//     id:81,
//     name:"batch81"
// }

// localStorage.setItem('newBatch',JSON.stringify(objBatch))
// newObj=JSON.parse(localStorage.getItem('newBatch'))
// console.log(newObj)



titleElemnt = document.querySelector("#title")
brandElement = document.querySelector("#brand")
nameElement = document.querySelector("#name")
priceElement = document.querySelector("#price")
quantityElement = document.querySelector("#quantity")
descriptionElement = document.querySelector("#description")
categoryElement = document.querySelector("#category")
const renderProductsElement = document.querySelector("#renderProducts")


products = []


function savetoLocalStorage(data) {
    localStorage.setItem('products', JSON.stringify(data))
}

function getFromLocalStorage() {
    const data = JSON.parse(localStorage.getItem('products'))
    return data
}


  function renderProducts(data) {
    const productsToRender = data || getFromLocalStorage() || [];

    renderProductsElement.innerHTML = productsToRender.map((prod) => {
        return `<div class="card me-3 mb-3" style="width: 18rem;">
        <div class="card-body">
          <h5 class="card-title">${prod.title}</h5>
          <h6 class="card-subtitle mb-2 text-muted">${prod.brand}</h6>
          <p class="card-text">${prod.description}</p>
          <p class="card-text">${prod.category}</p>
          <p>Price: ${prod.price}</p>
          <button onclick="addToCart(${prod.id})" class="btn btn-primary">
            Add to Cart
          </button>
        </div>
      </div>`;
    }).join("");
}
function addNewProduct() {
    titleV = titleElemnt.value,
        brandV = brandElement.value,
        nameV = nameElement.value,
        priceV = parseFloat(priceElement.value),
        quantityV = parseInt(quantityElement.value),
        descriptionV = descriptionElement.value,
        categoryV=categoryElement.value


    const newProduct = {
        id: Date.now(),
        title: titleV,
        brand: brandV,
        name: nameV,
        price: priceV,
        quantity: quantityV,
        description: descriptionV,
        category: categoryV
    }

   getProd = getFromLocalStorage()
   getProd.push(newProduct)
    savetoLocalStorage(getProd)
    titleElemnt.value=""
    brandElement.value=""
    nameElement.value=""
    priceElement.value=""
    quantityElement.value=""
    descriptionElement.value=""
    categoryElement.value=""
    renderProducts()
}
function addToCart(id) {

    const products = getFromLocalStorage() || [];
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const selectedProduct = products.find(p => p.id === id);

    //  check if already exists
    const alreadyExists = cart.find(item => item.id === id);

    if (alreadyExists) {
        alert("Product already added to cart");
        return; 
    }

    
    cart.push({
        ...selectedProduct,
        quantity: 1
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product added to cart");
    updateCartCount();
}


function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const count = cart.length; // number of products

    document.getElementById("cartCount").textContent = count;
}



// SEarch functionality


const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function () {

    const value = this.value.toLowerCase();

    const products = getFromLocalStorage() || [];

    const filteredProducts = products.filter(function (prod) {
        return (
            prod.title.toLowerCase().includes(value) ||
            prod.brand.toLowerCase().includes(value) ||
            prod.name.toLowerCase().includes(value)
        );
    });

    renderProducts(filteredProducts);
});
document.querySelector("form").addEventListener("submit", function(e) {
    e.preventDefault();
});




window.addEventListener("DOMContentLoaded", () => {
    getProd = getFromLocalStorage()

    if (!getProd) {
        savetoLocalStorage(products)
    }
    renderProducts()
    updateCartCount(); 
})
