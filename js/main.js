/**
 * ============================================================================
 * Main JavaScript File - UI Interactions & Handlers
 * ============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Menu Toggle
  const menuToggle = document.getElementById("mobile-menu-toggle");
  const mainNav = document.getElementById("main-nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      mainNav.classList.toggle("is-open");
      const icon = menuToggle.querySelector("i") || menuToggle;
      if (mainNav.classList.contains("is-open")) {
        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.innerHTML = "✕";
      } else {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.innerHTML = "☰";
      }
    });

    // Close menu when clicking any nav link
    document.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        menuToggle.innerHTML = "☰";
      });
    });
  }

  // 2. Sticky Header elevation
  const header = document.querySelector(".site-header");
  window.addEventListener("scroll", () => {
    if (header) {
      if (window.scrollY > 40) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }

    // Back to top button visibility
    const backToTopBtn = document.getElementById("back-to-top");
    if (backToTopBtn) {
      if (window.scrollY > 350) {
        backToTopBtn.classList.add("show");
      } else {
        backToTopBtn.classList.remove("show");
      }
    }
  });

  // Back to top click
  const backToTop = document.getElementById("back-to-top");
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 3. Plan Category Filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const planCards = document.querySelectorAll(".plan-card[data-category]");

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filterCategory = btn.getAttribute("data-filter");

      planCards.forEach(card => {
        const cardCategory = card.getAttribute("data-category");
        if (filterCategory === "all" || cardCategory.includes(filterCategory)) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // 4. FAQ Accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(item => {
    const header = item.querySelector(".faq-header");
    if (header) {
      header.addEventListener("click", () => {
        const isActive = item.classList.contains("active");
        faqItems.forEach(i => i.classList.remove("active"));
        if (!isActive) {
          item.classList.add("active");
        }
      });
    }
  });

  // 5. Toast Notification System
  window.showToast = function(message) {
    let toast = document.getElementById("site-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "site-toast";
      toast.className = "toast-notice";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => {
      toast.classList.remove("show");
    }, 4500);
  };

  // 6. Generic Lead / Contact Form Handler
  const contactForms = document.querySelectorAll(".lead-capture-form");
  contactForms.forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const nameInput = form.querySelector('[name="name"]') || form.querySelector('#lead-name');
      const phoneInput = form.querySelector('[name="phone"]') || form.querySelector('#lead-phone');
      const planSelect = form.querySelector('[name="plan"]') || form.querySelector('#lead-plan');
      const messageInput = form.querySelector('[name="message"]') || form.querySelector('#lead-message');

      const name = nameInput ? nameInput.value.trim() : "उपयोगकर्ता";
      const phone = phoneInput ? phoneInput.value.trim() : "";
      const plan = planSelect ? planSelect.value : "सामान्य परामर्श";
      const msg = messageInput ? messageInput.value.trim() : "";

      if (!phone) {
        alert("कृपया अपना 10 अंकों का मोबाइल नंबर दर्ज करें।");
        return;
      }

      // WhatsApp message formatting
      const textMessage = `नमस्ते! मेरा नाम ${name} है।\nमोबाइल: ${phone}\nइच्छुक योजना/विषय: ${plan}${msg ? `\nसंदेश: ${msg}` : ''}\n\nकृपया मुझसे संपर्क कर मार्गदर्शन प्रदान करें।`;
      
      const targetNumber = typeof AGENT_CONFIG !== 'undefined' ? AGENT_CONFIG.rawWhatsapp : "919876543210";
      const whatsappURL = `https://wa.me/${targetNumber}?text=${encodeURIComponent(textMessage)}`;

      window.showToast("धन्यवाद! आपका संदेश तैयार है, आपको सीधे व्हाट्सएप पर ले जाया जा रहा है...");
      
      setTimeout(() => {
        window.open(whatsappURL, '_blank');
        form.reset();
      }, 1000);
    });
  });
});
