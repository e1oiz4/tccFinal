// Menu
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    menu.style.display = menu.style.display === "block" ? "none" : "block";
  });
}

// Simulação de cadastro/login (localStorage)
const cadastroForm = document.getElementById("cadastro-form");
if (cadastroForm) {
  cadastroForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const inputs = cadastroForm.querySelectorAll("input");
    const nome = inputs[0].value;
    const email = inputs[1].value;
    const senha = inputs[2].value;
    const confirmar = inputs[3].value;

    if (senha !== confirmar) {
      alert("As senhas não coincidem!");
      return;
    }

    localStorage.setItem("user", JSON.stringify({ nome, email, senha }));
    alert("Cadastro realizado com sucesso!");
    window.location.href = "login.html";
  });
}

const loginForm = document.getElementById("login-form");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = loginForm.querySelectorAll("input")[0].value;
    const senha = loginForm.querySelectorAll("input")[1].value;
    const user = JSON.parse(localStorage.getItem("user"));

    if (user && user.email === email && user.senha === senha) {
      alert(`Bem-vindo, ${user.nome}!`);
      window.location.href = "telausuario.html";
    } else {
      alert("Email ou senha incorretos!");
    }
  });
}

// Formulário de contato (simulação)
const contatoForm = document.getElementById("contato-form");
if (contatoForm) {
  contatoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Mensagem enviada com sucesso! Entraremos em contato em breve.");
    contatoForm.reset();
  });
}





