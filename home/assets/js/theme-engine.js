/* Palet dihasilkan dari Google Material Color Utilities 0.3.0,
 * SchemeTonalSpot, HCT, contrastLevel 0. Nilai dihitung saat pengembangan.
 * https://github.com/material-foundation/material-color-utilities
 * Hue/sat dipertahankan hanya untuk kompatibilitas app.js lama.
 */
(function () {
    const PRESETS = {
        "ungu-digta": {
            "name": "Ungu Kalem DIGTA",
            "hue": 268,
            "sat": 42,
            "seed": "#6750a4",
            "light": {
                "primary": "#65558f",
                "on-primary": "#ffffff",
                "primary-container": "#e9ddff",
                "on-primary-container": "#4d3d75",
                "secondary": "#625b71",
                "on-secondary": "#ffffff",
                "secondary-container": "#e8def8",
                "on-secondary-container": "#4a4458",
                "tertiary": "#7e5260",
                "on-tertiary": "#ffffff",
                "tertiary-container": "#ffd9e3",
                "on-tertiary-container": "#633b48",
                "surface": "#fdf7ff",
                "on-surface": "#1d1b20",
                "on-surface-variant": "#49454e",
                "surface-container-lowest": "#ffffff",
                "surface-container-low": "#f8f2fa",
                "surface-container": "#f2ecf4",
                "surface-container-high": "#ece6ee",
                "surface-container-highest": "#e6e0e9",
                "outline": "#7a757f",
                "outline-variant": "#cac4cf"
            },
            "dark": {
                "primary": "#cfbdfe",
                "on-primary": "#36275d",
                "primary-container": "#4d3d75",
                "on-primary-container": "#e9ddff",
                "secondary": "#cbc2db",
                "on-secondary": "#332d41",
                "secondary-container": "#4a4458",
                "on-secondary-container": "#e8def8",
                "tertiary": "#efb8c8",
                "on-tertiary": "#4a2532",
                "tertiary-container": "#633b48",
                "on-tertiary-container": "#ffd9e3",
                "surface": "#141218",
                "on-surface": "#e6e0e9",
                "on-surface-variant": "#cac4cf",
                "surface-container-lowest": "#0f0d13",
                "surface-container-low": "#1d1b20",
                "surface-container": "#211f24",
                "surface-container-high": "#2b292f",
                "surface-container-highest": "#36343a",
                "outline": "#948f99",
                "outline-variant": "#49454e"
            }
        },
        "classic-navy": {
            "name": "Classic Navy",
            "hue": 222,
            "sat": 72,
            "seed": "#1e4ab8",
            "light": {
                "primary": "#4c5c92",
                "on-primary": "#ffffff",
                "primary-container": "#dce1ff",
                "on-primary-container": "#344479",
                "secondary": "#595e72",
                "on-secondary": "#ffffff",
                "secondary-container": "#dde1f9",
                "on-secondary-container": "#414659",
                "tertiary": "#745470",
                "on-tertiary": "#ffffff",
                "tertiary-container": "#ffd7f6",
                "on-tertiary-container": "#5b3d57",
                "surface": "#faf8ff",
                "on-surface": "#1a1b21",
                "on-surface-variant": "#45464f",
                "surface-container-lowest": "#ffffff",
                "surface-container-low": "#f4f3fa",
                "surface-container": "#eeedf4",
                "surface-container-high": "#e9e7ef",
                "surface-container-highest": "#e3e1e9",
                "outline": "#767680",
                "outline-variant": "#c6c6d0"
            },
            "dark": {
                "primary": "#b5c4ff",
                "on-primary": "#1c2d61",
                "primary-container": "#344479",
                "on-primary-container": "#dce1ff",
                "secondary": "#c1c5dd",
                "on-secondary": "#2b3042",
                "secondary-container": "#414659",
                "on-secondary-container": "#dde1f9",
                "tertiary": "#e3badb",
                "on-tertiary": "#432740",
                "tertiary-container": "#5b3d57",
                "on-tertiary-container": "#ffd7f6",
                "surface": "#121318",
                "on-surface": "#e3e1e9",
                "on-surface-variant": "#c6c6d0",
                "surface-container-lowest": "#0d0e13",
                "surface-container-low": "#1a1b21",
                "surface-container": "#1e1f25",
                "surface-container-high": "#292a2f",
                "surface-container-highest": "#34343a",
                "outline": "#8f909a",
                "outline-variant": "#45464f"
            }
        },
        "sage-leaf": {
            "name": "Sage Organik",
            "hue": 148,
            "sat": 34,
            "seed": "#47855c",
            "light": {
                "primary": "#2e6a44",
                "on-primary": "#ffffff",
                "primary-container": "#b1f1c1",
                "on-primary-container": "#11512e",
                "secondary": "#4f6353",
                "on-secondary": "#ffffff",
                "secondary-container": "#d2e8d4",
                "on-secondary-container": "#384b3c",
                "tertiary": "#3a646f",
                "on-tertiary": "#ffffff",
                "tertiary-container": "#beeaf6",
                "on-tertiary-container": "#214c57",
                "surface": "#f6fbf3",
                "on-surface": "#181d18",
                "on-surface-variant": "#414942",
                "surface-container-lowest": "#ffffff",
                "surface-container-low": "#f0f5ed",
                "surface-container": "#eaefe8",
                "surface-container-high": "#e5eae2",
                "surface-container-highest": "#dfe4dc",
                "outline": "#717971",
                "outline-variant": "#c0c9bf"
            },
            "dark": {
                "primary": "#96d5a7",
                "on-primary": "#00391c",
                "primary-container": "#11512e",
                "on-primary-container": "#b1f1c1",
                "secondary": "#b6ccb9",
                "on-secondary": "#223527",
                "secondary-container": "#384b3c",
                "on-secondary-container": "#d2e8d4",
                "tertiary": "#a2ceda",
                "on-tertiary": "#023640",
                "tertiary-container": "#214c57",
                "on-tertiary-container": "#beeaf6",
                "surface": "#101510",
                "on-surface": "#dfe4dc",
                "on-surface-variant": "#c0c9bf",
                "surface-container-lowest": "#0a0f0b",
                "surface-container-low": "#181d18",
                "surface-container": "#1c211c",
                "surface-container-high": "#262b27",
                "surface-container-highest": "#313631",
                "outline": "#8b938a",
                "outline-variant": "#414942"
            }
        },
        "warm-amber": {
            "name": "Terracotta Hangat",
            "hue": 26,
            "sat": 64,
            "seed": "#b05b29",
            "light": {
                "primary": "#8d4e2a",
                "on-primary": "#ffffff",
                "primary-container": "#ffdbcb",
                "on-primary-container": "#703715",
                "secondary": "#765848",
                "on-secondary": "#ffffff",
                "secondary-container": "#ffdbcb",
                "on-secondary-container": "#5c4032",
                "tertiary": "#646032",
                "on-tertiary": "#ffffff",
                "tertiary-container": "#ebe4aa",
                "on-tertiary-container": "#4c481c",
                "surface": "#fff8f6",
                "on-surface": "#221a15",
                "on-surface-variant": "#52443d",
                "surface-container-lowest": "#ffffff",
                "surface-container-low": "#fff1eb",
                "surface-container": "#fceae3",
                "surface-container-high": "#f6e5dd",
                "surface-container-highest": "#f0dfd8",
                "outline": "#85736c",
                "outline-variant": "#d7c2b9"
            },
            "dark": {
                "primary": "#ffb690",
                "on-primary": "#542202",
                "primary-container": "#703715",
                "on-primary-container": "#ffdbcb",
                "secondary": "#e6beab",
                "on-secondary": "#432b1e",
                "secondary-container": "#5c4032",
                "on-secondary-container": "#ffdbcb",
                "tertiary": "#cfc890",
                "on-tertiary": "#353107",
                "tertiary-container": "#4c481c",
                "on-tertiary-container": "#ebe4aa",
                "surface": "#1a120e",
                "on-surface": "#f0dfd8",
                "on-surface-variant": "#d7c2b9",
                "surface-container-lowest": "#140c09",
                "surface-container-low": "#221a15",
                "surface-container": "#271e19",
                "surface-container-high": "#322823",
                "surface-container-highest": "#3d332e",
                "outline": "#a08d84",
                "outline-variant": "#52443d"
            }
        }
    };

    // Terapkan 22 token hasil HCT untuk preset dan mode terpilih.
    function applyMaterialYouSeed(hue, sat, mode) {
        const seed = Object.values(PRESETS).find(
            (item) => item.hue === hue && item.sat === sat
        ) || PRESETS["ungu-digta"];
        const tokens = seed[mode === "dark" ? "dark" : "light"];
        Object.entries(tokens).forEach(([key, value]) => {
            document.documentElement.style.setProperty(
                "--md-sys-color-" + key, value
            );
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
