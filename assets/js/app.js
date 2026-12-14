/* =========================================================
   SeuCode Club — interações do site
   Sem dependências. Funciona em qualquer hospedagem estática.
   ========================================================= */

(function () {
  "use strict";

  var doc = document;
  var $ = function (sel, root) {
    return (root || doc).querySelector(sel);
  };
  var $$ = function (sel, root) {
    return Array.prototype.slice.call((root || doc).querySelectorAll(sel));
  };

  var reducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Header com sombra ao rolar ---------- */

  var header = $(".site-header");

  function updateHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ---------- Menu mobile ---------- */

  var nav = $("#primary-nav");
  var navToggle = $(".nav-toggle");

  function closeNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove("is-open");
    doc.body.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Abrir menu");
  }

  if (nav && navToggle) {
    navToggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      doc.body.classList.toggle("nav-open", isOpen);
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      navToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
    });

    $$(".nav-link, .nav-mobile-actions a", nav).forEach(function (link) {
      link.addEventListener("click", closeNav);
    });

    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });

    doc.addEventListener("click", function (event) {
      if (!nav.classList.contains("is-open")) return;
      if (!event.target.closest(".site-header")) closeNav();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) closeNav();
    });
  }

  /* ---------- Revelar ao rolar ---------- */

  var revealItems = $$(".reveal");

  if (revealItems.length) {
    if (!("IntersectionObserver" in window) || reducedMotion) {
      revealItems.forEach(function (el) {
        el.classList.add("is-visible");
      });
    } else {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );

      revealItems.forEach(function (el) {
        observer.observe(el);
      });
    }
  }

  /* ---------- Faixa infinita de modelos ---------- */

  $$(".marquee-track").forEach(function (track) {
    var original = Array.prototype.slice.call(track.children);
    original.forEach(function (node) {
      var clone = node.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      track.appendChild(clone);
    });
  });

  /* ---------- Alternância mensal / anual ---------- */

  var PLANS = {
    mensal: {
      amount: "39",
      period: "/mês",
      note: "Cobrado mensalmente. Cancele quando quiser.",
      cta: "Assinar mensal",
      href: "criar-conta.html?plano=mensal",
      save: "",
      summaryName: "SeuCode Club · Mensal",
      summaryPrice: "R$ 39",
      summaryCycle: "/mês",
      total: "R$ 39",
      renewalMonths: 1
    },
    anual: {
      amount: "390",
      period: "/ano",
      note: "Equivale a R$ 32,50/mês · 2 meses grátis.",
      cta: "Assinar anual",
      href: "criar-conta.html?plano=anual",
      save: "Você economiza R$ 78 por ano",
      summaryName: "SeuCode Club · Anual",
      summaryPrice: "R$ 390",
      summaryCycle: "/ano",
      total: "R$ 390",
      renewalMonths: 12
    }
  };

  var billingButtons = $$("[data-billing]");

  if (billingButtons.length) {
    var planAmount = $("#plan-amount");
    var planPeriod = $("#plan-period");
    var planNote = $("#plan-note");
    var planCta = $("#plan-cta");
    var planSave = $("#plan-save");

    var renderPlan = function (key) {
      var plan = PLANS[key] || PLANS.mensal;

      if (planAmount) planAmount.textContent = plan.amount;
      if (planPeriod) planPeriod.textContent = plan.period;
      if (planNote) planNote.textContent = plan.note;
      if (planCta) {
        planCta.textContent = plan.cta;
        planCta.setAttribute("href", plan.href);
      }
      if (planSave) {
        planSave.textContent = plan.save;
        planSave.hidden = !plan.save;
      }
    };

    billingButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        billingButtons.forEach(function (other) {
          var isCurrent = other === button;
          other.classList.toggle("is-active", isCurrent);
          other.setAttribute("aria-pressed", isCurrent ? "true" : "false");
        });
        renderPlan(button.getAttribute("data-billing"));
      });
    });

    renderPlan("mensal");
  }

  /* ---------- Helpers de data ---------- */

  function addMonths(date, months) {
    var copy = new Date(date.getTime());
    var day = copy.getDate();
    copy.setDate(1);
    copy.setMonth(copy.getMonth() + months);
    var lastDay = new Date(copy.getFullYear(), copy.getMonth() + 1, 0).getDate();
    copy.setDate(Math.min(day, lastDay));
    return copy;
  }

  function formatDate(date) {
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    });
  }

  function firstName(value) {
    return (value || "").trim().split(/\s+/)[0] || "";
  }

  /* ---------- Checkout (demonstração) ---------- */

  var checkoutForm = $("[data-checkout]");

  if (checkoutForm) {
    var planRadios = $$("[data-plan-radio]", checkoutForm);
    var summaryPlan = $("[data-summary-plan]");
    var summaryPrice = $("[data-summary-price]");
    var summaryCycle = $("[data-summary-cycle]");
    var summaryTotal = $("[data-summary-total]");
    var summaryRenewal = $("[data-summary-renewal]");
    var summarySave = $("[data-summary-save]");
    var cardFields = $("[data-card-fields]");
    var payHint = $("[data-pay-hint]");
    var paymentRadios = $$("[data-payment]", checkoutForm);

    var params = new URLSearchParams(window.location.search);
    var initialPlan = params.get("plano") === "anual" ? "anual" : "mensal";

    var selectedPlanKey = function () {
      var checked = planRadios.filter(function (radio) {
        return radio.checked;
      })[0];
      return checked ? checked.value : "mensal";
    };

    var updateCheckoutSummary = function () {
      var key = selectedPlanKey();
      var plan = PLANS[key];
      var renewal = addMonths(new Date(), plan.renewalMonths);

      if (summaryPlan) summaryPlan.textContent = plan.summaryName;
      if (summaryPrice) summaryPrice.textContent = plan.summaryPrice;
      if (summaryCycle) summaryCycle.textContent = plan.summaryCycle;
      if (summaryTotal) summaryTotal.textContent = plan.total;
      if (summaryRenewal) summaryRenewal.textContent = formatDate(renewal);
      if (summarySave) {
        summarySave.textContent = plan.save || "";
        summarySave.classList.toggle("is-hidden", !plan.save);
      }

      try {
        var url = new URL(window.location.href);
        url.searchParams.set("plano", key);
        window.history.replaceState({}, "", url.toString());
      } catch (error) {
        /* file:// em alguns navegadores bloqueia replaceState — sem problema */
      }
    };

    planRadios.forEach(function (radio) {
      radio.checked = radio.value === initialPlan;
      radio.addEventListener("change", updateCheckoutSummary);
    });

    var updatePayment = function () {
      var checked = paymentRadios.filter(function (radio) {
        return radio.checked;
      })[0];
      var method = checked ? checked.value : "pix";
      var isCard = method === "cartao";

      if (cardFields) {
        cardFields.classList.toggle("is-hidden", !isCard);
        $$("input", cardFields).forEach(function (input) {
          input.required = isCard;
        });
      }

      if (payHint) {
        if (method === "pix") {
          payHint.textContent =
            "Aprovação imediata. O QR Code apareceria na próxima etapa — este checkout é uma demonstração.";
        } else if (method === "cartao") {
          payHint.textContent =
            "Ambiente de demonstração: os dados abaixo são ilustrativos e não são enviados para nenhum servidor.";
        } else {
          payHint.textContent =
            "Boleto com vencimento em 3 dias úteis. A assinatura seria ativada após a confirmação do pagamento.";
        }
      }
    };

    paymentRadios.forEach(function (radio) {
      radio.addEventListener("change", updatePayment);
    });

    updateCheckoutSummary();
    updatePayment();

    checkoutForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var nameInput = checkoutForm.querySelector('[name="nome"]');
      var key = selectedPlanKey();
      var button = checkoutForm.querySelector('button[type="submit"]');

      if (button) {
        button.disabled = true;
        button.textContent = "Abrindo confirmação...";
      }

      var target =
        "obrigado.html?plano=" +
        encodeURIComponent(key) +
        "&nome=" +
        encodeURIComponent(firstName(nameInput ? nameInput.value : ""));

      window.setTimeout(function () {
        window.location.href = target;
      }, 450);
    });
  }

  /* ---------- Página de obrigado ---------- */

  var thanksPage = $("[data-thanks]");

  if (thanksPage) {
    var thanksParams = new URLSearchParams(window.location.search);
    var thanksPlanKey = thanksParams.get("plano") === "mensal" ? "mensal" : "anual";
    var thanksPlan = PLANS[thanksPlanKey];
    var thanksName = firstName(thanksParams.get("nome") || "");

    var nameTarget = $("[data-thank-name]");
    var planTarget = $("[data-thank-plan]");
    var priceTarget = $("[data-thank-price]");
    var renewalTarget = $("[data-thank-renewal]");

    if (nameTarget && thanksName) {
      nameTarget.textContent = ", " + thanksName;
    }
    if (planTarget) planTarget.textContent = thanksPlanKey === "anual" ? "Anual" : "Mensal";
    if (priceTarget) priceTarget.textContent = thanksPlan.summaryPrice + thanksPlan.summaryCycle;
    if (renewalTarget) {
      renewalTarget.textContent = formatDate(addMonths(new Date(), thanksPlan.renewalMonths));
    }
  }

  /* ---------- Newsletter ---------- */

  $$("[data-newsletter]").forEach(function (form) {
    var status = form.querySelector(".form-status");

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      if (status) {
        status.textContent =
          "Pronto! Você entrou na lista. Enquanto isso, conheça os planos do clube.";
        status.classList.add("is-visible");
      }

      var email = form.querySelector('input[type="email"]');
      if (email) email.value = "";
      showToast("Inscrição registrada. Bem-vindo à lista do SeuCode!");
    });
  });

  /* ---------- Contato ---------- */

  var contactForm = $("[data-contact-form]");

  if (contactForm) {
    var contactSuccess = $("[data-contact-success]");
    var contactName = $("[data-contact-name]");

    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var nameInput = contactForm.querySelector('[name="nome"]');
      var name = firstName(nameInput ? nameInput.value : "dev");

      if (contactName) contactName.textContent = name ? ", " + name : "";

      contactForm.classList.add("is-hidden");
      if (contactSuccess) {
        contactSuccess.classList.add("is-visible");
        contactSuccess.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
      }
    });

    var contactReset = $("[data-contact-reset]");
    if (contactReset) {
      contactReset.addEventListener("click", function () {
        contactForm.reset();
        contactForm.classList.remove("is-hidden");
        if (contactSuccess) contactSuccess.classList.remove("is-visible");
        contactForm.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
      });
    }
  }

  /* ---------- Login (demonstração) ---------- */

  var loginForm = $("[data-login]");

  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var status = loginForm.querySelector(".form-status");
      if (status) {
        status.textContent =
          "Este é um site de demonstração: a autenticação será conectada ao backend do SeuCode na próxima etapa.";
        status.classList.add("is-visible", "form-status--info");
      }

      showToast("Login de demonstração — nenhuma conta foi acessada.");
    });
  }

  /* ---------- Copiar e-mail ---------- */

  $$("[data-copy]").forEach(function (button) {
    button.addEventListener("click", function () {
      var value = button.getAttribute("data-copy");

      var done = function () {
        showToast("E-mail copiado: " + value);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done).catch(function () {
          fallbackCopy(value);
          done();
        });
      } else {
        fallbackCopy(value);
        done();
      }
    });
  });

  function fallbackCopy(value) {
    var area = doc.createElement("textarea");
    area.value = value;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    doc.body.appendChild(area);
    area.select();
    try {
      doc.execCommand("copy");
    } catch (error) {
      /* silencioso */
    }
    doc.body.removeChild(area);
  }

  /* ---------- Toast ---------- */

  var toastTimer;

  function showToast(message) {
    var toast = $(".toast");

    if (!toast) {
      toast = doc.createElement("div");
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      doc.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add("is-visible");

    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 4200);
  }

  /* ---------- Âncoras: fecha o menu antes de rolar ---------- */

  $$('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function () {
      if (nav && nav.classList.contains("is-open")) closeNav();
    });
  });
})();
