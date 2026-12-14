(function () {
  const steps = Array.from(document.querySelectorAll("#dnsSteps .dns-step"));
  const statusBox = document.getElementById("dnsStatusBox");
  const prevBtn = document.getElementById("prevStepBtn");
  const nextBtn = document.getElementById("nextStepBtn");
  const autoBtn = document.getElementById("autoPlayBtn");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  const statusMessages = [
    "Tarayıcı ve işletim sistemi önbelleği kontrol ediliyor...",
    "Kayıt önbellekte bulunamadı; istek Recursive DNS Resolver sunucusuna iletildi.",
    "Root ve TLD (.io) ad sunucularından yetkili DNS adresi sorgulanıyor.",
    "Yetkili DNS sunucusuna (AWS Route 53 Hosted Zone) ulaşıldı.",
    "Alan adına ait A/Alias kaydı çözümlendi ve IP adresi tarayıcıya döndürüldü.",
    "443 portu üzerinden TLS el sıkışması tamamlandı ve site HTTPS ile açıldı."
  ];

  let currentStep = 0;
  let timerId = null;

  function renderStep(index) {
    currentStep = (index + steps.length) % steps.length;
    steps.forEach((el, idx) => {
      el.classList.toggle("active", idx === currentStep);
    });
    statusBox.innerHTML =
      "<strong>Aktif Aşama (" +
      (currentStep + 1) +
      "/" +
      steps.length +
      "):</strong> " +
      statusMessages[currentStep];
  }

  function stopAutoPlay() {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
      autoBtn.textContent = "Otomatik Oynat";
    }
  }

  prevBtn.addEventListener("click", function () {
    stopAutoPlay();
    renderStep(currentStep - 1);
  });

  nextBtn.addEventListener("click", function () {
    stopAutoPlay();
    renderStep(currentStep + 1);
  });

  autoBtn.addEventListener("click", function () {
    if (timerId !== null) {
      stopAutoPlay();
      return;
    }
    autoBtn.textContent = "Durdur";
    timerId = setInterval(function () {
      renderStep(currentStep + 1);
    }, 2000);
  });

  steps.forEach((stepEl, idx) => {
    stepEl.addEventListener("click", function () {
      stopAutoPlay();
      renderStep(idx);
    });
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      navLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
    });
  });

  renderStep(0);
})();
