// Helpers d'actions TestCafe avec logs simples en français

export async function cliquerSur(t, target, label = 'élément') {
  await t.click(target);
  console.log(`[ACTION] Cliquer sur: ${label}`);
}

export async function survoler(t, target, label = 'élément') {
  await t.hover(target);
  console.log(`[ACTION] Survoler: ${label}`);
}

export async function faireDefilerVers(t, target, label = 'élément') {
  await t.scrollIntoView(target);
  console.log(`[ACTION] Faire défiler vers: ${label}`);
}

export async function pause(t, ms = 500, label = '') {
  await t.wait(ms);
  if (label) console.log(`[ACTION] Pause ${ms}ms: ${label}`);
}

