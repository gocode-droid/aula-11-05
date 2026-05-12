// API's
// Fetch feat. async e await

async function listarPersonagens() {
    let personagens = await fetch("https://rickandmortyapi.com/api/character")
    let personagensjson = await personagens.json()

    personagensjson.results.map((personagem) => {
        let tr = document.createElement("tr")
        tr.innerHTML += `
      <th>${personagem.name}</th>
      <th>${personagem.gender}</th>
      <th>${personagem.species}</th>
      <th><img src="${personagem.image}"></th>

    `
    let tbody = document.querySelector("tbody")
    tbody.appendChild(tr)

    })

}

listarPersonagens()

// await para o banco até que ele volte com uma resposta independente de ta certo ou errado, depois executa o restante do código, evitando erro
//quem transforma a função em json é essa parte da função: let personagensjson = await personagens.json()
// sempre que colocar um let, náo podemos declarar duas funções com o mesmo nome, exemplo: let personagens e let personagensjason
// para colocar um botão no front, tem que adicionar um onclick, depois no app.js tirar o listarPersonagens()
// aqui eu capturei o tbody e não o body pq quero adicionar tabelas dentro

