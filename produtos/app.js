

async function listarProdutos() {
    let produtos = await fetch("https://fakeapi.net/products")
    let produtosjson = await produtos.json()

    produtosjson.data.map((produto) => {
        let tr = document.createElement("tr")
        tr.innerHTML += `

      <th>${produto.title}</th>
      <th>R$ ${produto.price}</th>
      <th>${produto.description}</th>
      <th>${produto.category}</th>
      <th><img src="${produto.image}"></th>

    `
    let tbody = document.querySelector("tbody")
    tbody.appendChild(tr)

    })

}

listarProdutos()