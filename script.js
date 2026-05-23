const lanches = {
  hamburguer: {nome: "Hambúrguer", preco: 10},
  pizza: {nome: "Pizza", preco: 15},
  cachorroQuente: {nome: "Cachorro Quente", preco: 8}
}

let lancheSelecionado = null
let total = 0


function selecionarLanche() {
  const valor = event.target.value

  if (valor === "") {
	lancheSelecionado = null
	document.getElementById("preco").innerText = 0
	return
  }

  lancheSelecionado = lanches[valor]

  document.getElementById("preco").innerText = lancheSelecionado.preco
}


function adicionarPedido() {
  if (!lancheSelecionado) {
	document.getElementById("mensagem").innerText = "Selecione um lanche!"
	return
  }

  total += lancheSelecionado.preco

  document.getElementById("total").innerText = total

  document.getElementById("mensagem").innerText =
	lancheSelecionado.nome + " adicionado!"
}
``
