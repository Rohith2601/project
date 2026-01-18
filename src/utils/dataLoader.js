// src/utils/dataLoader.js
// Exports: loadMap(), loadPR()
export async function loadMap() {
  const resp = await fetch("/data/map_ICR17.js");
  let text = await resp.text();

  // Remove JS const wrapper: const map_ICR17 = {...};
  text = text.replace(/^[\s\S]*?=\s*/, "").replace(/;\s*$/, "");

  // try safe replace for trailing commas or NaN values
  text = text.replace(/\bNaN\b/g, "null");

  try {
    const obj = JSON.parse(text);
    // Expect obj.areas as array
    return obj.areas || [];
  } catch (err) {
    console.error("Failed to parse map_ICR17.js as JSON:", err);
    throw err;
  }
}

export async function loadPR() {
  const resp = await fetch("/data/pr_ICR17.js");
  let text = await resp.text();
  text = text.replace(/^[\s\S]*?=\s*/, "").replace(/;\s*$/, "");
  text = text.replace(/\bNaN\b/g, "null");

  try {
    const obj = JSON.parse(text);
    const pr_data = obj.pr_data || {};
    const dates = Object.keys(pr_data).sort();
    return { dates, pr_data };
  } catch (err) {
    console.error("Failed to parse pr_ICR17.js as JSON:", err);
    throw err;
  }
}
