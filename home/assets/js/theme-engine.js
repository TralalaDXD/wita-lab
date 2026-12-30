/* Material You Dynamic Color Engine — Vanilla JS (Zero Dependencies) */
(function () {
  const PRESETS = {
    "ungu-digta": { name: "Ungu Kalem DIGTA", hue: 268, sat: 42 },
    "classic-navy": { name: "Classic Navy", hue: 222, sat: 72 },
    "sage-leaf": { name: "Sage Organik", hue: 148, sat: 34 },
    "warm-amber": { name: "Terracotta Hangat", hue: 26, sat: 64 }
  };

  function hsl(h, s, l) {
    return `hsl(${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%)`;
  }

  function applyMaterialYouSeed(hue, sat, mode) {
    const root = document.documentElement;
    const isDark = mode === "dark";
    const secHue = (hue + 18) % 360;
    const terHue = (hue + 48) % 360;
    const neuSat = Math.min(16, Math.round(sat * 0.25));

    const tokens = isDark
      ? {
          "--md-sys-color-primary": hsl(hue, sat, 78),
          "--md-sys-color-on-primary": hsl(hue, sat, 18),
          "--md-sys-color-primary-container": hsl(hue, sat * 0.85, 28),
          "--md-sys-color-on-primary-container": hsl(hue, sat, 92),

          "--md-sys-color-secondary": hsl(secHue, sat * 0.5, 76),
          "--md-sys-color-on-secondary": hsl(secHue, sat * 0.5, 18),
          "--md-sys-color-secondary-container": hsl(secHue, sat * 0.45, 26),
          "--md-sys-color-on-secondary-container": hsl(secHue, sat * 0.5, 90),

          "--md-sys-color-tertiary": hsl(terHue, sat * 0.75, 78),
          "--md-sys-color-on-tertiary": hsl(terHue, sat * 0.75, 18),
          "--md-sys-color-tertiary-container": hsl(terHue, sat * 0.65, 28),
          "--md-sys-color-on-tertiary-container": hsl(terHue, sat * 0.75, 92),

          "--md-sys-color-surface": hsl(hue, neuSat, 8),
          "--md-sys-color-on-surface": hsl(hue, neuSat, 93),
          "--md-sys-color-on-surface-variant": hsl(hue, neuSat, 72),

          "--md-sys-color-surface-container-lowest": hsl(hue, neuSat, 6),
          "--md-sys-color-surface-container-low": hsl(hue, neuSat, 11),
          "--md-sys-color-surface-container": hsl(hue, neuSat, 14),
          "--md-sys-color-surface-container-high": hsl(hue, neuSat, 18),
          "--md-sys-color-surface-container-highest": hsl(hue, neuSat, 22),

          "--md-sys-color-outline": hsl(hue, neuSat, 55),
          "--md-sys-color-outline-variant": hsl(hue, neuSat, 24)
        }
      : {
          "--md-sys-color-primary": hsl(hue, sat, 42),
          "--md-sys-color-on-primary": "#FFFFFF",
          "--md-sys-color-primary-container": hsl(hue, sat * 0.9, 91),
          "--md-sys-color-on-primary-container": hsl(hue, sat, 16),

          "--md-sys-color-secondary": hsl(secHue, sat * 0.45, 40),
          "--md-sys-color-on-secondary": "#FFFFFF",
          "--md-sys-color-secondary-container": hsl(secHue, sat * 0.45, 90),
          "--md-sys-color-on-secondary-container": hsl(secHue, sat * 0.45, 16),

          "--md-sys-color-tertiary": hsl(terHue, sat * 0.7, 38),
          "--md-sys-color-on-tertiary": "#FFFFFF",
          "--md-sys-color-tertiary-container": hsl(terHue, sat * 0.75, 90),
          "--md-sys-color-on-tertiary-container": hsl(terHue, sat * 0.7, 16),

          "--md-sys-color-surface": hsl(hue, neuSat, 98),
          "--md-sys-color-on-surface": hsl(hue, neuSat, 11),
          "--md-sys-color-on-surface-variant": hsl(hue, neuSat, 34),

          "--md-sys-color-surface-container-lowest": "#FFFFFF",
          "--md-sys-color-surface-container-low": hsl(hue, neuSat, 95),
          "--md-sys-color-surface-container": hsl(hue, neuSat, 92),
          "--md-sys-color-surface-container-high": hsl(hue, neuSat, 89),
          "--md-sys-color-surface-container-highest": hsl(hue, neuSat, 86),

          "--md-sys-color-outline": hsl(hue, neuSat, 48),
          "--md-sys-color-outline-variant": hsl(hue, neuSat, 82)
        };

    Object.entries(tokens).forEach(([key, val]) => {
      root.style.setProperty(key, val);
    });
  }

  window.DIGTA_M3 = { PRESETS, applyMaterialYouSeed };

  document.addEventListener("DOMContentLoaded", () => {
    const savedPreset = localStorage.getItem("digta-m3-seed") || "ungu-digta";
    const mode = document.documentElement.getAttribute("data-theme") || "light";
    const seed = PRESETS[savedPreset] || PRESETS["ungu-digta"];
    applyMaterialYouSeed(seed.hue, seed.sat, mode);

    document.querySelectorAll(".seed-dot").forEach((dot) => {
      dot.classList.toggle("active", dot.dataset.seed === savedPreset);
    });
  });
})();
