import { Selector } from 'testcafe';

export const selectors = {
  logo: Selector('#logo'),
  menuFormations: Selector('#menu-item-1248'),
  m1Menu: Selector('#menu-item-1220'),
  m1Items: Selector('#menu-item-1220 ul li'),
  pdfIcon: Selector('.picto_pdf'),
  // Lien formation par texte (insensible à la casse)
  formationLinkByText: (name) => Selector('#menu-item-1220')
    .find('a')
    .withText(new RegExp(`^\\s*${name.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\$&')}\\s*$`, 'i')),
  // Lien explicite "Maquette" si présent
  maquetteByText: Selector('a').withText(/maquette/i),
  // Fallback: n'importe quel lien PDF sur la page
  anyPdfLink: Selector('a').withAttribute('href', /\.pdf(\?|$)/i),
  // Ancien ciblage par URL exacte (conservé si besoin ponctuel)
  maquetteLink: (pdfUrl) => Selector('a').withAttribute('href', pdfUrl),
};
