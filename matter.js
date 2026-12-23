// Matter is the resting state; materials appear as occasional events.
const materialWord = document.getElementById("material-word");
const materialNames = [
  "Silicon",
  "Silk",
  "Slime",
  "Obsidian",
  "Clay",
  "Stone",
  "Neurons",
  "Mercury",
  "Hafnium",
  "Colloids",
  "Flint",
  "Glass",
  "Proteins",
  "Hydrogels",
  "DNA",
  "Carbon",
  "Quartz",
  "Gold",
  "Ectoplasm",
  "Azoth",
  "Phlogiston",
  "Steel",
  "Aether",
  "Poison",
  "Venom",
  "Blood",
  "Ambrosia",
  "Crystals",
  "Graphene",
  "Dust",
  "Hormones",
  "Pharmakon",
  "Mirrors",
];
let lastMaterial = null,
  materialBag = [];
function nextMaterial() {
  if (lastMaterial === null) {
    lastMaterial = "Silicon";
    return lastMaterial;
  }
  // With no adjacent Silicon repeats, a 1/3 chance after other materials gives a 25% long-run share.
  if (lastMaterial !== "Silicon" && Math.random() < 1 / 3) {
    lastMaterial = "Silicon";
    return lastMaterial;
  }
  if (!materialBag.length) materialBag = materialNames.filter((w) => w !== "Silicon");
  const eligible = materialBag.filter((w) => w !== lastMaterial);
  const choices = eligible.length ? eligible : materialBag;
  const name = choices[Math.floor(Math.random() * choices.length)];
  materialBag.splice(materialBag.indexOf(name), 1);
  lastMaterial = name;
  return name;
}
let materialTimer,
  materialFrames,
  materialBusy = false;
function scrambleMaterial(target, done) {
  clearInterval(materialFrames);
  if (motion.matches) {
    materialWord.textContent = target;
    materialWord.classList.toggle("transmuted", target !== "Matter");
    done();
    return;
  }
  let frame = 0;
  materialWord.classList.add("scrambling");
  const alphabet = "abcdefghijklmnopqrstuvwxyz";
  materialFrames = setInterval(() => {
    frame++;
    const n = Math.min(target.length, Math.floor((frame * target.length) / 12));
    materialWord.textContent =
      target.slice(0, n) +
      Array.from(
        { length: target.length - n },
        () => alphabet[Math.floor(Math.random() * alphabet.length)],
      ).join("");
    if (frame >= 12) {
      clearInterval(materialFrames);
      materialWord.textContent = target;
      materialWord.classList.remove("scrambling");
      materialWord.classList.toggle("transmuted", target !== "Matter");
      done();
    }
  }, 60);
}
function scheduleMaterial(first = false) {
  clearTimeout(materialTimer);
  if (!motion.matches && !document.hidden && !document.getElementById("index").hidden)
    materialTimer = setTimeout(
      transmuteMaterial,
      first ? 2000 + Math.random() * 1000 : 3500 + Math.random() * 2000,
    );
}
function transmuteMaterial() {
  if (materialBusy) return;
  clearTimeout(materialTimer);
  materialBusy = true;
  const name = nextMaterial();
  scrambleMaterial(name, () => {
    materialTimer = setTimeout(
      () =>
        scrambleMaterial("Matter", () => {
          materialBusy = false;
          scheduleMaterial();
        }),
      650 + Math.random() * 200,
    );
  });
}
function resetMaterial() {
  clearTimeout(materialTimer);
  clearInterval(materialFrames);
  materialBusy = false;
  materialWord.textContent = "Matter";
  materialWord.classList.remove("scrambling", "transmuted");
  scheduleMaterial(true);
}
materialWord.addEventListener("pointerenter", (e) => {
  if (!mobile.matches && e.pointerType === "mouse") transmuteMaterial();
});
materialWord.addEventListener("click", () => {
  transmuteMaterial();
});
materialWord.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    transmuteMaterial();
  }
});
window.addEventListener("hashchange", resetMaterial);
document.addEventListener("visibilitychange", resetMaterial);
motion.addEventListener("change", resetMaterial);
resetMaterial();
