/* =========================================================
   SZIG Feszt jegybolt – közös szövegek és segédfüggvények
   (jegyvasarlas.html, jegyeim.html)
   ========================================================= */
window.Shop = (function () {
  "use strict";

  const LANGS = ["hu", "sk", "en"];
  const STR = {
    hu: {
      "meta.buy": "Jegyvásárlás – SZIG Feszt 2027",
      "meta.mine": "Jegyeim – SZIG Feszt 2027",
      back: "Vissza a főoldalra",
      testMode: "<strong>Tesztüzem:</strong> valódi pénz nem mozdul. Stripe tesztkártya: <code>4242 4242 4242 4242</code>, bármilyen jövőbeli lejárat és CVC.",
      "buy.title": "Jegyvásárlás",
      "buy.lead": "SZIG Feszt 2027, augusztus 13–14., Sajószentkirály. A jegyeket e-mailben kapod meg PDF-ben, QR-kóddal.",
      "buy.step1": "Válassz jegyet",
      "buy.step2": "Kinek szólnak a jegyek?",
      "buy.step2help": "Minden jegy névre szól. A bejáratnál a QR-kódot olvassuk be.",
      "buy.step3": "Az adataid",
      "buy.ticketN": n => `${n}. jegy`,
      "buy.holder": "Teljes név",
      "buy.name": "Teljes név",
      "buy.email": "E-mail-cím",
      "buy.email2": "E-mail-cím még egyszer",
      "buy.emailHelp": "Ide küldjük a jegyeket.",
      "buy.terms": 'Elolvastam és elfogadom a <a href="aszf.html" target="_blank">vásárlási feltételeket és az adatkezelési tájékoztatót</a>.',
      "buy.total": "Összesen",
      "buy.pay": "Tovább a fizetéshez",
      "buy.paying": "Átirányítás…",
      "buy.secure": "Biztonságos kártyás fizetés a Stripe felületén. A kártyaadataidat mi nem látjuk.",
      "buy.empty": "Válassz legalább egy jegyet.",
      "buy.cancelled": "A fizetés megszakadt, nem terheltünk semmit. Bármikor újrakezdheted.",
      "buy.less": "Kevesebb",
      "buy.more": "Több",
      "buy.lowStock": n => `Már csak ${n} db!`,
      "state.not_started": d => `Hamarosan${d ? ": " + d : ""}`,
      "state.ended": "Az akció véget ért",
      "state.sold_out": "Elfogyott",
      "err.invalid_name": "Add meg a teljes nevedet.",
      "err.invalid_email": "Ellenőrizd az e-mail-címet.",
      "err.email_mismatch": "A két e-mail-cím nem egyezik.",
      "err.invalid_holder": "Add meg minden jegytulajdonos nevét.",
      "err.terms_required": "A vásárláshoz fogadd el a feltételeket.",
      "err.sold_out": "Sajnos ebből a jegyből már nincs elég. Csökkentsd a darabszámot.",
      "err.not_on_sale": "Ez a jegy most nem vásárolható.",
      "err.too_many_tickets": "Egy rendelésben legfeljebb 10 jegy lehet.",
      "err.payments_unavailable": "Az online fizetés most nem elérhető. Próbáld újra később.",
      "err.payment_provider_error": "A fizetési szolgáltató nem válaszolt. Próbáld újra pár perc múlva.",
      "err.generic": "Valami hiba történt. Próbáld újra.",
      "err.network": "Nincs kapcsolat a szerverrel. Ellenőrizd az internetet.",
      "mine.loading": "Betöltés…",
      "mine.processing": "A fizetést feldolgozzuk…",
      "mine.processingHelp": "Ez általában néhány másodperc. Ne zárd be az oldalt.",
      "mine.paidTitle": "Megvannak a jegyeid!",
      "mine.paidLead": email => `A jegyeket elküldtük ide is: <strong>${email}</strong>. Ha nem találod, nézd meg a spam mappát is.`,
      "mine.pdf": "Jegyek letöltése (PDF)",
      "mine.howTo": "A bejáratnál mutasd fel a QR-kódot a telefonodon vagy kinyomtatva. Minden jegy egyszer használható.",
      "mine.order": "Rendelésszám",
      "mine.holder": "Jegytulajdonos",
      "mine.code": "Jegykód",
      "mine.checkedIn": "Már beléptetve",
      "mine.void": "Érvénytelen",
      "mine.pendingTitle": "A rendelés fizetésre vár",
      "mine.pendingLead": "Ha most fizettél, frissítsd az oldalt egy perc múlva. Ha nem fizettél, a foglalás 30 perc után magától megszűnik.",
      "mine.expiredTitle": "A foglalás lejárt",
      "mine.expiredLead": "Ez a rendelés nem lett kifizetve, ezért a jegyeket felszabadítottuk.",
      "mine.refundedTitle": "A rendelést visszatérítettük",
      "mine.refundedLead": "A rendelés jegyei már nem érvényesek.",
      "mine.buyAgain": "Jegyvásárlás",
      "mine.notFound": "Nem találjuk ezt a rendelést. Ellenőrizd, hogy a teljes linket nyitottad-e meg az e-mailből.",
    },
    sk: {
      "meta.buy": "Kúpiť vstupenky – SZIG Feszt 2027",
      "meta.mine": "Moje vstupenky – SZIG Feszt 2027",
      back: "Späť na hlavnú stránku",
      testMode: "<strong>Testovací režim:</strong> žiadne skutočné peniaze. Testovacia karta Stripe: <code>4242 4242 4242 4242</code>, ľubovoľná budúca platnosť a CVC.",
      "buy.title": "Kúpiť vstupenky",
      "buy.lead": "SZIG Feszt 2027, 13.–14. augusta, Kráľ. Vstupenky dostaneš e-mailom v PDF s QR kódom.",
      "buy.step1": "Vyber si vstupenku",
      "buy.step2": "Pre koho sú vstupenky?",
      "buy.step2help": "Každá vstupenka je na meno. Pri vstupe naskenujeme QR kód.",
      "buy.step3": "Tvoje údaje",
      "buy.ticketN": n => `${n}. vstupenka`,
      "buy.holder": "Celé meno",
      "buy.name": "Celé meno",
      "buy.email": "E-mail",
      "buy.email2": "E-mail ešte raz",
      "buy.emailHelp": "Sem pošleme vstupenky.",
      "buy.terms": 'Prečítal(a) som si a súhlasím s <a href="aszf.html" target="_blank">obchodnými podmienkami a zásadami ochrany osobných údajov</a>.',
      "buy.total": "Spolu",
      "buy.pay": "Pokračovať na platbu",
      "buy.paying": "Presmerovanie…",
      "buy.secure": "Bezpečná platba kartou cez Stripe. Údaje o tvojej karte nevidíme.",
      "buy.empty": "Vyber aspoň jednu vstupenku.",
      "buy.cancelled": "Platba bola prerušená, nič sme nestiahli. Môžeš začať znova.",
      "buy.less": "Menej",
      "buy.more": "Viac",
      "buy.lowStock": n => `Zostáva už len ${n} ks!`,
      "state.not_started": d => `Čoskoro${d ? ": " + d : ""}`,
      "state.ended": "Akcia sa skončila",
      "state.sold_out": "Vypredané",
      "err.invalid_name": "Zadaj svoje celé meno.",
      "err.invalid_email": "Skontroluj e-mailovú adresu.",
      "err.email_mismatch": "E-mailové adresy sa nezhodujú.",
      "err.invalid_holder": "Zadaj meno každého držiteľa vstupenky.",
      "err.terms_required": "Na nákup musíš súhlasiť s podmienkami.",
      "err.sold_out": "Tejto vstupenky už nie je dosť. Zníž počet kusov.",
      "err.not_on_sale": "Táto vstupenka sa teraz nedá kúpiť.",
      "err.too_many_tickets": "V jednej objednávke môže byť najviac 10 vstupeniek.",
      "err.payments_unavailable": "Online platba teraz nie je dostupná. Skús to neskôr.",
      "err.payment_provider_error": "Platobná brána neodpovedala. Skús to o pár minút.",
      "err.generic": "Niečo sa pokazilo. Skús to znova.",
      "err.network": "Nepodarilo sa spojiť so serverom. Skontroluj internet.",
      "mine.loading": "Načítava sa…",
      "mine.processing": "Spracúvame platbu…",
      "mine.processingHelp": "Zvyčajne to trvá pár sekúnd. Nezatváraj stránku.",
      "mine.paidTitle": "Vstupenky sú tvoje!",
      "mine.paidLead": email => `Vstupenky sme poslali aj na: <strong>${email}</strong>. Ak ich nenájdeš, pozri aj spam.`,
      "mine.pdf": "Stiahnuť vstupenky (PDF)",
      "mine.howTo": "Pri vstupe ukáž QR kód na mobile alebo vytlačený. Každá vstupenka platí raz.",
      "mine.order": "Číslo objednávky",
      "mine.holder": "Držiteľ",
      "mine.code": "Kód vstupenky",
      "mine.checkedIn": "Už použitá",
      "mine.void": "Neplatná",
      "mine.pendingTitle": "Objednávka čaká na platbu",
      "mine.pendingLead": "Ak si práve zaplatil(a), obnov stránku o minútu. Ak nie, rezervácia po 30 minútach sama zanikne.",
      "mine.expiredTitle": "Rezervácia vypršala",
      "mine.expiredLead": "Objednávka nebola zaplatená, vstupenky sme uvoľnili.",
      "mine.refundedTitle": "Objednávka bola refundovaná",
      "mine.refundedLead": "Vstupenky z tejto objednávky už neplatia.",
      "mine.buyAgain": "Kúpiť vstupenky",
      "mine.notFound": "Túto objednávku nenachádzame. Skontroluj, či si otvoril(a) celý odkaz z e-mailu.",
    },
    en: {
      "meta.buy": "Buy tickets – SZIG Feszt 2027",
      "meta.mine": "My tickets – SZIG Feszt 2027",
      back: "Back to the main page",
      testMode: "<strong>Test mode:</strong> no real money moves. Stripe test card: <code>4242 4242 4242 4242</code>, any future expiry and CVC.",
      "buy.title": "Buy tickets",
      "buy.lead": "SZIG Feszt 2027, 13–14 August, Sajószentkirály (Kráľ). You get your tickets by e-mail as a PDF with a QR code.",
      "buy.step1": "Choose your tickets",
      "buy.step2": "Who are the tickets for?",
      "buy.step2help": "Every ticket carries a name. We scan the QR code at the entrance.",
      "buy.step3": "Your details",
      "buy.ticketN": n => `Ticket ${n}`,
      "buy.holder": "Full name",
      "buy.name": "Full name",
      "buy.email": "E-mail",
      "buy.email2": "E-mail again",
      "buy.emailHelp": "We send the tickets here.",
      "buy.terms": 'I have read and accept the <a href="aszf.html" target="_blank">terms of sale and the privacy notice</a>.',
      "buy.total": "Total",
      "buy.pay": "Continue to payment",
      "buy.paying": "Redirecting…",
      "buy.secure": "Secure card payment on Stripe. We never see your card details.",
      "buy.empty": "Choose at least one ticket.",
      "buy.cancelled": "Payment was cancelled and nothing was charged. You can start again any time.",
      "buy.less": "Fewer",
      "buy.more": "More",
      "buy.lowStock": n => `Only ${n} left!`,
      "state.not_started": d => `Coming soon${d ? ": " + d : ""}`,
      "state.ended": "This offer has ended",
      "state.sold_out": "Sold out",
      "err.invalid_name": "Enter your full name.",
      "err.invalid_email": "Check your e-mail address.",
      "err.email_mismatch": "The two e-mail addresses do not match.",
      "err.invalid_holder": "Enter the name of every ticket holder.",
      "err.terms_required": "Accept the terms to continue.",
      "err.sold_out": "There are not enough of these tickets left. Lower the quantity.",
      "err.not_on_sale": "This ticket is not on sale right now.",
      "err.too_many_tickets": "One order can have at most 10 tickets.",
      "err.payments_unavailable": "Online payment is not available right now. Try again later.",
      "err.payment_provider_error": "The payment provider did not respond. Try again in a few minutes.",
      "err.generic": "Something went wrong. Please try again.",
      "err.network": "Could not reach the server. Check your connection.",
      "mine.loading": "Loading…",
      "mine.processing": "Processing your payment…",
      "mine.processingHelp": "This usually takes a few seconds. Keep this page open.",
      "mine.paidTitle": "Your tickets are ready!",
      "mine.paidLead": email => `We also sent them to <strong>${email}</strong>. If you cannot find them, check your spam folder.`,
      "mine.pdf": "Download tickets (PDF)",
      "mine.howTo": "Show the QR code at the entrance, on your phone or printed. Each ticket is valid once.",
      "mine.order": "Order number",
      "mine.holder": "Ticket holder",
      "mine.code": "Ticket code",
      "mine.checkedIn": "Already used",
      "mine.void": "Void",
      "mine.pendingTitle": "This order is waiting for payment",
      "mine.pendingLead": "If you just paid, refresh this page in a minute. If not, the reservation expires by itself after 30 minutes.",
      "mine.expiredTitle": "The reservation expired",
      "mine.expiredLead": "This order was not paid, so the tickets were released.",
      "mine.refundedTitle": "This order was refunded",
      "mine.refundedLead": "The tickets of this order are no longer valid.",
      "mine.buyAgain": "Buy tickets",
      "mine.notFound": "We cannot find this order. Make sure you opened the full link from the e-mail.",
    },
  };

  const params = new URLSearchParams(location.search);
  let lang = (function () {
    const q = params.get("lang");
    if (LANGS.includes(q)) return q;
    try { const s = localStorage.getItem("szig-lang"); if (LANGS.includes(s)) return s; } catch (e) { /* privát mód */ }
    return "hu";
  })();
  const listeners = [];

  function t(key, ...args) {
    const v = (STR[lang] && STR[lang][key]) ?? STR.hu[key] ?? key;
    return typeof v === "function" ? v(...args) : v;
  }

  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-t]").forEach(el => { el.innerHTML = t(el.dataset.t); });
    document.querySelectorAll("[data-t-label]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.tLabel)); });
    document.querySelectorAll(".lang-switch button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    if (document.body.dataset.title) document.title = t(document.body.dataset.title);
    listeners.forEach(fn => fn(lang));
  }

  function setLang(next) {
    if (!LANGS.includes(next)) return;
    lang = next;
    try { localStorage.setItem("szig-lang", lang); } catch (e) { /* privát mód */ }
    apply();
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".lang-switch button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
    apply();
  });

  const LOCALE = { hu: "hu-HU", sk: "sk-SK", en: "en-IE" };
  const money = cents => new Intl.NumberFormat(LOCALE[lang], { style: "currency", currency: "EUR", currencyDisplay: "narrowSymbol" }).format(cents / 100);
  const date = iso => new Intl.DateTimeFormat(LOCALE[lang], { year: "numeric", month: "long", day: "numeric" }).format(new Date(iso));
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  async function api(path, options = {}) {
    let res;
    try {
      res = await fetch(path, {
        ...options,
        headers: { "Content-Type": "application/json", ...(options.headers || {}) },
        body: options.body && typeof options.body !== "string" ? JSON.stringify(options.body) : options.body,
      });
    } catch (e) {
      return { ok: false, error: "network" };
    }
    const data = await res.json().catch(() => ({}));
    return res.ok ? { ok: true, data } : { ok: false, status: res.status, error: data.error || "generic", data };
  }

  return {
    t, setLang, money, date, esc, api, params,
    get lang() { return lang; },
    onLang: fn => listeners.push(fn),
    errorText: code => (STR.hu["err." + code] ? t("err." + code) : t("err.generic")),
  };
})();
