// Função para buscar o endereço via API do ViaCEP
async function buscarEndereco(cep) {
  try {
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const dados = await resposta.json();

    if (dados.erro) {
      alert("CEP não encontrado!");
      return;
    }

    // Preenche os campos automaticamente
    document.getElementById("rua").value = dados.logradouro;
    document.getElementById("bairro").value = dados.bairro;
    document.getElementById("cidade").value = dados.localidade;
    document.getElementById("estado").value = dados.uf;

    salvarDados(); // salva automaticamente ao preencher
  } catch (erro) {
    alert("Erro ao buscar o CEP.");
    console.error(erro);
  }
}

// Função para salvar dados no localStorage
function salvarDados() {
  const formData = {
    nome: document.getElementById("nome").value,
    email: document.getElementById("email").value,
    cep: document.getElementById("cep").value,
    rua: document.getElementById("rua").value,
    bairro: document.getElementById("bairro").value,
    cidade: document.getElementById("cidade").value,
    estado: document.getElementById("estado").value,
  };
  localStorage.setItem("dadosUsuario", JSON.stringify(formData));
}

// Função para restaurar dados ao carregar a página
function restaurarDados() {
  const dados = JSON.parse(localStorage.getItem("dadosUsuario"));
  if (dados) {
    document.getElementById("nome").value = dados.nome || "";
    document.getElementById("email").value = dados.email || "";
    document.getElementById("cep").value = dados.cep || "";
    document.getElementById("rua").value = dados.rua || "";
    document.getElementById("bairro").value = dados.bairro || "";
    document.getElementById("cidade").value = dados.cidade || "";
    document.getElementById("estado").value = dados.estado || "";
  }
}

// Detecta quando o usuário altera os campos e salva automaticamente
document.querySelectorAll("input").forEach(input => {
  input.addEventListener("input", salvarDados);
});

// Ao sair do campo CEP (evento blur), busca o endereço
document.getElementById("cep").addEventListener("blur", e => {
  const cep = e.target.value.replace(/\D/g, ""); // remove caracteres não numéricos
  if (cep.length === 8) {
    buscarEndereco(cep);
  } else if (cep.length > 0) {
    alert("CEP inválido! Digite 8 números.");
  }
});

// Impede o envio do formulário e apenas salva localmente
document.getElementById("formCadastro").addEventListener("submit", e => {
  e.preventDefault();
  salvarDados();
  alert("Dados salvos com sucesso no navegador!");
});

// Restaura dados ao carregar a página
window.addEventListener("load", restaurarDados);
