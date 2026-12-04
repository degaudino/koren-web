/**
 * Výchozí znění zásad zpracování osobních údajů. Použije se, dokud v administraci
 * nejsou vyplněné vlastní sekce. Údaje o správci doplňuje stránka z Nastavení webu.
 *
 * Jde o návrh – před spuštěním webu ho má zkontrolovat někdo, kdo se v GDPR vyzná.
 */
export const ZASADY_VYCHOZI: { nadpis: string; text: string }[] = [
  {
    nadpis: 'Jaké údaje zpracováváme',
    text: `Když nám pošlete poptávku přes formulář na webu, zpracováváme údaje, které do něj vyplníte:

- jméno a e-mail,
- telefon, pokud ho uvedete,
- informace o stolu, který si představujete (typ, rozměry, vaše zpráva),
- přiloženou fotografii nebo soubor, pokud ho připojíte.

Nic dalšího o vás ze strany webu nezjišťujeme.`,
  },
  {
    nadpis: 'Proč a na jakém základě',
    text: `Údaje používáme jen k tomu, abychom vám odpověděli na poptávku, připravili návrh a cenovou nabídku a případně domluvili výrobu stolu.

Právním základem je jednání o uzavření smlouvy na vaši žádost (čl. 6 odst. 1 písm. b) obecného nařízení o ochraně osobních údajů, GDPR). Pokud z poptávky vznikne zakázka, zpracováváme údaje také kvůli plnění smlouvy a povinnostem podle účetních a daňových předpisů (čl. 6 odst. 1 písm. b) a c) GDPR).

Uvedení údajů je dobrovolné, bez jména a e-mailu vám ale nemáme jak odpovědět. Údaje nepoužíváme k marketingu, nikomu je neprodáváme a nerozhodujeme o vás automatizovaně.`,
  },
  {
    nadpis: 'Jak dlouho údaje uchováváme',
    text: `Pokud z poptávky zakázka nevznikne, údaje smažeme nejpozději 2 roky od naší poslední komunikace.

Pokud zakázka vznikne, uchováváme údaje po dobu trvání smlouvy a záruky a dále po dobu, kterou nám ukládají účetní a daňové předpisy.`,
  },
  {
    nadpis: 'Kdo k údajům má přístup',
    text: `K údajům mají přístup jen lidé z naší dílny, kteří poptávky vyřizují.

Technicky nám pomáhají poskytovatelé hostingu webu a e-mailových služeb, kteří údaje zpracovávají jen podle našich pokynů. Pokud by některý z nich zpracovával údaje mimo Evropskou unii, děje se tak jen se zárukami podle GDPR (například standardní smluvní doložky).`,
  },
  {
    nadpis: 'Cookies',
    text: 'Web nepoužívá analytické ani reklamní cookies a nesleduje vás. Technické cookies používá pouze administrace webu pro přihlášení našich pracovníků.',
  },
  {
    nadpis: 'Vaše práva',
    text: `Máte právo:

- požádat o informaci, jaké údaje o vás zpracováváme, a o jejich kopii,
- požádat o opravu nepřesných údajů,
- požádat o výmaz údajů, pokud už je nepotřebujeme,
- požádat o omezení zpracování,
- na přenositelnost údajů,
- vznést námitku proti zpracování.

Stačí nám napsat na e-mail uvedený výše, odpovíme nejpozději do 30 dnů.

Pokud máte pocit, že s vašimi údaji nezacházíme správně, můžete podat stížnost u Úřadu pro ochranu osobních údajů (Pplk. Sochora 27, 170 00 Praha 7, www.uoou.cz).`,
  },
]
