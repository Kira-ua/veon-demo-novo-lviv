// All facts come from veon/client.json (ids in comments). Nothing here is invented.
export const FUTURE = "Розділ у розробці";

// company.contacts.phones[3] (header of the current site) — main number until UX-R010 is decided
export const phoneMain = { label: "+38 (097) 359 45 95", href: "tel:+380973594595" };
// company.contacts.phones[0]
export const phoneCity = { label: "+38 (032) 259 09 99", href: "tel:+380322590999" };
// company.contacts.messengers[1] (header link of the current site), [0]
export const messengers = [
  { id: "viber", label: "Viber", href: "viber://chat?number=%2B380684682303" },
  { id: "whatsapp", label: "WhatsApp", href: "https://wa.me/380684682303" },
  { id: "telegram", label: "Telegram", href: "https://t.me/NOVO_MC" },
] as const;
export const messengerNumber = "+38 (068) 468 23 03";
// company.contacts.emails[0]
export const email = { label: "office@novo.lviv.ua", href: "mailto:office@novo.lviv.ua" };

const maps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
// company.contacts.addresses[0] — the only confirmed location.
// просп. Чорновола, 45А is not shown: Google Maps «Закрито назавжди», absent on the client's «Контакти» page (K-002).
export const location = {
  short: "Орлика, 4",
  full: "вул. Пилипа Орлика, 4, Львів, 79059",
  hours: [["Понеділок – субота", "8:00–20:00"], ["Неділя", "вихідний"]] as [string, string][],
  map: maps("вул. Пилипа Орлика, 4, Львів, 79059"),
};

// socials (confirmed)
export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/medicalcenter_novo/" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=100064006030775" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UC5Fo21FRTMMHh7EABDrkflw" },
];
export const charitySite = "https://www.novocharity.org.ua/";

export const nav = [
  { href: "#diagnostyka", label: "Діагностика" },
  { href: "#tsiny", label: "Ціни" },
  { href: "#obladnannia-likari", label: "Лікарі" },
  { href: "#konsultatsii", label: "Консультації" },
  { href: "#novohelp", label: "NOVOhelp" },
  { href: "#kontakty", label: "Контакти" },
];
export const futurePages = ["Про центр", "Медіа", "Заходи БПР"];

// company.products_services[0..5] — price list valid from 16.11.2026
export const priceDate = "16.11.2026";
export const prices = [
  { name: "МРТ головного мозку з ангіографією", value: "3300" },
  { name: "КТ головного мозку", value: "1490" },
  { name: "УЗД щитоподібної залози", value: "1000" },
  { name: "Гастроскопія (ЕФГДС)", value: "2200" },
  { name: "Колоноскопія", value: "3300" },
  { name: "Консультація терапевта", value: "1100" },
  { name: "ЕКГ з розшифруванням", value: "350" },
];

// company.business_lines[0..3], W-F004, W-F005, products_services
export const diagnostics = [
  {
    id: "mrt",
    name: "МРТ",
    what: "Магнітно-резонансна томографія на апараті GE Optima MR450w 1,5 Т.",
    how: "Широкий тунель томографа зручніший для дітей і людей з клаустрофобією.",
    sleep: true,
    price: { name: "МРТ головного мозку з ангіографією", value: "3300" },
  },
  {
    id: "kt",
    name: "КТ",
    what: "КТ-дослідження на апараті Toshiba Aquilion Prime 160.",
    how: "Знімки описують лікарі-рентгенологи відділення радіології центру.",
    sleep: true,
    price: { name: "КТ головного мозку", value: "1490" },
  },
  {
    id: "uzd",
    name: "УЗД та еластографія",
    what: "Ультразвукова діагностика та еластографія.",
    how: "Обстеження проводять лікарі УЗД, ендокринологи та акушери-гінекологи центру.",
    sleep: false,
    price: { name: "УЗД щитоподібної залози", value: "1000" },
  },
  {
    id: "endoskopiia",
    name: "Ендоскопія",
    what: "Гастроскопія та колоноскопія, за договором з НСЗУ і платно.",
    how: "Діагностика без страху та стресу. Обстеження проводять лікарі-ендоскопісти центру.",
    sleep: false,
    price: { name: "Гастроскопія (ЕФГДС)", value: "2200" },
    price2: { name: "Колоноскопія", value: "3300" },
  },
  {
    id: "funktsionalna",
    name: "Функціональна діагностика",
    what: "ЕКГ, ехокардіографія, індекс коронарного кальцію, лабораторні дослідження.",
    how: "Обстеження серця проводять кардіологи та лікарі функціональної діагностики.",
    sleep: false,
    price: { name: "ЕКГ з розшифруванням", value: "350" },
  },
  {
    id: "vysnovok",
    name: "Висновок рентгенолога",
    what: "Незалежний експертний висновок МРТ.",
    how: "Знімки, зроблені в іншому центрі, переглядає лікар-рентгенолог NOVO і дає власний висновок.",
    sleep: false,
    price: null,
  },
];

// business_lines[4]
export const directions = [
  "Супровід вагітності", "Терапія", "Педіатрія", "Отоларингологія", "Гінекологія", "Неврологія", "Кардіологія",
  "Ендокринологія", "Гастроентерологія", "Радіологія", "Ревматологія", "Психіатрія", "Масаж",
];

// business_lines[5], W-F013
export const helpGroups = [
  "ветерани та учасники бойових дій",
  "родини військових і зниклих безвісти",
  "внутрішньо переміщені особи",
  "діти до 18 років",
  "особи з інвалідністю I групи",
  "діти на онкодіагностиці за направленням дитячих лікарень",
];

// W-F002, company.contacts.addresses[2]
export const legal = {
  name: "Благодійна установа «Медичний центр «Ново»»",
  code: "ЄДРПОУ 38557859",
  license: "Ліцензія МОЗ АЕ №571227 від 16.10.2014",
  address: "Юридична адреса: вул. Шпитальна, 9, Львів, 79007",
};
