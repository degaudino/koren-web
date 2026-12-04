import { lexical } from './lexical'

/** Výchozí nadpis a úvod přehledu /clanky (upravitelné v administraci – Stránka Články). */
export const CLANKY_STRANKA_VYCHOZI = {
  nadtitulek: 'Články',
  nadpis: 'Z dílny',
  perex: 'Jak vybrat dřevo, jak se starat o stůl z masivu a co se u nás zrovna děje.',
  prazdno: 'Zatím tu žádné články nejsou. Brzy něco napíšeme.',
  seoTitle: 'Články z dílny',
  seoDescription: 'Jak vybrat dřevo, jak pečovat o stůl z masivu a co se děje v dílně. Články truhlářské dílny KOŘEN.',
}

/** Ukázkové články – zakládá je seed, když v administraci ještě žádné nejsou. */
export const CLANKY_VYCHOZI = [
  {
    nazev: 'Dub, ořech, nebo jasan? Jak vybrat dřevo na jídelní stůl',
    perex:
      'Dřevina rozhoduje o barvě, kresbě i o tom, jak bude stůl stárnout. Projdeme tři dřeviny, ze kterých stoly děláme nejčastěji, a řekneme, pro koho se která hodí.',
    datumPublikace: '2026-11-10T09:00:00.000Z',
    obsah: lexical([
      'Když za námi někdo přijde s tím, že chce stůl z masivu, první otázka skoro vždycky zní: z jakého dřeva? Odpověď nezáleží jen na barvě. Každá dřevina se jinak chová v kuchyni plné páry, jinak snáší otlaky od nádobí a jinak tmavne nebo bledne na slunci.',
      { h2: 'Dub – spolehlivá klasika' },
      'Dub je tvrdý, těžký a odolný. Snese běžný rodinný provoz, a když se po letech objeví škrábance, dá se deska přebrousit a znovu naolejovat. Má výraznou kresbu a světle medovou barvu, která časem lehce ztmavne.',
      { ul: ['vhodný pro rodiny s dětmi a velké jídelní stoly', 'dobře drží tvar i u delších desek', 'cenově nejdostupnější z tvrdých dřevin'] },
      { h2: 'Ořech – tmavý a elegantní' },
      'Ořech je o něco měkčí než dub, zato má krásnou tmavou čokoládovou barvu s jemnou kresbou. Je to dřevo, které v místnosti hraje hlavní roli. Hodí se do jídelen a obývacích pokojů, kde chcete, aby stůl na první pohled zaujal.',
      { h2: 'Jasan – světlý a svěží' },
      'Jasan je světlý, skoro krémový, s výraznými léty. Pevností se dubu vyrovná a do moderních světlých interiérů sedí nejlíp. Na rozdíl od dubu na slunci spíš zesvětlí.',
      { h2: 'Jak se rozhodnout' },
      'Nejjednodušší je přijet do dílny a sáhnout si na fošny. Vzorky vám rádi ukážeme i s různými povrchovými úpravami – olej, olej s voskem nebo lak. Napište nám, jaký prostor stůl doplní, a doporučíme dřevinu, která do něj sedne.',
    ]),
  },
  {
    nazev: 'Jak pečovat o stůl z masivu, aby vydržel desítky let',
    perex:
      'Masivní stůl není křehký, jen potřebuje trochu jinou péči než lamino. Pár jednoduchých návyků a jednou za rok obnova oleje – víc není potřeba.',
    datumPublikace: '2026-10-14T09:00:00.000Z',
    obsah: lexical([
      'Stůl z masivu je živý materiál. Dřevo dýchá, reaguje na vlhkost a teplotu a časem získá patinu. To je na něm krásné – a zároveň to znamená, že se mu vyplatí věnovat pár minut péče.',
      { h2: 'Každodenní péče' },
      {
        ul: [
          'otírejte navlhčeným hadříkem, ne mokrým, a hned dosucha',
          'nepoužívejte agresivní čisticí prostředky ani mikrovláknové houbičky s abrazivem',
          'horké hrnce a pánve pokládejte na podložku',
          'rozlité víno, kávu nebo olej utřete hned',
        ],
      },
      { h2: 'Jednou za rok: obnova oleje' },
      'Olejovaný povrch se časem opotřebuje, hlavně tam, kde se nejčastěji sedí. Poznáte to tak, že kapka vody se přestane perlit a vsákne se. Pak stačí desku lehce přebrousit jemným brusným papírem, nanést tenkou vrstvu oleje a po pár minutách přebytek setřít. Olej, který na stůl používáme, vám rádi dáme s sebou.',
      { h2: 'Co dřevu nesvědčí' },
      'Největší nepřítel masivu je prudká změna vlhkosti. Nestavte stůl těsně k radiátoru ani pod klimatizaci a v zimě pomůže zvlhčovač vzduchu. Malé trhlinky na čelech desky jsou u masivu přirozené – pokud vás ale něco znepokojí, ozvěte se, podíváme se na to.',
    ]),
  },
  {
    nazev: 'River stůl: co je potřeba vědět, než si ho objednáte',
    perex:
      'Stůl s „řekou“ z epoxidové pryskyřice je efektní kus nábytku. Prozradíme, jak vzniká, proč trvá déle než klasický stůl a na co se při objednávce připravit.',
    datumPublikace: '2026-09-02T09:00:00.000Z',
    obsah: lexical([
      'River stůl spojuje dvě fošny s přírodní hranou a prostor mezi nimi vyplňuje barevná nebo průhledná pryskyřice. Výsledek připomíná řeku, která teče mezi břehy – odtud název.',
      { h2: 'Jak vzniká' },
      {
        ul: [
          'vybereme fošny s hezkou přírodní hranou a necháme je dosušit',
          'očistíme kůru a hrany, aby se pryskyřice dobře spojila se dřevem',
          'pryskyřici lijeme do formy postupně ve vrstvách',
          'po vytvrzení desku zarovnáme, přebrousíme a naolejujeme',
        ],
      },
      { h2: 'Proč to trvá déle' },
      'Pryskyřice tvrdne několik dní a silná vrstva se musí lít postupně, jinak by se přehřála a popraskala. Proto u river stolu počítejte s dodací lhůtou zhruba o dva až tři týdny delší než u klasického stolu.',
      { h2: 'Barva řeky' },
      'Řeka může být čirá, kouřově šedá, modrá jako horské jezero, nebo úplně černá. Před výrobou vám pošleme vzorky barev na kousku dřeva, aby nebylo překvapení.',
      'Máte představu, jak by váš river stůl měl vypadat? Napište nám rozměry a pošlete fotku místa, kam má přijít – navrhneme fošny a barvu řeky.',
    ]),
  },
]
