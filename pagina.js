document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("form-contato").addEventListener("submit", function (e) {
    e.preventDefault();

    const nome = this.nome.value;
    const email = this.email.value;
    const mensagem = this.mensagem.value;

    alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`);

    this.reset();
  });
});

const topo = document.getElementById("topo");

window.onscroll = function () {
  topo.style.display = (document.documentElement.scrollTop > 100) ? "block" : "none";
};

topo.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});