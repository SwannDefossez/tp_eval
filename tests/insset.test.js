import { ClientFunction } from 'testcafe';
import { selectors } from '../Front/selectors.js';
import { urls, paths } from '../Data_Set/constants.js';
import { formationUnderTest } from '../Data_Set/formation.js';
import { downloadBuffer } from '../Helpers/network.js';
import { saveToDownload } from '../Helpers/files.js';
import { verifyPdfNotEmpty } from '../Fonctions/pdf.js';
import fs from 'fs';
import { cliquerSur, survoler, faireDefilerVers, pause } from '../Helpers/actions.js';

const getLocation = ClientFunction(() => document.location.href);


fixture`INSSET - Scénario complet`
  .page(urls.base)
  .beforeEach(async t => {
    await t.maximizeWindow();
  });

test('Scénario complet - Cloud Computing & Mobility', async t => {
  await t.expect(selectors.logo.exists).ok();

  await survoler(t, selectors.menuFormations, 'menu Formations');
  await survoler(t, selectors.m1Menu, 'sous-menu M1');
  const countM1 = await selectors.m1Items.count;
  await t.expect(countM1).gt(0);
  console.log('[OK] Liste des formations M1 affichee');
  await t.expect(countM1).eql(5);
  console.log('[OK] Nombre de formations M1 = 5');

  const formationLink = selectors.formationLinkByText(formationUnderTest.name);
  await t.expect(formationLink.exists).ok();
  console.log(`[OK] Formation "${formationUnderTest.name}" affichee dans le menu`);
  await cliquerSur(t, formationLink, `formation "${formationUnderTest.name}"`);

  const url = await getLocation();
  await t.expect(url).contains(formationUnderTest.urlPart);

  const maquetteLink = selectors.maquetteLink(urls.pdf);
  await t.expect(maquetteLink.exists).ok();
  console.log('[OK] Lien maquette disponible');
  await faireDefilerVers(t, maquetteLink, 'lien Maquette');
  await t.expect(maquetteLink.visible).ok();
  await t.expect(selectors.pdfIcon.exists).ok();
  console.log('[OK] Icone PDF (.picto_pdf) presente');

  const href = await maquetteLink.getAttribute('href');
  const buffer = await downloadBuffer(href);
  const savedPath = saveToDownload(href, buffer, paths.downloadDir);
  await t.expect(fs.existsSync(savedPath)).ok();
  const savedSize = fs.statSync(savedPath).size;
  await t.expect(savedSize).gt(0);
  console.log(`[OK] PDF enregistre: ${savedPath} (${savedSize} octets)`);
  const parsed = await verifyPdfNotEmpty(t, buffer);
  console.log(`[OK] Verification PDF: non vide (${parsed.numpages} pages, ${buffer.length} octets)`);

  // Mettre en évidence le lien maquette dans la vidéo
  await survoler(t, maquetteLink, 'lien Maquette (mise en évidence vidéo)');
  await pause(t, 1500, 'mise en évidence');
});







