/* ═══════════════════════════════════════
   EFEITOS DE ANIMAÇÃO NOS BOTÕES (SEM SOM)
   ═══════════════════════════════════════ */

const buttons = document.querySelectorAll(".btn");

// Adiciona eventos a cada botão
buttons.forEach(btn => {
  
  // Evento de CLICK (mouse/touch)
  btn.addEventListener("click", function(e) {
    // Se o link não for "#", previne ação padrão temporariamente
    if (this.getAttribute("href") !== "#") {
      e.preventDefault();
      const link = this.href;
      
      // Adiciona classe de animação
      this.classList.add("btn-clicked");
      
      // Navega após pequeno delay
      setTimeout(() => {
        window.location.href = link;
      }, 250);
    }
  });
  
  // Evento de MOUSEDOWN (pressionar)
  btn.addEventListener("mousedown", function() {
    this.style.transform = "translateY(-2px) scale(0.97)";
  });
  
  // Evento de MOUSEUP (soltar)
  btn.addEventListener("mouseup", function() {
    this.style.transform = "";
  });
  
  // Evento de TOUCHSTART (toque mobile)
  btn.addEventListener("touchstart", function(e) {
    this.style.transform = "scale(0.95)";
  }, { passive: true });
  
  // Evento de TOUCHEND (soltar toque)
  btn.addEventListener("touchend", function() {
    this.style.transform = "";
  }, { passive: true });
  
});

// Previne múltiplos clicks rápidos
let clickCooldown = false;
buttons.forEach(btn => {
  btn.addEventListener("click", function(e) {
    if (clickCooldown) {
      e.preventDefault();
      return;
    }
    clickCooldown = true;
    setTimeout(() => clickCooldown = false, 300);
  });
});