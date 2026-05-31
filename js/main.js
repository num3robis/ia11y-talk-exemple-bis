/**
 * main.js — Interactions : carrousel accessible, toggle langue
 * Dépend de i18n.js (chargé avant)
 */

/* ============================================================
   1. Carrousel accessible
   ============================================================ */
function initCarousel() {
  const carousel = document.querySelector('[data-carousel]');
  if (!carousel) return;

  const track      = carousel.querySelector('[data-carousel-track]');
  const slides     = Array.from(carousel.querySelectorAll('[data-carousel-slide]'));
  const btnPrev    = carousel.querySelector('[data-carousel-prev]');
  const btnNext    = carousel.querySelector('[data-carousel-next]');
  const dotsContainer = carousel.querySelector('[data-carousel-dots]');
  const liveRegion = carousel.querySelector('[data-carousel-live]');

  if (!track || !slides.length) return;

  let currentIndex = 0;
  let autoplayTimer = null;
  let isPaused = false;

  // --- Créer les dots ----------------------------------------
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.setAttribute('data-carousel-dot', '');
    dot.classList.add('carousel__dot');
    dot.setAttribute('aria-label', `${i18n.t('carousel.slide.of')} ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  const dots = Array.from(dotsContainer.querySelectorAll('[data-carousel-dot]'));

  // --- Aller à un slide --------------------------------------
  function goTo(index) {
    // Masquer slide précédent
    slides[currentIndex].setAttribute('aria-hidden', 'true');
    slides[currentIndex].setAttribute('inert', '');
    dots[currentIndex].setAttribute('aria-selected', 'false');

    currentIndex = (index + slides.length) % slides.length;

    // Afficher nouveau slide
    slides[currentIndex].removeAttribute('aria-hidden');
    slides[currentIndex].removeAttribute('inert');
    dots[currentIndex].setAttribute('aria-selected', 'true');

    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    // Annonce live region
    if (liveRegion) {
      liveRegion.textContent = `${i18n.t('carousel.live')} ${currentIndex + 1} ${i18n.t('carousel.slide.of')} ${slides.length}`;
    }

    // Mettre à jour aria-label dots avec la langue courante
    dots.forEach((dot, i) => {
      dot.setAttribute('aria-label', `${i18n.t('carousel.slide.of')} ${i + 1}`);
    });
  }

  // --- Init état initial -------------------------------------
  slides.forEach((slide, i) => {
    slide.setAttribute('aria-roledescription', 'slide');
    if (i === 0) {
      slide.removeAttribute('aria-hidden');
      slide.removeAttribute('inert');
    } else {
      slide.setAttribute('aria-hidden', 'true');
      slide.setAttribute('inert', '');
    }
  });
  dots[0].setAttribute('aria-selected', 'true');

  // --- Boutons prev / next -----------------------------------
  if (btnPrev) btnPrev.addEventListener('click', () => { goTo(currentIndex - 1); resetAutoplay(); });
  if (btnNext) btnNext.addEventListener('click', () => { goTo(currentIndex + 1); resetAutoplay(); });

  // --- Navigation clavier (flèches) sur le carrousel ---------
  carousel.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft')  { goTo(currentIndex - 1); resetAutoplay(); e.preventDefault(); }
    if (e.key === 'ArrowRight') { goTo(currentIndex + 1); resetAutoplay(); e.preventDefault(); }
  });

  // --- Autoplay (pause au hover / focus) ---------------------
  function startAutoplay() {
    if (isPaused) return;
    autoplayTimer = setInterval(() => goTo(currentIndex + 1), 5000);
  }

  function stopAutoplay() {
    clearInterval(autoplayTimer);
    autoplayTimer = null;
  }

  function resetAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  carousel.addEventListener('mouseenter', () => { isPaused = true;  stopAutoplay(); });
  carousel.addEventListener('mouseleave', () => { isPaused = false; startAutoplay(); });
  carousel.addEventListener('focusin',    () => { isPaused = true;  stopAutoplay(); });
  carousel.addEventListener('focusout',   (e) => {
    if (!carousel.contains(e.relatedTarget)) { isPaused = false; startAutoplay(); }
  });

  startAutoplay();
}

/* ============================================================
   2. Toggle langue
   ============================================================ */
function initLangSwitcher() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      if (lang) applyLanguage(lang);
    });
  });
}

/* ============================================================
   3. Galerie produit (miniatures)
   ============================================================ */
function initProductGallery() {
  const thumbs = document.querySelectorAll('[data-thumb]');
  if (!thumbs.length) return;

  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      // Mettre à jour aria-pressed
      thumbs.forEach(t => t.setAttribute('aria-pressed', 'false'));
      thumb.setAttribute('aria-pressed', 'true');

      // Mettre à jour l'icône principale
      const mainIcon = document.querySelector('[data-main-icon]');
      if (mainIcon) {
        mainIcon.textContent = thumb.getAttribute('data-icon') || thumb.textContent;
      }
    });

    thumb.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        thumb.click();
      }
    });
  });
}

/* ============================================================
   4. Formulaire contact — validation accessible
   ============================================================ */
function initContactForm() {
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;

  const alertEl = form.querySelector('[data-form-alert]');

  /**
   * Affiche ou masque un message d'erreur pour un champ.
   * @param {HTMLElement} field
   * @param {string|null} errorKey - clé i18n de l'erreur (null = pas d'erreur)
   */
  function setError(field, errorKey) {
    const errorEl = document.getElementById(field.getAttribute('aria-describedby'));
    if (!errorEl) return;

    if (errorKey) {
      field.setAttribute('aria-invalid', 'true');
      errorEl.textContent = i18n.t(errorKey);
      errorEl.setAttribute('aria-hidden', 'false');
      errorEl.style.display = 'block';
    } else {
      field.setAttribute('aria-invalid', 'false');
      errorEl.textContent = '';
      errorEl.setAttribute('aria-hidden', 'true');
      errorEl.style.display = 'none';
    }
  }

  /**
   * Valide l'ensemble du formulaire.
   * @returns {boolean}
   */
  function validateForm() {
    let valid = true;
    let firstInvalid = null;

    const nameField    = form.querySelector('#field-name');
    const emailField   = form.querySelector('#field-email');
    const productField = form.querySelector('#field-product');
    const messageField = form.querySelector('#field-message');

    // Nom
    if (!nameField.value.trim()) {
      setError(nameField, 'form.err.name.required');
      if (!firstInvalid) firstInvalid = nameField;
      valid = false;
    } else {
      setError(nameField, null);
    }

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailField.value.trim()) {
      setError(emailField, 'form.err.email.required');
      if (!firstInvalid) firstInvalid = emailField;
      valid = false;
    } else if (!emailRegex.test(emailField.value.trim())) {
      setError(emailField, 'form.err.email.invalid');
      if (!firstInvalid) firstInvalid = emailField;
      valid = false;
    } else {
      setError(emailField, null);
    }

    // Produit
    if (!productField.value) {
      setError(productField, 'form.err.product.required');
      if (!firstInvalid) firstInvalid = productField;
      valid = false;
    } else {
      setError(productField, null);
    }

    // Message
    if (!messageField.value.trim()) {
      setError(messageField, 'form.err.message.required');
      if (!firstInvalid) firstInvalid = messageField;
      valid = false;
    } else {
      setError(messageField, null);
    }

    // Focus sur le premier champ invalide
    if (firstInvalid) firstInvalid.focus();

    return valid;
  }

  // Validation à la soumission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (validateForm()) {
      // Succès mock
      showAlert('success');
      form.reset();
      // Réinitialiser aria-invalid
      form.querySelectorAll('[aria-invalid]').forEach(f => f.setAttribute('aria-invalid', 'false'));
    }
  });

  // Validation en temps réel sur blur
  form.querySelectorAll('.form-control').forEach(field => {
    field.addEventListener('blur', () => {
      // Valider uniquement ce champ
      if (field.required && !field.value.trim()) {
        const errKey = field.getAttribute('data-err-required');
        if (errKey) setError(field, errKey);
      } else if (field.type === 'email' && field.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value.trim())) {
          setError(field, 'form.err.email.invalid');
        } else {
          setError(field, null);
        }
      } else {
        setError(field, null);
      }
    });
  });

  function showAlert(type) {
    if (!alertEl) return;
    alertEl.className = `form-alert form-alert--${type}`;
    alertEl.textContent = i18n.t(type === 'success' ? 'form.success.msg' : 'form.error.msg');
    alertEl.setAttribute('data-visible', 'true');
    alertEl.focus();

    // Masquer après 6 s
    setTimeout(() => {
      alertEl.setAttribute('data-visible', 'false');
      alertEl.textContent = '';
    }, 6000);
  }
}

/* ============================================================
   5. Init globale
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  // Appliquer la langue sauvegardée
  applyLanguage(localStorage.getItem('pd-lang') || 'fr');

  initLangSwitcher();
  initCarousel();
  initProductGallery();
  initContactForm();
});
