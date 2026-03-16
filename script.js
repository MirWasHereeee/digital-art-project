/*
  script.js
  - Handles page transitions, fade-in effects, and Module 5 interactivity.
  - Attribution: DOM event and selector usage patterns referenced from MDN docs.
  - Source: https://developer.mozilla.org/
*/

document.addEventListener("DOMContentLoaded", function () {
  // Fade-in transition when the page loads.
  document.body.classList.remove("page-enter");

  // Reveal animated cards when they enter the viewport.
  const elements = document.querySelectorAll(".fade-in");

  function checkVisibility() {
    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        el.classList.add("visible");
      }
    });
  }

  window.addEventListener("scroll", checkVisibility);
  checkVisibility();

  // Fade out before navigating to another internal page.
  const internalLinks = Array.from(document.querySelectorAll("a[href]")).filter(
    (link) => {
      const url = link.getAttribute("href");
      return (
        url &&
        !url.startsWith("http") &&
        !url.startsWith("mailto:") &&
        !url.startsWith("#")
      );
    }
  );

  internalLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      event.preventDefault();
      document.body.classList.add("page-exit");
      setTimeout(() => {
        window.location = link.href;
      }, 300);
    });
  });

  // Module 5 variables for dynamic content demonstration.
  const siteModes = ["Creative", "Bold", "Minimal"]; // Array variable
  let greetingIndex = 0; // Number variable

  const greetingEl = document.getElementById("greetingText");
  const changeGreetingBtn = document.getElementById("changeGreetingBtn");
  const customizationStatus = document.getElementById("customizationStatus");
  const headerTitle = document.querySelector("header h1");
  const headerBadge = document.querySelector(".header-badge");
  const footerNote = document.querySelector("footer small");
  const root = document.documentElement;

  const savedPreferences = {
    name: localStorage.getItem("customName") || "",
    color: localStorage.getItem("customColor") || "#70b45f",
    art: localStorage.getItem("customArt") || "Digital Art",
    dark: localStorage.getItem("customDark") === "true",
  };

  // Show variable values directly in the page content.
  if (greetingEl) {
    greetingEl.textContent = "Customize the page and watch your changes update live.";
  }

  // Capture user input and update content in real time.
  const inputName = document.getElementById("inputName");
  const themeColor = document.getElementById("themeColor");
  const favoriteArt = document.getElementById("favoriteArt");
  const updateButton = document.getElementById("updateButton");
  const previewMessage = document.getElementById("previewMessage");
  const previewArt = document.getElementById("previewArt");
  const toggleThemeBtn = document.getElementById("toggleThemeBtn");
  const hasCustomizationControls = Boolean(inputName && themeColor && favoriteArt);

  function buildGreeting(nameValue) {
    const safeName = nameValue || "Friend";
    const greetingModes = [
      `Welcome ${safeName}!`,
      `Great to see you, ${safeName}!`,
      `Your custom studio is ready, ${safeName}!`,
    ];
    return greetingModes[greetingIndex % greetingModes.length];
  }

  function hexToRgb(hexValue) {
    const clean = (hexValue || "").replace("#", "").trim();
    const full = clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;

    if (full.length !== 6) {
      return { r: 112, g: 180, b: 95 };
    }

    return {
      r: parseInt(full.slice(0, 2), 16),
      g: parseInt(full.slice(2, 4), 16),
      b: parseInt(full.slice(4, 6), 16),
    };
  }

  function getRelativeLuminance({ r, g, b }) {
    const normalize = (channel) => {
      const srgb = channel / 255;
      return srgb <= 0.03928
        ? srgb / 12.92
        : Math.pow((srgb + 0.055) / 1.055, 2.4);
    };

    const nr = normalize(r);
    const ng = normalize(g);
    const nb = normalize(b);
    return 0.2126 * nr + 0.7152 * ng + 0.0722 * nb;
  }

  function getContrastTextColor(colorValue) {
    const rgb = hexToRgb(colorValue);
    const luminance = getRelativeLuminance(rgb);
    const contrastWithWhite = (1.05) / (luminance + 0.05);
    const contrastWithBlack = (luminance + 0.05) / 0.05;

    return contrastWithWhite >= contrastWithBlack ? "#ffffff" : "#111111";
  }

  function applyThemeColor(colorValue) {
    // Update CSS variables so nav and header theme reflect user preference.
    const onPrimary = getContrastTextColor(colorValue);
    const headingColor = onPrimary === "#111111" ? "#2a2a2a" : colorValue;
    const navHoverBg = onPrimary === "#111111"
      ? "rgba(0, 0, 0, 0.14)"
      : "rgba(255, 255, 255, 0.18)";

    root.style.setProperty("--primary", colorValue);
    root.style.setProperty("--primary-light", colorValue);
    root.style.setProperty("--accent", `${colorValue}22`);
    root.style.setProperty("--on-primary", onPrimary);
    root.style.setProperty("--heading-color", headingColor);
    root.style.setProperty("--nav-hover-bg", navHoverBg);
  }

  function updatePreview() {
    const typedName = hasCustomizationControls
      ? (inputName.value.trim() || "Friend")
      : (savedPreferences.name || "Friend");
    const artStyle = hasCustomizationControls
      ? favoriteArt.value
      : (savedPreferences.art || "Digital Art");
    const cardColor = hasCustomizationControls
      ? themeColor.value
      : savedPreferences.color;
    const mode = siteModes[greetingIndex % siteModes.length];

    applyThemeColor(cardColor);

    if (headerTitle) {
      headerTitle.textContent = `${typedName}'s ${artStyle} Studio`;
    }

    if (headerBadge) {
      headerBadge.textContent = `Mode: ${mode} | Favorite: ${artStyle}`;
    }

    if (greetingEl) {
      greetingEl.textContent = `${buildGreeting(typedName)} Your selected style is ${artStyle}.`;
    }

    if (previewMessage) {
      previewMessage.textContent = `Hello ${typedName}! The page theme and content now update instantly.`;
    }

    if (previewArt) {
      previewArt.textContent = `Favorite style selected: ${artStyle}.`;
    }

    if (footerNote) {
      footerNote.textContent = `Customized for ${typedName} in ${mode} mode.`;
    }

    if (customizationStatus) {
      customizationStatus.textContent = `Saved preferences: ${typedName}, ${artStyle}, theme ${cardColor}.`;
    }

    // Save only from the customization page to avoid accidental overwrites.
    if (hasCustomizationControls) {
      localStorage.setItem("customName", typedName);
      localStorage.setItem("customColor", cardColor);
      localStorage.setItem("customArt", artStyle);
      savedPreferences.name = typedName;
      savedPreferences.color = cardColor;
      savedPreferences.art = artStyle;
    }
  }

  if (updateButton) {
    updateButton.addEventListener("click", updatePreview);
  }

  if (inputName) {
    inputName.addEventListener("input", updatePreview);
  }

  if (themeColor) {
    themeColor.addEventListener("input", updatePreview);
  }

  if (favoriteArt) {
    favoriteArt.addEventListener("change", updatePreview);
  }

  if (changeGreetingBtn) {
    changeGreetingBtn.addEventListener("click", function () {
      greetingIndex += 1;
      updatePreview();
    });
  }

  // Interactive appearance change: toggles a dark theme class.
  if (toggleThemeBtn) {
    toggleThemeBtn.addEventListener("click", function () {
      const isDark = document.body.classList.toggle("theme-dark");
      localStorage.setItem("customDark", String(isDark));
    });
  }

  // Restore previous user preferences on page load.
  if (hasCustomizationControls) {
    inputName.value = savedPreferences.name;
    themeColor.value = savedPreferences.color;
    favoriteArt.value = savedPreferences.art;
  }
  applyThemeColor(savedPreferences.color);

  if (savedPreferences.dark) {
    document.body.classList.add("theme-dark");
  }

  updatePreview();

  // Portfolio page: upload image + title + description and render gallery cards.
  const portfolioForm = document.getElementById("portfolioForm");
  const artImageInput = document.getElementById("artImage");
  const artTitleInput = document.getElementById("artTitle");
  const artDescriptionInput = document.getElementById("artDescription");
  const artGallery = document.getElementById("artGallery");
  const portfolioEmptyState = document.getElementById("portfolioEmptyState");
  const portfolioStorageKey = "portfolioEntries";
  let lightboxEl = null;
  let lightboxImageEl = null;

  function ensureLightbox() {
    if (lightboxEl && lightboxImageEl) {
      return;
    }

    lightboxEl = document.createElement("div");
    lightboxEl.className = "image-lightbox";
    lightboxEl.setAttribute("role", "dialog");
    lightboxEl.setAttribute("aria-label", "Full screen artwork preview");

    lightboxImageEl = document.createElement("img");
    lightboxImageEl.alt = "Full-size artwork preview";
    lightboxEl.appendChild(lightboxImageEl);
    document.body.appendChild(lightboxEl);

    lightboxEl.addEventListener("click", function () {
      lightboxEl.classList.remove("active");
      lightboxImageEl.src = "";
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && lightboxEl.classList.contains("active")) {
        lightboxEl.classList.remove("active");
        lightboxImageEl.src = "";
      }
    });
  }

  function openLightbox(imageSrc, imageAlt) {
    ensureLightbox();
    lightboxImageEl.src = imageSrc;
    lightboxImageEl.alt = imageAlt || "Full-size artwork preview";
    lightboxEl.classList.add("active");
  }

  function loadPortfolioEntries() {
    try {
      const stored = localStorage.getItem(portfolioStorageKey);
      const parsed = stored ? JSON.parse(stored) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function savePortfolioEntries(entries) {
    localStorage.setItem(portfolioStorageKey, JSON.stringify(entries));
  }

  function renderPortfolioEntries(entries) {
    if (!artGallery || !portfolioEmptyState) {
      return;
    }

    artGallery.innerHTML = "";
    portfolioEmptyState.style.display = entries.length ? "none" : "block";

    entries.forEach((entry) => {
      const item = document.createElement("article");
      item.className = "gallery-item";
      item.innerHTML = `
        <img src="${entry.image}" alt="${entry.title}">
        <div class="gallery-item-content">
          <h3>${entry.title}</h3>
          <p>${entry.description}</p>
          <button type="button" class="delete-art-btn" data-id="${entry.id}">Remove</button>
        </div>
      `;
      artGallery.appendChild(item);
    });
  }

  if (portfolioForm && artImageInput && artTitleInput && artDescriptionInput && artGallery) {
    let portfolioEntries = loadPortfolioEntries();
    renderPortfolioEntries(portfolioEntries);

    portfolioForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const file = artImageInput.files && artImageInput.files[0];
      const title = artTitleInput.value.trim();
      const description = artDescriptionInput.value.trim();

      if (!file || !title || !description) {
        return;
      }

      const reader = new FileReader();
      reader.onload = function () {
        const newEntry = {
          id: String(Date.now()),
          title,
          description,
          image: reader.result,
        };

        portfolioEntries.unshift(newEntry);
        portfolioEntries = portfolioEntries.slice(0, 24);
        savePortfolioEntries(portfolioEntries);
        renderPortfolioEntries(portfolioEntries);
        portfolioForm.reset();
      };

      reader.readAsDataURL(file);
    });

    artGallery.addEventListener("click", function (event) {
      const target = event.target;
      if (!(target instanceof HTMLElement)) {
        return;
      }

      if (target instanceof HTMLImageElement) {
        openLightbox(target.src, target.alt);
        return;
      }

      if (!target.classList.contains("delete-art-btn")) {
        return;
      }

      const entryId = target.getAttribute("data-id");
      const confirmed = window.confirm("Are you sure you want to remove this artwork from your gallery?");
      if (!confirmed) {
        return;
      }

      portfolioEntries = portfolioEntries.filter((entry) => entry.id !== entryId);
      savePortfolioEntries(portfolioEntries);
      renderPortfolioEntries(portfolioEntries);
    });
  }
});
