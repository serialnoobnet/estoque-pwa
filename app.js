const form = document.getElementById('estoque-form');
const lista = document.getElementById('lista-produtos');

let produtos = JSON.parse(localStorage.getItem('produtos')) || [];

function salvarProdutos() {
  localStorage.setItem('produtos', JSON.stringify(produtos));
}

function atualizarLista() {
  lista.innerHTML = '';
  produtos.forEach((produto) => {
    const li = document.createElement('li');
    li.textContent = `${produto.nome} | Qtd: ${produto.quantidade} | R$${produto.preco}`;
    lista.appendChild(li);
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nome = document.getElementById('nome').value;
  const quantidade = document.getElementById('quantidade').value;
  const preco = document.getElementById('preco').value;

  produtos.push({ nome, quantidade, preco });
  salvarProdutos();
  atualizarLista();
  form.reset();
});

atualizarLista();
