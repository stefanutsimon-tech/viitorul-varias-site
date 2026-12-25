import { useEffect, useState } from 'react';
import {
  ArrowUp, CalendarDays, ChevronLeft, ChevronRight, Handshake,
  MapPin, Phone, ShieldCheck, Heart, Users,
} from 'lucide-react';
import logoUrl from './assets/logo.png';
import posterUrl from './assets/poster.jpg';
import snow1Url from './assets/snow1.jpg';
import snow2Url from './assets/snow2.jpg';
import snow3Url from './assets/snow3.jpg';
import snow4Url from './assets/snow4.jpg';
import group1Url from './assets/group1.jpg';
import group2Url from './assets/group2.jpg';
import group3Url from './assets/group3.jpg';
import party1Url from './assets/party1.jpg';
import party2Url from './assets/party2.jpg';
import party3Url from './assets/party3.jpg';
import party4Url from './assets/party4.jpg';
import party5Url from './assets/party5.jpg';
import demo1Url from './assets/demo1.jpg';
import demo2Url from './assets/demo2.jpg';
import demo3Url from './assets/demo3.jpg';
import tournament1Url from './assets/tournament1.jpg';
import tournament2Url from './assets/tournament2.jpg';
import tournament3Url from './assets/tournament3.jpg';
import endTourUrl from './assets/endtour.jpg';
import './index.css';

type GuestMessage = { id: string; name: string; message: string; created_at: string };

async function callRecords(action: string, args: Record<string, unknown>) {
  const collection = String((args as any).collection || 'items');
  const key = 'viitorul_' + collection;
  const readAll = () => {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : []; } catch { return []; }
  };
  if (action === 'records.list') {
    const arr = readAll();
    return { records: arr.map((r: any) => ({ id: r._id || r.id || String(Math.random()), value: r.value, created_at: r.created_at || '' })) };
  }
  if (action === 'records.create') {
    const arr = readAll();
    const rec = { _id: String(Date.now()) + '_' + Math.floor(Math.random() * 100000), value: (args as any).value, created_at: new Date().toISOString() };
    arr.push(rec);
    try { localStorage.setItem(key, JSON.stringify(arr)); } catch {}
    return { id: rec._id };
  }
  return {};
}

async function loadGuestMessages(): Promise<GuestMessage[]> {
  const data = await callRecords("records.list", { collection: "mesaje_echipa" });
  const records = Array.isArray(data?.records) ? data.records : [];
  return records
    .map((record: { id: string; value?: { name?: unknown; message?: unknown }; created_at?: string }) => ({
      id: String(record.id),
      name: typeof record.value?.name === 'string' ? record.value.name : '',
      message: typeof record.value?.message === 'string' ? record.value.message : '',
      created_at: typeof record.created_at === 'string' ? record.created_at : '',
    }))
    .filter((item: GuestMessage) => item.name && item.message)
    .sort((a: GuestMessage, b: GuestMessage) => b.created_at.localeCompare(a.created_at));
}

const values = [
  { icon: Heart, title: 'Prietenie', text: 'Ne bucurăm împreună de fiecare antrenament și ne susținem la fiecare meci.' },
  { icon: ShieldCheck, title: 'Disciplină', text: 'Venim la timp, ascultăm, ne respectăm colegii, adversarii și regulile jocului.' },
  { icon: Handshake, title: 'Fair-play', text: 'Jucăm corect, strângem mâna la final și învățăm din fiecare rezultat.' },
  { icon: Users, title: 'Muncă în echipă', text: 'Nimeni nu câștigă singur. Pe teren reușim împreună, ca o adevărată echipă.' },
];

type Photo = { src: string; alt: string };
const snowPhotos: Photo[] = [
  { src: snow1Url, alt: 'Meci amical U10 / U13 pe zăpadă — jucători ACS Viitorul Variaș pe teren' },
  { src: snow2Url, alt: 'Meci amical U10 / U13 pe zăpadă — fază de joc la poartă' },
  { src: snow3Url, alt: 'Meci amical U10 / U13 pe zăpadă — copiii alergând după minge' },
  { src: snow4Url, alt: 'Meci amical U10 / U13 pe zăpadă — jucători și antrenor pe marginea terenului' },
];
const groupPhotos: Photo[] = [
  { src: group1Url, alt: 'Meciuri amicale / oficiale - poză de grup în sală — poza 1' },
  { src: group2Url, alt: 'Meciuri amicale / oficiale - poză de grup în sală — poza 2' },
  { src: group3Url, alt: 'Meciuri amicale / oficiale - poză de grup în sală — poza 3' },
];
const partyPhotos: Photo[] = [
  { src: party1Url, alt: 'Party de Crăciun al echipei ACS Viitorul Variaș — poza 1' },
  { src: party2Url, alt: 'Party de Crăciun al echipei ACS Viitorul Variaș — poza 2' },
  { src: party3Url, alt: 'Party de Crăciun al echipei ACS Viitorul Variaș — poza 3' },
  { src: party4Url, alt: 'Party de Crăciun al echipei ACS Viitorul Variaș — poza 4' },
  { src: party5Url, alt: 'Party de Crăciun al echipei ACS Viitorul Variaș — poza 5' },
];
const demoPhotos: Photo[] = [
  { src: demo1Url, alt: 'Meci demonstrativ U10 U13 - Party Crăciun — echipa în Sala Variaș, poza 1' },
  { src: demo2Url, alt: 'Meci demonstrativ U10 U13 - Party Crăciun — echipa în Sala Variaș, poza 2' },
  { src: demo3Url, alt: 'Meci demonstrativ U10 U13 - Party Crăciun — echipa în Sala Variaș, poza 3' },
];
const tournamentPhotos: Photo[] = [
  { src: tournament1Url, alt: 'Poze de la turnee — echipa cu medalii, trofee și diplome, poza 1' },
  { src: tournament2Url, alt: 'Poze de la turnee — echipa cu medalii, trofee și diplome, poza 2' },
  { src: tournament3Url, alt: 'Poze de la turnee — echipa cu medalii, trofee și diplome, poza 3' },
];
type ResultPhoto = Photo & { result: string; encouragement: string };
const resultsPhotos: ResultPhoto[] = [
  { src: tournament3Url, alt: 'Poze de la turnee — echipa cu tricouri albastre, cu medalii și cupă', result: 'Locul 1 - Turneu Salonta, U13', encouragement: 'Bravo, campioni! Mândri de voi!' },
  { src: tournament2Url, alt: 'Poze de la turnee — echipa cu medalii, trofee și diplome, poza 2', result: 'Locul 2 - Chișinău Criș', encouragement: 'Ați luptat până la final, sunteți campioni!' },
  { src: tournament1Url, alt: 'Poze de la turnee — echipa cu medalii, trofee și diplome, poza 1', result: 'Locul 3 - Chișinău Criș, U10', encouragement: 'Fiecare meci ne face mai puternici! Continuăm împreună!' },
];
type AboutPhoto = Photo & { description: string };
const aboutPhotos: AboutPhoto[] = [
  { src: group2Url, alt: 'Meciuri amicale / oficiale - poză de grup în sală — poza 2', description: 'Echipa noastră, o singură familie.' },
  { src: demo1Url, alt: 'Poze cu echipa la antrenamente — echipa în Sala Variaș, poza 1', description: 'Antrenamente cu zâmbet, muncă și prietenie.' },
  { src: tournament2Url, alt: 'Poze de la turnee — echipa cu medalii, trofee și diplome, poza 2', description: 'La turnee învățăm să luptăm împreună.' },
];

type Moment = { title: string; description: string; photos: Photo[] };
const moments: Moment[] = [
  {
    title: 'Poze cu echipa la antrenamente',
    description: 'Muncă, zâmbet și prietenie la fiecare antrenament.',
    photos: demoPhotos.map((photo, i) => ({ src: photo.src, alt: `Poze cu echipa la antrenamente — poza ${i + 1}` })),
  },
  {
    title: 'Poze de la turnee',
    description: 'Emoție, medalii și amintiri de la turnee.',
    photos: tournamentPhotos.map((photo, i) => ({ src: photo.src, alt: `Poze de la turnee — poza ${i + 1}` })),
  },
  {
    title: 'Poze de la meciuri amicale / oficiale',
    description: 'Meciuri amicale și oficiale, împreună pe teren.',
    photos: [...partyPhotos, ...groupPhotos].map((photo, i) => ({ src: photo.src, alt: `Poze de la meciuri amicale / oficiale — poza ${i + 1}` })),
  },
];

function MomentSlideshow({ moment, onOpen }: { moment: Moment; onOpen: (photos: Photo[], index: number) => void }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setIndex((s) => (s + 1) % moment.photos.length), 5000);
    return () => window.clearInterval(timer);
  }, [paused, moment.photos.length]);
  const goTo = (next: number) => setIndex((next + moment.photos.length) % moment.photos.length);
  const photo = moment.photos[index];
  return (
    <article className="overflow-hidden rounded- border- border-black bg-white text-[#111] shadow-[0_22px_45px_rgba(0,0,0,0.55)] ring-4 ring-[var(--red)]">
      <div className="relative border-b- border-[var(--red)] bg-black" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
        <button type="button" onClick={() => onOpen(moment.photos, index)} aria-label={`Deschide mare: ${photo.alt}`} className="block w-full cursor-zoom-in text-left">
          <span key={index} className="animate-slide block">
            <img src={photo.src} alt={photo.alt} className="block h- w-full object-cover object-[center_35%] sm:h-" />
          </span>
        </button>
        <span className="absolute right-3 top-3 rounded-full bg-black/55 px-3 py-1 text- font-bold text-white">{index + 1} / {moment.photos.length}</span>
        <button type="button" onClick={() => goTo(index - 1)} aria-label={`Fotografia anterioară: ${moment.title}`} className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-black shadow hover:bg-[var(--red)] hover:text-white"><ChevronLeft size={24} /></button>
        <button type="button" onClick={() => goTo(index + 1)} aria-label={`Fotografia următoare: ${moment.title}`} className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-black shadow hover:bg-[var(--red)] hover:text-white"><ChevronRight size={24} /></button>
      </div>
      <div className="px-5 py-6 sm:px-6 sm:py-7">
        <h3 className="font-display text-[clamp(1.7rem,5vw,2.2rem)] font-extrabold uppercase leading-[1.02] [overflow-wrap:anywhere]">{moment.title}</h3>
        <p className="mt-3 text- font-bold leading-snug text-[#333] [overflow-wrap:anywhere]">{moment.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2" role="tablist" aria-label={`Alege fotografia: ${moment.title}`}>
          {moment.photos.map((item, i) => (
            <button key={item.src} type="button" role="tab" aria-selected={i === index} aria-label={`Fotografia ${i + 1}: ${item.alt}`} onClick={() => goTo(i)} className={`h-3.5 rounded-full transition-all ${i === index ? 'w-9 bg-[var(--red)]' : 'w-3.5 bg-black/25 hover:bg-black/50'}`} />
          ))}
        </div>
      </div>
    </article>
  );
}

type Slide = { kicker: string; title: string; caption: string; image: string; imageAlt: string };
const slides: Slide[] = [
  { kicker: 'POSTERUL ECHIPEI', title: 'Posterul echipei', caption: 'ACS Viitorul Variaș — împreună, pe teren.', image: posterUrl, imageAlt: 'Posterul echipei ACS Viitorul Variaș' },
  ...snowPhotos.map((photo, i) => ({ kicker: 'MECI AMICAL • U10 / U13', title: `Meci amical pe zăpadă ${i + 1}`, caption: 'Meci amical U10 / U13', image: photo.src, imageAlt: photo.alt })),
  ...partyPhotos.map((photo, i) => ({ kicker: 'PARTY DE CRĂCIUN', title: `Party de Crăciun ${i + 1}`, caption: 'Party de Crăciun al echipei', image: photo.src, imageAlt: photo.alt })),
  ...demoPhotos.map((photo, i) => ({ kicker: 'MECI DEMONSTRATIV • U10 U13 - PARTY CRĂCIUN', title: `Meci demonstrativ U10 U13 - Party Crăciun ${i + 1}`, caption: 'Meci demonstrativ U10 U13 - Party Crăciun', image: photo.src, imageAlt: photo.alt })),
  ...groupPhotos.map((photo, i) => ({ kicker: 'MECIURI AMICALE / OFICIALE • POZĂ DE GRUP', title: `Meciuri amicale / oficiale - poză de grup ${i + 1}`, caption: 'Meciuri amicale / oficiale - poză de grup', image: photo.src, imageAlt: photo.alt })),
  ...tournamentPhotos.map((photo, i) => ({ kicker: 'POZE DE LA TURNEE', title: `Poze de la turnee ${i + 1}`, caption: 'Poze de la turnee', image: photo.src, imageAlt: photo.alt })),
  { kicker: 'PETRECERE DE SFÂRȘIT DE TUR', title: 'Petrecere de sfârșit de tur al campionatului', caption: 'Petrecere de sfârșit de tur al campionatului', image: endTourUrl, imageAlt: 'Petrecere de sfârșit de tur al campionatului — echipa la masă' },
];

const groups = ['2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022'];

const contacts = [
  { name: 'Bogdan', role: 'Contact echipă', phoneDisplay: '0749 106 036', phoneHref: 'tel:+40749106036' },
  { name: 'Alex', role: 'Contact echipă', phoneDisplay: '0751 492 092', phoneHref: 'tel:+40751492092' },
  { name: 'Vale', role: 'Contact echipă', phoneDisplay: '0744 541 549', phoneHref: 'tel:+40744541549' },
];

export default function App() {
  const [page, setPage] = useState<'home' | 'results' | 'about' | 'inscriere'>('home');
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [messages, setMessages] = useState<GuestMessage[]>([]);
  const [messagesLoading, setMessagesLoading] = useState(true);
  const [messagesError, setMessagesError] = useState('');
  const [guestName, setGuestName] = useState('');
  const [guestText, setGuestText] = useState('');
  const [savingMessage, setSavingMessage] = useState(false);
  const [messageStatus, setMessageStatus] = useState('');

  const [childName, setChildName] = useState('');
  const [birthYear, setBirthYear] = useState('');
  const [parentName, setParentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [enrollMessage, setEnrollMessage] = useState('');
  const [savingEnrollment, setSavingEnrollment] = useState(false);
  const [enrollStatus, setEnrollStatus] = useState('');
  const [checkName, setCheckName] = useState('');
  const [checkPhone, setCheckPhone] = useState('');
  const [checkingStatus, setCheckingStatus] = useState(false);
  const [statusResult, setStatusResult] = useState('');
  const [lightbox, setLightbox] = useState<{ photos: Photo[]; index: number } | null>(null);
  const openLightbox = (photos: Photo[], index: number) => setLightbox({ photos, index });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const loaded = await loadGuestMessages();
        if (!cancelled) { setMessages(loaded); setMessagesError(''); }
      } catch {
        if (!cancelled) setMessagesError('Mesajele nu pot fi încărcate acum. Încearcă din nou mai târziu.');
      } finally {
        if (!cancelled) setMessagesLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const submitGuestMessage = async () => {
    const name = guestName.trim();
    const message = guestText.trim();
    if (!name || !message) { setMessageStatus('Scrie numele și mesajul înainte de a trimite.'); return; }
    setSavingMessage(true);
    setMessageStatus('');
    try {
      const idempotencyKey = `mesaj-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
      await callRecords("records.create", { collection: "mesaje_echipa", value: { name, message }, idempotency_key: idempotencyKey });
      const loaded = await loadGuestMessages();
      setMessages(loaded);
      setGuestName('');
      setGuestText('');
      setMessageStatus('Mesajul tău a fost salvat. Mulțumim!');
    } catch {
      setMessageStatus('Mesajul nu a putut fi salvat. Încearcă din nou.');
    } finally {
      setSavingMessage(false);
    }
  };

  const submitEnrollment = async () => {
    const child = childName.trim();
    const parent = parentName.trim();
    const phone = parentPhone.trim();
    const message = enrollMessage.trim();
    if (!child || !birthYear || !parent || !phone) {
      setEnrollStatus('Completează numele copilului, anul nașterii, numele părintelui și telefonul părintelui.');
      return;
    }
    setSavingEnrollment(true);
    setEnrollStatus('');
    try {
      // TRIMITE EMAIL pe csc.varias.juniori@gmail.com prin FormSubmit
      await fetch('https://formsubmit.co/ajax/csc.varias.juniori@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: 'INSCRIERE NOUA - Viitorul Varias!',
          _template: 'table',
          _captcha: 'false',
          'Nume copil': child,
          'Anul nasterii / Grupa': birthYear,
          'Nume parinte': parent,
          'Telefon parinte': phone,
          'Mesaj': message || '-',
        }),
      });

      // Salveaza si local ca sa mearga Verificarea statusului
      const idempotencyKey = `inscriere-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
      await callRecords("records.create", {
        collection: "inscrieri",
        value: { childName: child, birthYear, parentName: parent, parentPhone: phone, message, status: 'In asteptare' },
        idempotency_key: idempotencyKey,
      });
      setChildName('');
      setBirthYear('');
      setParentName('');
      setParentPhone('');
      setEnrollMessage('');
      setEnrollStatus('Felicitări! Înscrierea ta a fost trimisă! Te contactăm noi în curând. Hai, Viitorul!');
    } catch {
      setEnrollStatus('Înscrierea nu a putut fi trimisă. Încearcă din nou.');
    } finally {
      setSavingEnrollment(false);
    }
  };

  const checkEnrollmentStatus = async () => {
    const name = checkName.trim().toLowerCase();
    const phone = checkPhone.trim().replace(/[\s-]/g, '');
    if (!name || !phone) { setStatusResult('Scrie numele copilului și telefonul pentru verificare.'); return; }
    setCheckingStatus(true);
    setStatusResult('');
    try {
      const data = await callRecords("records.list", { collection: "inscrieri" });
      const records = Array.isArray(data?.records) ? data.records : [];
      const found = records.some((record: { value?: { childName?: unknown; parentPhone?: unknown } }) => {
        const storedName = typeof record.value?.childName === 'string' ? record.value.childName.trim().toLowerCase() : '';
        const storedPhone = typeof record.value?.parentPhone === 'string' ? record.value.parentPhone.trim().replace(/[\s-]/g, '') : '';
        return storedName === name && storedPhone === phone;
      });
      setStatusResult(found
        ? 'Status: În așteptare - antrenorul verifică înscrierea.'
        : 'Nu am găsit o înscriere cu aceste date. Verifică numele copilului și telefonul, apoi încearcă din nou.');
    } catch {
      setStatusResult('Statusul nu poate fi verificat acum. Încearcă din nou mai târziu.');
    } finally {
      setCheckingStatus(false);
    }
  };

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setSlide((s) => (s + 1) % slides.length), 5000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const goTo = (next: number) => setSlide((next + slides.length) % slides.length);
  const current = slides[slide];

  const goHome = (sectionId?: string) => {
    setPage('home');
    window.setTimeout(() => {
      if (sectionId) {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 60);
  };
  const goResults = () => {
    setPage('results');
    window.setTimeout(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, 60);
  };
  const goAbout = () => {
    setPage('about');
    window.setTimeout(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, 60);
  };
  const goInscriere = () => {
    setPage('inscriere');
    window.setTimeout(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, 60);
  };
  const goSection = (id: string) => {
    if (page !== 'home') {
      setPage('home');
      window.setTimeout(() => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); }, 120);
      return;
    }
    window.setTimeout(() => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); }, 60);
  };

  return (
    <div data-safe-area-inset-root style={{ boxSizing: 'border-box', paddingTop: 'var(--safe-area-inset-top)', minHeight: '100vh', background: 'var(--ink)' }} className="overflow-x-clip">
      <header data-safe-area-sticky-top style={{ top: 'var(--safe-area-inset-top)' }} className="sticky z-40 border-b-4 border-[var(--red)] bg-[#0a0a0b]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <button type="button" onClick={() => goHome('acasa')} className="flex min-w-0 items-center gap-3 text-left">
            <span className="grid h-12 w-12 shrink-0 place-items-center sm:h-14 sm:w-14">
              <img src={logoUrl} alt="Logo ACS Viitorul Variaș" className="h-full w-full object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block font-display text- font-bold uppercase tracking-wide [overflow-wrap:anywhere] sm:text-">ACS Viitorul Variaș</span>
              <span className="block text- font-semibold text-white/60">Echipă de fotbal pentru copii</span>
            </span>
          </button>
          <nav aria-label="Navigare principală" className="flex flex-wrap items-center gap-1 text- font-bold sm:gap-2 sm:text-">
            <button type="button" onClick={() => goHome('acasa')} aria-current={page === 'home' ? 'page' : undefined} className={`min-h- rounded-full px-3 py-2.5 hover:bg-white/10 sm:px-4 ${page === 'home' ? 'bg-white/10' : ''}`}>Acasă</button>
            <button type="button" onClick={goResults} aria-current={page === 'results' ? 'page' : undefined} className={`min-h- rounded-full px-3 py-2.5 hover:bg-white/10 sm:px-4 ${page === 'results' ? 'bg-[var(--red)] text-white' : ''}`}>Rezultate</button>
            <button type="button" onClick={goAbout} aria-current={page === 'about' ? 'page' : undefined} className={`min-h- rounded-full px-3 py-2.5 hover:bg-white/10 sm:px-4 ${page === 'about' ? 'bg-[var(--red)] text-white' : ''}`}>Despre noi</button>
            <button type="button" onClick={goInscriere} aria-current={page === 'inscriere' ? 'page' : undefined} className={`min-h- rounded-full px-3 py-2.5 hover:bg-white/10 sm:px-4 ${page === 'inscriere' ? 'bg-[var(--red)] text-white' : 'bg-[var(--red)] text-white hover:bg-[#b0161e]'}`}>Înscrie-te</button>
          </nav>
        </div>
      </header>

      {page === 'inscriere' ? (
        <main>
          <section className="relative overflow-hidden bg-[var(--ink)]">
            <div className="absolute inset-0 diagonal-stripes opacity-30" aria-hidden="true" />
            <div className="absolute left-0 top-0 h-full w-2 bg-[var(--red)] sm:w-4" aria-hidden="true" />
            <div className="absolute right-0 top-0 h-full w-2 bg-[var(--red)] sm:w-4" aria-hidden="true" />
            <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
              <h1 className="font-display text-[clamp(2.8rem,8vw,5rem)] font-extrabold uppercase leading-[0.9] [overflow-wrap:anywhere]">Înscrie-te în echipă</h1>
              <p className="mt-3 max-w-2xl text- font-bold leading-relaxed text-white/90">Vrei să joci la Viitorul Variaș? Completează formularul și antrenorii te vor contacta. Oricine poate încerca, indiferent de nivel!</p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text- font-bold tracking-wide">În parteneriat cu CSC Variaș</p>

              <article className="mt-9 rounded- border- border-black bg-white px-5 py-7 text-[#111] shadow-[0_22px_45px_rgba(0,0,0,0.55)] ring-4 ring-[var(--red)] sm:px-8 sm:py-9">
                <h2 className="font-display text-[clamp(1.9rem,5vw,2.5rem)] font-extrabold uppercase leading-[1.02] [overflow-wrap:anywhere]">Formular de înscriere</h2>
                <div className="my-4 h-1.5 w-16 rounded-full bg-[var(--red)]" aria-hidden="true" />
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="inscriere-copil" className="block text- font-extrabold">Nume copil</label>
                    <input id="inscriere-copil" value={childName} onChange={(e) => setChildName(e.target.value)} maxLength={100} className="mt-2 w-full rounded-2xl border-2 border-black/15 bg-[#f7f4f0] px-4 py-3.5 text- text-[#111] outline-none focus:border-[var(--red)]" placeholder="Numele complet al copilului" />
                  </div>
                  <div>
                    <label htmlFor="inscriere-an" className="block text- font-extrabold">Anul nașterii / Grupa</label>
                    <select id="inscriere-an" value={birthYear} onChange={(e) => setBirthYear(e.target.value)} className="mt-2 w-full rounded-2xl border-2 border-black/15 bg-[#f7f4f0] px-4 py-3.5 text- text-[#111] outline-none focus:border-[var(--red)]">
                      <option value="">Alege anul nașterii</option>
                      {groups.map((year) => (<option key={year} value={year}>{year}</option>))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="inscriere-parinte" className="block text- font-extrabold">Nume părinte</label>
                    <input id="inscriere-parinte" value={parentName} onChange={(e) => setParentName(e.target.value)} maxLength={100} className="mt-2 w-full rounded-2xl border-2 border-black/15 bg-[#f7f4f0] px-4 py-3.5 text- text-[#111] outline-none focus:border-[var(--red)]" placeholder="Numele părintelui" />
                  </div>
                  <div>
                    <label htmlFor="inscriere-telefon" className="block text- font-extrabold">Telefon părinte</label>
                    <input id="inscriere-telefon" type="tel" value={parentPhone} onChange={(e) => setParentPhone(e.target.value)} maxLength={30} className="mt-2 w-full rounded-2xl border-2 border-black/15 bg-[#f7f4f0] px-4 py-3.5 text- text-[#111] outline-none focus:border-[var(--red)]" placeholder="07xx xxx xxx" />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="inscriere-mesaj" className="block text- font-extrabold">Mesaj <span className="font-semibold text-[#666]">(opțional)</span></label>
                    <textarea id="inscriere-mesaj" value={enrollMessage} onChange={(e) => setEnrollMessage(e.target.value)} maxLength={500} rows={4} className="mt-2 w-full rounded-2xl border-2 border-black/15 bg-[#f7f4f0] px-4 py-3.5 text- text-[#111] outline-none focus:border-[var(--red)]" placeholder="Spune-ne ceva despre copil, dacă vrei." />
                  </div>
                </div>
                <button type="button" onClick={submitEnrollment} disabled={savingEnrollment} className="mt-6 inline-flex min-h- w-full items-center justify-center rounded-full bg-[var(--red)] px-8 text- font-extrabold text-white shadow-xl shadow-red-950/30 hover:bg-[#b0161e] disabled:opacity-60 sm:w-auto">{savingEnrollment ? 'Se trimite…' : 'Trimite înscrierea'}</button>
                {enrollStatus && <p role="status" className="mt-5 rounded-2xl bg-[#f7f4f0] px-5 py-4 text- font-extrabold leading-snug text-[#111] [overflow-wrap:anywhere]">{enrollStatus}</p>}
              </article>

              <article className="mt-6 rounded- border- border-black bg-white px-5 py-7 text-[#111] shadow-[0_22px_45px_rgba(0,0,0,0.55)] ring-4 ring-[var(--red)] sm:px-8 sm:py-8">
                <h2 className="font-display text-[clamp(1.9rem,5vw,2.5rem)] font-extrabold uppercase leading-[1.02] [overflow-wrap:anywhere]">Verifică statusul înscrierii</h2>
                <div className="my-4 h-1.5 w-16 rounded-full bg-[var(--red)]" aria-hidden="true" />
                <p className="text- leading-relaxed text-[#333]">Scrie numele copilului și telefonul părintelui, exact cum le-ai trecut în formular.</p>
                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="verifica-nume" className="block text- font-extrabold">Nume copil</label>
                    <input id="verifica-nume" value={checkName} onChange={(e) => setCheckName(e.target.value)} maxLength={100} className="mt-2 w-full rounded-2xl border-2 border-black/15 bg-[#f7f4f0] px-4 py-3.5 text- text-[#111] outline-none focus:border-[var(--red)]" placeholder="Numele copilului" />
                  </div>
                  <div>
                    <label htmlFor="verifica-telefon" className="block text- font-extrabold">Telefon</label>
                    <input id="verifica-telefon" type="tel" value={checkPhone} onChange={(e) => setCheckPhone(e.target.value)} maxLength={30} className="mt-2 w-full rounded-2xl border-2 border-black/15 bg-[#f7f4f0] px-4 py-3.5 text- text-[#111] outline-none focus:border-[var(--red)]" placeholder="Telefonul părintelui" />
                  </div>
                </div>
                <button type="button" onClick={checkEnrollmentStatus} disabled={checkingStatus} className="mt-5 inline-flex min-h- items-center justify-center rounded-full bg-[#111] px-8 text- font-extrabold text-white hover:bg-black disabled:opacity-60">{checkingStatus ? 'Se verifică…' : 'Verifică status'}</button>
                {statusResult && <p role="status" className="mt-5 rounded-2xl bg-[#f7f4f0] px-5 py-4 text- font-extrabold leading-snug text-[#111] [overflow-wrap:anywhere]">{statusResult}</p>}
              </article>

              <article className="mt-6 rounded- bg-black p-5 shadow-2xl ring-4 ring-[var(--red)] sm:p-7">
                <h2 className="font-display text- font-extrabold uppercase leading-none text-white">Contact rapid</h2>
                <p className="mt-2 text- text-white/65">Apasă pe numărul de telefon pentru a suna direct.</p>
                <div className="mt-5 space-y-3">
                  {contacts.map((person) => (
                    <div key={person.name} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/5 px-4 py-3">
                      <div><p className="text- font-extrabold leading-none text-white">{person.name}</p><p className="mt-1 text- text-white/60">{person.role}</p></div>
                      <a href={person.phoneHref} className="flex items-center gap-2 rounded-full bg-[var(--red)] px-5 py-3 text- font-extrabold text-white hover:bg-[#b0161e]"><Phone size={18} /> {person.phoneDisplay}</a>
                    </div>
                  ))}
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="flex items-center gap-3 rounded-2xl bg-black/25 px-5 py-4 ring-1 ring-white/15"><MapPin size={28} className="text-white" /><div><p className="font-display text- font-bold uppercase leading-none text-white">Stadionul Variaș</p><p className="mt-1 text- text-white/80">Locație antrenamente și meciuri</p></div></div>
                  <div className="flex items-center gap-3 rounded-2xl bg-black/25 px-5 py-4 ring-1 ring-white/15"><MapPin size={28} className="text-white" /><div><p className="font-display text- font-bold uppercase leading-none text-white">Sala Variaș</p><p className="mt-1 text- text-white/80">Antrenamente în sezonul rece</p></div></div>
                </div>
              </article>

              <div className="mt-10 flex flex-wrap gap-3">
                <button type="button" onClick={() => goHome('acasa')} className="inline-flex min-h- items-center justify-center rounded-full bg-[var(--red)] px-8 text- font-extrabold shadow-xl shadow-red-950/50 hover:bg-[#b0161e]">Înapoi la Acasă</button>
              </div>
            </div>
          </section>
        </main>
      ) : page === 'about' ? (
        <main>
          <section className="relative overflow-hidden bg-[var(--ink)]">
            <div className="absolute inset-0 diagonal-stripes opacity-30" aria-hidden="true" />
            <div className="absolute left-0 top-0 h-full w-2 bg-[var(--red)] sm:w-4" aria-hidden="true" />
            <div className="absolute right-0 top-0 h-full w-2 bg-[var(--red)] sm:w-4" aria-hidden="true" />
            <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
              <h1 className="font-display text-[clamp(2.8rem,8vw,5rem)] font-extrabold uppercase leading-[0.9]">Despre noi</h1>
              <p className="mt-3 max-w-2xl text- font-bold leading-relaxed text-white/90">ACS Viitorul Variaș</p>
              <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-6">
                {aboutPhotos.map((photo) => (
                  <article key={photo.src} className="overflow-hidden rounded- border- border-black bg-white text-[#111] shadow-[0_22px_45px_rgba(0,0,0,0.55)] ring-4 ring-[var(--red)]">
                    <div className="border-b- border-[var(--red)] bg-black">
                      <img src={photo.src} alt={photo.alt} className="block h- w-full object-cover object-[center_35%] sm:h- lg:h-" />
                    </div>
                    <div className="px-5 py-6 sm:px-6 sm:py-7">
                      <div className="h-1.5 w-16 rounded-full bg-[var(--red)]" aria-hidden="true" />
                      <p className="mt-4 text- font-extrabold leading-snug text-[#111] [overflow-wrap:anywhere] sm:text
