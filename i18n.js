// Traduceri EN / DE / RO. Elementele cu data-i18n primesc textul limbii alese,
// data-i18n-ph schimbă placeholder-ul, data-wa schimbă mesajul gata scris de pe WhatsApp.
(function () {
  const WA = 'https://wa.me/491608363081?text=';

  const T = {
    en: {
      'wa.hero': "Hi Viorel! I'd like to book a photo session. My idea and date:",
      'wa.cta': "Hi Viorel! I have an idea for a photo session. Date and place:",
      'steps.title': 'How it works',
      'steps.1h': 'Write to me', 'steps.1p': 'Send me a WhatsApp message with your idea, the date and the place.',
      'steps.2h': 'We plan together', 'steps.2p': 'We choose the location, the outfits and the best light of the day.',
      'steps.3h': 'Shoot &amp; gallery', 'steps.3p': 'A relaxed session, then your edited photos in a private online gallery.',
      'nav.about': 'About', 'nav.portfolio': 'Portfolio', 'nav.reviews': 'Reviews', 'nav.sessions': 'Sessions', 'nav.contact': 'Contact',
      'tagline': 'Photographer · Portraits · Events · Berlin',
      'hero.book': 'Book a session', 'hero.explore': 'Explore portfolio',
      'about.title': 'About Me', 'about.age': 'years old', 'about.berlin': 'years in Berlin', 'about.photo': 'years in photography',
      'about.text': "I'm 23 years old and I've been living in Berlin for 2 years. My passion is photography, especially <strong>portraits</strong>. I've been taking photos for 4 years and I describe myself as a <em>spontaneous and relaxed</em> photographer — I love letting moments flow naturally, without excessive direction.",
      'services.title': 'Let’s create something personal',
      'services.sub': 'Relaxed photography in Berlin — with space for genuine moments and your own personality.',
      'promo.tag': 'Christmas mini sessions · December',
      'promo.h': '20 minutes · 6 edited photos · <strong>€39</strong>',
      'promo.p': 'Perfect for family cards and gifts. Limited spots on weekends in Berlin.',
      'promo.btn': 'Reserve a spot',
      'wa.promo': "Hi Viorel! I'd like a Christmas mini session (20 min, €39). Which dates are free?",
      's1.h': 'Portrait', 's1.price': '€69',
      's1.p': 'Natural, editorial or studio portraits made to feel like you.',
      's1.inc': '<li>1 hour, one location</li><li>15 edited photos</li><li>Online gallery in 7 days</li><li>Posing help, relaxed vibe</li>',
      's1.btn': 'Book Portrait',
      'wa.s1': "Hi Viorel! I'd like to book a Portrait session (€69). My preferred date:",
      's2.h': 'Couples & Family', 's2.price': '€99',
      's2.p': 'Calm, candid sessions for the people you want to remember.',
      's2.inc': '<li>1.5 hours, up to 2 locations</li><li>25 edited photos</li><li>Online gallery in 7 days</li><li>Kids & pets welcome</li>',
      's2.btn': 'Book Couples',
      'wa.s2': "Hi Viorel! I'd like to book a Couples & Family session (€99). My preferred date:",
      's3.h': 'Events & Baptisms', 's3.price': 'from €179',
      's3.p': 'Discreet coverage that keeps the atmosphere, details and people.',
      's3.inc': '<li>3 hours of coverage</li><li>100+ edited photos</li><li>Online gallery in 14 days</li><li>Extra hour €50</li>',
      's3.btn': 'Book Events',
      'services.extra': 'Want more? Every extra edited photo is <strong>€5</strong>.',
      'wa.s3': "Hi Viorel! I'd like a quote for an event / baptism. Date, place and hours:",
      'cta.p': 'Something different in mind? Tell me your idea, date and location and I’ll send you a personal offer.',
      'cta.btn': 'Ask for availability',
      'port.title': 'Portfolio',
      'f.all': 'All', 'f.portraits': 'Portraits', 'f.events': 'Events', 'f.stories': 'Visual Stories',
      'lbl.baptism': 'Baptism · Berlin', 'lbl.stories': 'Visual Stories',
      'rev.title': 'Reviews', 'rev.empty': 'No reviews yet — <a href="#lasa-recenzie">be the first to leave one</a>.', 'rev.sub': "Words from the models I've worked with.",
      'gear.title': 'My Equipment', 'gear.sub': 'The tools I currently work with.',
      'gear.35': 'Lens 35mm, F 1.4', 'gear.50': 'Lens 50mm, F 1.8', 'gear.85': 'Lens 85mm, F 1.8', 'gear.flash': '2× Godox TT685 Flashes',
      'contact.title': 'Contact', 'contact.sub': "Let's create something beautiful together.", 'contact.phone': 'Phone / WhatsApp',
      'leave.title': 'Leave a Review', 'leave.sub': 'Tell me how your experience was — your opinion matters a lot.',
      'auth.text': 'Sign in with Google to leave a review', 'auth.btn': 'Continue with Google', 'signout': 'Sign Out',
      'form.rating': 'Rating', 'form.starmsg': 'Select a rating', 'form.name': 'Your name *', 'ph.name': 'e.g.: Ana M.',
      'form.comment': 'Comment *', 'ph.comment': 'Tell us a few words about your experience...', 'form.submit': 'Submit review ✉',
      'already.h': "You've already left a review!", 'already.p': 'You can only leave one review per Google account.',
      'ok.h': 'Thank you!', 'ok.p': 'Your review has been submitted successfully.',
      'more': 'Show {n} more photos', 'less': 'Show less', 'review1': 'review', 'reviewN': 'reviews',
      'stars': ['', 'Poor 😕', 'Acceptable 🙂', 'Good 😊', 'Very good 😄', 'Excellent! 🌟'],
      'star.err': '⚠ Please select a rating!', 'alert.signin': 'Please sign in first.', 'alert.err': 'An error occurred. Please check your connection.'
    },

    de: {
      'wa.hero': 'Hallo Viorel! Ich möchte ein Fotoshooting buchen. Meine Idee und mein Wunschtermin:',
      'wa.cta': 'Hallo Viorel! Ich habe eine Idee für ein Shooting. Datum und Ort:',
      'steps.title': 'So läuft es ab',
      'steps.1h': 'Schreib mir', 'steps.1p': 'Schick mir eine WhatsApp-Nachricht mit deiner Idee, dem Datum und dem Ort.',
      'steps.2h': 'Wir planen gemeinsam', 'steps.2p': 'Wir wählen die Location, die Outfits und das schönste Licht des Tages.',
      'steps.3h': 'Shooting &amp; Galerie', 'steps.3p': 'Ein entspanntes Shooting — danach deine bearbeiteten Fotos in einer privaten Online-Galerie.',
      'nav.about': 'Über mich', 'nav.portfolio': 'Portfolio', 'nav.reviews': 'Bewertungen', 'nav.sessions': 'Shootings', 'nav.contact': 'Kontakt',
      'tagline': 'Fotograf · Porträts · Events · Berlin',
      'hero.book': 'Shooting buchen', 'hero.explore': 'Portfolio ansehen',
      'about.title': 'Über mich', 'about.age': 'Jahre alt', 'about.berlin': 'Jahre in Berlin', 'about.photo': 'Jahre Fotografie',
      'about.text': 'Ich bin 23 Jahre alt und lebe seit 2 Jahren in Berlin. Meine Leidenschaft ist die Fotografie, besonders <strong>Porträts</strong>. Ich fotografiere seit 4 Jahren und beschreibe mich als <em>spontanen und entspannten</em> Fotografen — ich lasse Momente am liebsten natürlich entstehen, ohne viele Anweisungen.',
      'services.title': 'Lass uns etwas Persönliches erschaffen',
      'services.sub': 'Entspannte Fotografie in Berlin — mit Raum für echte Momente und deine Persönlichkeit.',
      'promo.tag': 'Weihnachts-Mini-Shootings · Dezember',
      'promo.h': '20 Minuten · 6 bearbeitete Fotos · <strong>39 €</strong>',
      'promo.p': 'Perfekt für Familienkarten und Geschenke. Begrenzte Termine am Wochenende in Berlin.',
      'promo.btn': 'Termin sichern',
      'wa.promo': 'Hallo Viorel! Ich hätte gern ein Weihnachts-Mini-Shooting (20 Min., 39 €). Welche Termine sind frei?',
      's1.h': 'Porträt', 's1.price': '69 €',
      's1.p': 'Natürliche, editoriale oder Studio-Porträts, die wirklich nach dir aussehen.',
      's1.inc': '<li>1 Stunde, eine Location</li><li>15 bearbeitete Fotos</li><li>Online-Galerie in 7 Tagen</li><li>Hilfe beim Posen, entspannte Atmosphäre</li>',
      's1.btn': 'Porträt buchen',
      'wa.s1': 'Hallo Viorel! Ich möchte ein Porträt-Shooting (69 €) buchen. Mein Wunschtermin:',
      's2.h': 'Paare & Familie', 's2.price': '99 €',
      's2.p': 'Ruhige, ungestellte Shootings mit den Menschen, die dir wichtig sind.',
      's2.inc': '<li>1,5 Stunden, bis zu 2 Locations</li><li>25 bearbeitete Fotos</li><li>Online-Galerie in 7 Tagen</li><li>Kinder & Haustiere willkommen</li>',
      's2.btn': 'Paar-Shooting buchen',
      'wa.s2': 'Hallo Viorel! Ich möchte ein Paar- & Familien-Shooting (99 €) buchen. Mein Wunschtermin:',
      's3.h': 'Events & Taufen', 's3.price': 'ab 179 €',
      's3.p': 'Diskrete Begleitung, die Atmosphäre, Details und Menschen festhält.',
      's3.inc': '<li>3 Stunden Begleitung</li><li>100+ bearbeitete Fotos</li><li>Online-Galerie in 14 Tagen</li><li>Jede weitere Stunde 50 €</li>',
      's3.btn': 'Angebot anfragen',
      'services.extra': 'Mehr Fotos gewünscht? Jedes weitere bearbeitete Foto kostet <strong>5 €</strong>.',
      'wa.s3': 'Hallo Viorel! Ich hätte gern ein Angebot für ein Event / eine Taufe. Datum, Ort und Stunden:',
      'cta.p': 'Etwas anderes im Kopf? Erzähl mir deine Idee, das Datum und den Ort — ich schicke dir ein persönliches Angebot.',
      'cta.btn': 'Verfügbarkeit anfragen',
      'port.title': 'Portfolio',
      'f.all': 'Alle', 'f.portraits': 'Porträts', 'f.events': 'Events', 'f.stories': 'Visuelle Geschichten',
      'lbl.baptism': 'Taufe · Berlin', 'lbl.stories': 'Visuelle Geschichten',
      'rev.title': 'Bewertungen', 'rev.empty': 'Noch keine Bewertungen — <a href="#lasa-recenzie">schreib die erste</a>.', 'rev.sub': 'Worte der Menschen, mit denen ich gearbeitet habe.',
      'gear.title': 'Meine Ausrüstung', 'gear.sub': 'Die Werkzeuge, mit denen ich aktuell arbeite.',
      'gear.35': 'Objektiv 35mm, F 1.4', 'gear.50': 'Objektiv 50mm, F 1.8', 'gear.85': 'Objektiv 85mm, F 1.8', 'gear.flash': '2× Godox TT685 Blitze',
      'contact.title': 'Kontakt', 'contact.sub': 'Lass uns gemeinsam etwas Schönes erschaffen.', 'contact.phone': 'Telefon / WhatsApp',
      'leave.title': 'Bewertung schreiben', 'leave.sub': 'Erzähl mir, wie es dir gefallen hat — deine Meinung ist mir wichtig.',
      'auth.text': 'Melde dich mit Google an, um eine Bewertung zu schreiben', 'auth.btn': 'Weiter mit Google', 'signout': 'Abmelden',
      'form.rating': 'Bewertung', 'form.starmsg': 'Bitte Sterne wählen', 'form.name': 'Dein Name *', 'ph.name': 'z. B. Ana M.',
      'form.comment': 'Kommentar *', 'ph.comment': 'Schreib ein paar Worte über deine Erfahrung...', 'form.submit': 'Bewertung senden ✉',
      'already.h': 'Du hast schon eine Bewertung geschrieben!', 'already.p': 'Pro Google-Konto ist nur eine Bewertung möglich.',
      'ok.h': 'Danke!', 'ok.p': 'Deine Bewertung wurde erfolgreich gesendet.',
      'more': '{n} weitere Fotos anzeigen', 'less': 'Weniger anzeigen', 'review1': 'Bewertung', 'reviewN': 'Bewertungen',
      'stars': ['', 'Schwach 😕', 'Okay 🙂', 'Gut 😊', 'Sehr gut 😄', 'Ausgezeichnet! 🌟'],
      'star.err': '⚠ Bitte wähle eine Bewertung!', 'alert.signin': 'Bitte melde dich zuerst an.', 'alert.err': 'Ein Fehler ist aufgetreten. Bitte prüfe deine Verbindung.'
    },

    ro: {
      'wa.hero': 'Salut Viorel! Aș vrea să rezerv o ședință foto. Ideea mea și data:',
      'wa.cta': 'Salut Viorel! Am o idee de ședință foto. Data și locul:',
      'steps.title': 'Cum lucrăm',
      'steps.1h': 'Îmi scrii', 'steps.1p': 'Îmi trimiți un mesaj pe WhatsApp cu ideea ta, data și locul.',
      'steps.2h': 'Plănuim împreună', 'steps.2p': 'Alegem locația, ținutele și cea mai frumoasă lumină a zilei.',
      'steps.3h': 'Ședința și galeria', 'steps.3p': 'O ședință relaxată, apoi pozele editate într-o galerie online privată.',
      'nav.about': 'Despre', 'nav.portfolio': 'Portofoliu', 'nav.reviews': 'Recenzii', 'nav.sessions': 'Ședințe', 'nav.contact': 'Contact',
      'tagline': 'Fotograf · Portrete · Evenimente · Berlin',
      'hero.book': 'Rezervă o ședință', 'hero.explore': 'Vezi portofoliul',
      'about.title': 'Despre mine', 'about.age': 'ani', 'about.berlin': 'ani în Berlin', 'about.photo': 'ani de fotografie',
      'about.text': 'Am 23 de ani și locuiesc în Berlin de 2 ani. Pasiunea mea este fotografia, mai ales <strong>portretele</strong>. Fotografiez de 4 ani și mă descriu ca un fotograf <em>spontan și relaxat</em> — îmi place să las momentele să curgă natural, fără prea multe indicații.',
      'services.title': 'Hai să creăm ceva personal',
      'services.sub': 'Fotografie relaxată în Berlin — cu loc pentru momente sincere și personalitatea ta.',
      'promo.tag': 'Mini-ședințe de Crăciun · Decembrie',
      'promo.h': '20 de minute · 6 poze editate · <strong>39 €</strong>',
      'promo.p': 'Perfecte pentru felicitări de familie și cadouri. Locuri limitate în weekend, în Berlin.',
      'promo.btn': 'Rezervă un loc',
      'wa.promo': 'Salut Viorel! Aș vrea o mini-ședință de Crăciun (20 min, 39 €). Ce date sunt libere?',
      's1.h': 'Portret', 's1.price': '69 €',
      's1.p': 'Portrete naturale, editoriale sau de studio, care să arate cu adevărat ca tine.',
      's1.inc': '<li>1 oră, o locație</li><li>15 poze editate</li><li>Galerie online în 7 zile</li><li>Te ajut la pozat, atmosferă relaxată</li>',
      's1.btn': 'Rezervă Portret',
      'wa.s1': 'Salut Viorel! Aș vrea să rezerv o ședință Portret (69 €). Data preferată:',
      's2.h': 'Cuplu & Familie', 's2.price': '99 €',
      's2.p': 'Ședințe calme și naturale cu oamenii pe care vrei să-i păstrezi în amintire.',
      's2.inc': '<li>1,5 ore, până la 2 locații</li><li>25 poze editate</li><li>Galerie online în 7 zile</li><li>Copiii și animalele sunt bineveniți</li>',
      's2.btn': 'Rezervă Cuplu & Familie',
      'wa.s2': 'Salut Viorel! Aș vrea să rezerv o ședință Cuplu & Familie (99 €). Data preferată:',
      's3.h': 'Evenimente & Botezuri', 's3.price': 'de la 179 €',
      's3.p': 'Fotografiere discretă care păstrează atmosfera, detaliile și oamenii.',
      's3.inc': '<li>3 ore de fotografiat</li><li>100+ poze editate</li><li>Galerie online în 14 zile</li><li>Oră în plus 50 €</li>',
      's3.btn': 'Cere o ofertă',
      'services.extra': 'Vrei mai multe? Fiecare poză editată în plus costă <strong>5 €</strong>.',
      'wa.s3': 'Salut Viorel! Aș vrea o ofertă pentru un eveniment / botez. Data, locul și numărul de ore:',
      'cta.p': 'Ai altceva în minte? Spune-mi ideea, data și locul și îți trimit o ofertă personală.',
      'cta.btn': 'Întreabă de disponibilitate',
      'port.title': 'Portofoliu',
      'f.all': 'Toate', 'f.portraits': 'Portrete', 'f.events': 'Evenimente', 'f.stories': 'Povești vizuale',
      'lbl.baptism': 'Botez · Berlin', 'lbl.stories': 'Povești vizuale',
      'rev.title': 'Recenzii', 'rev.empty': 'Încă nu sunt recenzii — <a href="#lasa-recenzie">fii primul care lasă una</a>.', 'rev.sub': 'Cuvinte de la oamenii cu care am lucrat.',
      'gear.title': 'Echipamentul meu', 'gear.sub': 'Uneltele cu care lucrez acum.',
      'gear.35': 'Obiectiv 35mm, F 1.4', 'gear.50': 'Obiectiv 50mm, F 1.8', 'gear.85': 'Obiectiv 85mm, F 1.8', 'gear.flash': '2× blițuri Godox TT685',
      'contact.title': 'Contact', 'contact.sub': 'Hai să creăm ceva frumos împreună.', 'contact.phone': 'Telefon / WhatsApp',
      'leave.title': 'Lasă o recenzie', 'leave.sub': 'Spune-mi cum a fost — părerea ta contează mult.',
      'auth.text': 'Conectează-te cu Google ca să lași o recenzie', 'auth.btn': 'Continuă cu Google', 'signout': 'Deconectare',
      'form.rating': 'Notă', 'form.starmsg': 'Alege o notă', 'form.name': 'Numele tău *', 'ph.name': 'ex.: Ana M.',
      'form.comment': 'Comentariu *', 'ph.comment': 'Spune câteva cuvinte despre experiența ta...', 'form.submit': 'Trimite recenzia ✉',
      'already.h': 'Ai lăsat deja o recenzie!', 'already.p': 'Se poate lăsa o singură recenzie pe cont Google.',
      'ok.h': 'Mulțumesc!', 'ok.p': 'Recenzia ta a fost trimisă.',
      'more': 'Arată încă {n} poze', 'less': 'Arată mai puțin', 'review1': 'recenzie', 'reviewN': 'recenzii',
      'stars': ['', 'Slab 😕', 'Acceptabil 🙂', 'Bine 😊', 'Foarte bine 😄', 'Excelent! 🌟'],
      'star.err': '⚠ Te rog alege o notă!', 'alert.signin': 'Te rog conectează-te mai întâi.', 'alert.err': 'A apărut o eroare. Verifică conexiunea.'
    }
  };

  const LANGS = ['en', 'de', 'ro'];

  function pickLang() {
    const saved = localStorage.getItem('lang');
    if (LANGS.includes(saved)) return saved;
    for (const l of (navigator.languages || [navigator.language || 'en'])) {
      const code = String(l).slice(0, 2).toLowerCase();
      if (LANGS.includes(code)) return code;
    }
    return 'en';
  }

  let lang = pickLang();

  function t(key, n) {
    const v = (T[lang] && T[lang][key] !== undefined) ? T[lang][key] : T.en[key];
    return (typeof v === 'string' && n !== undefined) ? v.replace('{n}', n) : v;
  }

  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    document.querySelectorAll('[data-wa]').forEach(el => { el.href = WA + encodeURIComponent(t(el.dataset.wa)); });
    document.querySelectorAll('.lang-switch button').forEach(b => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }

  function setLang(l) {
    if (!LANGS.includes(l)) return;
    lang = l;
    localStorage.setItem('lang', l);
    apply();
  }

  window.I18N = { t, setLang, get lang() { return lang; } };

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.lang-switch button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
    apply();
  });
})();
