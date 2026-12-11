function getSlug() { return new URLSearchParams(window.location.search).get("slug"); }
function findRecipeBySlug(slug) { return Array.isArray(window.RECIPES) ? window.RECIPES.find(r => r.slug === slug) || null : null; }
function formatNumberNL(n) {
  const rounded = Math.round(n * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : String(rounded).replace(".", ",");
}
function formatQty(qty, unit) {
  if (qty === null || qty === undefined || qty === "") return "";
  const num = typeof qty === "number" ? qty : parseFloat(qty);
  if (Number.isNaN(num)) return unit ? `${qty} ${unit}` : String(qty);
  const s = formatNumberNL(num);
  return unit ? `${s} ${unit}` : s;
}
function normalizeIngredientLabel(value = "") {
  return String(value)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function gramsPerTeaspoon(label = "") {
  const name = normalizeIngredientLabel(label);

  // Approximate kitchen conversions for ingredients that are useful to measure by spoon.
  if (name.includes("droge gist")) return 3.1;
  if (name.includes("zout")) return 5.5;
  if (name.includes("bakpoeder")) return 4;
  if (name.includes("baksoda") || name.includes("zuiveringszout")) return 4.6;
  if (name.includes("donkerbruine suiker") || name.includes("bruine suiker")) return 4.5;
  if (name.includes("suiker") || name.includes("vanillesuiker")) return 4;
  if (name.includes("cacaopoeder")) return 2.5;

  if (name.includes("chilivlok") || name.includes("chiliflakes") || name.includes("chilipoeder")) return 2.5;
  if (name.includes("paprikapoeder")) return 2.3;
  if (name.includes("komijn")) return 2.1;
  if (name.includes("korianderpoeder")) return 2;
  if (name.includes("oregano")) return 1;
  if (name.includes("ras el hanout")) return 2.5;
  if (name.includes("za'atar") || name.includes("za’atar")) return 2.5;
  if (name.includes("bbq-kruiden")) return 2.5;
  if (name.includes("zwarte peper") || name.includes("gemalen zwarte peper") || name === "peper") return 2.3;
  if (name.includes("sesamzaad")) return 3;

  if (name === "miso" || name.includes("misopasta")) return 6;
  if (name.includes("mayonaise")) return 5;
  if (name.includes("mosterd")) return 5;
  if (name.includes("harissa")) return 5;
  if (name.includes("sriracha")) return 5;
  if (name.includes("currypasta")) return 5;
  if (name.includes("tamarinde")) return 5;
  if (name.includes("honing")) return 7;
  if (name.includes("olijfolie") || name.includes("sesamolie") || name.includes("neutrale olie")) return 4.5;

  if (name === "boter" || name.includes("koude boter")) return 4.7;
  if (name === "bloem") return 2.7;
  if (name.includes("panko") || name.includes("paneermeel")) return 1.7;
  if (name.includes("verse gember") || name.includes("geraspte gember")) return 2;

  return null;
}

function formatSpoonMeasureFromGrams(grams, label) {
  const gramsPerTl = gramsPerTeaspoon(label);
  if (!gramsPerTl || grams <= 0 || grams > 45) return null;

  const teaspoons = grams / gramsPerTl;
  if (teaspoons >= 3) return formatQty(teaspoons / 3, "el");
  return formatQty(teaspoons, "tl");
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value ?? "";
}
function renderError(message) {
  setText("recipe-title", "Recept niet gevonden");
  setText("recipe-subtitle", message);
}
function renderRecipe(recipe) {
  document.title = `${recipe.title} — Chef Lil J`;
  setText("recipe-kicker", recipe.kicker || recipe.type?.[0] || "");
  setText("recipe-title", recipe.title || "");
  setText("recipe-subtitle", recipe.description || "");
  setText("meta-time", recipe.time || "");
  setText("meta-level", recipe.level || "");

  const imageWrap = document.getElementById("recipe-image-wrap");
  const image = document.getElementById("recipe-image");
  const useStepPlanAsHero = Boolean(recipe.detailImage) &&
    ["pizza-basisdeeg", "vietnamese-spring-rolls"].includes(recipe.slug);
  const heroImage = useStepPlanAsHero ? recipe.detailImage : recipe.image;
  if (heroImage && image && imageWrap) {
    image.src = /^(data:|https?:)/i.test(heroImage) ? heroImage : `../${heroImage}`;
    image.alt = useStepPlanAsHero
      ? recipe.detailImageAlt || `Stappenplan voor ${recipe.title}`
      : recipe.title;
    if (useStepPlanAsHero) {
      image.style.aspectRatio = "auto";
      image.style.height = "auto";
      image.style.objectFit = "contain";
    }
    imageWrap.hidden = false;
  }

  const referenceImageWrap = document.getElementById("recipe-reference-image-wrap");
  const referenceImage = document.getElementById("recipe-reference-image");
  if (recipe.detailImage && !useStepPlanAsHero && referenceImage && referenceImageWrap) {
    referenceImage.src = `../${recipe.detailImage}`;
    referenceImage.alt = recipe.detailImageAlt || `Stappenplan voor ${recipe.title}`;
    referenceImageWrap.hidden = false;
  }

  const notesSection = document.getElementById("recipe-notes-section");
  if (recipe.notes && notesSection) {
    setText("recipe-notes", recipe.notes);
    notesSection.hidden = false;
  }

  const baseServings = recipe.servings ?? 2;
  let currentServings = baseServings;
  let useSpoons = false;
  const servingsOut = document.getElementById("servings");
  const metaServings = document.getElementById("meta-servings");
  if (servingsOut) servingsOut.textContent = baseServings;
  if (metaServings) metaServings.textContent = baseServings;

  const ingList = document.getElementById("ing-list");
  if (!ingList) return;
  (recipe.ingredients || []).forEach(item => {
    if (item?.type === "divider") {
      const divider = document.createElement("li");
      divider.className = "ingredient-section-divider";
      if (item.label) {
        const heading = document.createElement("div");
        heading.className = "ingredient-section-title";
        heading.textContent = item.label;
        divider.appendChild(heading);
      } else {
        divider.setAttribute("aria-hidden", "true");
        divider.innerHTML = '<hr class="subdivider">';
      }
      ingList.appendChild(divider);
      return;
    }
    const li = document.createElement("li");
    li.dataset.qty = item?.qty ?? "";
    li.dataset.unit = item?.unit ?? "";
    li.dataset.label = item?.label ?? "";
    const qty = document.createElement("span");
    qty.className = "ing-qty";
    qty.textContent = formatQty(item?.qty, item?.unit);
    let label;
    if (item?.linkTo) {
      label = document.createElement("a");
      label.className = "ingredient-name ingredient-recipe-link";
      label.href = `recept.html?slug=${item.linkTo}`;
    } else {
      label = document.createElement("span");
      label.className = "ingredient-name";
    }
    label.textContent = item?.label ?? "";
    li.append(qty, label);
    ingList.appendChild(li);
  });

  const stepList = document.getElementById("step-list");
  const prepChecks = [];
  const stepChecks = [];
  let prepStepCheck = null;
  let stepProgress, stepReset;

  function updateStepProgress() {
    if (stepProgress) stepProgress.textContent = stepChecks.filter(box => box.checked).length + " van " + stepChecks.length + " stappen klaar";
    if (stepReset) stepReset.disabled = ![...stepChecks, ...prepChecks].some(box => box.checked);
  }
  function markStep(box, done) {
    box.checked = done;
    box.closest(".step").classList.toggle("step-done", done);
  }
  function markPrep(box, done) {
    box.checked = done;
    box.closest(".prep-group").classList.toggle("prep-done", done);
  }
  if (stepList) {
    const heading = document.createElement("h2");
    heading.className = "section-title";
    heading.textContent = "Bereiding";
    const controls = document.createElement("div");
    controls.className = "step-controls";
    stepProgress = document.createElement("span");
    stepProgress.setAttribute("aria-live", "polite");
    stepReset = document.createElement("button");
    stepReset.type = "button";
    stepReset.textContent = "Opnieuw";
    stepReset.addEventListener("click", () => {
      stepChecks.forEach(box => markStep(box, false));
      prepChecks.forEach(box => markPrep(box, false));
      updateStepProgress();
    });
    controls.append(stepProgress, stepReset);
    stepList.before(heading, controls);
  }
  (recipe.steps || []).forEach((text, index) => {
    const li = document.createElement("li");
    li.className = "step step-checkable";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "step-check";
    checkbox.setAttribute("aria-label", "Stap " + (index + 1) + " klaar");
    const content = document.createElement("div");
    content.className = "step-content";
    if (typeof text === "string") {
      const p = document.createElement("p");
      p.textContent = text;
      content.appendChild(p);
    } else {
      const title = document.createElement("h3");
      title.className = "step-title";
      title.textContent = text.title || "";
      content.appendChild(title);
      const actions = document.createElement("ul");
      actions.className = "step-actions";
      (text.lines || []).forEach(line => {
        const action = document.createElement("li");
        action.textContent = line;
        actions.appendChild(action);
      });
      content.appendChild(actions);
    }
    stepChecks.push(checkbox);
    if (index === 0 && recipe.miseEnPlace) {
      prepStepCheck = checkbox;
      const prepList = document.createElement("div");
      prepList.className = "prep-groups";
      let group = null;
      (recipe.prepIngredients || recipe.ingredients || []).forEach(item => {
        if (item.type === "divider" || !group) {
          group = document.createElement("div");
          group.className = "prep-group";
          const title = document.createElement("label");
          title.className = "prep-group-title";
          const check = document.createElement("input");
          check.type = "checkbox";
          check.className = "prep-check";
          const titleText = document.createElement("span");
          titleText.textContent = item.type === "divider" ? item.label || "Apart klaarzetten" : "Klaarzetten";
          title.append(check, titleText);
          group.appendChild(title);
          prepChecks.push(check);
          check.addEventListener("change", () => {
            markPrep(check, check.checked);
            if (prepStepCheck) markStep(prepStepCheck, prepChecks.every(box => box.checked));
            updateStepProgress();
          });
          prepList.appendChild(group);
          if (item.type === "divider") return;
        }
        const row = document.createElement("div");
        row.className = "prep-ingredient";
        row.dataset.qty = item.qty ?? "";
        row.dataset.unit = item.unit ?? "";
        row.dataset.label = item.label ?? "";
        const qty = document.createElement("span");
        qty.className = "ing-qty";
        qty.textContent = formatQty(item.qty, item.unit);
        const name = document.createElement(item.linkTo ? "a" : "span");
        if (item.linkTo) {
          name.className = "ingredient-name ingredient-recipe-link";
          name.href = `recept.html?slug=${item.linkTo}`;
        }
        name.textContent = item.label ?? "";
        row.append(qty, name);
        group.appendChild(row);
      });
      content.appendChild(prepList);
      if (recipe.menuTip) {
        const tip = document.createElement("details");
        tip.className = "menu-tip";
        const summary = document.createElement("summary");
        summary.textContent = "Maak je het volledige Indiase menu?";
        const note = document.createElement("p");
        note.textContent = recipe.menuTip.replace(/^Volledig Indiaas menu\?\s*/, "");
        tip.append(summary, note);
        content.appendChild(tip);
      }
    }
    checkbox.addEventListener("change", () => {
      markStep(checkbox, checkbox.checked);
      if (checkbox === prepStepCheck) prepChecks.forEach(box => markPrep(box, checkbox.checked));
      updateStepProgress();
    });
    li.append(checkbox, content);
    stepList?.appendChild(li);
  });
  updateStepProgress();

  function renderQuantities(servings) {
    [...ingList.querySelectorAll("li[data-qty]"), ...(stepList?.querySelectorAll(".prep-ingredient[data-qty]") || [])].forEach(li => {
      const baseQty = parseFloat(li.dataset.qty);
      const qtyEl = li.querySelector(".ing-qty");
      if (Number.isNaN(baseQty) || !qtyEl) return;
      const scaledQty = baseQty * (servings / baseServings);
      const unit = li.dataset.unit || "";
      if (useSpoons && unit === "ml") {
        const spoonUnit = scaledQty >= 15 ? "el" : "tl";
        qtyEl.textContent = formatQty(scaledQty / (spoonUnit === "el" ? 15 : 5), spoonUnit);
      } else if (useSpoons && unit === "g") {
        const spoonMeasure = formatSpoonMeasureFromGrams(scaledQty, li.dataset.label || "");
        qtyEl.textContent = spoonMeasure || formatQty(scaledQty, unit);
      } else {
        qtyEl.textContent = formatQty(scaledQty, unit);
      }
    });
  }
  function updateServings(n) {
    currentServings = Math.max(1, n);
    if (servingsOut) servingsOut.textContent = currentServings;
    if (metaServings) metaServings.textContent = currentServings;
    renderQuantities(currentServings);
  }
  document.getElementById("btn-minus")?.addEventListener("click", () => updateServings(currentServings - 1));
  document.getElementById("btn-plus")?.addEventListener("click", () => updateServings(currentServings + 1));

  const unitToggle = document.getElementById("unit-toggle");
  unitToggle?.addEventListener("click", () => {
    useSpoons = !useSpoons;
    unitToggle.setAttribute("aria-pressed", String(useSpoons));
    unitToggle.textContent = useSpoons ? "Toon g / ml" : "Toon el / tl";
    renderQuantities(currentServings);
  });

  const copyBtn = document.getElementById("copy-btn");
  copyBtn?.addEventListener("click", async () => {
    const lines = [`${recipe.title} – ingrediënten (${currentServings} personen)`, ""];
    [...ingList.querySelectorAll("li[data-qty], li.ingredient-section-divider")].forEach(li => {
      if (li.classList.contains("ingredient-section-divider")) {
        const heading = li.textContent.trim();
        if (heading) lines.push("", heading);
        return;
      }
      const qty = li.querySelector(".ing-qty")?.textContent?.trim() || "";
      const name = li.querySelector(".ingredient-name")?.textContent?.trim() || "";
      if (qty || name) lines.push(`- ${qty} ${name}`.trim());
    });
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      const old = copyBtn.textContent;
      copyBtn.textContent = "Gekopieerd!";
      setTimeout(() => { copyBtn.textContent = old; }, 1500);
    } catch {
      alert("Kopiëren lukt niet in deze browser.");
    }
  });

  const shareBtn = document.getElementById("share-btn");
  shareBtn?.addEventListener("click", async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: recipe.title, text: recipe.description || "", url: window.location.href });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        const old = shareBtn.textContent;
        shareBtn.textContent = "Link gekopieerd";
        setTimeout(() => { shareBtn.textContent = old; }, 1500);
      }
    } catch (error) {
      if (error?.name !== "AbortError") console.error(error);
    }
  });

  renderQuantities(baseServings);
  renderRelatedRecipes(recipe);
  renderMoreRecipes(recipe);
}

function renderRelatedRecipes(recipe) {
  const section = document.getElementById("related-recipes");
  const list = document.getElementById("related-recipes-list");
  if (!section || !list || !Array.isArray(recipe.relatedRecipes) || !recipe.relatedRecipes.length) return;

  list.innerHTML = "";
  if (recipe.relatedTitle) { const heading = section.querySelector(".section-title"); if (heading) heading.textContent = recipe.relatedTitle; }
  recipe.relatedRecipes.forEach(item => {
    const a = document.createElement("a");
    a.className = "related-recipe-link";
    a.href = `recept.html?slug=${item.slug}`;
    a.textContent = item.label;
    list.appendChild(a);
  });

  section.hidden = false;
}
function renderMoreRecipes(currentRecipe) {
  const container = document.getElementById("more-grid");
  if (!container || !Array.isArray(window.RECIPES)) return;
  function score(a, b) {
    let s = 0;
    if (a.type && b.type) s += a.type.filter(x => b.type.includes(x)).length * 2;
    if (a.ingredientsFilter && b.ingredientsFilter) s += a.ingredientsFilter.filter(x => b.ingredientsFilter.includes(x)).length;
    return s;
  }
  const suggestions = window.RECIPES
    .filter(r => r.slug !== currentRecipe.slug)
    .map(r => ({ recipe: r, score: score(currentRecipe, r) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(x => x.recipe);

  suggestions.forEach(r => {
    const a = document.createElement("a");
    a.className = "more-card";
    a.href = `recept.html?slug=${r.slug}`;
    const media = document.createElement("div");
    media.className = "more-card-media";
    if (r.image) {
      const img = document.createElement("img");
      img.src = /^(data:|https?:)/i.test(r.image) ? r.image : `../${r.image}`;
      img.alt = r.title;
      img.loading = "lazy";
      media.appendChild(img);
    }
    const title = document.createElement("div");
    title.className = "more-card-title";
    title.textContent = r.title;
    a.append(media, title);
    container.appendChild(a);
  });
}
document.addEventListener("DOMContentLoaded", () => {
  const slug = getSlug();
  if (!slug) return renderError("Er ontbreekt een recept in de URL.");
  const recipe = findRecipeBySlug(slug);
  if (!recipe) return renderError(`Geen recept gevonden voor "${slug}".`);
  renderRecipe(recipe);
});