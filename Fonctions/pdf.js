import pdfParse from 'pdf-parse';

// Vérifie qu'un PDF n'est pas vide
// - buffer: contenu binaire du PDF
// - t: contexte TestCafe pour les assertions
// Retourne l'objet parsé (utile si besoin d'infos ensuite)
export async function verifyPdfNotEmpty(t, buffer) {
  await t.expect(buffer && buffer.length > 0).ok();
  const parsed = await pdfParse(buffer);
  await t.expect(parsed.numpages).gt(0);
  return parsed;
}

