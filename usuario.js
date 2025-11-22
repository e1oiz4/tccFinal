// Simulação de dados que poderiam vir de localStorage ou backend:
const usuario = {
  nome: "Eloiza Lima",
  email: "elo@gmail.com",
  telefone: "(11) 99999-0000",
  endereco: "Rua das Palmeiras, 123",
  cidade: "São Paulo - SP",
  reservas: [
    {
      hotel: "Hotel Paraíso",
      entrada: "15/12/2025",
      saida: "18/12/2025",
      quarto: "Quarto Premium"
    },
    {
      hotel: "Pousada Sol Nascente",
      entrada: "20/01/2026",
      saida: "25/01/2026",
      quarto: "Suíte Master"
    }
  ]
};

// Preenche os dados na tela
document.getElementById("nomeUsuario").textContent = usuario.nome;
document.getElementById("emailUsuario").textContent = usuario.email;
document.getElementById("telefoneUsuario").textContent = usuario.telefone;
document.getElementById("enderecoUsuario").textContent = usuario.endereco;
document.getElementById("cidadeUsuario").textContent = usuario.cidade;

// Lista reservas
const reservaDiv = document.getElementById("listaReservas");

if (usuario.reservas.length === 0) {
  reservaDiv.innerHTML = "<p>Nenhuma reserva encontrada.</p>";
} else {
  usuario.reservas.forEach(r => {
    reservaDiv.innerHTML += `
      <div class="item-reserva">
        <p><strong>Hotel:</strong> ${r.hotel}</p>
        <p><strong>Entrada:</strong> ${r.entrada}</p>
        <p><strong>Saída:</strong> ${r.saida}</p>
        <p><strong>Quarto:</strong> ${r.quarto}</p>
      </div>
    `;
  });
}

function editarPerfil() {
  alert("Aqui você poderá abrir uma tela para editar o perfil.");
}


