import type { Nastaveni, Realizace, Stranka } from '@/payload-types'

type GlobalData<T> = Omit<T, 'id' | 'createdAt' | 'updatedAt'>

export const stranka: GlobalData<Stranka> = {
  hero: {
    nadtitulek: 'Truhlářská dílna z Vysočiny',
    nadpis: 'Stůl, u kterého se sejde celá rodina. Na desítky let.',
    text: 'Vyrábíme jídelní, konferenční a pracovní stoly z masivního dubu, ořechu a jasanu. Každý kus navrhujeme na míru vašemu prostoru a dokončujeme ručně.',
    tlacitko: 'Chci stůl na míru',
  },
  onas: {
    nadpis: 'Dřevo z lesa za humny, práce z vlastních rukou',
    text: 'KOŘEN vznikl v roce 2019 ve staré stodole. Kupujeme fošny od místních pil, necháváme je přirozeně vyschnout a teprve pak z nich vybíráme desky pro konkrétní stůl.\n\nNejsme továrna. Ročně uděláme kolem třiceti stolů a každý z nich projde rukama stejných dvou lidí od výběru dřeva až po poslední vrstvu oleje.',
    cisla: [
      { hodnota: '140+', popisek: 'stolů u spokojených rodin' },
      { hodnota: '6–10', popisek: 'týdnů od návrhu po předání' },
      { hodnota: '10 let', popisek: 'záruka na konstrukci' },
    ],
  },
  nabidka: {
    nadpis: 'Co vyrábíme',
    text: 'Rozměry, dřevinu, hranu i podnož volíte sami. Ceny jsou orientační – přesnou nabídku dostanete do dvou dnů.',
    polozky: [
      { nazev: 'Jídelní stoly', popis: 'Masivní deska 4 cm, rovná nebo živá hrana. Pro 4 až 14 lidí.', cenaOd: 'od 32 000 Kč' },
      { nazev: 'River stoly', popis: 'Dvě poloviny desky spojené litým epoxidem v barvě, kterou si vyberete.', cenaOd: 'od 58 000 Kč' },
      { nazev: 'Konferenční stolky', popis: 'Nízké stolky z plotny nebo špalku, často z jednoho kusu dřeva.', cenaOd: 'od 14 000 Kč' },
      { nazev: 'Pracovní stoly', popis: 'Psací a kancelářské stoly, i s elektrickou výškově stavitelnou podnoží.', cenaOd: 'od 24 000 Kč' },
    ],
  },
  realizace: {
    nadpis: 'Naše stoly',
    text: 'Pár stolů, které už slouží svým majitelům.',
  },
  postup: {
    nadpis: 'Jak to probíhá',
    kroky: [
      { nazev: 'Poptávka', popis: 'Napíšete nám, jaký stůl si představujete. Klidně pošlete fotku inspirace.' },
      { nazev: 'Návrh a cena', popis: 'Do dvou dnů pošleme návrh, vzorky dřeva a přesnou cenu.' },
      { nazev: 'Výběr desky', popis: 'Přijedete do dílny, nebo vám pošleme fotky konkrétních fošen.' },
      { nazev: 'Výroba', popis: 'Stůl vyrobíme za 6–10 týdnů. Průběžně posíláme fotky.' },
      { nazev: 'Předání', popis: 'Stůl přivezeme, smontujeme a ukážeme, jak o něj pečovat.' },
    ],
  },
  faq: {
    nadpis: 'Časté otázky',
    otazky: [
      { otazka: 'Kolik stojí stůl na míru?', odpoved: 'Záleží hlavně na dřevině a rozměru. Jídelní dubový stůl 200 × 90 cm vychází obvykle na 38–45 tisíc Kč včetně podnože.' },
      { otazka: 'Jak dlouho výroba trvá?', odpoved: 'Běžně 6 až 10 týdnů od odsouhlasení návrhu. River stoly kvůli vytvrzování epoxidu spíš 10 týdnů.' },
      { otazka: 'Doručujete po celé republice?', odpoved: 'Ano. Do 100 km od dílny vozíme a montujeme zdarma, dál podle vzdálenosti.' },
      { otazka: 'Jak se o masivní stůl starat?', odpoved: 'Stačí otírat vlhkým hadříkem a jednou za rok přetřít olejem, který dostanete s sebou.' },
      { otazka: 'Platí se záloha?', odpoved: 'Ano, 50 % při objednání. Zbytek až při předání, když je stůl hotový a líbí se vám.' },
    ],
  },
  kontakt: {
    nadpis: 'Pojďme vymyslet váš stůl',
    text: 'Stačí pár řádků. Ozveme se do dvou pracovních dnů s návrhem a cenou.',
    podekovani: 'Díky! Poptávku máme a ozveme se vám do dvou pracovních dnů.',
  },
}

export const nastaveni: GlobalData<Nastaveni> = {
  nazevFirmy: 'KOŘEN',
  provozovatel: 'KOŘEN – truhlářská dílna',
  telefon: '+420 777 123 456',
  email: 'dilna@koren-stoly.cz',
  dilna: 'Stodola u Lesa 12\n588 13 Polná',
  instagram: 'https://instagram.com/',
  seoTitle: 'KOŘEN – stoly z masivu na míru',
  seoDescription:
    'Jídelní, river, konferenční a pracovní stoly z masivního dubu a ořechu. Ruční výroba na míru, doprava po celé ČR.',
}

export const realizace: Omit<Realizace, 'id' | 'createdAt' | 'updatedAt'>[] = [
  { nazev: 'Dubový stůl pro osm', popis: 'Rovná hrana, olej s voskem, černá ocelová podnož do tvaru A.', typ: 'jidelni', drevo: 'dub', podnoz: 'ocel', rozmery: '240 × 100 cm', misto: 'Jihlava', poradi: 10 },
  { nazev: 'Ořechový river', popis: 'Dvě ořechové fošny a kouřově šedý epoxid.', typ: 'river', drevo: 'orech', podnoz: 'ocel', rozmery: '200 × 95 cm', misto: 'Praha', poradi: 20 },
  { nazev: 'Jilmový konferenční stolek', popis: 'Ze špalku jilmu se zachovanou živou hranou.', typ: 'konferencni', drevo: 'jilm', podnoz: 'drevo', rozmery: '110 × 60 cm', misto: 'Brno', poradi: 30 },
  { nazev: 'Pracovní stůl s elektrickou podnoží', popis: 'Jasanová deska, výškově stavitelná od 65 do 128 cm.', typ: 'pracovni', drevo: 'jasan', podnoz: 'elektricka', rozmery: '160 × 80 cm', misto: 'Olomouc', poradi: 40 },
  { nazev: 'Rodinný stůl se živou hranou', popis: 'Jedna dubová fošna, stůl pro deset lidí.', typ: 'jidelni', drevo: 'dub', podnoz: 'drevo', rozmery: '280 × 105 cm', misto: 'Havlíčkův Brod', poradi: 50 },
  { nazev: 'Ořechový stůl do kuchyně', popis: 'Kulatý průměr 120 cm na centrální noze.', typ: 'jidelni', drevo: 'orech', podnoz: 'drevo', rozmery: 'ø 120 cm', misto: 'Třebíč', poradi: 60 },
]
