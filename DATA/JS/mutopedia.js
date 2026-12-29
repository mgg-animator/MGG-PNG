let selectedVariant = null;
let currentMutant = null;
let profileRequestId = 0;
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
let selectedOrbSlot = null;
let orbSlotsOwnerCode = null;
let orbSlotsSignature = "";
let currentOrbSlotKind = null;
let currentOrbFilter = "all";
let gameDefsLoaded = false;
let gameDefsDoc = null;
let gameDefsLoadPromise = null;
let gameDefsByCode = new Map();
let currentMutopediaFilter = "";
let gachaTagsLoaded = false;

const basicOrbs = {
  attack: {
    orb_basic_attack: 2,
    orb_basic_attack_01: 5,
    orb_basic_attack_02: 10,
    orb_basic_attack_03: 12,
    orb_basic_attack_04: 14,
    orb_basic_attack_05: 16,
    orb_basic_attack_06: 17,
    orb_basic_attack_07: 18
  },
  life: {
    orb_basic_life: 5,
    orb_basic_life_01: 10,
    orb_basic_life_02: 15,
    orb_basic_life_03: 20,
    orb_basic_life_04: 25,
    orb_basic_life_05: 28,
    orb_basic_life_06: 30,
    orb_basic_life_07: 35
  },
  shield: {
    orb_basic_shield: 3,
    orb_basic_shield_01: 7,
    orb_basic_shield_02: 15,
    orb_basic_shield_03: 19,
    orb_basic_shield_04: 22,
    orb_basic_shield_05: 24,
    orb_basic_shield_06: 25
  },
  regen: {
    orb_basic_regenerate: 3,
    orb_basic_regenerate_01: 7,
    orb_basic_regenerate_02: 15,
    orb_basic_regenerate_03: 20,
    orb_basic_regenerate_04: 25,
    orb_basic_regenerate_05: 28,
    orb_basic_regenerate_06: 30
  },
  retaliate: {
    orb_basic_retaliate: 3,
    orb_basic_retaliate_01: 7,
    orb_basic_retaliate_02: 15,
    orb_basic_retaliate_03: 17,
    orb_basic_retaliate_04: 18,
    orb_basic_retaliate_05: 19,
    orb_basic_retaliate_06: 20
  },
  slash: {
    orb_basic_slash: 3,
    orb_basic_slash_01: 7,
    orb_basic_slash_02: 15,
    orb_basic_slash_03: 19,
    orb_basic_slash_04: 22,
    orb_basic_slash_05: 24,
    orb_basic_slash_06: 25
  },
  strengthen: {
    orb_basic_strengthen: 3,
    orb_basic_strengthen_01: 7,
    orb_basic_strengthen_02: 15,
    orb_basic_strengthen_03: 19,
    orb_basic_strengthen_04: 22,
    orb_basic_strengthen_05: 24,
    orb_basic_strengthen_06: 25
  },
  weaken: {
    orb_basic_weaken: 3,
    orb_basic_weaken_01: 7,
    orb_basic_weaken_02: 15,
    orb_basic_weaken_03: 19,
    orb_basic_weaken_04: 22,
    orb_basic_weaken_05: 24,
    orb_basic_weaken_06: 25
  }
};

const specialOrbs = {
  speed: {
    orb_special_speed: 1.02,
    orb_special_speed_01: 1.05,
    orb_special_speed_02: 1.10,
    orb_special_speed_03: 1.15,
    orb_special_speed_04: 1.18,
    orb_special_speed_05: 1.20
  },
  shield: {
    orb_special_addshield: 2,
    orb_special_addshield_01: 5,
    orb_special_addshield_02: 13,
    orb_special_addshield_03: 20,
    orb_special_addshield_04: 26,
    orb_special_addshield_05: 30
  },
  regen: {
    orb_special_addregenerate: 2,
    orb_special_addregenerate_01: 5,
    orb_special_addregenerate_02: 14,
    orb_special_addregenerate_03: 22,
    orb_special_addregenerate_04: 29,
    orb_special_addregenerate_05: 35
  },
  retaliate: {
    orb_special_addretaliate: 1,
    orb_special_addretaliate_01: 2,
    orb_special_addretaliate_02: 5,
    orb_special_addretaliate_03: 13,
    orb_special_addretaliate_04: 20,
    orb_special_addretaliate_05: 25
  },
  slash: {
    orb_special_addslash: 2,
    orb_special_addslash_01: 5,
    orb_special_addslash_02: 13,
    orb_special_addslash_03: 20,
    orb_special_addslash_04: 26,
    orb_special_addslash_05: 30
  },
  strengthen: {
    orb_special_addstrengthen: 2,
    orb_special_addstrengthen_01: 5,
    orb_special_addstrengthen_02: 13,
    orb_special_addstrengthen_03: 20,
    orb_special_addstrengthen_04: 26,
    orb_special_addstrengthen_05: 30
  },
  weaken: {
    orb_special_addweaken: 2,
    orb_special_addweaken_01: 5,
    orb_special_addweaken_02: 13,
    orb_special_addweaken_03: 20,
    orb_special_addweaken_04: 26,
    orb_special_addweaken_05: 30
  }
};

const bingoButtons = [
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_starter.xml?v=2", icon: "../IMG/morphology_starter.png", name: "Iniciación" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_2026_skins.xml?v=2", icon: "../IMG/morphology_2026_skins.png", name: "Skins 2026" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_2026_mutants.xml?v=2", icon: "../IMG/morphology_2026_mutants.png", name: "Mutantes 2026" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_2026_events.xml?v=2", icon: "../IMG/morphology_2026_events.png", name: "Eventos 2026" },
  { enabled: false, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_anniversary26.xml?v=2", icon: "../IMG/morpho_hexcity.png", name: "13° Aniversario" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_xmas2026.xml?v=2", icon: "../IMG/morphology_winter.png", name: "Invierno 2026" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_2025_skins.xml?v=2", icon: "../IMG/morphology_2025_skins.png", name: "Skins 2025" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_2025_mutants.xml?v=2", icon: "../IMG/morphology_2025_mutants.png", name: "Mutantes 2025" },
  { enabled: true, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_2025_events.xml?v=2", icon: "../IMG/morphology_2025_events.png", name: "2025 Eventos" },
  { enabled: false, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_anniversary25.xml?v=2", icon: "../IMG/morphology_10years.png", name: "12° Aniversario" },
  { enabled: false, url: "https://s-beta.kobojo.com/mutants/gameconfig/morphology/morphology_xmas2025.xml?v=2", icon: "../IMG/morphology_winter.png", name: "Invierno 2025" },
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

function getMutantName(code) {
  const unpaddedCode = code.replace(/_(\d+)$/, (_, number) => `_${Number(number)}`);
  return mutantNames[code] || mutantNames[unpaddedCode] || `Specimen_${code}`;
}

function getMutopediaCodes() {
  const genes = ["a", "b", "c", "d", "e", "f"];
  const geneCombinations = [];

  genes.forEach(gene => {
    geneCombinations.push(gene);
    genes.forEach(secondGene => geneCombinations.push(`${gene}${secondGene}`));
  });

  const specimenNumbers = [
    ...Array.from({ length: 16 }, (_, index) => String(index + 1).padStart(2, "0")),
    "99"
  ];
  return geneCombinations.flatMap(combination =>
    specimenNumbers.map(number => `${combination.toUpperCase()}_${number}`)
  );
}

function createMutopediaSelector(code, iconUrl) {
  const selector = document.createElement("a");
  const name = getMutantName(code);
  selector.className = "m-selector";
  selector.dataset.code = code;
  selector.setAttribute("aria-label", name);

  const mutantIcon = document.createElement("div");
  mutantIcon.className = "m-mutant-icon";

  const background = document.createElement("img");
  background.className = "m-background";
  background.src = "https://s-ak.kobojo.com/mutants/assets/mobile/hud/mutopedia/slot_background_on.png";

  const icon = document.createElement("img");
  icon.className = "m-icon";
  icon.src = iconUrl;
  icon.alt = name;
  icon.loading = "lazy";
  icon.decoding = "async";

  const hex = document.createElement("img");
  hex.className = "m-hex";
  hex.src = "../IMG/mutopedia/bg_number.png";
  hex.alt = "";

  const { gen1, gen2 } = getGenesFromCode(code);
  const firstGene = document.createElement("img");
  firstGene.className = "m-gen1";
  firstGene.src = `../IMG/gene_${gen1}.png`;
  firstGene.alt = "";

  const secondGene = document.createElement("img");
  secondGene.className = "m-gen2";
  secondGene.src = `../IMG/gene_${gen2}.png`;
  secondGene.alt = "";

  const numberLabel = document.createElement("span");
  numberLabel.className = "m-number";
  numberLabel.textContent = gachaTagsLoaded
    ? `${getMutopediaVariantCount(code)}/${getMutopediaVariantCount(code)}`
    : "...";

  const nameLabel = document.createElement("span");
  nameLabel.className = "m-name";
  nameLabel.textContent = name;

  mutantIcon.append(background, icon, hex, firstGene, secondGene, numberLabel, nameLabel);
  selector.appendChild(mutantIcon);
  selector.addEventListener("click", event => {
    event.preventDefault();
    selectMutant(selector);
  });
  return selector;
}

async function generateMutopediaGrid() {
  const grid = document.querySelector("#page-mutopedia .mutopedia-grid");
  if (!grid) return;

  await ensureGameDefinitionsLoaded();
  const orderedCodes = getMutopediaCodes();
  const sortOrder = new Map(orderedCodes.map((code, index) => [code, index]));
  const codes = [];

  gameDefsByCode.forEach((entity, code) => {
    if (entity.getAttribute("category")?.trim().toLowerCase() !== "specimen") return;
    const order = sortOrder.get(code);
    if (order === undefined) return;

    const isNpc = [...entity.querySelectorAll("Tag")].some(tag =>
      tag.getAttribute("key")?.trim().toUpperCase() === "PNJ" &&
      tag.getAttribute("value")?.trim().toLowerCase() === "true"
    );
    if (!isNpc) codes.push({ code, order });
  });

  codes.sort((first, second) => first.order - second.order);
  const selectors = document.createDocumentFragment();
  codes.forEach(({ code }) => {
    mutantExists[code] = true;
    const typeTag = gameDefsByCode.get(code)?.querySelector('Tag[key="type"]');
    mutantTypes[code] = (typeTag?.getAttribute("value") || "normal").toLowerCase();
    const iconUrl = `https://s-ak.kobojo.com/mutants/assets/thumbnails/specimen_${code.toLowerCase()}.png`;
    selectors.appendChild(createMutopediaSelector(code, iconUrl));
  });
  grid.replaceChildren(selectors);
  applyMutopediaFilter(currentMutopediaFilter);
  fitMutopediaNames();
}

function getMutopediaVariantCount(code) {
  const basic = mutantBasicStatus[code] !== false;
  const type = mutantTypes[code] || "normal";
  let count = basic ? 1 : 0;

  if (basic && type === "zodiac") {
    count += 1;
  } else if (basic && ["normal", "pvp", "legend", "heroic", "recipe"].includes(type)) {
    count += 4;
  }

  const base = code.replace(/_\d+$/, "");
  const skins = new Set([
    ...(mutantSkinsMap[code] || []),
    ...(mutantSkinsMap[base] || [])
  ]);
  return count + skins.size;
}

function updateMutopediaVariantCounts() {
  document.querySelectorAll("#page-mutopedia .m-selector").forEach(selector => {
    const code = selector.dataset.code;
    const count = getMutopediaVariantCount(code);
    const number = selector.querySelector(".m-number");
    if (number) number.textContent = `${count}/${count}`;
  });
}

function applyMutopediaFilter(filterCode) {
  currentMutopediaFilter = filterCode;
  document.querySelectorAll("#page-mutopedia .m-selector").forEach(selector => {
    const geneCode = selector.dataset.code.split("_")[0];
    selector.classList.toggle("is-hidden", Boolean(filterCode) && !geneCode.startsWith(filterCode));
  });

  document.querySelectorAll("#page-mutopedia .m-filter-button").forEach(button => {
    const isActive = (button.dataset.code || "") === filterCode;
    const background = button.querySelector(".m-filter-bg");
    if (background) {
      background.src = `../IMG/mutopedia/gene_button${isActive ? "_selected" : ""}.png`;
    }
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function initMutopediaFilters() {
  document.querySelectorAll("#page-mutopedia .m-filter-button").forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();
      applyMutopediaFilter(button.dataset.code || "");
    });
  });
  applyMutopediaFilter("");
}

function formatRewardAmount(amount) {
  if (!amount && amount !== 0) return ' ';
  const num = Number(amount);
  if (num === 1) return '­';
  const numStr = amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return 'x' + numStr;
}

function getSkinImageUrl(skin) {
  if (!skin) return '';
  const lowerSkin = skin.toLowerCase();
  if (['bronze', 'silver', 'gold', 'platinum'].includes(lowerSkin)) {
    return `https://s-ak.kobojo.com/mutants/assets/thumbnails/star_${lowerSkin}.png`;
  } else {
    return `https://s-ak.kobojo.com/mutants/assets/gachacontent/icon_${lowerSkin}.png`;
  }
}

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
    const value = line.slice(separator + 1).trim().replace(/\\n/g, "\n");
    if (!cleanKey || !value) return;
    localisation[cleanKey] = value;
    if (!/^specimen_[a-z]{1,2}_\d{1,2}$/i.test(cleanKey)) return;
    const code = cleanKey.replace("specimen_", "").toUpperCase();
    mutantExists[code] = true;
    mutantNames[code] = value;
  });
  console.log(`Precarga completada. ${Object.values(mutantExists).filter(v => v).length} mutantes encontrados.`);
}

async function loadGameDefinitions(codes) {
  if (!codes.length) return;
  await ensureGameDefinitionsLoaded();
  codes.forEach(code => {
    const entity = gameDefsByCode.get(code);
    if (!entity) {
      mutantExists[code] = false;
      mutantTypes[code] = "normal";
      return;
    }
    mutantExists[code] = true;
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
    const spX100 = Number(tags.spX100) || 0;
    mutantDefinitions[code] = {
      dna: tags.dna || "",
      spX100,
      speed: spX100 ? 1000 / spX100 : 0,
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

async function ensureGameDefinitionsLoaded() {
  if (gameDefsLoaded) return;
  if (!gameDefsLoadPromise) {
    gameDefsLoadPromise = (async () => {
      const res = await fetch("https://s-beta.kobojo.com/mutants/gameconfig/gamedefinitions.xml");
      if (!res.ok) throw new Error(`No se pudieron cargar las definiciones: HTTP ${res.status}`);
      const text = await res.text();
      gameDefsDoc = new DOMParser().parseFromString(text, "text/xml");
      if (gameDefsDoc.querySelector("parsererror")) {
        throw new Error("No se pudieron interpretar las definiciones de juego.");
      }
      gameDefsByCode = new Map();
      gameDefsDoc.querySelectorAll("EntityDescriptor").forEach(entity => {
        const id = entity.getAttribute("id") || "";
        const match = id.match(/^Specimen_([a-z]{1,2})_(\d{1,2})$/i);
        if (!match) return;

        const number = String(Number(match[2])).padStart(2, "0");
        const code = `${match[1].toUpperCase()}_${number}`;
        gameDefsByCode.set(code, entity);
      });
      gameDefsLoaded = true;
    })().catch(error => {
      gameDefsLoadPromise = null;
      throw error;
    });
  }
  await gameDefsLoadPromise;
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
  const orbAdjustedValue = skinAdjustedValue *
    (1 + getEquippedBasicOrbPercentage("attack") / 100);
  const starIncrement = Math.round(
    orbAdjustedValue * (getStarMultiplier(bonuses.stars) - 1)
  );
  return Math.trunc(orbAdjustedValue + starIncrement);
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
  const orbAdjustedValue = skinAdjustedValue *
    (1 + getEquippedBasicOrbPercentage("attack") / 100);
  const starIncrement = Math.round(
    orbAdjustedValue * (getStarMultiplier(bonuses.stars) - 1)
  );
  element.replaceChildren(document.createTextNode(String(Math.trunc(orbAdjustedValue))));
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

const specialSkins = [
  { specimen: "FE_13", skins: "seasons", basic: false },
  { specimen: "AF_10", skins: "purgatory", basic: true },
  { specimen: "DD_05", skins: "spring", basic: true },
  { specimen: "AD_10", skins: "winter", basic: true },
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
  specialSkins.forEach(item => {
    const code = item.specimen.toUpperCase();
    const skinsList = item.skins.split(',').map(s => s.trim());
    if (!mutantSkinsMap[code]) mutantSkinsMap[code] = [];
    skinsList.forEach(skin => {
      if (!mutantSkinsMap[code].includes(skin)) {
        mutantSkinsMap[code].push(skin);
      }
    });
    mutantBasicStatus[code] = item.basic !== false;
  });
  mutantSpecialSkinsOrder = {};
  specialSkins.forEach(item => {
    const code = item.specimen.toUpperCase();
    const skinsList = item.skins.split(',').map(s => s.trim());
    mutantSpecialSkinsOrder[code] = skinsList;
  });
  gachaTagsLoaded = true;
  updateMutopediaVariantCounts();
  console.log("Skins cargadas por código:", mutantSkinsMap);
  console.log("Basic status:", mutantBasicStatus);
}

function buildRewardIcon(reward, iconClass) {
  if (!reward) {
    return `<img class="${iconClass} is-hidden" src="">`;
  }
  const type = reward.type;
  const id = (reward.id || '').trim();
  const skin = reward.skin || null;
  if (type === "softcurrency") {
    const url = "https://s-ak.kobojo.com/mutants/assets/thumbnails/sc1000.png";
    return `<img class="${iconClass}" src="${url}" onerror="this.classList.add('is-hidden')">`;
  }
  if (type === "hardcurrency") {
    const url = "https://s-ak.kobojo.com/mutants/assets/thumbnails/hardcurrency.png";
    return `<img class="${iconClass}" src="${url}" onerror="this.classList.add('is-hidden')">`;
  }
  if (type === "entity") {
    const isSpecimen = id.toLowerCase().startsWith("specimen_");
    const actualClass = isSpecimen ? iconClass.replace('-icon', '-larva') : iconClass;
    if (isSpecimen) {
      const code = id.replace(/^Specimen_/i, "").toLowerCase();
      const larvaUrl = `https://s-ak.kobojo.com/mutants/assets/larvas/larva_${code}.png`;
      if (skin) {
        const skinUrl = getSkinImageUrl(skin);
        const skinClass = actualClass + '-skin';
        return `
          <img class="${actualClass}" src="${larvaUrl}" onerror="this.classList.add('is-hidden')">
          <img class="${skinClass}" src="${skinUrl}" onerror="this.classList.add('is-hidden')">
        `;
      } else {
        return `<img class="${actualClass}" src="${larvaUrl}" onerror="this.src='https://s-ak.kobojo.com/mutants/assets/thumbnails/specimen_default.png'">`;
      }
    } else {
      const url = `https://s-ak.kobojo.com/mutants/assets/thumbnails/${id.toLowerCase()}.png`;
      return `<img class="${actualClass}" src="${url}" onerror="this.classList.add('is-hidden')">`;
    }
  }
  if (id) {
    const url = `https://s-ak.kobojo.com/mutants/assets/thumbnails/${id.toLowerCase()}.png`;
    return `<img class="${iconClass}" src="${url}" onerror="this.classList.add('is-hidden')">`;
  } else {
    return `<img class="${iconClass} is-hidden" src="">`;
  }
}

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
  const firstCol = document.createElement("div");
  firstCol.className = "no-column";
  for (let r = 0; r < numRows; r++) {
    const geneh = document.createElement("a");
    geneh.className = "geneh";
    const hasLineIcon = Boolean(lineIcons?.[r]?.trim());
    const iconPath = hasLineIcon ? lineIcons[r] : "../IMG/gene_none.png";
    const backgroundSrc = hasLineIcon
      ? "https://s-ak.kobojo.com/mutants/assets/mobile/hud/m_m_m/morphology/bg_gene.png"
      : "../IMG/mutopedia/bg_gene_none.png";
    let iconSrc;
    if (iconPath.startsWith('icon-morpho/')) {
      iconSrc = `https://s-ak.kobojo.com/mutants/assets/${iconPath}`;
    } else {
      iconSrc = iconPath;
    }
    geneh.innerHTML = `
      <div class="geneh-icon">
        <img class="gh-background" src="${backgroundSrc}">
        <img class="gh-icon" src="${iconSrc}">
      </div>
    `;
    firstCol.appendChild(geneh);
  }
  container.appendChild(firstCol);
  for (let c = 0; c < numCols; c++) {
    const colDiv = document.createElement("div");
    colDiv.className = c === numCols - 1 ? "column last-column" : "column";
    const gene = document.createElement("a");
    gene.className = "gene";
    const hasColIcon = Boolean(colIcons?.[c]?.trim());
    const iconPath = hasColIcon ? colIcons[c] : "../IMG/gene_none.png";
    const backgroundSrc = hasColIcon
      ? "https://s-ak.kobojo.com/mutants/assets/mobile/hud/m_m_m/morphology/bg_gene_v.png"
      : "../IMG/mutopedia/bg_gene_v_none.png";
    let iconSrc;
    if (iconPath.startsWith('icon-morpho/')) {
      iconSrc = `https://s-ak.kobojo.com/mutants/assets/${iconPath}`;
    } else {
      iconSrc = iconPath;
    }
    gene.innerHTML = `
      <div class="gene-icon">
        <img class="g-background" src="${backgroundSrc}">
        <img class="g-gen" src="${iconSrc}">
      </div>
    `;
    colDiv.appendChild(gene);
    for (let r = 0; r < numRows; r++) {
      const cell = matrix[r] && matrix[r][c];
      if (!cell) continue;
      const { specimenId, skin, variantType, variantValue } = cell;
      const code = specimenId.toUpperCase();
      const selector = document.createElement("a");
      selector.className = "b-selector";
      selector.classList.add("disabled");
      selector.dataset.code = code;
      if (skin) selector.dataset.skin = skin;
      if (variantType === 'base') {
        selector.dataset.variantType = 'base';
        selector.dataset.variantValue = variantValue;
      }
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
      let skinImgHTML = '';
      if (skin) {
        const skinUrl = getSkinImageUrl(skin);
        skinImgHTML = `<img class="b-skin" src="${skinUrl}" onerror="this.classList.add('is-hidden')">`;
      } else if (variantType === 'base') {
        const starNames = ['bronze', 'silver', 'gold', 'platinum'];
        const starName = starNames[variantValue - 1];
        if (starName) {
          const starUrl = getSkinImageUrl(starName);
          skinImgHTML = `<img class="b-skin" src="${starUrl}" onerror="this.classList.add('is-hidden')">`;
        }
      }
      const { gen1, gen2 } = getGenesFromCode(code);
      selector.innerHTML = `
        <div class="b-mutant-icon">
          <img class="b-background" src="https://s-ak.kobojo.com/mutants/assets/mobile/hud/mutopedia/slot_background_on.png">
          <img class="b-icon" src="https://s-ak.kobojo.com/mutants/assets/thumbnails/specimen_default.png" onerror="this.src='https://s-ak.kobojo.com/mutants/assets/thumbnails/specimen_default.png'">
          ${skinImgHTML}
          <img class="b-gen1" src="../IMG/gene_${gen1}.png">
          <img class="b-gen2" src="../IMG/gene_${gen2}.png">
        </div>
      `;
      checkImage(thumbUrl).then(imageExists => {
        if (!imageExists) {
          selector.classList.add("disabled");
          selector.title = "Mutante no disponible";
        } else {
          const thumbnail = selector.querySelector(".b-icon");
          if (thumbnail) thumbnail.src = thumbUrl;
          selector.classList.remove("disabled");
          selector.removeAttribute("title");
        }
      });
      selector.addEventListener("click", (e) => {
        e.preventDefault();
        selectMutant(selector);
      });
      colDiv.appendChild(selector);
    }
    const rewardV = colRewards && colRewards[c] ? colRewards[c] : null;
    const rewardv = document.createElement("a");
    rewardv.className = "rewardv";
    rewardv.dataset.col = c;
    const vAmount = rewardV ? formatRewardAmount(rewardV.amount) : '­';
    const vIconHTML = rewardV ? buildRewardIcon(rewardV, "rv-icon") : `<img class="rv-icon is-hidden" src="">`;
    rewardv.innerHTML = `
      <div class="rewardv-icon">
        <img class="rv-background" src="${rewardV ? "https://s-ak.kobojo.com/mutants/assets/mobile/hud/m_m_m/morphology/bg_reward_v.png" : "../IMG/mutopedia/bg_reward_v_none.png"}">
        ${vIconHTML}
        <span class="text rv-text">${vAmount}</span>
      </div>
    `;
    colDiv.appendChild(rewardv);
    container.appendChild(colDiv);
  }
  const lastCol = document.createElement("div");
  lastCol.className = "no-column";
  for (let r = 0; r < numRows; r++) {
    const reward = lineRewards && lineRewards[r] ? lineRewards[r] : null;
    const rewardh = document.createElement("a");
    rewardh.className = "rewardh";
    rewardh.dataset.row = r;
    const hAmount = reward ? formatRewardAmount(reward.amount) : '­';
    const hIconHTML = reward ? buildRewardIcon(reward, "rh-icon") : `<img class="rh-icon is-hidden" src="">`;
    rewardh.innerHTML = `
      <div class="rewardh-icon">
        <img class="rh-background" src="${reward ? "https://s-ak.kobojo.com/mutants/assets/mobile/hud/m_m_m/morphology/bg_reward.png" : "../IMG/mutopedia/bg_reward_none.png"}">
        ${hIconHTML}
        <span class="text rh-text">${hAmount}</span>
      </div>
    `;
    lastCol.appendChild(rewardh);
  }
  const special = document.createElement("a");
  special.className = "reward";
  const spAmount = specialReward ? formatRewardAmount(specialReward.amount) : '­';
  const spIconHTML = specialReward ? buildRewardIcon(specialReward, "r-icon") : `<img class="r-icon is-hidden" src="">`;
  special.innerHTML = `
    <div class="reward-icon">
      <img class="r-background" src="${specialReward ? "https://s-ak.kobojo.com/mutants/assets/mobile/hud/m_m_m/morphology/bg_reward_final.png" : "../IMG/mutopedia/bg_reward_final_none.png"}">
      ${spIconHTML}
      <span class="text r-text">${spAmount}</span>
    </div>
  `;
  lastCol.appendChild(special);
  container.appendChild(lastCol);
}

const headerPages = {
  bingo: { button: "header-btn-bingo", page: "page-bingo" },
  mutopedia: { button: "header-btn-mutopedia", page: "page-mutopedia" },
  stats: { button: "header-btn-stats", page: "page-stats" }
};

function fitMutopediaNames() {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) return;

  document.querySelectorAll("#page-mutopedia .m-name").forEach(name => {
    const lines = name.textContent.trim().split("\n");
    let minimum = 1;
    let maximum = Math.min(35, Math.floor(32 / lines.length));
    let bestFit = minimum;

    while (minimum <= maximum) {
      const fontSize = Math.floor((minimum + maximum) / 2);
      context.font = `${fontSize}px Bahnschrift`;
      const widestLine = Math.max(...lines.map(line => context.measureText(line).width));
      if (widestLine <= 159) {
        bestFit = fontSize;
        minimum = fontSize + 1;
      } else {
        maximum = fontSize - 1;
      }
    }

    name.style.fontSize = `${bestFit}px`;
  });
}

function activateHeaderPage(pageName) {
  const activePage = headerPages[pageName];
  if (!activePage) return;

  const header = document.getElementById("header");
  const mutopediaPage = document.getElementById("page-mutopedia");
  const fixHeader = pageName === "mutopedia";
  if (header) {
    const headerHeight = header.offsetHeight;
    header.classList.toggle("is-fixed", fixHeader);
    if (mutopediaPage) {
      mutopediaPage.style.paddingTop = fixHeader ? `${headerHeight}px` : "";
    }
  }

  Object.entries(headerPages).forEach(([name, page]) => {
    const button = document.getElementById(page.button);
    button?.querySelector(".header-btn-bg")?.setAttribute(
      "src",
      `../IMG/mutopedia/bar_${name === pageName ? "on" : "off"}.png`
    );
    document.getElementById(page.page)?.classList.toggle("is-hidden", name !== pageName);
  });

  const icon = document.querySelector(".header-icon-icon");
  if (icon) icon.src = `../IMG/mutopedia/icon_${pageName}.png`;
  if (pageName === "stats") initDescriptionScrollbar();
  if (pageName === "mutopedia") {
    requestAnimationFrame(fitMutopediaNames);
    if (document.fonts?.ready) document.fonts.ready.then(fitMutopediaNames);
  }
}

function initHeaderNavigation() {
  Object.entries(headerPages).forEach(([pageName, page]) => {
    document.getElementById(page.button)?.addEventListener("click", () => {
      activateHeaderPage(pageName);
    });
  });
  window.addEventListener("resize", fitMutopediaNames);
  activateHeaderPage("bingo");
}

function selectMutant(selector) {
  if (selector.classList.contains("disabled")) return;
  removeGlowFromAll();
  addGlowToSelector(selector);
  const code = selector.dataset.code;
  if (!code) return;
  activateHeaderPage("stats");
  const requestId = ++profileRequestId;
  currentMutant = code;
  selectedVariant = null;
  const skin = selector.dataset.skin || null;
  const variantType = selector.dataset.variantType || null;
  const variantValue = selector.dataset.variantValue ? parseInt(selector.dataset.variantValue) : null;
  loadProfile(code, skin, variantType, variantValue, requestId);
}

async function selectBingo(bingoUrl, force = false) {
  if (!force && bingoUrl === currentBingoUrl) return;
  currentBingoUrl = bingoUrl;
  console.log("Cargando bingo desde:", bingoUrl);
  const response = await fetch(bingoUrl);
  const xmlText = await response.text();
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlText, "text/xml");
  const colNodes = [...xmlDoc.querySelectorAll("headers cols col")];
  const lineNodes = [...xmlDoc.querySelectorAll("headers lines line")];
  const colIcons = colNodes.map(col => col.getAttribute("icon"));
  const lineIcons = lineNodes.map(line => line.getAttribute("icon"));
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
  const codes = matrix.flat().map(cell => cell.specimenId);
  await loadGameDefinitions(codes);
  buildGrid(currentBingoData);
  if (currentMutant) {
    const selector = document.querySelector(`#bingo .b-selector[data-code="${currentMutant}"]`);
    if (selector) {
      removeGlowFromAll();
      addGlowToSelector(selector);
    } else {
      removeGlowFromAll();
    }
  }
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
  const btnData = bingoButtons.find(b => b.url === bingoUrl);
  const titleSpan = document.querySelector('.text-title');
  if (titleSpan && btnData) {
    titleSpan.textContent = btnData.name;
  } else if (titleSpan) {
    titleSpan.textContent = 'Bingo';
  }
  console.log("Bingo cargado y renderizado.");
}

async function loadProfile(code, skin = null, variantType = null, variantValue = null, requestId = profileRequestId) {
  if (!mutantExists[code]) {
    console.warn("Mutante no existe:", code);
    return;
  }
  await loadGameDefinitions([code]);
  if (requestId !== profileRequestId) return;
  const definition = mutantDefinitions[code];
  if (!definition) {
    throw new Error(`No se encontraron estadísticas para el mutante ${code}.`);
  }
  currentMutant = code;
  selectedVariant = null;
  const { gen1, gen2 } = getGenesFromCode(code);
  const genImgs = document.querySelectorAll(".profil-genes .profil-gen");
  genImgs[0].src = `../IMG/gene_${gen1}.png`;
  genImgs[1].src = `../IMG/gene_${gen2}.png`;
  const genContainer = document.querySelector(".profil-genes");
  genContainer.classList.toggle("single-gene", gen1 === "none");
  document.querySelector("#profil").classList.add("has-mutant");
  const name = getMutantName(code);
  document.querySelector(".profil-text").textContent = name;
  const type = mutantTypes[code] || "normal";
  let variant = null;
  const basic = mutantBasicStatus[code] !== false;
  if (variantType === 'base') {
    variant = { type: 'base', value: variantValue };
  } else if (skin) {
    variant = { type: 'skin', value: skin };
  } else if (!basic) {
    const specialSkinsList = mutantSpecialSkinsOrder[code] || [];
    if (specialSkinsList.length > 0) {
      variant = { type: 'skin', value: specialSkinsList[0] };
    } else {
      const skins = mutantSkinsMap[code] || [];
      if (skins.length > 0) {
        variant = { type: 'skin', value: skins[0] };
      }
    }
  }
  selectedVariant = variant;
  updateProfileType(code, type, variant);
  updateProfileStats(code, name, definition, variant);
  await generateVariants(code, type, variant);
  if (requestId !== profileRequestId) return;
  await loadMutantImage(code, variant, requestId);
}

function updateProfileType(code, type, variant) {
  const skinData = variant?.type === "skin"
    ? mutantVariantBonuses[code]?.[variant.value.toLowerCase()]
    : null;
  const profileType = skinData?.skinnedStarHack === false ? "gacha" : type;
  const typeImg = document.querySelector(".type");
  if (profileType === "normal") {
    typeImg.classList.remove("is-visible");
  } else {
    typeImg.classList.add("is-visible");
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
    updateDescriptionScrollbar();
  }
  const speed = document.querySelector(".speed");
  if (speed) {
    const speedOrbValue = getEquippedSpecialOrbValue("speed");
    const adjustedSpX100 = speedOrbValue && definition.spX100
      ? Math.trunc(definition.spX100 / speedOrbValue)
      : 0;
    const currentSpeed = adjustedSpX100 > 0
      ? 1000 / adjustedSpX100
      : (definition.speed || 0);
    const roundedSpeed = Math.round(currentSpeed * 100) / 100;
    speed.textContent = Number.isInteger(roundedSpeed) ? String(roundedSpeed) : roundedSpeed.toFixed(2);
  }
  const credits = document.querySelector(".credits-text");
  if (credits) {
    credits.textContent = `${Math.trunc((definition.bank || 0) * getCurrentLevel())} por hora`;
  }
  renderOrbSlots(definition.orbSlots, code);
  updateBasicOrbDisabledStates();
  const bonuses = getVariantBonuses(code, variant);
  const life = document.querySelector(".life");
  if (life) {
    const levelAdjustedLife = applyLevelMultiplier(definition.life || 0);
    const lifeWithSkinAndStars = Math.trunc(levelAdjustedLife * bonuses.lifeMultiplier);
    const lifeOrbPercentage = getEquippedBasicOrbPercentage("life");
    life.textContent = String(Math.trunc(lifeWithSkinAndStars * (1 + lifeOrbPercentage / 100)));
  }
  const abilityEntry = Object.entries(definition.abilities)
    .find(([, ability]) => ability && !ability.toLowerCase().endsWith("_plus"));
  const abilityName = abilityEntry ? abilityEntry[1] : "";
  const abilityCategory = getOrbAbilityCategory(abilityName);
  const isRetaliate = abilityName.toLowerCase().includes("retaliate");
  const level = getCurrentLevel();
  const abilityUnlocked = level >= 4;
  const abilityPlusUnlocked = level >= 25;
  const abilityValue = abilityPlusUnlocked
    ? (definition.ability2 || 0)
    : (definition.ability1 || 0);
  const abilityValueWithOrbs = Math.abs(abilityValue) +
    getEquippedBasicOrbPercentage(abilityCategory);
  const addedAbility = getEquippedSpecialOrbAbility();
  const addedAbilityCategory = addedAbility?.category || null;
  const addedAbilityPercentage = addedAbility?.percentage || 0;
  const addedAbilityPercentageWithOrbs = addedAbilityPercentage +
    getEquippedBasicOrbPercentage(addedAbilityCategory);
  const addedAbilityName = addedAbilityCategory
    ? `ability_${addedAbilityCategory}`
    : "";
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
    const aoeImage = attackContainer.querySelector(".attack-aoe");
    const attackName = attackContainer.querySelector(".attack-name-text");
    const attackValue = attackContainer.querySelector(".attack-count-text");
    const specialBackground = attackContainer.querySelector(".special-bg");
    const plusIcon = attackContainer.querySelector(".attack-plus");
    if (attackImage) {
      attackImage.src = `../IMG/mutopedia/attack_${safeGene}.png`;
      attackImage.alt = `Gen ${safeGene}`;
    }
    aoeImage?.classList.toggle("is-hidden", !attack.aoe);
    if (attackName) {
      const attackKey = plusUnlocked ? `${slot}p` : String(slot);
      attackName.textContent =
        localisation[`specimen_${code.toLowerCase()}_attack_${attackKey}`] ||
        `Ataque ${attackKey}`;
    }
    if (attackValue) {
      setAttackValueDisplay(attackValue, attack.value, bonuses);
    }
    specialBackground?.classList.toggle("is-hidden", !plusUnlocked);
    plusIcon?.classList.toggle("is-hidden", !plusUnlocked);
    const abilityContainer = document.querySelector(`[data-ability-slot="${slot}"]`);
    if (abilityContainer) {
      abilityContainer.classList.toggle("locked", !abilityUnlocked || baseLocked);
    }
    const abilityImage = abilityContainer?.querySelector(".ability");
    const abilityValueElement = abilityContainer?.querySelector(".ability-count-text");
    const abilityPlusIcon = abilityContainer?.querySelector(".ability-plus");
    const showAbility = Boolean(abilityName) && !(isRetaliate && slot === 2);
    if (abilityPlusIcon) {
      abilityPlusIcon.classList.toggle(
        "is-hidden",
        !abilityPlusUnlocked || !abilityUnlocked || (isRetaliate && slot === 2)
      );
    }
    if (abilityImage) {
      abilityImage.classList.toggle("is-hidden", !showAbility);
      if (showAbility) {
        abilityImage.src = `../IMG/mutopedia/${abilityName}.png`;
        abilityImage.alt = abilityName.replace(/^ability_/, "").replace(/_/g, " ");
        abilityImage.title = abilityImage.alt;
      }
    }
    if (abilityValueElement) {
      abilityValueElement.classList.toggle("is-hidden", !showAbility);
      if (showAbility) {
        setAbilityValueDisplay(abilityValueElement, attack.value, abilityValueWithOrbs, bonuses);
      }
    }
    const addedAbilityContainer = document.querySelector(`[data-ability-slot="${slot + 2}"]`);
    if (addedAbilityContainer) {
      const showAddedAbility = Boolean(addedAbilityName) &&
        !(addedAbilityCategory === "retaliate" && slot === 2);
      addedAbilityContainer.classList.toggle("is-hidden", !showAddedAbility);
      addedAbilityContainer.classList.toggle(
        "locked",
        showAddedAbility && (!abilityUnlocked || baseLocked)
      );
      const addedAbilityImage = addedAbilityContainer.querySelector(".ability");
      const addedAbilityValue = addedAbilityContainer.querySelector(".ability-count-text");
      const addedAbilityPlusIcon = addedAbilityContainer.querySelector(".ability-plus");
      addedAbilityPlusIcon?.classList.add("is-hidden");
      if (addedAbilityImage) {
        addedAbilityImage.classList.toggle("is-hidden", !showAddedAbility);
        if (showAddedAbility) {
          addedAbilityImage.src = `../IMG/mutopedia/${addedAbilityName}.png`;
          addedAbilityImage.alt = addedAbilityName.replace(/^ability_/, "").replace(/_/g, " ");
          addedAbilityImage.title = addedAbilityImage.alt;
        }
      }
      if (addedAbilityValue) {
        addedAbilityValue.classList.toggle("is-hidden", !showAddedAbility);
        if (showAddedAbility) {
          setAbilityValueDisplay(
            addedAbilityValue,
            attack.value,
            addedAbilityPercentageWithOrbs,
            bonuses
          );
        }
      }
    }
  });
}

function openOrbsMenu(slotElement, slotKind) {
  const menu = document.getElementById("orbs-menu");
  const definition = mutantDefinitions[currentMutant];
  if (!menu || !slotElement || !definition) return;
  document.querySelectorAll(".orbs .orb-selected").forEach(slot => {
    slot.classList.remove("orb-selected");
    slot.querySelector(".orb-delete")?.remove();
  });
  selectedOrbSlot = slotElement;
  selectedOrbSlot.classList.add("orb-selected");
  renderOrbDeleteButton(slotElement);
  setOrbSelectionVisuals(true, slotElement);
  currentOrbSlotKind = slotKind;
  currentOrbFilter = slotKind === "special" ? "special" : "all";
  updateOrbFilterButtons(slotKind);
  renderOrbSelectors(slotKind, definition);
  menu.classList.add("open");
  menu.setAttribute("aria-hidden", "false");
}

function closeOrbsMenu() {
  const menu = document.getElementById("orbs-menu");
  selectedOrbSlot?.classList.remove("orb-selected");
  selectedOrbSlot?.querySelector(".orb-delete")?.remove();
  selectedOrbSlot = null;
  currentOrbSlotKind = null;
  setOrbSelectionVisuals(false);
  if (menu) {
    menu.classList.remove("open");
    menu.setAttribute("aria-hidden", "true");
  }
}

function setOrbSelectionVisuals(selected, slotElement = null) {
  document.querySelector(".orbs")?.classList.toggle("orbs-selected", selected);
  document.querySelector(".credits")?.classList.toggle("orbs-fade-out", selected);
  const tooltip = document.querySelector(".orb-tooltip");
  if (!tooltip) return;
  const equippedOrb = selected ? slotElement?.querySelector(".orb-icon") : null;
  const tooltipText = tooltip.querySelector(".orb-tooltip-text");
  if (equippedOrb) {
    const orbId = equippedOrb.dataset.orbId || "";
    if (tooltipText) {
      tooltipText.textContent = localisation[orbId.toLowerCase()] || equippedOrb.alt || orbId;
    }
    tooltip.classList.add("orbs-fade-in");
  } else {
    tooltip.classList.remove("orbs-fade-in");
    if (tooltipText) tooltipText.textContent = "";
  }
}

function renderOrbDeleteButton(slot) {
  const equippedOrb = slot.querySelector(".orb-icon");
  const currentButton = slot.querySelector(".orb-delete");
  if (!equippedOrb) {
    currentButton?.remove();
    return;
  }
  if (currentButton) return;
  const deleteButton = document.createElement("img");
  deleteButton.className = "orb-delete";
  deleteButton.src = "../IMG/mutopedia/btn_delete.png";
  deleteButton.alt = `Eliminar ${equippedOrb.alt || "orbe"}`;
  deleteButton.setAttribute("role", "button");
  deleteButton.setAttribute("tabindex", "0");
  const removeEquippedOrb = event => {
    event.preventDefault();
    event.stopPropagation();
    if (!equippedOrb.isConnected) return;
    equippedOrb.remove();
    deleteButton.remove();
    setOrbSelectionVisuals(true, slot);
    const code = currentMutant;
    const definition = mutantDefinitions[code];
    if (code && definition) {
      updateProfileStats(code, getMutantName(code), definition, selectedVariant);
    }
  };
  deleteButton.addEventListener("click", removeEquippedOrb);
  deleteButton.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      removeEquippedOrb(event);
    }
  });
  slot.appendChild(deleteButton);
}

function initOrbsMenu() {
  const menu = document.getElementById("orbs-menu");
  if (!menu) return;
  menu.querySelectorAll(".orb-filter").forEach(filterButton => {
    const activateFilter = event => {
      event.preventDefault();
      event.stopPropagation();
      const filter = ["filter-all", "filter-stats", "filter-ability", "filter-special"]
        .find(className => filterButton.classList.contains(className))
        ?.replace("filter-", "");
      if (filter === "special" || !["all", "stats", "ability"].includes(filter)) return;
      if (currentOrbSlotKind !== "basic") return;
      currentOrbFilter = filter;
      updateOrbFilterButtons(currentOrbSlotKind);
      const definition = mutantDefinitions[currentMutant];
      if (definition) renderOrbSelectors(currentOrbSlotKind, definition);
    };
    filterButton.addEventListener("click", activateFilter);
    filterButton.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") activateFilter(event);
    });
  });
  document.addEventListener("click", event => {
    if (!(event.target instanceof Element)) return;
    if (event.target.closest("#orbs-menu")) return;
    if (event.target.closest(".orb-slot, .orb-slot-special")) return;
    closeOrbsMenu();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeOrbsMenu();
  });
}

function updateOrbFilterButtons(slotKind) {
  const isSpecial = slotKind === "special";
  const allFilter = document.querySelector(".filter-all");
  const statsFilter = document.querySelector(".filter-stats");
  const abilityFilter = document.querySelector(".filter-ability");
  const specialFilter = document.querySelector(".filter-special");
  [allFilter, statsFilter, abilityFilter].forEach(filter => {
    filter?.classList.toggle("is-hidden", isSpecial);
  });
  if (specialFilter) {
    specialFilter.classList.toggle("is-hidden", !isSpecial);
    specialFilter.setAttribute("aria-pressed", String(isSpecial));
    const background = specialFilter.querySelector(".filter-bg");
    if (background && isSpecial) {
      background.src = "../IMG/mutopedia/orb_special_tab_select.png";
    }
  }
  if (isSpecial) return;
  const selectedFilter = currentOrbFilter;
  [
    [allFilter, "all"],
    [statsFilter, "stats"],
    [abilityFilter, "ability"]
  ].forEach(([filter, name]) => {
    if (!filter) return;
    const selected = name === selectedFilter;
    const background = filter.querySelector(".filter-bg");
    if (background) {
      const filename = name === "all"
        ? (selected ? "icon_type_tab_select.png" : "icon_type_tab.png")
        : (selected ? "orb_tab_select.png" : "orb_tab.png");
      background.src = `../IMG/mutopedia/${filename}`;
    }
    filter.setAttribute("aria-pressed", String(selected));
  });
}

function getMutantOrbAbilityCategory(definition) {
  const ability = Object.values(definition.abilities || {})
    .find(value => value && !value.toLowerCase().endsWith("_plus"));
  return getOrbAbilityCategory(ability);
}

function getOrbAbilityCategory(value) {
  if (!value) return null;
  const category = value.toLowerCase()
    .replace(/^ability_/, "")
    .replace(/_plus$/, "")
    .replace(/_\d+$/, "")
    .replace(/^add/, "");
  if (category === "regenerate") return "regen";
  return ["shield", "regen", "retaliate", "slash", "strengthen", "weaken"].includes(category)
    ? category
    : null;
}

function getEquippedSpecialOrbAbilityCategories() {
  return [...document.querySelectorAll(".orb-slot-special .orb-icon")]
    .map(icon => getOrbAbilityCategory(icon.dataset.orbId?.replace(/^orb_special_/, "")))
    .filter(Boolean);
}

function isAbilityOrbCategory(category) {
  return ["shield", "regen", "retaliate", "slash", "strengthen", "weaken"].includes(category);
}

function hasAbilityForOrbCategory(category) {
  if (!isAbilityOrbCategory(category)) return true;
  const definition = mutantDefinitions[currentMutant];
  return Boolean(definition && getMutantOrbAbilityCategory(definition) === category) ||
    getEquippedSpecialOrbAbilityCategories().includes(category);
}

function updateBasicOrbDisabledStates() {
  document.querySelectorAll(".orb-slot .orb-icon").forEach(icon => {
    const category = getOrbAbilityCategory(
      (icon.dataset.orbId || "").replace(/^orb_basic_/, "")
    );
    if (!isAbilityOrbCategory(category)) return;
    icon.classList.toggle("orb-disabled", !hasAbilityForOrbCategory(category));
  });
}

function getEquippedSpecialOrbValue(category) {
  const orbs = specialOrbs[category];
  if (!orbs) return null;
  for (const icon of document.querySelectorAll(".orb-slot-special .orb-icon")) {
    const orbId = icon.dataset.orbId || "";
    if (Object.prototype.hasOwnProperty.call(orbs, orbId)) {
      return orbs[orbId];
    }
  }
  return null;
}

function getEquippedBasicOrbPercentage(category) {
  const orbs = basicOrbs[category];
  if (!orbs) return 0;
  if (isAbilityOrbCategory(category) && !hasAbilityForOrbCategory(category)) return 0;
  return [...document.querySelectorAll(".orb-slot .orb-icon")]
    .reduce((total, icon) => {
      const orbValue = orbs[icon.dataset.orbId];
      return total + (Number.isFinite(orbValue) ? orbValue : 0);
    }, 0);
}

function getEquippedSpecialOrbAbility() {
  for (const icon of document.querySelectorAll(".orb-slot-special .orb-icon")) {
    const orbId = icon.dataset.orbId || "";
    const category = getOrbAbilityCategory(orbId.replace(/^orb_special_/, ""));
    if (!category) continue;
    for (const orbs of Object.values(specialOrbs)) {
      if (Object.prototype.hasOwnProperty.call(orbs, orbId)) {
        return { category, percentage: orbs[orbId] };
      }
    }
  }
  return null;
}

function renderOrbSelectors(slotKind, definition) {
  const container = document.querySelector("#orbs-menu .orbs-container");
  if (!container) return;
  const catalog = slotKind === "special" ? specialOrbs : basicOrbs;
  const abilityCategory = getMutantOrbAbilityCategory(definition);
  const abilityCategories = ["shield", "regen", "retaliate", "slash", "strengthen", "weaken"];
  const availableAbilityCategories = new Set([
    abilityCategory,
    ...getEquippedSpecialOrbAbilityCategories()
  ].filter(Boolean));
  const entries = Object.entries(catalog).flatMap(([category, orbs]) => {
    const shouldShow = slotKind === "special"
      ? category === "speed" || (abilityCategories.includes(category) && category !== abilityCategory)
      : currentOrbFilter === "stats"
        ? category === "attack" || category === "life"
        : currentOrbFilter === "ability"
          ? availableAbilityCategories.has(category)
          : category === "attack" || category === "life" || availableAbilityCategories.has(category);
    if (!shouldShow) return [];
    return Object.entries(orbs).map(([id, value]) => ({ id, value }));
  });
  container.replaceChildren();
  entries.forEach(({ id, value }) => {
    const selector = document.createElement("div");
    selector.className = "orb-selector";
    selector.dataset.orbId = id;
    selector.dataset.orbValue = String(value);
    const name = document.createElement("span");
    name.className = "text orb-selector-text";
    name.textContent = localisation[id.toLowerCase()] || id;
    const icon = document.createElement("img");
    icon.className = "orb-selector-icon";
    icon.src = `https://s-ak.kobojo.com/mutants/assets/mobile/thumbnails/${id}.png`;
    icon.alt = name.textContent;
    const background = document.createElement("img");
    background.className = "orb-selector-bg";
    background.src = "../IMG/mutopedia/fx_item_hc_small_orbs.png";
    background.alt = "";
    const equip = document.createElement("div");
    equip.className = "orb-equip";
    equip.setAttribute("role", "button");
    equip.setAttribute("tabindex", "0");
    equip.setAttribute("aria-label", `Equipar ${name.textContent}`);
    const equipText = document.createElement("span");
    equipText.className = "text equip-text";
    equipText.textContent = "Equipar";
    const equipButton = document.createElement("img");
    equipButton.className = "equip-button";
    equipButton.src = "../IMG/mutopedia/orb_equip_button.png";
    equipButton.alt = "";
    equip.append(equipText, equipButton);
    equip.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      if (!selectedOrbSlot?.isConnected) return;
      selectedOrbSlot.querySelector(".orb-delete")?.remove();
      selectedOrbSlot.querySelector(".orb-icon")?.remove();
      const equippedIcon = document.createElement("img");
      equippedIcon.className = "orb-icon";
      equippedIcon.src = icon.src;
      equippedIcon.alt = name.textContent;
      equippedIcon.dataset.orbId = id;
      equippedIcon.dataset.orbValue = selector.dataset.orbValue;
      selectedOrbSlot.appendChild(equippedIcon);
      renderOrbDeleteButton(selectedOrbSlot);
      setOrbSelectionVisuals(true, selectedOrbSlot);
      const code = currentMutant;
      const definition = mutantDefinitions[code];
      if (code && definition) {
        updateProfileStats(code, getMutantName(code), definition, selectedVariant);
      }
    });
    equip.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        equip.click();
      }
    });
    selector.append(name, icon, background, equip);
    container.appendChild(selector);
  });
  updateOrbScrollbar();
}

function renderOrbSlots(slots, code) {
  const container = document.querySelector(".orbs");
  if (!container) return;
  const signature = slots.join(";");
  if (orbSlotsOwnerCode === code && orbSlotsSignature === signature) {
    container.classList.toggle("is-hidden", slots.length === 0);
    return;
  }
  closeOrbsMenu();
  selectedOrbSlot = null;
  orbSlotsOwnerCode = code;
  orbSlotsSignature = signature;
  container.replaceChildren();
  slots.forEach(slot => {
    const orbSlot = document.createElement("div");
    orbSlot.className = slot === "s" ? "orb-slot-special" : "orb-slot";
    orbSlot.setAttribute("role", "button");
    orbSlot.setAttribute("tabindex", "0");
    orbSlot.setAttribute("aria-label", slot === "s" ? "Abrir orbes especiales" : "Abrir orbes normales");
    const background = document.createElement("img");
    background.className = "orb-bg";
    background.src = `https://s-ak.kobojo.com/mutants/assets/mobile/hud/orb/${slot === "s" ? "orb_slot_spe" : "orb_slot"}.png`;
    background.alt = slot === "s" ? "Orbe especial" : "Orbe normal";
    orbSlot.appendChild(background);
    const activateMenu = event => {
      event.preventDefault();
      event.stopPropagation();
      openOrbsMenu(orbSlot, slot === "s" ? "special" : "basic");
    };
    orbSlot.addEventListener("click", activateMenu);
    orbSlot.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        activateMenu(event);
      }
    });
    container.appendChild(orbSlot);
  });
  container.classList.toggle("is-hidden", slots.length === 0);
}

function clearMutantDisplay(container) {
  mutantAnimationInstance?.destroy();
  mutantAnimationInstance = null;
  container.querySelectorAll(".mutant-anim-canvas").forEach(canvas => canvas.remove());
  container.querySelectorAll(".mutant-fallback").forEach(image => image.remove());
}

function setMutantFallbackImage(container, url) {
  clearMutantDisplay(container);
  const image = document.createElement("img");
  image.className = "mutant-fallback";
  image.src = url;
  image.alt = "";
  container.appendChild(image);
}

async function loadMutantImage(code, variant = null, requestId = profileRequestId) {
  const container = document.querySelector(".mutant");
  if (!container || requestId !== profileRequestId || code !== currentMutant) return;
  clearMutantDisplay(container);
  if (window.MutantAnim?.createStandalone) {
    try {
      const animation = await window.MutantAnim.createStandalone(
        container,
        code,
        variant,
        () => requestId === profileRequestId && code === currentMutant
      );
      if (requestId !== profileRequestId || code !== currentMutant) {
        animation?.destroy();
        return;
      }
      if (animation) {
        mutantAnimationInstance = animation;
        return;
      }
    } catch (error) {
      if (requestId !== profileRequestId || code !== currentMutant) return;
      console.warn("No se pudo cargar la animación standalone:", code, error);
    }
  }
  if (requestId !== profileRequestId || code !== currentMutant) return;
  let paths = [];
  if (!variant) {
    paths = [`../../PNG/${code}.png`, `../../PNG HD/${code}.png`];
  } else if (variant.type === "base") {
    paths = [`../../PNG/V${variant.value}/${code}.png`, `../../PNG HD/V${variant.value}/${code}.png`];
  } else if (variant.type === "skin") {
    paths = [`../../PNG/VR/${code}_${variant.value}.png`, `../../PNG HD/VR/${code}_${variant.value}.png`];
  }
  for (let p of paths) {
    const imageExists = await checkImage(p);
    if (requestId !== profileRequestId || code !== currentMutant) return;
    if (imageExists) {
      setMutantFallbackImage(container, p);
      return;
    }
  }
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
  if (requestId !== profileRequestId || code !== currentMutant) return;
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
    container.classList.add("is-hidden");
    return;
  }
  container.classList.remove("is-hidden");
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
  if (selectedIndex === -1) {
    if (!currentVariant) {
      selectedVariant = null;
      return;
    }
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
  } else {
    selectedVariant = null;
  }
}

async function toggleVariant(variant, el, code) {
  if (code !== currentMutant) return;
  const basic = mutantBasicStatus[code] !== false;
  if (selectedVariant && JSON.stringify(selectedVariant) === JSON.stringify(variant)) {
    if (!basic && variant.type === 'skin') {
      return;
    }
  }
  const requestId = ++profileRequestId;
  if (selectedVariant && JSON.stringify(selectedVariant) === JSON.stringify(variant)) {
    selectedVariant = null;
    el.querySelector(".skin-background").src = "https://s-ak.kobojo.com/mutants/assets/mobile/hud/mutopedia/btn_black.png";
    updateProfileType(code, mutantTypes[code] || "normal", null);
    updateProfileStats(code, getMutantName(code), mutantDefinitions[code]);
    await loadMutantImage(code, null, requestId);
    return;
  }
  selectedVariant = variant;
  document.querySelectorAll(".skin-background").forEach(bg => {
    bg.src = "https://s-ak.kobojo.com/mutants/assets/mobile/hud/mutopedia/btn_black.png";
  });
  el.querySelector(".skin-background").src = "https://s-ak.kobojo.com/mutants/assets/mobile/hud/mutopedia/btn_white.png";
  updateProfileType(code, mutantTypes[code] || "normal", variant);
  updateProfileStats(code, getMutantName(code), mutantDefinitions[code], variant);
  if (variant.type === 'base') {
    await loadMutantImage(code, variant, requestId);
  } else if (variant.type === 'skin') {
    await loadMutantImage(code, variant, requestId);
  } else {
    await loadMutantImage(code, null, requestId);
  }
}
function initProfileEmpty() {
  document.querySelector("#profil").classList.remove("has-mutant");
  document.querySelector(".versions").classList.add("is-hidden");
  document.querySelector(".type").classList.remove("is-visible");
  document.querySelector(".profil-genes").classList.remove("single-gene");
}

function refreshStatsForCurrentLevel() {
  if (currentMutant && mutantDefinitions[currentMutant]) {
    updateProfileStats(
      currentMutant,
      getMutantName(currentMutant),
      mutantDefinitions[currentMutant],
      selectedVariant
    );
  }
}

function finishLevelEdit(levelText, commit = true) {
  if (!levelText.isContentEditable) return;

  const previousLevel = levelText.dataset.level || "1";
  const requestedLevel = levelText.textContent.trim();
  const level = Number(requestedLevel);
  const validLevel = /^\d+$/.test(requestedLevel) &&
    Number.isSafeInteger(level) &&
    level >= 1;

  if (commit && requestedLevel && !validLevel) {
    window.alert("Ingresa un nivel entero mayor que 0.");
  }

  const nextLevel = commit && validLevel ? String(level) : previousLevel;
  levelText.dataset.level = nextLevel;
  levelText.textContent = nextLevel;
  levelText.removeAttribute("contenteditable");
  levelText.removeAttribute("inputmode");
  levelText.removeAttribute("role");
  levelText.removeAttribute("aria-label");

  if (nextLevel !== previousLevel) refreshStatsForCurrentLevel();
}

function startLevelEdit(levelText) {
  if (levelText.isContentEditable) return;

  levelText.setAttribute("contenteditable", "true");
  levelText.setAttribute("inputmode", "numeric");
  levelText.setAttribute("role", "textbox");
  levelText.setAttribute("aria-label", "Nivel del mutante");
  levelText.textContent = "";
  levelText.focus();

  const selection = window.getSelection();
  const range = document.createRange();
  range.selectNodeContents(levelText);
  range.collapse(false);
  if (selection) {
    selection.removeAllRanges();
    selection.addRange(range);
  }
}

function initLevelEditor() {
  const levelControl = document.querySelector(".level");
  const levelText = document.querySelector(".level-text");
  if (!levelControl || !levelText) return;

  levelControl.addEventListener("click", () => startLevelEdit(levelText));
  levelText.addEventListener("input", () => {
    const digits = levelText.textContent.replace(/\D/g, "");
    if (levelText.textContent !== digits) levelText.textContent = digits;
  });
  levelText.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      event.stopPropagation();
      finishLevelEdit(levelText);
      levelText.blur();
    } else if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      finishLevelEdit(levelText, false);
      levelText.blur();
    }
  });
  levelText.addEventListener("blur", () => finishLevelEdit(levelText));
  levelControl.addEventListener("keydown", event => {
    if (levelText.isContentEditable) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      startLevelEdit(levelText);
    }
  });
}

function updateDescriptionScrollbar() {
  const description = document.querySelector(".description");
  const track = document.querySelector(".historyScroll-line");
  const thumb = document.querySelector(".historytScroll-thumb");
  if (!description || !track || !thumb) return;

  const maxScroll = description.scrollHeight - description.clientHeight;
  const canScroll = maxScroll > 1;
  track.classList.toggle("is-hidden", !canScroll);
  thumb.classList.toggle("is-hidden", !canScroll);
  if (!canScroll) {
    description.scrollTop = 0;
    thumb.setAttribute("aria-valuenow", "0");
    thumb.style.top = "0px";
    return;
  }

  const trackHeight = track.clientHeight;
  const thumbHeight = Math.min(
    trackHeight,
    Math.max(Math.min(45, trackHeight), trackHeight * description.clientHeight / description.scrollHeight)
  );
  thumb.style.height = `${thumbHeight}px`;
  const scrollProgress = description.scrollTop / maxScroll;
  const thumbTravel = Math.max(0, trackHeight - thumb.offsetHeight);
  thumb.style.top = `${scrollProgress * thumbTravel}px`;
  thumb.setAttribute("aria-valuenow", String(Math.round(scrollProgress * 100)));
}

function updateHorizontalScrollbar(container, track, thumb) {
  if (!container || !track || !thumb) return;
  const maxScroll = container.scrollWidth - container.clientWidth;
  const canScroll = maxScroll > 1;
  track.classList.toggle("is-hidden", !canScroll);
  thumb.classList.toggle("is-hidden", !canScroll);
  if (!canScroll) {
    container.scrollLeft = 0;
    thumb.setAttribute("aria-valuenow", "0");
    thumb.style.left = `${track.offsetLeft}px`;
    return;
  }
  const trackWidth = track.clientWidth;
  const thumbWidth = Math.min(
    trackWidth,
    Math.max(Math.min(45, trackWidth), trackWidth * container.clientWidth / container.scrollWidth)
  );
  thumb.style.width = `${thumbWidth}px`;
  const scrollProgress = container.scrollLeft / maxScroll;
  const thumbTravel = Math.max(0, trackWidth - thumb.offsetWidth);
  thumb.style.left = `${track.offsetLeft + scrollProgress * thumbTravel}px`;
  thumb.setAttribute("aria-valuenow", String(Math.round(scrollProgress * 100)));
}

function initHorizontalScrollbar(container, track, thumb) {
  if (!container || !track || !thumb) return;
  const update = () => updateHorizontalScrollbar(container, track, thumb);
  container.addEventListener("scroll", update);
  container.addEventListener("wheel", event => {
    if (container.scrollWidth <= container.clientWidth) return;
    const delta = event.deltaX || event.deltaY;
    if (!delta) return;
    event.preventDefault();
    container.scrollLeft += delta;
  }, { passive: false });
  let dragOffset = null;
  thumb.addEventListener("pointerdown", event => {
    if (container.scrollWidth <= container.clientWidth) return;
    event.preventDefault();
    dragOffset = event.clientX - thumb.getBoundingClientRect().left;
    thumb.setPointerCapture(event.pointerId);
  });
  thumb.addEventListener("pointermove", event => {
    if (dragOffset === null) return;
    const trackRect = track.getBoundingClientRect();
    const thumbRect = thumb.getBoundingClientRect();
    const thumbTravel = trackRect.width - thumbRect.width;
    if (thumbTravel <= 0) return;
    const progress = Math.max(0, Math.min(
      1,
      (event.clientX - trackRect.left - dragOffset) / thumbTravel
    ));
    container.scrollLeft = progress * (container.scrollWidth - container.clientWidth);
  });
  const stopDragging = () => {
    dragOffset = null;
  };
  thumb.addEventListener("pointerup", stopDragging);
  thumb.addEventListener("pointercancel", stopDragging);
  thumb.addEventListener("lostpointercapture", stopDragging);
  thumb.addEventListener("keydown", event => {
    const pageStep = container.clientWidth;
    const keySteps = {
      ArrowRight: 40,
      ArrowLeft: -40,
      PageDown: pageStep,
      PageUp: -pageStep,
      Home: -container.scrollLeft,
      End: container.scrollWidth - container.clientWidth - container.scrollLeft
    };
    if (!(event.key in keySteps)) return;
    event.preventDefault();
    container.scrollLeft += keySteps[event.key];
  });
  window.addEventListener("resize", update);
  update();
}

function initBingoScrollbar() {
  const container = document.getElementById("bingo-buttons");
  const wrapper = document.querySelector(".bingos-scroll");
  if (!container || !wrapper) return;
  initHorizontalScrollbar(
    container,
    wrapper.querySelector(".bingosScroll-line"),
    wrapper.querySelector(".bingosScroll-thumb")
  );
  let activePointerId = null;
  let startX = 0;
  let startingScrollLeft = 0;
  let isDragging = false;
  let suppressClick = false;
  container.addEventListener("dragstart", event => event.preventDefault());
  container.addEventListener("pointerdown", event => {
    if (event.button !== 0 || event.isPrimary === false) return;
    activePointerId = event.pointerId;
    startX = event.clientX;
    startingScrollLeft = container.scrollLeft;
    isDragging = false;
    suppressClick = false;
  });
  document.addEventListener("pointermove", event => {
    if (event.pointerId !== activePointerId) return;
    const deltaX = event.clientX - startX;
    if (!isDragging && Math.abs(deltaX) < 5) return;
    isDragging = true;
    container.classList.add("is-dragging");
    container.scrollLeft = startingScrollLeft - deltaX;
    event.preventDefault();
  }, { passive: false });
  const stopDragging = event => {
    if (event.pointerId !== activePointerId) return;
    suppressClick = isDragging && event.type === "pointerup";
    activePointerId = null;
    isDragging = false;
    container.classList.remove("is-dragging");
  };
  document.addEventListener("pointerup", stopDragging);
  document.addEventListener("pointercancel", stopDragging);
  container.addEventListener("click", event => {
    if (!suppressClick) return;
    suppressClick = false;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);
}

function initOrbScrollbar() {
  const container = document.getElementById("orb-list");
  const wrapper = document.querySelector(".orb-scroll");
  if (!container || !wrapper) return;
  initHorizontalScrollbar(
    container,
    wrapper.querySelector(".bingosScroll-line"),
    wrapper.querySelector(".bingosScroll-thumb")
  );
}

function updateOrbScrollbar() {
  const container = document.getElementById("orb-list");
  const wrapper = document.querySelector(".orb-scroll");
  if (!container || !wrapper) return;
  updateHorizontalScrollbar(
    container,
    wrapper.querySelector(".bingosScroll-line"),
    wrapper.querySelector(".bingosScroll-thumb")
  );
}

function initDescriptionScrollbar() {
  const wrapper = document.querySelector(".description-scroll");
  const description = document.querySelector(".description");
  const track = wrapper?.querySelector(".historyScroll-line");
  const thumb = wrapper?.querySelector(".historytScroll-thumb");
  if (!wrapper || !description || !track || !thumb || wrapper.dataset.initialized) return;
  if (document.getElementById("page-stats")?.classList.contains("is-hidden")) return;
  wrapper.dataset.initialized = "true";
  const descriptionStyle = getComputedStyle(description);
  const descriptionWidth = description.offsetWidth;
  const descriptionHeight = description.offsetHeight;
  wrapper.style.position = "absolute";
  wrapper.style.top = descriptionStyle.top;
  wrapper.style.left = "auto";
  wrapper.style.right = "auto";
  wrapper.style.marginLeft = descriptionStyle.marginLeft;
  wrapper.style.width = `${descriptionWidth}px`;
  wrapper.style.height = `${descriptionHeight}px`;
  description.style.top = "0";
  description.style.left = "0";
  description.style.margin = "0";
  description.style.width = "100%";
  description.style.height = "100%";
  description.style.paddingRight = "40px";
  description.style.boxSizing = "border-box";
  description.style.overflow = "hidden";
  track.style.backgroundImage = 'url("../IMG/mutopedia/scroll_line_vertical.png")';
  track.style.backgroundRepeat = "no-repeat";
  track.style.backgroundPosition = "center";
  track.style.backgroundSize = "100% 100%";
  thumb.style.touchAction = "none";
  description.addEventListener("scroll", updateDescriptionScrollbar);
  description.addEventListener("wheel", event => {
    if (description.scrollHeight <= description.clientHeight) return;
    event.preventDefault();
    description.scrollTop += event.deltaY;
  }, { passive: false });
  let dragOffset = null;
  thumb.addEventListener("pointerdown", event => {
    if (description.scrollHeight <= description.clientHeight) return;
    event.preventDefault();
    dragOffset = event.clientY - thumb.getBoundingClientRect().top;
    thumb.setPointerCapture(event.pointerId);
  });
  thumb.addEventListener("pointermove", event => {
    if (dragOffset === null) return;
    const trackRect = track.getBoundingClientRect();
    const thumbRect = thumb.getBoundingClientRect();
    const thumbTravel = trackRect.height - thumbRect.height;
    if (thumbTravel <= 0) return;
    const progress = Math.max(0, Math.min(
      1,
      (event.clientY - trackRect.top - dragOffset) / thumbTravel
    ));
    description.scrollTop = progress * (description.scrollHeight - description.clientHeight);
  });
  const stopDragging = () => {
    dragOffset = null;
  };
  thumb.addEventListener("pointerup", stopDragging);
  thumb.addEventListener("pointercancel", stopDragging);
  thumb.addEventListener("lostpointercapture", stopDragging);
  thumb.addEventListener("keydown", event => {
    const pageStep = description.clientHeight;
    const keySteps = {
      ArrowDown: 40,
      ArrowUp: -40,
      PageDown: pageStep,
      PageUp: -pageStep,
      Home: -description.scrollTop,
      End: description.scrollHeight - description.clientHeight - description.scrollTop
    };
    if (!(event.key in keySteps)) return;
    event.preventDefault();
    description.scrollTop += keySteps[event.key];
  });

  updateDescriptionScrollbar();
}

function addGlowToSelector(selector) {
  const existing = selector.querySelector('.b-selected');
  if (existing) existing.remove();
  const glowImg = document.createElement('img');
  glowImg.className = 'b-selected';
  glowImg.src = '../IMG/mutopedia/glow.png';
  const iconDiv = selector.querySelector('.b-mutant-icon');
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
  document.querySelectorAll('.b-selector .b-selected').forEach(img => img.remove());
}

document.addEventListener("DOMContentLoaded", async () => {
  console.log("Inicializando...");
  initHeaderNavigation();
  initMutopediaFilters();
  initProfileEmpty();
  initLevelEditor();
  initDescriptionScrollbar();
  initOrbsMenu();
  initOrbScrollbar();
  await Promise.all([preloadAllMutants(), ensureGameDefinitionsLoaded()]);
  generateMutopediaGrid();
  await loadGachaTags();
  renderBingoButtons();
  initBingoScrollbar();
  document.querySelectorAll('#bingo-buttons .bingo-selector').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const url = btn.dataset.url;
      if (url) selectBingo(url);
    });
  });
  const firstBtn = document.querySelector('#bingo-buttons .bingo-selector');
  if (firstBtn) {
    const defaultUrl = firstBtn.dataset.url;
    if (defaultUrl) {
      await selectBingo(defaultUrl, true);
    }
  }
  console.log("Inicialización completa.");
});