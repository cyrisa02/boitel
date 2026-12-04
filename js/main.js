/* ==========================================================================
   main.js — Avertissement MVP, CTA sticky, bannière cookies
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- Avertissement MVP ---------- */
  const warning = document.getElementById("mvp-warning");
  const warningClose = document.getElementById("mvp-warning-close");

  if (warning) {
    // Masqué définitivement si déjà fermé
    if (localStorage.getItem("mvp_warning_dismissed") === "true") {
      warning.style.display = "none";
    } else {
      // Disparition au scroll > 80px (exigence PDF)
      let scrolled = false;
      const onScroll = () => {
        if (!scrolled && window.scrollY > 80) {
          scrolled = true;
          warning.classList.add("is-hidden");
          window.removeEventListener("scroll", onScroll);
        }
      };
      window.addEventListener("scroll", onScroll, { passive: true });

      // Fermeture manuelle → persistance
      if (warningClose) {
        warningClose.addEventListener("click", () => {
          warning.classList.add("is-hidden");
          localStorage.setItem("mvp_warning_dismissed", "true");
        });
      }
    }
  }

  /* ---------- CTA sticky mobile ---------- */
  const ctaSticky = document.getElementById("cta-sticky");
  const hero = document.getElementById("hero");

  if (ctaSticky && hero && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            ctaSticky.classList.remove("is-visible");
          } else {
            ctaSticky.classList.add("is-visible");
          }
        });
      },
      { rootMargin: "0px", threshold: 0 },
    );
    observer.observe(hero);
  }

  /* ---------- Bannière cookies ---------- */
  const cookieBanner = document.getElementById("cookie-banner");
  const cookieAccept = document.getElementById("cookie-accept");
  const cookieRefuse = document.getElementById("cookie-refuse");

  if (cookieBanner) {
    const consent = localStorage.getItem("cookie_consent");
    if (!consent) {
      cookieBanner.hidden = false;
    }

    const closeBanner = (value) => {
      localStorage.setItem("cookie_consent", value);
      cookieBanner.hidden = true;
      // MVP : aucun script non essentiel n'est chargé.
      // Post-MVP : if (value === 'accepted') loadAnalytics();
    };

    if (cookieAccept)
      cookieAccept.addEventListener("click", () => closeBanner("accepted"));
    if (cookieRefuse)
      cookieRefuse.addEventListener("click", () => closeBanner("refused"));
  }
})();
