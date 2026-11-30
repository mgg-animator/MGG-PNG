// ============================================================
//  VARIABLES GLOBALES
// ============================================================
let selectedVariant = null;
let currentMutant = null;
let currentBingoUrl = null;
let currentBingoData = null;

let mutantExists = {};
let mutantNames = {};
let mutantTypes = {};
let mutantSkinsMap = {};
let mutantVariantBonuses = {};
let mutantBasicStatus = {};
let mutantDefinitions = {};
let localisation = {};
let mutantAnimationInstance = null;


// Lista de botones (ejemplo)
const bingoButtons = [
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_starter.xml?v=2", icon: "../IMG/morphology_starter.png", name: "Iniciación" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_season_1.xml?v=2", icon: "../IMG/morphology_season_1.png", name: "Hibridación" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_season_2.xml?v=2", icon: "../IMG/morphology_season_2.png", name: "Investigación I" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_season_3.xml?v=2", icon: "../IMG/morphology_season_3.png", name: "Investigación II" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_season_4.xml?v=2", icon: "../IMG/morphology_season_4.png", name: "Investigación III" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_season_5.xml?v=2", icon: "../IMG/morphology_season_5.png", name: "Investigación IV" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_season_6.xml?v=2", icon: "../IMG/morphology_season_6.png", name: "Investigación V" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_season_7.xml?v=2", icon: "../IMG/morphology_season_7.png", name: "Investigación VI" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_season_8.xml?v=2", icon: "../IMG/morphology_season_8.png", name: "Investigación VII" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_season_9.xml?v=2", icon: "../IMG/morphology_season_9.png", name: "Investigación VIII" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_season_10.xml?v=2", icon: "../IMG/morphology_season_10.png", name: "Investigación IX" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_season_11.xml?v=2", icon: "../IMG/morphology_season_11.png", name: "Investigación X" },
  { enabled: false, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_season_12.xml?v=2", icon: "../IMG/morphology_season_12.png", name: "Investigación XI" },
  { enabled: false, url: "https://mgg-animator.github.io/MGG-PNG/DATA/BINGOS/morphology_season_13.xml?v=2", icon: "../IMG/morphology_season_13.png", name: "Investigación XII" },
  { enabled: false, url: "https://mgg-animator.github.io/MGG-PNG/DATA/BINGOS/morphology_season_14.xml?v=2", icon: "../IMG/morphology_season_14.png", name: "Investigación XIII" },
  { enabled: false, url: "https://mgg-animator.github.io/MGG-PNG/DATA/BINGOS/morphology_season_15.xml?v=2", icon: "../IMG/morphology_season_15.png", name: "Investigación XIV" },
  { enabled: false, url: "https://mgg-animator.github.io/MGG-PNG/DATA/BINGOS/morphology_season_99.xml?v=2", icon: "../IMG/morphology_season_99.png", name: "Investigación Indefinida" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_reactor_1.xml?v=2", icon: "../IMG/morphology_reactor_1.png", name: "Reactor I" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_legendary.xml?v=2", icon: "../IMG/morphology_legendary.png", name: "Legendarios" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_zodiac.xml?v=2", icon: "../IMG/morphology_zodiac.png", name: "Zodiaco" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_zodiac_silver.xml?v=2", icon: "../IMG/morphology_zodiac_silver.png", name: "Zodiaco Plata" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_event_xmas2015.xml?v=2", icon: "../IMG/bingo_event.png", name: "Eventos" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_amazons.xml?v=2", icon: "../IMG/bingo_amazons.png", name: "Amazonas Plata" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_season_1_bronze.xml?v=2", icon: "../IMG/bingo_bronze.png", name: "Hibridación Bronce" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_season_1_silver.xml?v=2", icon: "../IMG/bingo_silver.png", name: "Hibridación Plata" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_season_1_gold.xml?v=2", icon: "../IMG/bingo_gold.png", name: "Hibridación Oro" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_season_1_platinum.xml?v=2", icon: "../IMG/bingo_platinum.png", name: "Hibridación Platino" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_starter_platinum.xml?v=2", icon: "../IMG/morphology_starter_platinum.png", name: "Iniciación Platino" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_season_1_rumble.xml?v=2", icon: "../IMG/morphology_rumble.png", name: "Pelea" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_heroic.xml?v=2", icon: "../IMG/morphology_heroic.png", name: "Heroicos" },
  { enabled: false, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_xmas2016.xml?v=2", icon: "../IMG/morphology_winter.png", name: "Invierno" },
  { enabled: false, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_xmas2017.xml?v=2", icon: "../IMG/morphology_winter.png", name: "Invierno" },
  { enabled: false, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_xmas2018.xml?v=2", icon: "../IMG/morphology_winter.png", name: "Invierno" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_event_2019.xml?v=2", icon: "../IMG/morphology_event_2019.png", name: "2019 Eventos" },
  { enabled: false, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_xmas2019.xml?v=2", icon: "../IMG/morphology_winter.png", name: "Invierno" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_event_2020.xml?v=2", icon: "../IMG/morphology_event_2019.png", name: "2020 Eventos" },
  { enabled: false, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_xmas2020.xml?v=2", icon: "../IMG/morphology_winter.png", name: "Invierno" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_event_2021.xml?v=2", icon: "../IMG/morphology_event_2019.png", name: "2021 Eventos" },
  { enabled: false, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_anniversary21.xml?v=2", icon: "../IMG/morphology_event_2019.png", name: "8° Aniversario" },
  { enabled: false, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_xmas2021.xml?v=2", icon: "../IMG/morphology_winter.png", name: "Invierno" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_event_2022.xml?v=2", icon: "../IMG/morphology_event_2019.png", name: "2022 Eventos" },
  { enabled: false, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_xmas2022.xml?v=2", icon: "../IMG/morphology_winter.png", name: "Invierno" },
  { enabled: false, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_event_2023.xml?v=2", icon: "../IMG/morphology_event_2019.png", name: "2023 Eventos" },
  { enabled: false, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_10years.xml?v=2", icon: "../IMG/morphology_10years.png", name: "Realidades Cruzadas" },
  { enabled: false, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_xmas2023.xml?v=2", icon: "../IMG/morphology_winter.png", name: "Invierno" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_event_2024.xml?v=2", icon: "../IMG/morphology_event_2019.png", name: "2024 Eventos" },
  { enabled: false, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_anniversary24.xml?v=2", icon: "../IMG/morphology_conspiracy.png", name: "11° Aniversario" },
  { enabled: false, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_xmas2024.xml?v=2", icon: "../IMG/morphology_winter.png", name: "Invierno 2024" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_2025_skins.xml?v=2", icon: "../IMG/morphology_2025_skins.png", name: "Skins 2025" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_2025_mutants.xml?v=2", icon: "../IMG/morphology_2025_mutants.png", name: "Mutantes 2025" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_2025_events.xml?v=2", icon: "../IMG/morphology_2025_events.png", name: "2025 Eventos" },
  { enabled: false, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_anniversary25.xml?v=2", icon: "../IMG/morphology_10years.png", name: "12° Aniversario" },
  { enabled: false, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_xmas2025.xml?v=2", icon: "../IMG/morphology_winter.png", name: "Invierno 2025" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_2026_skins.xml?v=2", icon: "../IMG/morphology_2026_skins.png", name: "Skins 2026" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_2026_mutants.xml?v=2", icon: "../IMG/morphology_2026_mutants.png", name: "Mutantes 2026" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_2026_events.xml?v=2", icon: "../IMG/morphology_2026_events.png", name: "Eventos 2026" },
  { enabled: false, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_anniversary26.xml?v=2", icon: "../IMG/morpho_hexcity.png", name: "13° Aniversario" },
  { enabled: false, url: "https://mgg-animator.github.io/MGG-PNG/DATA/BINGOS/morphology_monogene_1.xml?v=2", icon: "../IMG/morphology_monogen.png", name: "Monogen 1" },
  { enabled: false, url: "https://mgg-animator.github.io/MGG-PNG/DATA/BINGOS/morphology_monogene_2.xml?v=2", icon: "../IMG/morphology_monogen.png", name: "Monogen 2" },
];

function renderBingoButtons() {
  const container = document.getElementById('bingo-buttons');
  container.innerHTML = '';

  bingoButtons.forEach(btn => {
    const a = document.createElement('a');
    a.className = 'bingo-selector';
    a.dataset.url = btn.url;
    const enabled = btn.enabled !== false; // por defecto true
    a.dataset.enabled = enabled ? 'true' : 'false';

    const bgImg = enabled ? '../IMG/icon_type_tab.png' : '../IMG/icon_type_tab_disabled.png';
    a.innerHTML = `
      <div class="bingo-icon">
        <img class="b-background" src="${bgImg}">
        <img class="b-icon" src="${btn.icon}">
      </div>
    `;
    container.appendChild(a);
  });
}

// ============================================================
//  UTILIDADES
// ============================================================
function checkImage(src) {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = src;
  });
}

function getGenesFromCode(code) {
  const dna = mutantDefinitions[code]?.dna;
  if (dna) {
    const genes = (dna.match(/[a-f]/gi) || []).map(gene => gene.toLowerCase());
    if (genes.length === 1) return { gen1: 'none', gen2: genes[0] };
    if (genes.length >= 2) return { gen1: genes[0], gen2: genes[1] };
  }

  const match = code.match(/^([A-Z]{1,2})_/);
  if (!match) return { gen1: 'none', gen2: 'none' };
  const genes = match[1].toLowerCase();
  if (genes.length === 1) {
    return { gen1: 'none', gen2: genes };
  } else {
    return { gen1: genes[0], gen2: genes[1] };
  }
}

function formatRewardAmount(amount) {
  if (!amount && amount !== 0) return ' ';
  const num = Number(amount);
  if (num === 1) return '­';
  const numStr = amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return 'x' + numStr;
}

// ============================================================
//  OBTENER URL DE SKIN (para mutantes y recompensas)
// ============================================================
function getSkinImageUrl(skin) {
  if (!skin) return '';
  const lowerSkin = skin.toLowerCase();
  if (['bronze', 'silver', 'gold', 'platinum'].includes(lowerSkin)) {
    return `https://s-ak.kobojo.com/mutants/assets/thumbnails/star_${lowerSkin}.png`;
  } else {
    return `https://s-ak.kobojo.com/mutants/assets/gachacontent/icon_${lowerSkin}.png`;
  }
}

// ============================================================
//  PRECARGA DE LOCALISATION
// ============================================================
async function preloadAllMutants() {
  console.log("Precargando localisation...");
  const res = await fetch(`https://s-beta.kobojo.com/mutants/gameconfig/localisation_es.txt?nocache=${Date.now()}`);
  if (!res.ok) throw new Error(`No se pudo cargar la localización: HTTP ${res.status}`);
  const text = await res.text();
  const lines = text.split("\n");

  lines.forEach(line => {
    const separator = line.indexOf(";");
    if (separator < 0) return;
    const cleanKey = line.slice(0, separator).trim().toLowerCase();
    const value = line.slice(separator + 1).trim();
    if (!cleanKey || !value) return;
    localisation[cleanKey] = value;
    if (!/^specimen_[a-z]{1,2}_\d{1,2}$/i.test(cleanKey)) return;
    const code = cleanKey.replace("specimen_", "").toUpperCase();
    mutantExists[code] = true;
    mutantNames[code] = value;
  });

  console.log(`Precarga completada. ${Object.values(mutantExists).filter(v => v).length} mutantes encontrados.`);
}

// ============================================================
//  CARGA DE TIPOS
// ============================================================
let gameDefsLoaded = false;
let gameDefsDoc = null;

async function loadGameDefinitions(codes) {
  if (!codes.length) return;
  if (!gameDefsLoaded) {
    const res = await fetch("https://s-beta.kobojo.com/mutants/gameconfig/gamedefinitions.xml");
    if (!res.ok) throw new Error(`No se pudieron cargar las definiciones: HTTP ${res.status}`);
    const text = await res.text();
    gameDefsDoc = new DOMParser().parseFromString(text, "text/xml");
    if (gameDefsDoc.querySelector("parsererror")) {
      throw new Error("No se pudieron interpretar las definiciones de juego.");
    }
    gameDefsLoaded = true;
  }

  codes.forEach(code => {
    if (!mutantExists[code]) {
      mutantTypes[code] = "normal";
      return;
    }
    const entity = [...gameDefsDoc.querySelectorAll("EntityDescriptor")]
      .find(item => item.getAttribute("id") === `Specimen_${code}`);
    if (!entity) {
      mutantTypes[code] = "normal";
      return;
    }
    const tags = {};
    entity.querySelectorAll("Tag").forEach(tag => {
      const key = tag.getAttribute("key");
      if (key) tags[key] = tag.getAttribute("value") || "";
    });
    const unlockAttack = {};
    (tags.unlockAttack || "").split(";").forEach(section => {
      const [attack, level, gene] = section.split(":").map(value => value.trim());
      if (attack) {
        unlockAttack[attack] = {
          level: Number(level) || 0,
          gene: gene || "neutre"
        };
      }
    });
    const abilities = {};
    (tags.abilities || "").split(";").forEach(section => {
      const [slot, ...abilityParts] = section.split(":");
      if (slot) abilities[slot.trim()] = abilityParts.join(":").trim();
    });

    mutantDefinitions[code] = {
      dna: tags.dna || "",
      speed: Number(tags.spX100) ? 1000 / Number(tags.spX100) : 0,
      life: Number(tags.lifePoint) || 0,
      atk1: parseGameAttack(tags.atk1),
      atk1p: parseGameAttack(tags.atk1p),
      atk2: parseGameAttack(tags.atk2),
      atk2p: parseGameAttack(tags.atk2p),
      ability1: Number(tags.abilityPct1) || 0,
      ability2: Number(tags.abilityPct2) || 0,
      abilities,
      unlockAttack,
      orbSlots: parseOrbSlots(tags.orbSlots),
      bank: Number(tags.bank) || 0,
      type: tags.type || "normal"
    };
    mutantTypes[code] = (tags.type || "normal").toLowerCase();
  });
}

function parseGameAttack(value = "") {
  const [rawValue, ...modifiers] = value.split(":");
  return {
    value: Number(rawValue) || 0,
    aoe: modifiers.some(modifier => modifier.trim().toUpperCase() === "AOE")
  };
}

function parseOrbSlots(value = "") {
  return value.split(";")
    .map(slot => slot.split(":")[0].trim().toLowerCase())
    .filter(slot => slot === "n" || slot === "s");
}

function getVariantBonuses(code, variant) {
  if (!variant) return { skinMultiplier: 1, lifeMultiplier: 1, stars: 0 };
  if (variant.type === "base") {
    const starMultiplier = getStarMultiplier(variant.value);
    return { skinMultiplier: 1, lifeMultiplier: starMultiplier, stars: variant.value };
  }
  if (variant.type !== "skin") return { skinMultiplier: 1, lifeMultiplier: 1, stars: 0 };

  const bonus = mutantVariantBonuses[code]?.[variant.value.toLowerCase()];
  if (!bonus) return { skinMultiplier: 1, lifeMultiplier: 1, stars: 0 };
  const starBonus = getStarMultiplier(bonus.stars) - 1;
  return {
    skinMultiplier: 1 + bonus.bonus / 100,
    lifeMultiplier: 1 - bonus.bonus / 100 + starBonus,
    stars: bonus.stars
  };
}

function getStarMultiplier(stars) {
  return [1, 1.1, 1.3, 1.75, 2][stars] || 1;
}

function getStarName(stars) {
  return ["", "bronze", "silver", "gold", "platinum"][stars] || "";
}

function getFinalAttackValue(baseValue, bonuses) {
  const levelAdjustedValue = applyLevelMultiplier(baseValue);
  const skinAdjustedValue = levelAdjustedValue * bonuses.skinMultiplier;
  const starIncrement = Math.round(skinAdjustedValue * (getStarMultiplier(bonuses.stars) - 1));
  return Math.trunc(skinAdjustedValue + starIncrement);
}

function getCurrentLevel() {
  const level = Number(document.querySelector(".level-text")?.dataset.level);
  return Number.isSafeInteger(level) && level >= 1 ? level : 1;
}

function applyLevelMultiplier(value, level = getCurrentLevel()) {
  return value * (1 + 0.1 * (level - 1));
}

function setAttackValueDisplay(element, baseValue, bonuses) {
  const levelAdjustedValue = applyLevelMultiplier(baseValue);
  const skinAdjustedValue = levelAdjustedValue * bonuses.skinMultiplier;
  const starIncrement = Math.round(skinAdjustedValue * (getStarMultiplier(bonuses.stars) - 1));
  element.replaceChildren(document.createTextNode(String(Math.trunc(skinAdjustedValue))));
  if (!bonuses.stars || !starIncrement) return;

  const badge = document.createElement("span");
  const star = getStarName(bonuses.stars);
  badge.className = `attack-star-icon ${star}`;
  badge.setAttribute("aria-label", star);
  badge.title = star;

  element.append(
    document.createTextNode(` (+${starIncrement} `),
    badge,
    document.createTextNode(")")
  );
}

function setAbilityValueDisplay(element, attackValue, abilityPercent, bonuses) {
  const finalAttackValue = getFinalAttackValue(attackValue, bonuses);
  const finalAbilityValue = Math.trunc(finalAttackValue * Math.abs(abilityPercent) / 100);
  element.textContent = String(finalAbilityValue);
}

// ============================================================
//  CARGA DE SKINS
// ============================================================
const specialSkins = [
  { specimen: "FE_13", skins: "seasons", basic: false },
  { specimen: "AF_10", skins: "purgatory", basic: true },
  { specimen: "DD_05", skins: "spring", basic: true },
  { specimen: "EE_01", skins: "boss", basic: true },
  { specimen: "DC_01", skins: "boss", basic: true },
  { specimen: "BA_01", skins: "boss", basic: true },
  { specimen: "E_01", skins: "boss", basic: true },
  { specimen: "DF_01", skins: "boss", basic: true },
  { specimen: "CF_01", skins: "girl", basic: true },
  { specimen: "DC_03", skins: "gothic", basic: false },
  { specimen: "AD_01", skins: "steampunk", basic: true },
  { specimen: "EF_02", skins: "heroes", basic: false },
  { specimen: "FD_03", skins: "japan", basic: false },
  { specimen: "BF_04", skins: "starwars", basic: false },
  { specimen: "AB_05", skins: "gachaboss", basic: false },
  { specimen: "CE_05", skins: "villains", basic: false },
  { specimen: "EC_06", skins: "olympians", basic: false },
  { specimen: "FA_06", skins: "movies", basic: false },
  { specimen: "EB_06", skins: "elements", basic: false },
  { specimen: "BD_07", skins: "soldiers", basic: false },
  { specimen: "AC_07", skins: "lucha", basic: false },
  { specimen: "FC_09", skins: "fantasy", basic: false },
  { specimen: "DA_09", skins: "music", basic: false },
  { specimen: "BF_10", skins: "western", basic: false },
  { specimen: "CA_11", skins: "beach", basic: false },
  { specimen: "DF_12", skins: "vegetal", basic: false },
  { specimen: "CA_14", skins: "olympics", basic: false },
  { specimen: "CC_14", skins: "chess", basic: false },
  { specimen: "CA_14", skins: "olympics", basic: false },
  { specimen: "EF_15", skins: "gemstones", basic: false }
];

async function loadGachaTags() {
  console.log("Cargando skins desde gacha.xml...");
  const res = await fetch(`https://s-beta.kobojo.com/mutants/gameconfig/gacha.xml?nocache=${Date.now()}`);
  const text = await res.text();
  const xml = new DOMParser().parseFromString(text, "text/xml");
  const gachas = [...xml.querySelectorAll("Gacha")];

  gachas.forEach(gacha => {
    const tag = gacha.getAttribute("id");
    if (!tag) return;

    const basicSpecimens = new Set(gacha.querySelectorAll("BasicElements GachaSpecimen"));
    const specimens = [...gacha.querySelectorAll("GachaSpecimen")];
    specimens.forEach(spec => {
      const raw = spec.getAttribute("specimen");
      if (!raw) return;
      let code = raw.replace("Specimen_", "").trim().toUpperCase();
      const starsValue = spec.getAttribute("stars");
      const bonusValue = spec.getAttribute("bonus");
      const stars = Number(starsValue);
      const bonus = Number(bonusValue);
      if (!mutantVariantBonuses[code]) mutantVariantBonuses[code] = {};
      mutantVariantBonuses[code][tag.toLowerCase()] = {
        stars: Number.isFinite(stars) ? stars : 0,
        bonus: Number.isFinite(bonus) ? bonus : 0,
        skinnedStarHack: gacha.getAttribute("skinnnedStarHack")?.toLowerCase() !== "false"
      };
      if (!basicSpecimens.has(spec) || tag.startsWith("seasons") || tag === "CompletionReward") return;
      if (!mutantSkinsMap[code]) mutantSkinsMap[code] = [];
      if (!mutantSkinsMap[code].includes(tag)) {
        mutantSkinsMap[code].push(tag);
      }
    });
  });

  // Skins especiales (array)
  specialSkins.forEach(item => {
    const code = item.specimen.toUpperCase();
    const skinsList = item.skins.split(',').map(s => s.trim());
    if (!mutantSkinsMap[code]) mutantSkinsMap[code] = [];
    skinsList.forEach(skin => {
      if (!mutantSkinsMap[code].includes(skin)) {
        mutantSkinsMap[code].push(skin);
      }
    });
    // Guardar estado basic
    mutantBasicStatus[code] = item.basic !== false; // por defecto true
  });

  // Después de procesar specialSkins y antes de console.log
mutantSpecialSkinsOrder = {};
specialSkins.forEach(item => {
  const code = item.specimen.toUpperCase();
  const skinsList = item.skins.split(',').map(s => s.trim());
  mutantSpecialSkinsOrder[code] = skinsList;
});

  console.log("Skins cargadas por código:", mutantSkinsMap);
  console.log("Basic status:", mutantBasicStatus);
}

// ============================================================
//  CONSTRUCCIÓN DE ICONO DE RECOMPENSA (definitiva)
// ============================================================
function buildRewardIcon(reward, iconClass) {
  // iconClass: "rv-icon", "rh-icon", "r-icon"
  if (!reward) {
    return `<img class="${iconClass}" src="" style="display:none;">`;
  }

  const type = reward.type;
  const id = (reward.id || '').trim();
  const skin = reward.skin || null;

  // Caso 1: Softcurrency
  if (type === "softcurrency") {
    const url = "https://s-ak.kobojo.com/mutants/assets/thumbnails/sc1000.png";
    return `<img class="${iconClass}" src="${url}" onerror="this.style.display='none'">`;
  }

  // Caso 2: Hardcurrency
  if (type === "hardcurrency") {
    const url = "https://s-ak.kobojo.com/mutants/assets/thumbnails/hardcurrency.png";
    return `<img class="${iconClass}" src="${url}" onerror="this.style.display='none'">`;
  }

  // Caso 3: Entity
  if (type === "entity") {
    const isSpecimen = id.toLowerCase().startsWith("specimen_");
    const actualClass = isSpecimen ? iconClass.replace('-icon', '-larva') : iconClass;

    if (isSpecimen) {
      const code = id.replace(/^Specimen_/i, "").toLowerCase();
      const larvaUrl = `https://s-ak.kobojo.com/mutants/assets/larvas/larva_${code}.png`;

      if (skin) {
        // Skin: usamos la función auxiliar
        const skinUrl = getSkinImageUrl(skin);
        const skinClass = actualClass + '-skin';
        return `
          <img class="${actualClass}" src="${larvaUrl}" onerror="this.style.display='none'">
          <img class="${skinClass}" src="${skinUrl}" onerror="this.style.display='none'">
        `;
      } else {
        return `<img class="${actualClass}" src="${larvaUrl}" onerror="this.src='https://s-ak.kobojo.com/mutants/assets/thumbnails/specimen_default.png'">`;
      }
    } else {
      // Otras entidades (items) usan thumbnail
      const url = `https://s-ak.kobojo.com/mutants/assets/thumbnails/${id.toLowerCase()}.png`;
      return `<img class="${actualClass}" src="${url}" onerror="this.style.display='none'">`;
    }
  }

  // Caso por defecto
  if (id) {
    const url = `https://s-ak.kobojo.com/mutants/assets/thumbnails/${id.toLowerCase()}.png`;
    return `<img class="${iconClass}" src="${url}" onerror="this.style.display='none'">`;
  } else {
    return `<img class="${iconClass}" src="" style="display:none;">`;
  }
}

// ============================================================
//  CONSTRUCCIÓN DE LA CUADRÍCULA DESDE XML
// ============================================================
function buildGrid(data) {
  const container = document.getElementById("bingo");
  container.innerHTML = "";

  const { colIcons, lineIcons, matrix, colRewards, lineRewards, specialReward } = data;
  const numCols = matrix[0] ? matrix[0].length : 0;
  const numRows = matrix.length;

  if (numRows === 0 || numCols === 0) {
    console.warn("Matriz vacía.");
    return;
  }

// Primera columna (encabezados de fila)
  const firstCol = document.createElement("div");
  firstCol.className = "no-column";
  for (let r = 0; r < numRows; r++) {
    const geneh = document.createElement("a");
    geneh.className = "geneh";
    // Si no hay icono definido o está vacío, usar gene_none.png (local)
    let iconPath = (lineIcons && lineIcons[r] && lineIcons[r].trim() !== '') 
      ? lineIcons[r] 
      : "../IMG/gene_none.png";
    // Determinar src del icono: si empieza con "icon-morpho/" es de assets, sino es local
    let iconSrc;
    if (iconPath.startsWith('icon-morpho/')) {
      iconSrc = `https://s-ak.kobojo.com/mutants/assets/${iconPath}`;
    } else {
      iconSrc = iconPath; // local, ej: ../IMG/gene_none.png
    }
    geneh.innerHTML = `
      <div class="geneh-icon">
        <img class="gh-background" src="https://s-ak.kobojo.com/mutants/assets/mobile/hud/m_m_m/morphology/bg_gene.png">
        <img class="gh-icon" src="${iconSrc}">
      </div>
    `;
    firstCol.appendChild(geneh);
  }
  container.appendChild(firstCol);

  // Columnas de mutantes
  for (let c = 0; c < numCols; c++) {
    const colDiv = document.createElement("div");
    colDiv.className = "column";

    // Encabezado de columna
    const gene = document.createElement("a");
    gene.className = "gene";
    let iconPath = (colIcons && colIcons[c] && colIcons[c].trim() !== '') 
      ? colIcons[c] 
      : "../IMG/gene_none.png";
    let iconSrc;
    if (iconPath.startsWith('icon-morpho/')) {
      iconSrc = `https://s-ak.kobojo.com/mutants/assets/${iconPath}`;
    } else {
      iconSrc = iconPath;
    }
    gene.innerHTML = `
      <div class="gene-icon">
        <img class="g-background" src="https://s-ak.kobojo.com/mutants/assets/mobile/hud/m_m_m/morphology/bg_gene_v.png">
        <img class="g-gen" src="${iconSrc}">
      </div>
    `;
    colDiv.appendChild(gene);

    // Mutantes
    for (let r = 0; r < numRows; r++) {
      const cell = matrix[r] && matrix[r][c];
      if (!cell) continue;
      const { specimenId, skin, variantType, variantValue } = cell;
      const code = specimenId.toUpperCase();

      const selector = document.createElement("a");
      selector.className = "selector";
      selector.dataset.code = code;
      if (skin) selector.dataset.skin = skin;
      if (variantType === 'base') {
        selector.dataset.variantType = 'base';
        selector.dataset.variantValue = variantValue;
      }

      // URL de miniatura (con estrella si corresponde)
      let thumbUrl = `https://s-ak.kobojo.com/mutants/assets/thumbnails/specimen_${code.toLowerCase()}.png`;
      if (skin) {
        thumbUrl = `https://s-ak.kobojo.com/mutants/assets/thumbnails/specimen_${code.toLowerCase()}_${skin.toLowerCase()}.png`;
      } else if (variantType === 'base') {
        const starNames = ['bronze', 'silver', 'gold', 'platinum'];
        const starName = starNames[variantValue - 1];
        if (starName) {
          thumbUrl = `https://s-ak.kobojo.com/mutants/assets/thumbnails/specimen_${code.toLowerCase()}_${starName}.png`;
        }
      }

      // Overlay de skin o estrella
      let skinImgHTML = '';
      if (skin) {
        const skinUrl = getSkinImageUrl(skin);
        skinImgHTML = `<img class="m-skin" src="${skinUrl}" onerror="this.style.display='none'">`;
      } else if (variantType === 'base') {
        const starNames = ['bronze', 'silver', 'gold', 'platinum'];
        const starName = starNames[variantValue - 1];
        if (starName) {
          const starUrl = getSkinImageUrl(starName);
          skinImgHTML = `<img class="m-skin" src="${starUrl}" onerror="this.style.display='none'">`;
        }
      }

      // Genes
      const { gen1, gen2 } = getGenesFromCode(code);

      selector.innerHTML = `
        <div class="mutant-icon">
          <img class="m-background" src="https://s-ak.kobojo.com/mutants/assets/mobile/hud/mutopedia/slot_background_on.png">
          <img class="m-icon" src="${thumbUrl}" onerror="this.src='https://s-ak.kobojo.com/mutants/assets/thumbnails/specimen_default.png'">
          ${skinImgHTML}
          <img class="m-gen1" src="../IMG/gene_${gen1}.png">
          <img class="m-gen2" src="../IMG/gene_${gen2}.png">
        </div>
      `;

      checkImage(thumbUrl).then(imageExists => {
        if (!imageExists) {
          selector.classList.add("disabled");
          selector.title = "Mutante no disponible";
        }
      });

      // Deshabilitar si no existe
      if (!mutantExists[code]) {
        selector.classList.add('disabled');
        selector.style.cursor = 'default';
        selector.title = 'Mutante no disponible';
      } else {
        selector.addEventListener("click", (e) => {
          e.preventDefault();
          selectMutant(selector);
        });
      }

      colDiv.appendChild(selector);
    }

    // Recompensa vertical
    const rewardV = colRewards && colRewards[c] ? colRewards[c] : null;
    const rewardv = document.createElement("a");
    rewardv.className = "rewardv";
    rewardv.dataset.col = c;
    // Si no hay recompensa, texto "nada" y sin icono
    const vAmount = rewardV ? formatRewardAmount(rewardV.amount) : '­';
    const vIconHTML = rewardV ? buildRewardIcon(rewardV, "rv-icon") : `<img class="rv-icon" src="" style="display:none;">`;
    rewardv.innerHTML = `
      <div class="rewardv-icon">
        <img class="rv-background" src="https://s-ak.kobojo.com/mutants/assets/mobile/hud/m_m_m/morphology/bg_reward_v.png">
        ${vIconHTML}
        <span class="text rv-text">${vAmount}</span>
      </div>
    `;
    colDiv.appendChild(rewardv);

    container.appendChild(colDiv);
  }

  // Última columna (recompensas horizontales y especial)
  const lastCol = document.createElement("div");
  lastCol.className = "no-column";

  for (let r = 0; r < numRows; r++) {
    const reward = lineRewards && lineRewards[r] ? lineRewards[r] : null;
    const rewardh = document.createElement("a");
    rewardh.className = "rewardh";
    rewardh.dataset.row = r;
    const hAmount = reward ? formatRewardAmount(reward.amount) : '­';
    const hIconHTML = reward ? buildRewardIcon(reward, "rh-icon") : `<img class="rh-icon" src="" style="display:none;">`;
    rewardh.innerHTML = `
      <div class="rewardh-icon">
        <img class="rh-background" src="https://s-ak.kobojo.com/mutants/assets/mobile/hud/m_m_m/morphology/bg_reward.png">
        ${hIconHTML}
        <span class="text rh-text">${hAmount}</span>
      </div>
    `;
    lastCol.appendChild(rewardh);
  }

  // Recompensa especial
  const special = document.createElement("a");
  special.className = "reward";
  const spAmount = specialReward ? formatRewardAmount(specialReward.amount) : '­';
  const spIconHTML = specialReward ? buildRewardIcon(specialReward, "r-icon") : `<img class="r-icon" src="" style="display:none;">`;
  special.innerHTML = `
    <div class="reward-icon">
      <img class="r-background" src="https://s-ak.kobojo.com/mutants/assets/mobile/hud/m_m_m/morphology/bg_reward_final.png">
      ${spIconHTML}
      <span class="text r-text">${spAmount}</span>
    </div>
  `;
  lastCol.appendChild(special);

  container.appendChild(lastCol);
}

function selectMutant(selector) {
  if (selector.classList.contains("disabled")) return;
  removeGlowFromAll();
  addGlowToSelector(selector);

  const code = selector.dataset.code;
  const skin = selector.dataset.skin || null;
  const variantType = selector.dataset.variantType || null;
  const variantValue = selector.dataset.variantValue ? parseInt(selector.dataset.variantValue) : null;
  if (code) loadProfile(code, skin, variantType, variantValue);
}

// ============================================================
//  SELECCIÓN DE BINGO
// ============================================================
async function selectBingo(bingoUrl, force = false) {
  if (!force && bingoUrl === currentBingoUrl) return;
  currentBingoUrl = bingoUrl;

  console.log("Cargando bingo desde:", bingoUrl);
  const response = await fetch(bingoUrl);
  const xmlText = await response.text();
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlText, "text/xml");

  // Headers
  const colNodes = [...xmlDoc.querySelectorAll("headers cols col")];
  const lineNodes = [...xmlDoc.querySelectorAll("headers lines line")];
  const colIcons = colNodes.map(col => col.getAttribute("icon"));
  const lineIcons = lineNodes.map(line => line.getAttribute("icon"));

  // Matriz
  const lineElements = [...xmlDoc.querySelectorAll(":root > line")];
  const matrix = lineElements.map(line => {
    const cols = [...line.querySelectorAll("col")];
    return cols.map(col => {
      const specimenId = col.getAttribute("specimenId").replace(/^Specimen_/i, "").toUpperCase();
      const skinValue = col.getAttribute("skin") || "_any";
      let skin = null;
      let variantType = null;
      let variantValue = null;

      if (skinValue !== "_any") {
        const lowerSkin = skinValue.toLowerCase();
        if (['bronze', 'silver', 'gold', 'platinum'].includes(lowerSkin)) {
          variantType = 'base';
          variantValue = ['bronze', 'silver', 'gold', 'platinum'].indexOf(lowerSkin) + 1; // 1-4
        } else {
          skin = skinValue;
        }
      }
      return { specimenId, skin, variantType, variantValue };
    });
  });

  // Recompensas (con tags)
  const rewardsSection = xmlDoc.querySelector("rewards");
  let colRewards = [];
  let lineRewards = [];
  let specialReward = null;
  if (rewardsSection) {
    colRewards = [...rewardsSection.querySelectorAll("col")].map(col => {
      const reward = {
        rewardId: col.getAttribute("rewardId"),
        amount: col.getAttribute("amount"),
        type: col.getAttribute("type"),
        id: col.getAttribute("id")
      };
      const tags = [...col.querySelectorAll("Tag")];
      tags.forEach(tag => {
        const key = tag.getAttribute("key");
        const value = tag.getAttribute("value");
        if (key && value) reward[key] = value;
      });
      return reward;
    });
    lineRewards = [...rewardsSection.querySelectorAll("line")].map(line => {
      const reward = {
        rewardId: line.getAttribute("rewardId"),
        amount: line.getAttribute("amount"),
        type: line.getAttribute("type"),
        id: line.getAttribute("id")
      };
      const tags = [...line.querySelectorAll("Tag")];
      tags.forEach(tag => {
        const key = tag.getAttribute("key");
        const value = tag.getAttribute("value");
        if (key && value) reward[key] = value;
      });
      return reward;
    });
    const specialNode = rewardsSection.querySelector("special");
    if (specialNode) {
      specialReward = {
        rewardId: specialNode.getAttribute("rewardId"),
        amount: specialNode.getAttribute("amount"),
        type: specialNode.getAttribute("type"),
        id: specialNode.getAttribute("id")
      };
      const tags = [...specialNode.querySelectorAll("Tag")];
      tags.forEach(tag => {
        const key = tag.getAttribute("key");
        const value = tag.getAttribute("value");
        if (key && value) specialReward[key] = value;
      });
    }
  }

  currentBingoData = { colIcons, lineIcons, matrix, colRewards, lineRewards, specialReward };

  // Cargar tipos de los mutantes que aparecen
  const codes = matrix.flat().map(cell => cell.specimenId);
  await loadGameDefinitions(codes);

  buildGrid(currentBingoData);

  // Restaurar glow si el mutante actual existe en la nueva parrilla
if (currentMutant) {
  const selector = document.querySelector(`#bingo .selector[data-code="${currentMutant}"]`);
  if (selector) {
    removeGlowFromAll();
    addGlowToSelector(selector);
  } else {
    removeGlowFromAll();
  }
}

  // Actualizar fondos de los botones
  document.querySelectorAll('#bingo-buttons .bingo-selector').forEach(btn => {
    const bg = btn.querySelector('.b-background');
    const url = btn.dataset.url;
    const enabled = btn.dataset.enabled === 'true';

    if (url === bingoUrl) {
      bg.src = '../IMG/mutopedia/icon_type_tab_select.png';
    } else {
      bg.src = enabled ? '../IMG/mutopedia/icon_type_tab.png' : '../IMG/mutopedia/icon_type_tab_disabled.png';
    }
  });

  // Actualizar título
  const btnData = bingoButtons.find(b => b.url === bingoUrl);
  const titleSpan = document.querySelector('.text-title');
  if (titleSpan && btnData) {
    titleSpan.textContent = btnData.name;
  } else if (titleSpan) {
    titleSpan.textContent = 'Bingo';
  }

  // Ya no se llama a initProfileEmpty()
  console.log("Bingo cargado y renderizado.");
}

// ============================================================
//  PERFIL DEL MUTANTE (con PNG/PNG HD)
// ============================================================
async function loadProfile(code, skin = null, variantType = null, variantValue = null) {
  if (!mutantExists[code]) {
    console.warn("Mutante no existe:", code);
    return;
  }
  await loadGameDefinitions([code]);
  const definition = mutantDefinitions[code];
  if (!definition) {
    throw new Error(`No se encontraron estadísticas para el mutante ${code}.`);
  }
  currentMutant = code;

  const { gen1, gen2 } = getGenesFromCode(code);
  const genImgs = document.querySelectorAll(".profil-genes .profil-gen");
  genImgs[0].src = `../IMG/gene_${gen1}.png`;
  genImgs[1].src = `../IMG/gene_${gen2}.png`;

  // Ajustar visibilidad y centrado si solo hay un gen
  const genContainer = document.querySelector(".profil-genes");
  if (gen1 === 'none') {
    genImgs[0].style.display = 'none';
    genImgs[1].style.display = 'block';
    genContainer.style.justifyContent = 'center';
  } else {
    genImgs[0].style.display = 'block';
    genImgs[1].style.display = 'block';
    genContainer.style.justifyContent = 'flex-start'; // o el valor por defecto
  }

  document.querySelector(".mutant").style.display = "block";
  document.querySelector(".profil-text").style.display = "block";
  document.querySelector(".profil-genes").style.display = "flex";
  document.querySelector(".versions").style.display = "flex";

  const name = mutantNames[code] || code;
  document.querySelector(".profil-text").textContent = name;

  const type = mutantTypes[code] || "normal";

  // Determinar la variante a cargar
  let variant = null;
  const basic = mutantBasicStatus[code] !== false;

  if (variantType === 'base') {
    variant = { type: 'base', value: variantValue };
  } else if (skin) {
    variant = { type: 'skin', value: skin };
  } else if (!basic) {
    // Si no tiene básica, usar la primera skin de la lista especial
    const specialSkinsList = mutantSpecialSkinsOrder[code] || [];
    if (specialSkinsList.length > 0) {
      variant = { type: 'skin', value: specialSkinsList[0] };
    } else {
      // fallback a cualquier skin
      const skins = mutantSkinsMap[code] || [];
      if (skins.length > 0) {
        variant = { type: 'skin', value: skins[0] };
      }
    }
  }

  updateProfileType(code, type, variant);
  updateProfileStats(code, name, definition, variant);
  await loadMutantImage(code, variant);
  await generateVariants(code, type, variant);
}

function updateProfileType(code, type, variant) {
  const skinData = variant?.type === "skin"
    ? mutantVariantBonuses[code]?.[variant.value.toLowerCase()]
    : null;
  const profileType = skinData?.skinnedStarHack === false ? "gacha" : type;
  const typeImg = document.querySelector(".type");
  if (profileType === "normal") {
    typeImg.style.display = "none";
  } else {
    typeImg.style.display = "block";
    typeImg.src = `https://s-ak.kobojo.com/mutants/assets/mobile/hud/m_m_m/icon_${profileType}.png`;
  }
  document.querySelector(".profil-bg").src = `https://s-ak.kobojo.com/mutants/assets/mobile/hud/m_m_m/profil_bg_${profileType}.png`;
}

function updateProfileStats(code, name, definition, variant = null) {
  const infoName = document.querySelector(".info-text");
  if (infoName) infoName.textContent = name;

  const description = document.querySelector(".description");
  if (description) {
    description.textContent = localisation[`caption_specimen_${code.toLowerCase()}`] || "";
  }

  const speed = document.querySelector(".speed");
  if (speed) {
    const roundedSpeed = Math.round((definition.speed || 0) * 100) / 100;
    speed.textContent = Number.isInteger(roundedSpeed) ? String(roundedSpeed) : roundedSpeed.toFixed(2);
  }

  const credits = document.querySelector(".credits-text");
  if (credits) {
    credits.textContent = `${Math.trunc((definition.bank || 0) * getCurrentLevel())} por hora`;
  }
  renderOrbSlots(definition.orbSlots);

  const bonuses = getVariantBonuses(code, variant);
  const life = document.querySelector(".life");
  if (life) {
    const levelAdjustedLife = applyLevelMultiplier(definition.life || 0);
    life.textContent = String(Math.trunc(levelAdjustedLife * bonuses.lifeMultiplier));
  }

  const abilityEntry = Object.entries(definition.abilities)
    .find(([, ability]) => ability && !ability.toLowerCase().endsWith("_plus"));
  const abilityName = abilityEntry ? abilityEntry[1] : "";
  const isRetaliate = abilityName.toLowerCase().includes("retaliate");
  const level = getCurrentLevel();
  const abilityUnlocked = level >= 4;
  const abilityPlusUnlocked = level >= 25;
  const abilityValue = abilityPlusUnlocked
    ? (definition.ability2 || 0)
    : (definition.ability1 || 0);

  [1, 2].forEach(slot => {
    const attackContainer = document.querySelector(`[data-attack-slot="${slot}"]`);
    if (!attackContainer) return;

    const level = getCurrentLevel();
    const baseUnlock = definition.unlockAttack[String(slot)];
    const plusUnlock = definition.unlockAttack[`${slot}p`];
    const baseLocked = Boolean(baseUnlock && level < (baseUnlock.level || 0));
    const plusUnlocked = Boolean(
      plusUnlock &&
      level >= (plusUnlock.level || 0) &&
      definition[`atk${slot}p`]?.value
    );
    attackContainer.classList.toggle("locked", baseLocked);

    const selectedUnlock = plusUnlocked ? plusUnlock : baseUnlock;
    const attack = (plusUnlocked ? definition[`atk${slot}p`] : definition[`atk${slot}`]) || { value: 0, aoe: false };
    const rawGene = (selectedUnlock?.gene || "neutre").toLowerCase();
    const gene = rawGene === "neutre" || rawGene === "neutral" ? "n" : rawGene;
    const safeGene = /^[a-f]$/.test(gene) ? gene : "n";
    const attackImage = attackContainer.querySelector(".attack-gen");
    const attackName = attackContainer.querySelector(".attack-name-text");
    const attackValue = attackContainer.querySelector(".attack-count-text");
    const specialBackground = attackContainer.querySelector(".special-bg");
    const plusIcon = attackContainer.querySelector(".attack-plus");

    if (attackImage) {
      attackImage.src = `../IMG/mutopedia/attack_${safeGene}${attack.aoe ? "_aoe" : ""}.png`;
      attackImage.alt = `Gen ${safeGene}`;
    }
    if (attackName) {
      const attackKey = plusUnlocked ? `${slot}p` : String(slot);
      attackName.textContent =
        localisation[`specimen_${code.toLowerCase()}_attack_${attackKey}`] ||
        `Ataque ${attackKey}`;
    }
    if (attackValue) {
      setAttackValueDisplay(attackValue, attack.value, bonuses);
    }
    if (specialBackground) specialBackground.style.display = plusUnlocked ? "block" : "none";
    if (plusIcon) plusIcon.style.display = plusUnlocked ? "block" : "none";

    const abilityContainer = document.querySelector(`[data-ability-slot="${slot}"]`);
    if (abilityContainer) {
      abilityContainer.classList.toggle("locked", !abilityUnlocked || baseLocked);
    }
    const abilityImage = abilityContainer?.querySelector(".ability");
    const abilityValueElement = abilityContainer?.querySelector(".ability-count-text");
    const abilityPlusIcon = abilityContainer?.querySelector(".ability-plus");
    const showAbility = Boolean(abilityName) && !(isRetaliate && slot === 2);
    if (abilityPlusIcon) {
      abilityPlusIcon.style.display =
        abilityPlusUnlocked && abilityUnlocked && !(isRetaliate && slot === 2)
          ? "block"
          : "none";
    }
    if (abilityImage) {
      abilityImage.style.display = showAbility ? "block" : "none";
      if (showAbility) {
        abilityImage.src = `../IMG/mutopedia/${abilityName}.png`;
        abilityImage.alt = abilityName.replace(/^ability_/, "").replace(/_/g, " ");
        abilityImage.title = abilityImage.alt;
      }
    }
    if (abilityValueElement) {
      abilityValueElement.style.display = showAbility ? "inline-block" : "none";
      if (showAbility) {
        setAbilityValueDisplay(abilityValueElement, attack.value, abilityValue, bonuses);
      }
    }
  });
}

function renderOrbSlots(slots) {
  const container = document.querySelector(".orbs");
  if (!container) return;

  container.replaceChildren();
  slots.forEach(slot => {
    const orbSlot = document.createElement("div");
    orbSlot.className = slot === "s" ? "orb-slot-special" : "orb-slot";

    const background = document.createElement("img");
    background.className = "orb-bg";
    background.src = `https://s-ak.kobojo.com/mutants/assets/mobile/hud/orb/${slot === "s" ? "orb_slot_spe" : "orb_slot"}.png`;
    background.alt = slot === "s" ? "Orbe especial" : "Orbe normal";

    orbSlot.appendChild(background);
    container.appendChild(orbSlot);
  });
  container.style.display = slots.length ? "flex" : "none";
}

function setMutantFallbackImage(container, url) {
  container.querySelectorAll(".mutant-anim-canvas").forEach(canvas => canvas.remove());
  container.querySelectorAll(".mutant-fallback").forEach(image => image.remove());
  const image = document.createElement("img");
  image.className = "mutant-fallback";
  image.src = url;
  image.alt = "";
  container.appendChild(image);
}

async function loadMutantImage(code, variant = null) {
  const container = document.querySelector(".mutant");
  if (!container) return;

  if (window.MutantAnim?.createStandalone) {
    try {
      const animation = await window.MutantAnim.createStandalone(container, code, variant);
      if (animation) {
        mutantAnimationInstance = animation;
        container.style.display = "block";
        return;
      }
    } catch (error) {
      console.warn("No se pudo cargar la animación standalone:", code, error);
    }
  }

  let paths = [];
  if (!variant) {
    paths = [`../../PNG/${code}.png`, `../../PNG HD/${code}.png`];
  } else if (variant.type === "base") {
    paths = [`../../PNG/V${variant.value}/${code}.png`, `../../PNG HD/V${variant.value}/${code}.png`];
  } else if (variant.type === "skin") {
    paths = [`../../PNG/VR/${code}_${variant.value}.png`, `../../PNG HD/VR/${code}_${variant.value}.png`];
  }

  // Intentar cargar rutas PNG
  for (let p of paths) {
    if (await checkImage(p)) {
      setMutantFallbackImage(container, p);
      return;
    }
  }

  // Si no se encuentra, intentar thumbnail con la variante correspondiente
  let thumbUrl = `https://s-ak.kobojo.com/mutants/assets/thumbnails/specimen_${code.toLowerCase()}.png`;
  if (variant) {
    if (variant.type === 'skin') {
      thumbUrl = `https://s-ak.kobojo.com/mutants/assets/thumbnails/specimen_${code.toLowerCase()}_${variant.value.toLowerCase()}.png`;
    } else if (variant.type === 'base') {
      const starNames = ['bronze', 'silver', 'gold', 'platinum'];
      const starName = starNames[variant.value - 1];
      if (starName) {
        thumbUrl = `https://s-ak.kobojo.com/mutants/assets/thumbnails/specimen_${code.toLowerCase()}_${starName}.png`;
      }
    }
  }
  const exists = await checkImage(thumbUrl);
  setMutantFallbackImage(
    container,
    exists ? thumbUrl : "https://s-ak.kobojo.com/mutants/assets/thumbnails/specimen_default.png"
  );
}

async function generateVariants(code, type, currentVariant = null) {
  const container = document.querySelector(".versions");
  container.innerHTML = "";

  const variantNames = ["bronze", "silver", "gold", "platinum"];
  const allVariants = [];
  const basic = mutantBasicStatus[code] !== false;

  if (basic) {
    if (type === "zodiac") {
      allVariants.push({ type: "base", value: 2, icon: `../IMG/star_${variantNames[1]}.png` });
    } else if (["normal", "pvp", "legend", "heroic", "recipe"].includes(type)) {
      for (let v of [1, 2, 3, 4]) {
        allVariants.push({ type: "base", value: v, icon: `../IMG/star_${variantNames[v-1]}.png` });
      }
    }
  }

  const base = code.replace(/_\d+$/, "");
  let skins = mutantSkinsMap[code] || [];
  if (mutantSkinsMap[base]) {
    skins = [...skins, ...mutantSkinsMap[base]];
  }
  skins = [...new Set(skins)];

  if (currentVariant && currentVariant.type === 'skin' && !skins.includes(currentVariant.value)) {
    skins.push(currentVariant.value);
  }

  skins.forEach(tag => {
    allVariants.push({ type: "skin", value: tag, icon: `../IMG/icon_${tag}.png` });
  });

  if (allVariants.length === 0) {
    container.style.display = "none";
    return;
  }
  container.style.display = "flex";

  let selectedIndex = -1;
  allVariants.forEach((v, idx) => {
    const el = document.createElement("a");
    el.className = "variant";
    el.innerHTML = `
      <div class="skin">
        <img class="skin-background" src="https://s-ak.kobojo.com/mutants/assets/mobile/hud/mutopedia/btn_black.png">
        <img class="skin-icon" src="${v.icon}">
      </div>
    `;
    el.addEventListener("click", async () => {
      await toggleVariant(v, el, code);
    });
    container.appendChild(el);

    if (currentVariant) {
      if (v.type === currentVariant.type && v.value === currentVariant.value) {
        selectedIndex = idx;
      }
    }
  });

  // Si no se encontró coincidencia con currentVariant:
  if (selectedIndex === -1) {
    // Si no hay currentVariant, no seleccionamos nada
    if (!currentVariant) {
      selectedVariant = null;
      return;
    }
    // Si currentVariant existe pero no está en la lista, seleccionamos algo adecuado
    if (!basic && skins.length > 0) {
      selectedIndex = allVariants.findIndex(v => v.type === 'skin');
    } else if (basic) {
      const baseVariant = allVariants.find(v => v.type === 'base');
      if (baseVariant) {
        selectedIndex = allVariants.indexOf(baseVariant);
      } else if (skins.length > 0) {
        selectedIndex = allVariants.findIndex(v => v.type === 'skin');
      }
    }
  }

  if (selectedIndex !== -1) {
    const el = container.children[selectedIndex];
    const variant = allVariants[selectedIndex];
    el.querySelector(".skin-background").src = "https://s-ak.kobojo.com/mutants/assets/mobile/hud/mutopedia/btn_white.png";
    selectedVariant = variant;
    // ❌ No recargar la imagen aquí, ya está cargada en loadProfile
  } else {
    selectedVariant = null;
  }
}

async function toggleVariant(variant, el, code) {
  const basic = mutantBasicStatus[code] !== false;

  // Si ya está seleccionada y es skin, pero no tiene básica, no hacer nada
  if (selectedVariant && JSON.stringify(selectedVariant) === JSON.stringify(variant)) {
    if (!basic && variant.type === 'skin') {
      // No permitir deseleccionar skin si no tiene versión básica
      return;
    }
    // Deseleccionar (solo si tiene básica)
    selectedVariant = null;
    el.querySelector(".skin-background").src = "https://s-ak.kobojo.com/mutants/assets/mobile/hud/mutopedia/btn_black.png";
    updateProfileType(code, mutantTypes[code] || "normal", null);
    updateProfileStats(code, mutantNames[code] || code, mutantDefinitions[code]);
    await loadMutantImage(code, null); // Cargar base
    return;
  }

  // Seleccionar
  selectedVariant = variant;
  document.querySelectorAll(".skin-background").forEach(bg => {
    bg.src = "https://s-ak.kobojo.com/mutants/assets/mobile/hud/mutopedia/btn_black.png";
  });
  el.querySelector(".skin-background").src = "https://s-ak.kobojo.com/mutants/assets/mobile/hud/mutopedia/btn_white.png";
  updateProfileType(code, mutantTypes[code] || "normal", variant);
  updateProfileStats(code, mutantNames[code] || code, mutantDefinitions[code], variant);
  
  // 🔥 CORRECCIÓN: pasar el objeto variant para base y skin
  if (variant.type === 'base') {
    await loadMutantImage(code, variant); // { type: 'base', value: X }
  } else if (variant.type === 'skin') {
    await loadMutantImage(code, variant);
  } else {
    await loadMutantImage(code, null);
  }
}
function initProfileEmpty() {
  document.querySelector(".mutant").style.display = "none";
  document.querySelector(".versions").style.display = "none";
  document.querySelector(".type").style.display = "none";
  // También restaurar los genes por si acaso
  const genImgs = document.querySelectorAll(".profil-genes .profil-gen");
  genImgs.forEach(img => img.style.display = 'block');
  document.querySelector(".profil-genes").style.justifyContent = 'flex-start';
}

function changeLevel() {
  const levelText = document.querySelector(".level-text");
  if (!levelText) return;

  const requestedLevel = window.prompt("Ingresa el nuevo nivel:", levelText.dataset.level || "1");
  if (requestedLevel === null) return;

  const normalizedLevel = requestedLevel.trim();
  const level = Number(normalizedLevel);
  if (!/^\d+$/.test(normalizedLevel) || !Number.isSafeInteger(level) || level < 1) {
    window.alert("Ingresa un nivel entero mayor que 0.");
    return;
  }

  levelText.dataset.level = String(level);
  levelText.replaceChildren(
    document.createTextNode("Niv"),
    document.createElement("br"),
    document.createTextNode(String(level))
  );

  if (currentMutant && mutantDefinitions[currentMutant]) {
    updateProfileStats(
      currentMutant,
      mutantNames[currentMutant] || currentMutant,
      mutantDefinitions[currentMutant],
      selectedVariant
    );
  }
}

function initLevelEditor() {
  const levelControl = document.querySelector(".level");
  if (!levelControl) return;

  levelControl.addEventListener("click", changeLevel);
  levelControl.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      changeLevel();
    }
  });
}

function addGlowToSelector(selector) {
  // Eliminar glow previo en ese selector (por si acaso)
  const existing = selector.querySelector('.m-selected');
  if (existing) existing.remove();

  const glowImg = document.createElement('img');
  glowImg.className = 'm-selected';
  glowImg.src = '../IMG/mutopedia/glow.png';
  const iconDiv = selector.querySelector('.mutant-icon');
  if (iconDiv) {
    const firstChild = iconDiv.firstChild;
    if (firstChild) {
      iconDiv.insertBefore(glowImg, firstChild.nextSibling);
    } else {
      iconDiv.appendChild(glowImg);
    }
  }
}

function removeGlowFromAll() {
  document.querySelectorAll('.selector .m-selected').forEach(img => img.remove());
}

// ============================================================
//  INICIALIZACIÓN
// ============================================================
document.addEventListener("DOMContentLoaded", async () => {
  console.log("Inicializando...");
  initProfileEmpty();
  initLevelEditor();

  await preloadAllMutants();
  await loadGachaTags();

  // Renderizar botones de bingo
  renderBingoButtons();

  // Asignar eventos
  document.querySelectorAll('#bingo-buttons .bingo-selector').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const url = btn.dataset.url;
      if (url) selectBingo(url);
    });
  });

  // Cargar primer bingo por defecto
  const firstBtn = document.querySelector('#bingo-buttons .bingo-selector');
  if (firstBtn) {
    const defaultUrl = firstBtn.dataset.url;
    if (defaultUrl) {
      await selectBingo(defaultUrl, true);
    }
  }

  console.log("Inicialización completa.");
});