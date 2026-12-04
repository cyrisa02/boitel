/* ==========================================================================
   form.js — Validation inline, états, soumission
   ========================================================================== */
(function () {
  "use strict";

  const form = document.getElementById("contact-form");
  if (!form) return;

  const submitBtn = document.getElementById("submit-btn");
  const btnLabel = submitBtn.querySelector(".btn-label");
  const btnSpinner = submitBtn.querySelector(".btn-spinner");
  const successBox = document.getElementById("form-success");

  /* ---------- Règles de validation ---------- */
  const rules = {
    nom: (v) => {
      if (!v.trim()) return "Veuillez indiquer votre nom.";
      if (v.trim().length < 2)
        return "Le nom doit contenir au moins 2 caractères.";
      return "";
    },
    email: (v) => {
      if (!v.trim()) return "Veuillez indiquer votre email professionnel.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()))
        return "Format d'email invalide.";
      return "";
    },
    tel: (v) => {
      if (!v.trim()) return "";
      const cleaned = v.replace(/[\s.\-()]/g, "");
      if (!/^(?:\+33|0)[1-9]\d{8}$/.test(cleaned))
        return "Format de téléphone invalide (ex. 06 12 34 56 78).";
      return "";
    },
    besoin: (v) => {
      if (!v) return "Veuillez sélectionner votre besoin principal.";
      return "";
    },
  };

  /* ---------- Application d'une erreur ---------- */
  const setError = (field, message) => {
    const errorEl = document.getElementById(field.id + "-error");
    if (message) {
      field.setAttribute("aria-invalid", "true");
      if (errorEl) errorEl.textContent = message;
    } else {
      field.removeAttribute("aria-invalid");
      if (errorEl) errorEl.textContent = "";
    }
  };

  /* ---------- Validation d'un champ ---------- */
  const validateField = (field) => {
    const rule = rules[field.name];
    if (!rule) return true;
    const message = rule(field.value);
    setError(field, message);
    return !message;
  };

  /* ---------- Validation au blur ---------- */
  ["nom", "email", "tel", "besoin"].forEach((name) => {
    const field = form.elements[name];
    if (!field) return;
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") validateField(field);
    });
  });

  /* ---------- Soumission ---------- */
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Honeypot
    if (form.elements["website"].value) {
      // Bot détecté : on fait semblant de réussir
      showSuccess();
      return;
    }

    // Validation globale
    let firstInvalid = null;
    ["nom", "email", "tel", "besoin"].forEach((name) => {
      const field = form.elements[name];
      if (!field) return;
      const ok = validateField(field);
      if (!ok && !firstInvalid) firstInvalid = field;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    // État "envoi en cours"
    submitBtn.disabled = true;
    btnLabel.textContent = "Envoi en cours…";
    btnSpinner.hidden = false;

    // MVP : simulation d'envoi (pas de backend).
    // Post-MVP : remplacer par fetch() vers un endpoint (Formspree, Netlify Forms, etc.)
    setTimeout(() => {
      showSuccess();
    }, 900);
  });

  /* ---------- Succès ---------- */
  function showSuccess() {
    // Remplace le formulaire par le message de confirmation (exigence PDF)
    form.querySelectorAll(".form-field, button, .form-note").forEach((el) => {
      el.style.display = "none";
    });
    successBox.hidden = false;
    successBox.focus?.();
  }
})();
