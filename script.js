/* Configuração da página de vendas.
 * Troque checkoutUrl pelo link real da sua plataforma de pagamento (Hotmart, Kiwify, Eduzz etc.).
 * Enquanto o valor for o placeholder, os botões levam à seção de oferta e mostram um aviso.
 */
const CONFIG = {
  checkoutUrl: "https://pay.kiwify.com.br/HQvmA3C",
  abrirEmNovaAba: false
};

(function () {
  const configured = CONFIG.checkoutUrl && !CONFIG.checkoutUrl.startsWith("COLE_AQUI");
  document.querySelectorAll(".js-cta").forEach(function (a) {
    if (configured) {
      a.href = CONFIG.checkoutUrl;
      if (CONFIG.abrirEmNovaAba) { a.target = "_blank"; a.rel = "noopener"; }
    } else {
      a.href = "#oferta";
      a.addEventListener("click", function () {
        const w = document.getElementById("checkout-warning");
        if (w) w.hidden = false;
      });
    }
  });

  // Galeria com ampliação
  const lb = document.getElementById("lightbox");
  const lbImg = lb.querySelector("img");
  document.querySelectorAll(".thumb").forEach(function (b) {
    b.addEventListener("click", function () {
      lbImg.src = b.dataset.src;
      lbImg.alt = b.querySelector("img").alt;
      lb.hidden = false;
    });
  });
  function close() { lb.hidden = true; lbImg.src = ""; }
  lb.addEventListener("click", function (e) { if (e.target !== lbImg) close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
})();
