/* =====================================================================
   CANOPY — Tür veritabanı ve SVG illüstrasyonları
   Her tür: katman, sahnedeki konum (t = 0..1 dikey, x = % yatay),
   iki dilli isim/bilgi/rol, IUCN durumu ve elle çizilmiş SVG.
   ===================================================================== */

/* ---- IUCN koruma durumu etiketleri ---- */
const STATUS = {
  NE: { tr: "Değerlendirilmedi", en: "Not Evaluated",     color: "#9aa0a6" },
  LC: { tr: "Asgari Endişe",     en: "Least Concern",      color: "#4caf50" },
  NT: { tr: "Tehdide Yakın",     en: "Near Threatened",    color: "#cddc39" },
  VU: { tr: "Hassas",            en: "Vulnerable",         color: "#ffb300" },
  EN: { tr: "Tehlikede",         en: "Endangered",         color: "#fb8c00" },
  CR: { tr: "Kritik",            en: "Critically Endangered", color: "#e53935" }
};

/* ---- Katman tanımları (üstten alta) ---- */
const LAYERS = {
  emergent:   { tr: "Tepe Katmanı",  en: "Emergent Layer" },
  canopy:     { tr: "Kanopi",        en: "Canopy" },
  understory: { tr: "Ara Kat",       en: "Understory" },
  floor:      { tr: "Orman Tabanı",  en: "Forest Floor" },
  soil:       { tr: "Toprak Altı",   en: "Underground" }
};

/* =====================================================================
   SVG İLLÜSTRASYONLARI  (flat, yuvarlak hatlı, özgün çizimler)
   ===================================================================== */
const SVGS = {

  harpy_eagle: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <g>
      <path d="M60 86 C40 70 26 64 18 70 C30 60 40 60 50 64 C42 50 40 40 46 30 C52 44 58 50 64 54 C62 40 66 28 76 22 C74 36 74 48 72 56 C82 52 92 52 102 60 C92 60 80 66 70 80 Z" fill="#4a4f57"/>
      <path d="M60 60 C70 58 80 60 86 68 C76 64 66 66 60 72 Z" fill="#5a606a"/>
      <ellipse cx="58" cy="60" rx="15" ry="20" fill="#e9ecef"/>
      <path d="M48 44 C46 36 52 32 58 34 C56 30 62 28 66 32 C70 30 74 36 70 42 C74 44 72 52 66 52 C64 56 54 56 50 52 C46 50 46 46 48 44 Z" fill="#d7dbe0"/>
      <ellipse cx="52" cy="46" rx="3.4" ry="3.8" fill="#1c1f24"/><circle cx="53" cy="45" r="1.1" fill="#fff"/>
      <ellipse cx="64" cy="46" rx="3.4" ry="3.8" fill="#1c1f24"/><circle cx="65" cy="45" r="1.1" fill="#fff"/>
      <path d="M56 50 L62 50 L60 58 Z" fill="#2c2f34"/>
      <path d="M58 52 C58 56 60 58 62 60 C58 60 55 57 55 53 Z" fill="#f4a000"/>
      <path d="M50 88 L48 102 M54 88 L54 104 M58 88 L60 102" stroke="#f4a000" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M44 102 l-5 4 M48 104 l0 6 M55 104 l0 6 M62 102 l5 4" stroke="#d98800" stroke-width="2.4" stroke-linecap="round"/>
    </g></svg>`,

  scarlet_macaw: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <g>
      <path d="M62 28 C50 24 40 30 38 42 C36 58 44 78 52 96 C56 100 60 100 62 96 C66 78 70 56 70 42 C70 34 68 30 62 28 Z" fill="#e53935"/>
      <path d="M52 96 C50 104 50 112 54 116 C56 112 56 104 56 98 Z" fill="#c62828"/>
      <path d="M60 98 C62 106 64 112 60 116 C58 110 58 104 58 98 Z" fill="#c62828"/>
      <path d="M40 46 C28 44 20 50 18 60 C28 56 34 58 40 64 Z" fill="#1e88e5"/>
      <path d="M40 60 C30 60 24 66 24 74 C32 70 38 70 42 74 Z" fill="#fdd835"/>
      <path d="M68 46 C82 42 92 48 96 58 C86 54 78 56 70 62 Z" fill="#1e88e5"/>
      <path d="M68 60 C80 60 86 66 88 74 C80 70 74 70 70 74 Z" fill="#fdd835"/>
      <circle cx="56" cy="34" r="12" fill="#f4f1ea"/>
      <path d="M54 30 a3 3 0 1 0 0.1 0" fill="none" stroke="#d8d2c4" stroke-width="1"/>
      <circle cx="56" cy="32" r="2.6" fill="#1c1f24"/>
      <path d="M58 36 C66 34 70 38 68 44 C62 42 58 42 56 44 Z" fill="#2c2f34"/>
      <path d="M56 44 C58 50 58 54 54 54 C54 48 54 46 56 44 Z" fill="#e6e2d8"/>
    </g></svg>`,

  blue_morpho: `<svg viewBox="0 0 140 110" xmlns="http://www.w3.org/2000/svg">
    <g>
      <defs><linearGradient id="mph" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#4fc3f7"/><stop offset="0.6" stop-color="#1e88e5"/><stop offset="1" stop-color="#1565c0"/>
      </linearGradient></defs>
      <ellipse cx="70" cy="55" rx="3.6" ry="22" fill="#222"/>
      <path d="M40 22 l-22 -8 M44 26 l-26 -10" stroke="#222" stroke-width="2" stroke-linecap="round"/>
      <path d="M67 36 C50 18 24 16 12 30 C8 44 18 56 36 54 C50 52 62 48 67 40 Z" fill="url(#mph)"/>
      <path d="M67 60 C52 70 32 74 22 66 C16 78 30 90 48 84 C58 80 65 72 67 64 Z" fill="url(#mph)"/>
      <path d="M73 36 C90 18 116 16 128 30 C132 44 122 56 104 54 C90 52 78 48 73 40 Z" fill="url(#mph)"/>
      <path d="M73 60 C88 70 108 74 118 66 C124 78 110 90 92 84 C82 80 75 72 73 64 Z" fill="url(#mph)"/>
      <path d="M67 36 C50 18 24 16 12 30 C8 44 18 56 36 54 C50 52 62 48 67 40 Z" fill="#bbdefb" opacity="0.28"/>
      <path d="M73 36 C90 18 116 16 128 30 C132 44 122 56 104 54 C90 52 78 48 73 40 Z" fill="#bbdefb" opacity="0.28"/>
      <circle cx="30" cy="74" r="2.4" fill="#0d47a1"/><circle cx="110" cy="74" r="2.4" fill="#0d47a1"/>
    </g></svg>`,

  toco_toucan: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <g>
      <path d="M40 40 C24 44 18 64 26 86 C32 102 50 106 64 98 C78 90 80 70 72 54 C66 42 52 36 40 40 Z" fill="#1c1f24"/>
      <path d="M40 50 C34 56 34 68 40 76 C50 78 58 74 58 64 C58 54 50 48 40 50 Z" fill="#f4f1ea"/>
      <path d="M44 48 C26 42 12 44 8 50 C6 54 8 58 14 60 C26 62 40 58 46 54 Z" fill="#f4a000"/>
      <path d="M8 50 C4 50 2 54 6 58 C10 58 12 56 12 53 Z" fill="#e53935"/>
      <path d="M44 48 C30 44 18 45 12 48 C18 50 30 52 42 52 Z" fill="#ff7043" opacity="0.7"/>
      <ellipse cx="40" cy="42" rx="10" ry="9" fill="#cfe8ff"/>
      <circle cx="40" cy="42" r="4.2" fill="#1c1f24"/><circle cx="41.4" cy="40.6" r="1.4" fill="#fff"/>
      <path d="M52 96 C58 104 64 106 70 102 C66 98 60 96 56 94 Z" fill="#e53935"/>
      <path d="M50 84 l-6 8 M56 88 l-4 9" stroke="#0d0f12" stroke-width="3" stroke-linecap="round"/>
    </g></svg>`,

  sloth: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <g>
      <path d="M22 22 C30 18 40 22 48 30 M98 22 C90 18 80 24 74 32" stroke="#7a5c3e" stroke-width="5" stroke-linecap="round" fill="none"/>
      <ellipse cx="60" cy="66" rx="26" ry="30" fill="#a98c6a"/>
      <ellipse cx="60" cy="70" rx="17" ry="22" fill="#c2a982"/>
      <path d="M40 34 C36 28 40 22 48 26 M80 34 C84 28 80 22 72 26" stroke="#8a6c48" stroke-width="6" stroke-linecap="round" fill="none"/>
      <circle cx="60" cy="46" r="16" fill="#e7dcc6"/>
      <path d="M48 44 C50 38 56 38 58 44 M62 44 C64 38 70 38 72 44" stroke="#6e5236" stroke-width="3" stroke-linecap="round" fill="none"/>
      <ellipse cx="53" cy="48" rx="2.6" ry="3" fill="#3a2c1c"/><ellipse cx="67" cy="48" rx="2.6" ry="3" fill="#3a2c1c"/>
      <path d="M57 52 q3 4 6 0" stroke="#3a2c1c" stroke-width="2" fill="none" stroke-linecap="round"/>
      <ellipse cx="60" cy="54" rx="3.4" ry="2.4" fill="#7a5c3e"/>
      <path d="M40 56 C34 66 36 78 44 84 M80 56 C86 66 84 78 76 84" stroke="#8a6c48" stroke-width="7" stroke-linecap="round" fill="none"/>
      <path d="M44 84 l-4 6 m6 -5 l-2 7 M76 84 l4 6 m-6 -5 l2 7" stroke="#5b4128" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="74" cy="58" rx="8" ry="5" fill="#7cb342" opacity="0.35"/>
    </g></svg>`,

  howler_monkey: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <g>
      <path d="M86 30 C96 36 98 52 90 70 C84 84 70 86 66 78 C72 70 76 58 74 46 C72 36 78 28 86 30 Z" fill="#5b3a1e"/>
      <ellipse cx="54" cy="70" rx="24" ry="26" fill="#6b4423"/>
      <ellipse cx="54" cy="74" rx="14" ry="18" fill="#7d5430"/>
      <circle cx="50" cy="44" r="18" fill="#5b3a1e"/>
      <ellipse cx="50" cy="48" rx="11" ry="13" fill="#3a2412"/>
      <ellipse cx="45" cy="46" rx="2.6" ry="3" fill="#f0d8a8"/><ellipse cx="55" cy="46" rx="2.6" ry="3" fill="#f0d8a8"/>
      <circle cx="45" cy="46.5" r="1.3" fill="#1c1208"/><circle cx="55" cy="46.5" r="1.3" fill="#1c1208"/>
      <ellipse cx="50" cy="54" rx="5" ry="4" fill="#2a190c"/>
      <path d="M32 64 C24 70 22 82 28 90 M58 92 C70 96 80 90 80 80" stroke="#6b4423" stroke-width="7" stroke-linecap="round" fill="none"/>
      <ellipse cx="50" cy="60" rx="6" ry="3" fill="#8a6038" opacity="0.6"/>
    </g></svg>`,

  bromeliad: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <g>
      <path d="M60 64 C40 64 24 50 22 28 C36 40 50 46 60 46 C70 46 84 40 98 28 C96 50 80 64 60 64 Z" fill="#388e3c"/>
      <path d="M60 66 C46 70 34 64 28 50 C40 58 52 60 60 58 C68 60 80 58 92 50 C86 64 74 70 60 66 Z" fill="#558b2f"/>
      <path d="M60 60 C50 44 50 26 60 14 C70 26 70 44 60 60 Z" fill="#e53935"/>
      <path d="M60 56 C54 44 54 30 60 22 C66 30 66 44 60 56 Z" fill="#ff7043"/>
      <circle cx="60" cy="58" r="6" fill="#ffd54f"/>
      <path d="M60 64 C58 80 56 96 60 110 C64 96 62 80 60 64 Z" fill="#2e7d32"/>
    </g></svg>`,

  kinkajou: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <g>
      <path d="M30 40 C18 50 18 72 30 88 C42 102 60 96 62 80 C58 68 56 54 64 44 C56 36 42 34 30 40 Z" fill="#c98a45"/>
      <ellipse cx="46" cy="56" rx="16" ry="20" fill="#d99c57"/>
      <circle cx="50" cy="40" r="16" fill="#c98a45"/>
      <circle cx="40" cy="30" r="6" fill="#b97a38"/><circle cx="60" cy="30" r="6" fill="#b97a38"/>
      <ellipse cx="50" cy="44" rx="10" ry="9" fill="#e8bd86"/>
      <circle cx="45" cy="40" r="3" fill="#2a1a0c"/><circle cx="55" cy="40" r="3" fill="#2a1a0c"/>
      <circle cx="46" cy="39" r="1" fill="#fff"/><circle cx="56" cy="39" r="1" fill="#fff"/>
      <ellipse cx="50" cy="47" rx="3" ry="2.4" fill="#2a1a0c"/>
      <path d="M62 70 C82 72 96 86 90 104 C84 92 74 84 62 84 Z" fill="#b97a38"/>
      <path d="M62 80 C76 82 86 92 84 104 C80 94 72 88 62 88 Z" fill="#a86b30"/>
    </g></svg>`,

  red_eyed_tree_frog: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <g>
      <ellipse cx="60" cy="70" rx="30" ry="24" fill="#5db83a"/>
      <path d="M34 64 C30 60 30 54 36 52 M86 64 C90 60 90 54 84 52" fill="#5db83a"/>
      <path d="M30 70 C20 72 14 82 18 92 C22 86 28 84 34 86 Z" fill="#3f8f2a"/>
      <path d="M90 70 C100 72 106 82 102 92 C98 86 92 84 86 86 Z" fill="#3f8f2a"/>
      <path d="M38 80 l-6 8 l4 0 M46 86 l-4 8 l4 0 M82 80 l6 8 l-4 0 M74 86 l4 8 l-4 0" fill="#f57c00"/>
      <path d="M40 54 C36 48 40 40 50 42 C46 38 40 40 38 46 Z" fill="#1565c0" opacity="0.5"/>
      <path d="M80 54 C84 48 80 40 70 42 C74 38 80 40 82 46 Z" fill="#1565c0" opacity="0.5"/>
      <circle cx="44" cy="44" r="13" fill="#e53935"/>
      <circle cx="76" cy="44" r="13" fill="#e53935"/>
      <ellipse cx="44" cy="44" rx="5" ry="9" fill="#1a1a1a"/>
      <ellipse cx="76" cy="44" rx="5" ry="9" fill="#1a1a1a"/>
      <circle cx="42" cy="40" r="2" fill="#fff" opacity="0.8"/><circle cx="74" cy="40" r="2" fill="#fff" opacity="0.8"/>
    </g></svg>`,

  green_iguana: `<svg viewBox="0 0 140 100" xmlns="http://www.w3.org/2000/svg">
    <g>
      <path d="M16 60 C8 58 4 62 6 68 C18 70 30 66 38 60 Z" fill="#6aa84f"/>
      <ellipse cx="56" cy="56" rx="30" ry="16" fill="#7cb342"/>
      <path d="M84 50 C100 46 118 50 132 60 C120 60 108 62 100 66 C92 62 86 56 84 50 Z" fill="#8bc34a"/>
      <path d="M100 64 C112 66 124 72 132 82 C124 78 114 78 106 80 C100 74 98 68 100 64 Z" fill="#7cb342"/>
      <circle cx="92" cy="52" r="3" fill="#2c3a18"/><circle cx="93" cy="51" r="1" fill="#fff"/>
      <ellipse cx="98" cy="60" rx="6" ry="7" fill="#6aa84f"/>
      <path d="M30 50 l4 -8 m6 7 l4 -9 m6 8 l4 -9 m6 8 l4 -8 m6 7 l4 -7" stroke="#558b2f" stroke-width="3" stroke-linecap="round"/>
      <path d="M40 70 l-4 14 m12 -12 l0 16 m20 -16 l4 14 m8 -16 l8 12" stroke="#6aa84f" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="56" cy="56" rx="22" ry="9" fill="#9ccc65" opacity="0.5"/>
    </g></svg>`,

  emerald_boa: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <g>
      <path d="M20 40 C40 30 80 30 100 42 C80 50 40 50 24 56 C44 60 84 58 102 70 C82 80 40 80 22 72" fill="none" stroke="#2e7d32" stroke-width="14" stroke-linecap="round"/>
      <path d="M20 40 C40 30 80 30 100 42 C80 50 40 50 24 56 C44 60 84 58 102 70 C82 80 40 80 22 72" fill="none" stroke="#43a047" stroke-width="8" stroke-linecap="round"/>
      <path d="M30 42 l8 0 M50 38 l8 0 M72 40 l8 0 M40 54 l8 0 M62 54 l8 0 M40 70 l8 0 M64 70 l8 0" stroke="#e8f5e9" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="106" cy="70" r="9" fill="#388e3c"/>
      <circle cx="108" cy="68" r="2.4" fill="#fdd835"/><ellipse cx="108" cy="68" rx="0.8" ry="2.4" fill="#1a1a1a"/>
      <path d="M114 72 l6 1 m-6 0 l6 -2" stroke="#c62828" stroke-width="1.4" stroke-linecap="round"/>
    </g></svg>`,

  katydid: `<svg viewBox="0 0 130 90" xmlns="http://www.w3.org/2000/svg">
    <g>
      <path d="M50 45 C30 30 10 32 6 44 C12 56 34 58 52 48 C68 60 92 60 110 48 C116 60 100 64 84 60" fill="none" stroke="#7cb342" stroke-width="2" opacity="0.4"/>
      <path d="M64 44 C40 26 16 30 14 44 C16 60 42 64 64 50 C86 64 112 60 114 44 C112 28 88 26 64 44 Z" fill="#8bc34a"/>
      <path d="M64 44 C46 32 28 34 24 44 M64 46 C82 34 100 34 104 44" stroke="#558b2f" stroke-width="1.6" fill="none"/>
      <ellipse cx="64" cy="46" rx="8" ry="14" fill="#9ccc65"/>
      <circle cx="64" cy="36" r="6" fill="#7cb342"/>
      <circle cx="61" cy="35" r="1.6" fill="#2c3a18"/><circle cx="67" cy="35" r="1.6" fill="#2c3a18"/>
      <path d="M60 32 C52 20 44 16 38 18 M68 32 C76 20 84 16 90 18" stroke="#6aa84f" stroke-width="1.6" stroke-linecap="round" fill="none"/>
      <path d="M58 58 l-8 14 m12 -12 l-2 16 m12 -16 l6 14 m2 -16 l10 12" stroke="#7cb342" stroke-width="3" stroke-linecap="round"/>
    </g></svg>`,

  jaguar: `<svg viewBox="0 0 150 110" xmlns="http://www.w3.org/2000/svg">
    <g>
      <ellipse cx="74" cy="56" rx="44" ry="24" fill="#e0a32e"/>
      <circle cx="120" cy="44" r="20" fill="#e0a32e"/>
      <path d="M104 30 l-4 -10 l8 6 Z M132 30 l4 -10 l-8 6 Z" fill="#e0a32e"/>
      <path d="M30 60 C18 56 12 62 16 72 M44 76 l0 22 m18 -22 l0 22 m44 -24 l0 24 m16 -24 l0 22" stroke="#e0a32e" stroke-width="10" stroke-linecap="round" fill="none"/>
      <circle cx="124" cy="40" r="4.6" fill="#3a2c10"/><circle cx="114" cy="42" r="4.6" fill="#3a2c10"/>
      <circle cx="125" cy="39" r="1.6" fill="#fdd835"/><circle cx="115" cy="41" r="1.6" fill="#fdd835"/>
      <ellipse cx="120" cy="52" rx="4" ry="3" fill="#3a2c10"/>
      <path d="M105 24 l-4 -6 m10 4 l-2 -7 M135 24 l4 -6 m-10 4 l2 -7" stroke="#c98a1e" stroke-width="2" stroke-linecap="round"/>
      <g fill="none" stroke="#5a3c0e" stroke-width="2">
        <circle cx="56" cy="48" r="4"/><circle cx="72" cy="42" r="4"/><circle cx="88" cy="50" r="4"/>
        <circle cx="64" cy="62" r="4"/><circle cx="82" cy="64" r="4"/><circle cx="48" cy="62" r="3.5"/>
        <circle cx="98" cy="44" r="3.5"/>
      </g>
      <ellipse cx="74" cy="50" rx="36" ry="12" fill="#f3c869" opacity="0.4"/>
    </g></svg>`,

  golden_dart_frog: `<svg viewBox="0 0 120 110" xmlns="http://www.w3.org/2000/svg">
    <g>
      <ellipse cx="60" cy="64" rx="26" ry="22" fill="#f9c200"/>
      <path d="M36 60 C26 56 22 50 28 46 M84 60 C94 56 98 50 92 46" fill="#f9c200"/>
      <path d="M40 78 C30 80 24 90 28 98 C32 92 38 90 44 92 Z" fill="#e0a800"/>
      <path d="M80 78 C90 80 96 90 92 98 C88 92 82 90 76 92 Z" fill="#e0a800"/>
      <path d="M36 86 l-6 8 l4 0 m4 -4 l-2 8 M84 86 l6 8 l-4 0 m-4 -4 l2 8" fill="#caa000"/>
      <ellipse cx="48" cy="48" rx="8" ry="9" fill="#fff6cc"/>
      <ellipse cx="72" cy="48" rx="8" ry="9" fill="#fff6cc"/>
      <circle cx="48" cy="49" r="4" fill="#2a1a00"/><circle cx="72" cy="49" r="4" fill="#2a1a00"/>
      <circle cx="50" cy="47" r="1.3" fill="#fff"/><circle cx="74" cy="47" r="1.3" fill="#fff"/>
      <path d="M52 66 q8 5 16 0" stroke="#c89600" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <ellipse cx="60" cy="58" rx="20" ry="8" fill="#ffe066" opacity="0.5"/>
    </g></svg>`,

  leafcutter_ant: `<svg viewBox="0 0 140 90" xmlns="http://www.w3.org/2000/svg">
    <g>
      <g transform="translate(8,18)">
        <path d="M28 10 C20 2 8 4 6 16 C18 14 26 18 28 26 C24 16 26 12 28 10 Z" fill="#5cb030"/>
        <path d="M16 14 l10 4 m-10 0 l8 6" stroke="#3f8f1f" stroke-width="1.2"/>
      </g>
      <g fill="#5a2d12">
        <ellipse cx="34" cy="56" rx="9" ry="7"/><circle cx="46" cy="54" r="4"/><ellipse cx="56" cy="56" rx="7" ry="6"/>
      </g>
      <path d="M40 52 l-8 -8 m10 8 l-6 -10 M50 50 l8 -8 m-6 8 l6 -10" stroke="#5a2d12" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M30 60 l-6 8 m10 -6 l-4 9 m12 -11 l0 10 m6 -10 l4 9 m6 -9 l6 8" stroke="#4a2510" stroke-width="1.6" stroke-linecap="round"/>
      <g fill="#6a3618" opacity="0.85">
        <ellipse cx="92" cy="66" rx="7" ry="5"/><circle cx="101" cy="64" r="3"/><ellipse cx="109" cy="66" rx="5.5" ry="4.5"/>
        <path d="M96 62 l-5 -6 m6 6 l-3 -8" stroke="#6a3618" stroke-width="1.2"/>
      </g>
      <path d="M118 50 C112 44 104 46 102 54 C110 52 116 56 118 62 C116 54 116 52 118 50 Z" fill="#6fbf3a" opacity="0.9"/>
    </g></svg>`,

  tapir: `<svg viewBox="0 0 150 110" xmlns="http://www.w3.org/2000/svg">
    <g>
      <ellipse cx="72" cy="52" rx="46" ry="28" fill="#46413c"/>
      <path d="M112 40 C128 38 138 44 138 54 C138 64 128 68 116 64 C112 56 110 46 112 40 Z" fill="#3a352f"/>
      <path d="M132 52 C140 50 144 54 142 60 C136 62 132 60 130 56 Z" fill="#5a534a"/>
      <ellipse cx="118" cy="50" rx="3" ry="3.4" fill="#1a1612"/><circle cx="119" cy="49" r="1" fill="#fff"/>
      <path d="M112 34 C110 26 116 22 122 26 C118 28 116 32 116 38 Z" fill="#3a352f"/>
      <ellipse cx="120" cy="32" rx="3" ry="5" fill="#2a261f"/>
      <path d="M38 74 l0 24 m18 -22 l0 24 m44 -24 l0 24 m16 -24 l0 22" stroke="#46413c" stroke-width="11" stroke-linecap="round"/>
      <path d="M40 30 C50 22 64 22 72 28" stroke="#9a8f7a" stroke-width="6" stroke-linecap="round" fill="none"/>
      <ellipse cx="64" cy="50" rx="34" ry="16" fill="#56504a" opacity="0.4"/>
    </g></svg>`,

  fly_agaric: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <g>
      <path d="M48 70 C44 90 44 104 50 110 C56 108 58 108 64 110 C70 104 70 90 66 70 Z" fill="#f3ead2"/>
      <path d="M22 64 C22 40 40 26 60 26 C80 26 98 40 98 64 C80 72 40 72 22 64 Z" fill="#e53935"/>
      <path d="M22 64 C40 70 80 70 98 64 C92 70 76 74 60 74 C44 74 30 70 22 64 Z" fill="#c62828"/>
      <g fill="#fff8e1">
        <circle cx="40" cy="48" r="4"/><circle cx="58" cy="40" r="5"/><circle cx="76" cy="48" r="4"/>
        <circle cx="50" cy="58" r="3.4"/><circle cx="70" cy="58" r="3.4"/><circle cx="88" cy="56" r="3"/><circle cx="30" cy="58" r="3"/>
      </g>
      <path d="M30 78 C24 82 20 90 24 96 C26 90 32 88 38 90 Z" fill="#9c7a3a"/>
      <path d="M44 82 C42 92 42 100 46 104 C48 98 48 90 48 82 Z" fill="#d8cba8"/>
      <path d="M40 70 C38 76 38 82 42 84 C40 78 42 74 44 72 Z" fill="#e0d3ad"/>
    </g></svg>`,

  earthworm: `<svg viewBox="0 0 140 80" xmlns="http://www.w3.org/2000/svg">
    <g>
      <path d="M14 50 C24 36 40 36 50 48 C60 60 74 60 84 48 C94 36 110 36 122 50 C112 44 102 48 96 56 C88 66 74 66 66 56 C58 46 46 46 38 54 C30 62 20 60 14 50 Z" fill="#e08a7a"/>
      <path d="M14 50 C24 36 40 36 50 48 C60 60 74 60 84 48 C94 36 110 36 122 50" fill="none" stroke="#c97264" stroke-width="2" opacity="0.6"/>
      <g stroke="#c97264" stroke-width="1.6" opacity="0.7">
        <path d="M28 42 l2 8 M40 40 l2 9 M58 50 l-2 8 M70 50 l2 8 M88 42 l2 8 M102 40 l2 9"/>
      </g>
      <ellipse cx="118" cy="50" rx="7" ry="6" fill="#d97a6a"/>
      <ellipse cx="106" cy="48" rx="3" ry="6" fill="#b85a4a" opacity="0.5"/>
    </g></svg>`,

  myco_network: `<svg viewBox="0 0 150 110" xmlns="http://www.w3.org/2000/svg">
    <g stroke="#7fd6c0" fill="none" stroke-linecap="round">
      <path d="M75 8 C72 24 60 30 40 36 C20 42 10 56 12 74" stroke-width="2.4"/>
      <path d="M75 8 C78 24 92 30 110 36 C130 42 140 58 136 76" stroke-width="2.4"/>
      <path d="M75 8 C75 30 75 50 75 96" stroke-width="2.6"/>
      <path d="M40 36 C50 50 50 70 44 96 M110 36 C100 52 100 72 106 96 M40 36 C58 44 70 50 75 60 M110 36 C92 44 82 50 75 60 M75 60 C60 70 50 84 44 96 M75 60 C90 70 100 84 106 96 M12 74 C30 78 40 86 44 96 M136 76 C118 80 110 88 106 96" stroke-width="1.4" opacity="0.7"/>
    </g>
    <g fill="#a8f0dc">
      <circle cx="75" cy="8" r="4"/><circle cx="40" cy="36" r="3.4"/><circle cx="110" cy="36" r="3.4"/>
      <circle cx="75" cy="60" r="3.8"/><circle cx="12" cy="74" r="3"/><circle cx="136" cy="76" r="3"/>
      <circle cx="44" cy="96" r="3"/><circle cx="75" cy="96" r="3.4"/><circle cx="106" cy="96" r="3"/>
    </g>
    <g fill="#d8fff4" opacity="0.9"><circle cx="75" cy="60" r="1.4"/><circle cx="75" cy="8" r="1.6"/></g>
  </svg>`,

  rhino_beetle: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <g>
      <ellipse cx="60" cy="74" rx="28" ry="32" fill="#3a2410"/>
      <ellipse cx="60" cy="74" rx="22" ry="27" fill="#4d3016"/>
      <path d="M60 74 l0 30" stroke="#2a1808" stroke-width="2"/>
      <circle cx="60" cy="42" r="14" fill="#2e1c0c"/>
      <path d="M60 30 C58 16 52 8 46 6 C52 12 54 20 54 30 C56 34 64 34 66 30 C66 20 68 12 74 6 C68 8 62 16 60 30 Z" fill="#241404"/>
      <path d="M55 36 C52 30 50 28 48 28 M65 36 C68 30 70 28 72 28" stroke="#1a0e02" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M38 56 l-12 -6 m12 16 l-14 2 m14 12 l-12 10 M82 56 l12 -6 m-12 16 l14 2 m-14 12 l12 10" stroke="#2a1808" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="50" cy="64" rx="5" ry="9" fill="#6b4a22" opacity="0.5"/>
    </g></svg>`,

  glow_fungus: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <defs><radialGradient id="glw" cx="0.5" cy="0.4" r="0.7">
      <stop offset="0" stop-color="#caffd4"/><stop offset="0.5" stop-color="#5fe88f"/><stop offset="1" stop-color="#2fae5e"/>
    </radialGradient></defs>
    <g>
      <ellipse cx="60" cy="70" rx="44" ry="30" fill="#5fe88f" opacity="0.16"/>
      <path d="M52 78 C50 92 50 102 54 108 C58 106 60 106 64 108 C66 102 64 92 62 78 Z" fill="#dff7e4"/>
      <path d="M36 86 C35 96 35 104 38 108 C41 106 43 106 46 108 C47 102 45 94 44 86 Z" fill="#e6f8ea"/>
      <path d="M74 84 C73 96 73 104 76 108 C79 106 81 106 84 108 C85 100 83 92 82 84 Z" fill="#e6f8ea"/>
      <ellipse cx="57" cy="76" rx="20" ry="11" fill="url(#glw)"/>
      <ellipse cx="40" cy="84" rx="12" ry="7" fill="url(#glw)"/>
      <ellipse cx="78" cy="82" rx="13" ry="7.5" fill="url(#glw)"/>
      <ellipse cx="57" cy="73" rx="10" ry="4" fill="#eafff0" opacity="0.8"/>
    </g></svg>`
};

/* =====================================================================
   TÜR LİSTESİ
   t: sahnedeki dikey konum (0 = en üst, 1 = en alt)
   x: yatay konum (% — yaklaşık merkez)
   ===================================================================== */
const SPECIES = [
  /* --- TEPE KATMANI --- */
  {
    id: "harpy_eagle", layer: "emergent", t: 0.045, x: 60, size: "xl", status: "VU",
    name: { tr: "Harpi Kartalı", en: "Harpy Eagle" }, sci: "Harpia harpyja",
    fact: {
      tr: "Pençeleri bir bozayının pençeleri kadar büyük; maymun ve tembel hayvanları havada yakalar.",
      en: "Its talons are as large as a grizzly bear's claws, snatching monkeys and sloths in mid-air."
    },
    role: { tr: "Tepe avcı — orman sağlığının canlı göstergesi.", en: "Apex predator — a living indicator of forest health." }
  },
  {
    id: "scarlet_macaw", layer: "emergent", t: 0.09, x: 26, size: "md", status: "LC",
    name: { tr: "Kızıl Ara Papağanı", en: "Scarlet Macaw" }, sci: "Ara macao",
    fact: {
      tr: "50 yıldan uzun yaşar ve genellikle ömür boyu tek bir eşle kalır.",
      en: "Can live over 50 years and usually mates with a single partner for life."
    },
    role: { tr: "Büyük tohumların yayıcısı.", en: "Disperser of large seeds." }
  },
  {
    id: "blue_morpho", layer: "emergent", t: 0.135, x: 75, size: "sm", status: "NE",
    name: { tr: "Mavi Morpho Kelebeği", en: "Blue Morpho" }, sci: "Morpho menelaus",
    fact: {
      tr: "Kanatları aslında kahverengidir; o elektrik mavisi pigment değil, ışığın mikro pullardan yansımasıdır.",
      en: "Its wings aren't truly blue — the electric color is light reflecting off microscopic scales, not pigment."
    },
    role: { tr: "Tozlaşmaya katkı ve besin ağının parçası.", en: "Contributes to pollination and the food web." }
  },

  /* --- KANOPİ --- */
  {
    id: "toco_toucan", layer: "canopy", t: 0.215, x: 30, size: "md", status: "LC",
    name: { tr: "Tukan", en: "Toco Toucan" }, sci: "Ramphastos toco",
    fact: {
      tr: "Devasa gagası vücut ısısını düzenleyen bir radyatör gibi çalışır.",
      en: "Its oversized bill works like a radiator to regulate body temperature."
    },
    role: { tr: "Meyve yer, tohumları ormana taşır.", en: "Eats fruit and spreads seeds across the forest." }
  },
  {
    id: "sloth", layer: "canopy", t: 0.265, x: 66, size: "md", status: "LC",
    name: { tr: "Üç Parmaklı Tembel Hayvan", en: "Three-toed Sloth" }, sci: "Bradypus variegatus",
    fact: {
      tr: "O kadar yavaştır ki kürkünde yosun yetişir; bu da onu yapraklar arasında kamufle eder.",
      en: "It moves so slowly that algae grows in its fur, camouflaging it among the leaves."
    },
    role: { tr: "Kürkünde böcek ve yosunlarla minik bir ekosistem taşır.", en: "Hosts a tiny ecosystem of insects and algae in its fur." }
  },
  {
    id: "howler_monkey", layer: "canopy", t: 0.31, x: 20, size: "md", status: "LC",
    name: { tr: "Uluyan Maymun", en: "Howler Monkey" }, sci: "Alouatta",
    fact: {
      tr: "Sesi 5 km öteden duyulabilir; karadaki en gürültülü hayvanlardan biridir.",
      en: "Its call carries up to 5 km — one of the loudest land animals on Earth."
    },
    role: { tr: "Yaprak ve meyve yiyerek tohum yayar.", en: "Disperses seeds while feeding on leaves and fruit." }
  },
  {
    id: "bromeliad", layer: "canopy", t: 0.30, x: 82, size: "md", status: "NE",
    name: { tr: "Bromelya", en: "Bromeliad" }, sci: "Bromeliaceae",
    fact: {
      tr: "Yaprakları arasında biriken suda kurbağalar, böcekler ve hatta yengeçler yaşar — gökyüzünde minik bir gölet.",
      en: "Water pooled in its leaves hosts frogs, insects and even crabs — a tiny pond in the sky."
    },
    role: { tr: "Onlarca canlıya barınak olan bir mikro-habitat.", en: "A micro-habitat sheltering dozens of species." }
  },
  {
    id: "kinkajou", layer: "canopy", t: 0.37, x: 50, size: "md", status: "LC",
    name: { tr: "Kinkaju", en: "Kinkajou" }, sci: "Potos flavus",
    fact: {
      tr: "Ayaklarını 180° çevirip dallarda baş aşağı koşar; 13 cm uzayan diliyle nektar içer.",
      en: "It rotates its feet 180° to run upside-down and laps nectar with a 13 cm tongue."
    },
    role: { tr: "Çiçekleri tozlaştırır, tohumları yayar.", en: "Pollinates flowers and disperses seeds." }
  },

  /* --- ARA KAT --- */
  {
    id: "red_eyed_tree_frog", layer: "understory", t: 0.46, x: 72, size: "sm", status: "LC",
    name: { tr: "Kırmızı Gözlü Ağaç Kurbağası", en: "Red-eyed Tree Frog" }, sci: "Agalychnis callidryas",
    fact: {
      tr: "Parlak kırmızı gözleri ve mavi yanları, avcıları bir anlığına şaşırtan 'irkiltme renkleri'dir.",
      en: "Its red eyes and blue flanks are 'startle colors' that confuse predators for a split second."
    },
    role: { tr: "Böcek avcısı; sağlıklı su kaynaklarının göstergesi.", en: "Insect predator; an indicator of healthy water." }
  },
  {
    id: "green_iguana", layer: "understory", t: 0.51, x: 26, size: "md", status: "LC",
    name: { tr: "Yeşil İguana", en: "Green Iguana" }, sci: "Iguana iguana",
    fact: {
      tr: "Tepedeki dallardan 12 metre yükseklikten yere atlayıp yaralanmadan kalkabilir.",
      en: "It can leap 12 m from the branches to the ground and land unharmed."
    },
    role: { tr: "Otçul; yediği bitkilerin tohumlarını yayar.", en: "Herbivore that disperses the seeds it eats." }
  },
  {
    id: "emerald_boa", layer: "understory", t: 0.56, x: 64, size: "md", status: "LC",
    name: { tr: "Zümrüt Ağaç Boası", en: "Emerald Tree Boa" }, sci: "Corallus caninus",
    fact: {
      tr: "Dudaklarındaki ısı algılayan çukurlarla karanlıkta sıcakkanlı avını 'görür'.",
      en: "Heat-sensing pits along its lips let it 'see' warm-blooded prey in the dark."
    },
    role: { tr: "Kemirgen popülasyonlarını dengeleyen avcı.", en: "Predator that keeps rodent populations in check." }
  },
  {
    id: "katydid", layer: "understory", t: 0.605, x: 38, size: "sm", status: "NE",
    name: { tr: "Yaprak Çekirgesi", en: "Katydid" }, sci: "Tettigoniidae",
    fact: {
      tr: "Yaprağı o kadar iyi taklit eder ki üzerinde sahte böcek ısırığı izleri bile vardır.",
      en: "It mimics a leaf so well it even sports fake insect-bite marks."
    },
    role: { tr: "Otçul ve sayısız kuş için temel besin.", en: "Herbivore and key food for countless birds." }
  },

  /* --- ORMAN TABANI --- */
  {
    id: "jaguar", layer: "floor", t: 0.69, x: 56, size: "lg", status: "NT",
    name: { tr: "Jaguar", en: "Jaguar" }, sci: "Panthera onca",
    fact: {
      tr: "Amerika'nın en güçlü ısırığına sahiptir; kaplumbağa kabuğunu bile delebilir.",
      en: "It has the strongest bite of any cat in the Americas — able to pierce a turtle's shell."
    },
    role: { tr: "Anahtar tür ve tepe avcı; tüm besin ağını dengeler.", en: "Keystone apex predator that balances the whole food web." }
  },
  {
    id: "golden_dart_frog", layer: "floor", t: 0.73, x: 22, size: "sm", status: "EN",
    name: { tr: "Altın Zehirli Ok Kurbağası", en: "Golden Poison Frog" }, sci: "Phyllobates terribilis",
    fact: {
      tr: "Tek bir bireyin zehri 10 yetişkin insanı öldürebilir — dünyanın en zehirli omurgalısı.",
      en: "One frog holds enough toxin to kill 10 adults — the most poisonous vertebrate on Earth."
    },
    role: { tr: "Böcekle beslenir; zehrini bu beslenmeden üretir.", en: "Eats insects and derives its toxin from that diet." }
  },
  {
    id: "leafcutter_ant", layer: "floor", t: 0.77, x: 70, size: "sm", status: "NE",
    name: { tr: "Yaprak Kesen Karınca", en: "Leafcutter Ant" }, sci: "Atta",
    fact: {
      tr: "Kestikleri yaprakları yemez; onlarla yer altında mantar yetiştirip onunla beslenir — tarım yapan ender böceklerden.",
      en: "It doesn't eat the leaves it cuts — it farms fungus on them underground, one of few farming insects."
    },
    role: { tr: "Besin döngüsünü hızlandırır, toprağı işler.", en: "Accelerates nutrient cycling and engineers the soil." }
  },
  {
    id: "tapir", layer: "floor", t: 0.81, x: 40, size: "lg", status: "VU",
    name: { tr: "Tapir", en: "Lowland Tapir" }, sci: "Tapirus terrestris",
    fact: {
      tr: "'Ormanın bahçıvanı' denir; yediği tohumları dışkısıyla kilometrelerce öteye taşır.",
      en: "Called 'the gardener of the forest' — it carries seeds for kilometers in its dung."
    },
    role: { tr: "Büyük tohum yayıcı; ormanın yenilenmesini sağlar.", en: "Megafaunal seed disperser that regenerates the forest." }
  },
  {
    id: "fly_agaric", layer: "floor", t: 0.845, x: 80, size: "md", status: "NE",
    name: { tr: "Sinek Mantarı", en: "Fly Agaric" }, sci: "Amanita muscaria",
    fact: {
      tr: "Ağaç kökleriyle ortak yaşar; ormanın altındaki 'mantar interneti'nin görünen ucudur.",
      en: "It partners with tree roots and is the visible tip of the forest's underground 'fungal internet'."
    },
    role: { tr: "Ayrıştırıcı ve mikoriza ortağı.", en: "Decomposer and mycorrhizal partner." }
  },

  /* --- TOPRAK ALTI --- */
  {
    id: "rhino_beetle", layer: "soil", t: 0.895, x: 30, size: "sm", status: "NE",
    name: { tr: "Gergedan Böceği", en: "Rhinoceros Beetle" }, sci: "Dynastinae",
    fact: {
      tr: "Kendi ağırlığının 850 katını kaldırabilir — orantısal olarak Dünya'nın en güçlü hayvanı.",
      en: "It can lift 850 times its own weight — proportionally the strongest animal on Earth."
    },
    role: { tr: "Çürüyen maddeyle beslenen ayrıştırıcı.", en: "Decomposer feeding on rotting matter." }
  },
  {
    id: "earthworm", layer: "soil", t: 0.925, x: 66, size: "md", status: "NE",
    name: { tr: "Toprak Solucanı", en: "Earthworm" }, sci: "Lumbricina",
    fact: {
      tr: "Bir hektarda milyonlarcası toprağı havalandırır ve her yıl tonlarca yaprağı verimli toprağa çevirir.",
      en: "Millions per hectare aerate the soil and turn tonnes of leaf litter into fertile earth each year."
    },
    role: { tr: "Toprağı yapan baş mimar ve ayrıştırıcı.", en: "Chief soil engineer and decomposer." }
  },
  {
    id: "glow_fungus", layer: "soil", t: 0.945, x: 20, size: "md", status: "NE",
    name: { tr: "Işıldayan Mantar", en: "Bioluminescent Fungus" }, sci: "Mycena",
    fact: {
      tr: "Geceleri yeşil ışık saçar; bu ışığın böcekleri çekip sporlarını yaydığı düşünülür.",
      en: "It glows green at night — thought to attract insects that spread its spores."
    },
    role: { tr: "Ayrıştırıcı; ölü odunu toprağa kazandırır.", en: "Decomposer that returns dead wood to the soil." }
  },
  {
    id: "myco_network", layer: "soil", t: 0.955, x: 56, size: "lg", status: "NE",
    name: { tr: "Mikoriza Ağı", en: "Mycorrhizal Network" }, sci: "Mycorrhiza",
    fact: {
      tr: "Mantar iplikleri ağaç köklerini bağlar; ağaçlar bu ağ üzerinden besin ve uyarı sinyalleri paylaşır — 'Wood Wide Web'.",
      en: "Fungal threads link tree roots so trees share nutrients and warning signals — the 'Wood Wide Web'."
    },
    role: { tr: "Ormanın gizli iletişim ve paylaşım ağı.", en: "The forest's hidden network of communication and sharing." }
  },

  /* ====== EK TÜRLER ====== */
  /* --- TEPE KATMANI --- */
  {
    id: "quetzal", layer: "emergent", t: 0.065, x: 30, size: "md", status: "NT",
    name: { tr: "Quetzal", en: "Resplendent Quetzal" }, sci: "Pharomachrus mocinno",
    fact: {
      tr: "Erkeğin parlak yeşil kuyruk tüyleri 1 metreyi aşar; Maya ve Aztekler için kutsal sayılırdı.",
      en: "The male's shimmering green tail streamers exceed 1 m; the Maya and Aztec held it sacred."
    },
    role: { tr: "Yaban avokadosu yiyerek tohumlarını yayar.", en: "Eats wild avocados and disperses their seeds." }
  },
  {
    id: "king_vulture", layer: "emergent", t: 0.115, x: 50, size: "md", status: "LC",
    name: { tr: "Kral Akbaba", en: "King Vulture" }, sci: "Sarcoramphus papa",
    fact: {
      tr: "Rengârenk başıyla akbabaların en gösterişlisidir; leşi bulmak için keskin koku duyusunu kullanır.",
      en: "The most colorful of vultures; it uses a keen sense of smell to locate carrion."
    },
    role: { tr: "Leş temizleyici — hastalıkların yayılmasını önler.", en: "Scavenger that helps stop disease from spreading." }
  },

  /* --- KANOPİ --- */
  {
    id: "hummingbird", layer: "canopy", t: 0.19, x: 32, size: "sm", status: "LC",
    name: { tr: "Mor Sinekkuşu", en: "Violet Sabrewing" }, sci: "Campylopterus hemileucurus",
    fact: {
      tr: "Saniyede 50'den fazla kanat çırpar ve geriye uçabilen tek kuştur; çiçek nektarıyla beslenir.",
      en: "It beats its wings over 50 times a second and is the only bird that can fly backwards, feeding on nectar."
    },
    role: { tr: "Çiçekleri tozlaştıran önemli bir aracı.", en: "A key flower pollinator." }
  },
  {
    id: "spider_monkey", layer: "canopy", t: 0.235, x: 78, size: "md", status: "EN",
    name: { tr: "Örümcek Maymun", en: "Spider Monkey" }, sci: "Ateles",
    fact: {
      tr: "Kuyruğu beşinci bir el gibidir; onunla dallara tutunup meyve bile toplayabilir.",
      en: "Its tail acts like a fifth hand, gripping branches and even picking fruit."
    },
    role: { tr: "Ormanın en etkili tohum yayıcılarından.", en: "One of the rainforest's most effective seed dispersers." }
  },
  {
    id: "orchid", layer: "canopy", t: 0.345, x: 80, size: "md", status: "NE",
    name: { tr: "Orkide", en: "Orchid" }, sci: "Orchidaceae",
    fact: {
      tr: "Çiçekli bitkilerin en büyük ailesidir; bazı türler yalnızca tek bir böcekle tozlaşacak şekilde evrilmiştir.",
      en: "The largest family of flowering plants; some species evolved to be pollinated by just one insect."
    },
    role: { tr: "Ağaçların üzerinde yaşar (epifit), tozlayıcılarıyla ortak evrilir.", en: "Lives on trees as an epiphyte and co-evolves with its pollinators." }
  },

  /* --- ARA KAT --- */
  {
    id: "glass_frog", layer: "understory", t: 0.43, x: 42, size: "sm", status: "NE",
    name: { tr: "Cam Kurbağası", en: "Glass Frog" }, sci: "Centrolenidae",
    fact: {
      tr: "Karın derisi saydamdır; alttan bakıldığında kalbi, karaciğeri ve bağırsakları görülebilir.",
      en: "Its belly skin is transparent — from below you can see its heart, liver and intestines."
    },
    role: { tr: "Böcek avcısı; temiz akarsuların göstergesi.", en: "Insect predator and indicator of clean streams." }
  },
  {
    id: "green_anaconda", layer: "understory", t: 0.535, x: 38, size: "lg", status: "LC",
    name: { tr: "Yeşil Anakonda", en: "Green Anaconda" }, sci: "Eunectes murinus",
    fact: {
      tr: "Dünyanın en ağır yılanıdır; 200 kg'ı aşabilir ve avını sıkarak boğar.",
      en: "The world's heaviest snake — it can exceed 200 kg and kills prey by constriction."
    },
    role: { tr: "Sucul ortamların tepe avcısı.", en: "Apex predator of the waterways." }
  },

  /* --- ORMAN TABANI --- */
  {
    id: "capybara", layer: "floor", t: 0.66, x: 26, size: "lg", status: "LC",
    name: { tr: "Kapibara", en: "Capybara" }, sci: "Hydrochoerus hydrochaeris",
    fact: {
      tr: "Dünyanın en büyük kemirgenidir; yarı sucul yaşar ve 5 dakikaya kadar su altında kalabilir.",
      en: "The world's largest rodent; semi-aquatic, it can stay underwater for up to 5 minutes."
    },
    role: { tr: "Otçul; birçok avcı için temel besin kaynağı.", en: "Herbivore and key prey for many predators." }
  },
  {
    id: "giant_anteater", layer: "floor", t: 0.705, x: 74, size: "lg", status: "VU",
    name: { tr: "Dev Karıncayiyen", en: "Giant Anteater" }, sci: "Myrmecophaga tridactyla",
    fact: {
      tr: "60 cm'lik yapışkan diliyle günde 30.000'e yakın karınca ve termit yiyebilir.",
      en: "With a 60 cm sticky tongue it can eat nearly 30,000 ants and termites a day."
    },
    role: { tr: "Karınca ve termit sayısını dengeler.", en: "Keeps ant and termite populations in balance." }
  },
  {
    id: "goliath_tarantula", layer: "floor", t: 0.75, x: 40, size: "md", status: "NE",
    name: { tr: "Goliat Örümceği", en: "Goliath Tarantula" }, sci: "Theraphosa apophysis",
    fact: {
      tr: "Dünyanın en geniş bacak açıklığına sahip örümceğidir — bir yemek tabağı kadar, ~30 cm.",
      en: "It has the largest leg span of any spider — about 30 cm, the size of a dinner plate."
    },
    role: { tr: "Avcı; böcek, kurbağa ve küçük omurgalılarla beslenir.", en: "Predator feeding on insects, frogs and small vertebrates." }
  },
  {
    id: "ocelot", layer: "floor", t: 0.83, x: 72, size: "md", status: "LC",
    name: { tr: "Oselot", en: "Ocelot" }, sci: "Leopardus pardalis",
    fact: {
      tr: "Gece avlanan benekli küçük bir kedidir; gece görüşü insanınkinden yaklaşık altı kat keskindir.",
      en: "A spotted, night-hunting cat whose night vision is about six times sharper than ours."
    },
    role: { tr: "Kemirgen ve küçük hayvan avcısı.", en: "Predator of rodents and small animals." }
  },

  /* --- TOPRAK ALTI --- */
  {
    id: "termite", layer: "soil", t: 0.91, x: 48, size: "sm", status: "NE",
    name: { tr: "Termit", en: "Termite" }, sci: "Isoptera",
    fact: {
      tr: "Bazı türler 8 metreyi bulan, kendi kendini havalandıran toprak yuvalar inşa eder.",
      en: "Some species build self-ventilating earth mounds up to 8 m tall."
    },
    role: { tr: "Ölü odunu ayrıştıran baş geri dönüşümcü.", en: "A master recycler that breaks down dead wood." }
  },
  {
    id: "millipede", layer: "soil", t: 0.965, x: 40, size: "sm", status: "NE",
    name: { tr: "Kırkayak", en: "Millipede" }, sci: "Diplopoda",
    fact: {
      tr: "Karaya çıkan ilk hayvanlardandır; bazı türlerin 700'den fazla bacağı vardır.",
      en: "Among the first animals to live on land; some species have over 700 legs."
    },
    role: { tr: "Yaprak çürüğünü ayrıştırır, toprağı zenginleştirir.", en: "Breaks down leaf litter and enriches the soil." }
  }
];
