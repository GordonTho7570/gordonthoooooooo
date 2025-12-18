let allProducts = []

fetch("https://fakestoreapi.com/products")
  .then(function(res) {
    return res.json()
  })
  .then(function(data) {
    allProducts = data
    showProducts(allProducts)
  })

function showProducts(items) {
  let productsDiv = document.getElementById("products")
  productsDiv.innerHTML = ""

  for (let i = 0; i < items.length; i++) {
    let item = items[i]

    let div = document.createElement("div")
    div.className = "product"

    let img = document.createElement("img")
    img.src = item.image

    let title = document.createElement("h4")
    title.innerText = item.title

    let price = document.createElement("p")
    price.innerText = item.price + " $"

    let btnCart = document.createElement("button")
    btnCart.innerText = "Добавить в корзину"
    btnCart.onclick = function() {
      addToCart(item.id)
    }

    let btnEdit = document.createElement("button")
    btnEdit.innerText = "Редактировать"
    btnEdit.onclick = function() {
      editProduct(item.id)
    }

    div.appendChild(img)
    div.appendChild(title)
    div.appendChild(price)
    div.appendChild(btnCart)
    div.appendChild(btnEdit)

    productsDiv.appendChild(div)
  }
}

function addToCart(id) {
  let cart = localStorage.getItem("cart")

  if (cart === null) {
    cart = []
  } else {
    cart = JSON.parse(cart)
  }

  for (let i = 0; i < allProducts.length; i++) {
    if (allProducts[i].id === id) {
      cart.push(allProducts[i])
    }
  }

  localStorage.setItem("cart", JSON.stringify(cart))
  alert("Добавлено в корзину")
}

let form = document.getElementById("addForm")
form.addEventListener("submit", function(e) {
  e.preventDefault()

  let title = document.getElementById("title").value
  let description = document.getElementById("description").value
  let price = document.getElementById("price").value

  fetch("https://fakestoreapi.com/products", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: title,
      description: description,
      price: price
    })
  })
  .then(function(res) {
    return res.json()
  })
  .then(function(data) {
    alert("Товар добавлен")
  })
})

function editProduct(id) {
  let newPrice = prompt("Введите новую цену")

  if (newPrice === null) {
    return
  }

  fetch("https://fakestoreapi.com/products/" + id, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      price: newPrice
    })
  })
  .then(function(res) {
    return res.json()
  })
  .then(function(data) {
    alert("Цена обновлена")
  })
}

let filterBtn = document.getElementById("filterBtn")
filterBtn.addEventListener("click", function() {
  let min = document.getElementById("minPrice").value
  let max = document.getElementById("maxPrice").value

  let result = []

  for (let i = 0; i < allProducts.length; i++) {
    let price = allProducts[i].price

    if (price >= min && price <= max) {
      result.push(allProducts[i])
    }
  }

  showProducts(result)
})