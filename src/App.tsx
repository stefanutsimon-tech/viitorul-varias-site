import { useEffect, useState } from 'react';
import {
  ArrowUp, CalendarDays, ChevronLeft, ChevronRight, Handshake,
  MapPin, Phone, ShieldCheck, Heart, Users, Facebook, Instagram, Youtube, Megaphone,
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
import tournament4Url from './assets/tournament4.jpg';
import tournament5Url from './assets/tournament5.jpg';
import tournament6Url from './assets/tournament6.jpg';
import endTourUrl from './assets/endtour.jpg';
import './index.css';


const EMAIL_ECHIPA = 'csc.varias.juniori@gmail.com';
const FORM_SUBMIT_URL = `https://formsubmit.co/ajax/${EMAIL_ECHIPA}`;
const SUPABASE_URL = 'https://myxukpplbnvrnemdxnnn.supabase.co';
const SUPABASE_KEY = 'sb_publishable_loe9D6_uvAMhSDacdG6tjQ_h0xGAA4G';

function PozaDinFolder({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [lipsa, setLipsa] = useState(false);
  if (lipsa) return null;
  return <img src={src} alt={alt} className={className} loading="lazy" onError={() => setLipsa(true)} />;
}
function VideoDinFolder({ src, className }: { src: string; className?: string }) {
  const [lipsa, setLipsa] = useState(false);
  if (lipsa) return null;
  return (
    <video src={src} controls preload="metadata" className={className} onError={() => setLipsa(true)}>
      Browserul tau nu poate reda acest video.
    </video>
  );
}
function pozeDinFolder(folder: string, cate: number) {
  return Array.from({ length: cate }, (_, i) => ({ src: `/poze/${folder}/${i + 1}.jpg`, alt: `${folder} - poza ${i + 1}` }));
}
const cantonamentPoze = pozeDinFolder('cantonamente', 10);
const meciuriOficialePoze = pozeDinFolder('meciuri', 17);
const cantonamentVideo = ['/poze/cantonamente/1.mp4', '/poze/cantonamente/2.mp4'];
const TEXT_CANTONAMENT = `Am plecat impreuna in cantonament, la Cupa Marii Negre, cu emotii mari si cu chef de fotbal. Am jucat, am ras, am invatat unii de la altii si ne-am intors acasa mai uniti ca o echipa adevarata. A fost o experienta pe care nu o vom uita prea curand.`;

function BannerAcasa() {
  const [lipsaBanner, setLipsaBanner] = useState(false);
  if (lipsaBanner) {
    return <img src={posterUrl} alt="Posterul echipei ACS Viitorul Variaș" className="block h-auto w-full object-contain" />;
  }
  return <img src="/poze/banner.jpg" alt="ACS Viitorul Variaș - banner echipa" className="block h-auto w-full object-contain" onError={() => setLipsaBanner(true)} />;
}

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
  // 1) Incearca Supabase - tabela mesaje (cea creata de tine)
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/mesaje?select=id,name,message,created_at&order=created_at.desc`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
    });
    if (res.ok) {
      const rows = await res.json();
      if (Array.isArray(rows)) {
        return rows.filter((r: any) => r.name && r.message).map((r: any) => ({
          id: String(r.id),
          name: String(r.name),
          message: String(r.message),
          created_at: typeof r.created_at === 'string' ? r.created_at : '',
        }));
      }
    }
  } catch {}
  // 2) Fallback - mesaje salvate local (daca Supabase nu raspunde)
  try {
    const raw = localStorage.getItem('viitorul_mesaje_echipa');
    const arr = raw ? JSON.parse(raw) : [];
    return arr.filter((r: any) => r?.value?.name && r?.value?.message).map((r: any) => ({
      id: String(r._id || r.id || Math.random()),
      name: String(r.value.name),
      message: String(r.value.message),
      created_at: String(r.created_at || ''),
    })).sort((a: GuestMessage, b: GuestMessage) => b.created_at.localeCompare(a.created_at));
  } catch { return []; }
}

async function saveGuestMessageSupabase(name: string, message: string): Promise<boolean> {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/mesaje`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
      },
      body: JSON.stringify({ name, message }),
    });
    return res.ok;
  } catch { return false; }
}
async function sendGuestMessageEmail(name: string, message: string) {
  try {
    await fetch(FORM_SUBMIT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ _subject: 'MESAJ NOU pentru echipa - Viitorul Varias!', _template: 'table', _captcha: 'false', Nume: name, Mesaj: message }),
    });
  } catch {}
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
  { src: tournament1Url, alt: 'Turneu Salonta, U13, Locul 1 - echipa cu cupa' },
  { src: tournament2Url, alt: 'Turneu Chișineu-Criș, U13, Locul 2 - echipa de noapte' },
  { src: tournament3Url, alt: 'Turneu Chișineu-Criș, U10, Locul 3 - echipa cu medalii' },
  { src: tournament4Url, alt: 'Turneu Becicherecu Mic, U13, Locul 3 - echipa cu diploma si cupa' },
  { src: tournament5Url, alt: 'Turneu Sânmihaiu Român, Kids Victory Cup, U10, Locul 2 - echipa cu diploma' },
  { src: tournament6Url, alt: 'Turneu Becicherecu Mic, U13, Locul 3 - echipa cu banner CURAJ' },
];
type ResultPhoto = Photo & { result: string; encouragement: string };
const resultsPhotos: ResultPhoto[] = [
  { src: tournament1Url, alt: 'Turneu Salonta, U13, Locul 1 - echipa cu cupa', result: 'Locul 1 - Turneu Salonta, U13', encouragement: 'Locul 1 la Salonta. Bravo, campioni! Mândri de voi!' },
  { src: tournament2Url, alt: 'Turneu Chișineu-Criș, U13, Locul 2 - echipa de noapte', result: 'Locul 2 - Chișineu-Criș, U13', encouragement: 'Locul 2 la Chișineu-Criș. Ați luptat până la final, sunteți campioni!' },
  { src: tournament5Url, alt: 'Turneu Sânmihaiu Român, Kids Victory Cup, U10, Locul 2 - echipa cu diploma', result: 'Locul 2 - Sânmihaiu Român, Kids Victory Cup, U10', encouragement: 'Locul 2 la Sânmihaiu Român, Kids Victory Cup. Echipă mică, inimă mare. Mândri de voi!' },
  { src: tournament4Url, alt: 'Turneu Becicherecu Mic, U13, Locul 3 - echipa cu diploma si cupa', result: 'Locul 3 - Becicherecu Mic, U13', encouragement: 'Am dat tot ce am avut pe teren și ne-am întors acasă cu medalii și cu zâmbetul pe buze. Mândri de voi, campioni!' },
  { src: tournament3Url, alt: 'Turneu Chișineu-Criș, U10, Locul 3 - echipa cu medalii', result: 'Locul 3 - Chișineu-Criș, U10', encouragement: 'Locul 3 la Chișineu-Criș. Fiecare meci ne face mai puternici. Continuăm împreună!' },
];
type AboutPhoto = Photo & { description: string };
const aboutPhotos: AboutPhoto[] = [
  { src: group2Url, alt: 'Meciuri amicale / oficiale - poză de grup în sală — poza 2', description: 'Echipa noastră, o singură familie.' },
  { src: demo1Url, alt: 'Poze cu echipa la antrenamente — echipa în Sala Variaș, poza 1', description: 'Antrenamente cu zâmbet, muncă și prietenie.' },
  { src: tournament2Url, alt: 'Poze de la turnee — echipa cu medalii, trofee și diplome, poza 2', description: 'La turnee învățăm să luptăm împreună.' },
];

type Moment = { title: string; description: string; photos: Photo[] };
const moments: Moment[] = [
  { title: 'Poze cu echipa la antrenamente', description: 'Muncă, zâmbet și prietenie la fiecare antrenament.', photos: demoPhotos.map((photo, i) => ({ src: photo.src, alt: `Poze cu echipa la antrenamente — poza ${i + 1}` })) },
  { title: 'Poze de la turnee', description: 'Emoție, medalii și amintiri de la turnee.', photos: tournamentPhotos.map((photo, i) => ({ src: photo.src, alt: `Poze de la turnee — poza ${i + 1}` })) },
  { title: 'Poze de la meciuri amicale / oficiale', description: 'Meciuri amicale și oficiale, împreună pe teren.', photos: [...partyPhotos, ...groupPhotos, ...meciuriOficialePoze].map((photo, i) => ({ src: photo.src, alt: `Poze de la meciuri amicale / oficiale — poza ${i + 1}` })) },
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
    <article className="overflow-hidden rounded-[28px] border-[6px] border-black bg-white text-[#111] shadow-[0_22px_45px_rgba(0,0,0,0.55)] ring-4 ring-[var(--red)]">
      <div className="relative border-b-[6px] border-[var(--red)] bg-black" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
        <button type="button" onClick={() => onOpen(moment.photos, index)} aria-label={`Deschide mare: ${photo.alt}`} className="block w-full cursor-zoom-in text-left">
          <span key={index} className="animate-slide block">
            <img src={photo.src} alt={photo.alt} className="block h-[260px] w-full object-cover object-[center_35%] sm:h-[300px]" />
          </span>
        </button>
        <span className="absolute right-3 top-3 rounded-full bg-black/55 px-3 py-1 text-[14px] font-bold text-white">{index + 1} / {moment.photos.length}</span>
        <button type="button" onClick={() => goTo(index - 1)} aria-label={`Fotografia anterioară: ${moment.title}`} className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-black shadow hover:bg-[var(--red)] hover:text-white"><ChevronLeft size={24} /></button>
        <button type="button" onClick={() => goTo(index + 1)} aria-label={`Fotografia următoare: ${moment.title}`} className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-black shadow hover:bg-[var(--red)] hover:text-white"><ChevronRight size={24} /></button>
      </div>
      <div className="px-5 py-6 sm:px-6 sm:py-7">
        <h3 className="font-display text-[clamp(1.7rem,5vw,2.2rem)] font-extrabold uppercase leading-[1.02] [overflow-wrap:anywhere]">{moment.title}</h3>
        <p className="mt-3 text-[19px] font-bold leading-snug text-[#333] [overflow-wrap:anywhere]">{moment.description}</p>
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
  ...meciuriOficialePoze.map((photo, i) => ({ kicker: 'MECIURI OFICIALE', title: `Meciuri oficiale ${i + 1}`, caption: 'Meciuri oficiale', image: photo.src, imageAlt: photo.alt })),
  ...tournamentPhotos.map((photo, i) => ({ kicker: 'POZE DE LA TURNEE', title: `Poze de la turnee ${i + 1}`, caption: 'Poze de la turnee', image: photo.src, imageAlt: photo.alt })),
  { kicker: 'PETRECERE DE SFÂRȘIT DE TUR', title: 'Petrecere de sfârșit de tur al campionatului', caption: 'Petrecere de sfârșit de tur al campionatului', image: endTourUrl, imageAlt: 'Petrecere de sfârșit de tur al campionatului — echipa la masă' },
];

const groups = ['2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022'];

const contacts = [
  { name: 'Zaica Bogdan', role: 'Antrenor', phoneDisplay: '0749 106 036', phoneHref: 'tel:+40749106036' },
  { name: 'Soloma Alexandru', role: 'Antrenor', phoneDisplay: '0751 492 092', phoneHref: 'tel:+40751492092' },
  { name: 'Filip Mihai-Valentin', role: 'Antrenor', phoneDisplay: '0744 541 549', phoneHref: 'tel:+40744541549' },
];

export default function App() {
  const [page, setPage] = useState<'home' | 'results' | 'about' | 'inscriere' | 'cantonament'>('home');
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
      // 1) Email catre echipa
      await sendGuestMessageEmail(name, message);
      // 2) Salvare in Supabase - tabela mesaje (se vede pe site)
      const savedSupabase = await saveGuestMessageSupabase(name, message);
      // 3) Backup local (daca Supabase nu e disponibil momentan)
      try {
        const key = 'viitorul_mesaje_echipa';
        const raw = localStorage.getItem(key);
        const arr = raw ? JSON.parse(raw) : [];
        arr.push({ _id: String(Date.now()), value: { name, message }, created_at: new Date().toISOString() });
        localStorage.setItem(key, JSON.stringify(arr));
      } catch {}
      const loaded = await loadGuestMessages();
      // Daca Supabase inca nu intoarce mesajul (RLS), arata-l din lista locala
      if (loaded.length === 0 || !loaded.some((m) => m.name === name && m.message === message)) {
        setMessages((prev) => [{ id: String(Date.now()), name, message, created_at: new Date().toISOString() }, ...prev]);
      } else {
        setMessages(loaded);
      }
      setGuestName('');
      setGuestText('');
      setMessageStatus(savedSupabase ? 'Mesajul tău a fost trimis pe emailul echipei și salvat pe site. Mulțumim!' : 'Mesajul tău a fost trimis pe emailul echipei și salvat. Mulțumim!');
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
      setStatusResult(found ? 'Status: În așteptare - antrenorul verifică înscrierea.' : 'Nu am găsit o înscriere cu aceste date. Verifică numele copilului și telefonul, apoi încearcă din nou.');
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
      if (sectionId) { document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' }); }
      else { window.scrollTo({ top: 0, behavior: 'smooth' }); }
    }, 60);
  };
  const goResults = () => { setPage('results'); window.setTimeout(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, 60); };
  const goAbout = () => { setPage('about'); window.setTimeout(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, 60); };
  const goInscriere = () => { setPage('inscriere'); window.setTimeout(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, 60); };
  const goCantonament = () => { setPage('cantonament'); window.setTimeout(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, 60); };
  const goSection = (id: string) => {
    if (page !== 'home') { setPage('home'); window.setTimeout(() => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); }, 120); return; }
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
              <span className="block font-display text-[19px] font-bold uppercase tracking-wide [overflow-wrap:anywhere] sm:text-[21px]">ACS Viitorul Variaș</span>
              <span className="block text-[13px] font-semibold text-white/60">Echipă de fotbal pentru copii</span>
            </span>
          </button>
          <nav aria-label="Navigare principală" className="flex flex-wrap items-center gap-1 text-[16px] font-bold sm:gap-2 sm:text-[17px]">
            <button type="button" onClick={() => goHome('acasa')} aria-current={page === 'home' ? 'page' : undefined} className={`min-h-[48px] rounded-full px-3 py-2.5 hover:bg-white/10 sm:px-4 ${page === 'home' ? 'bg-white/10' : ''}`}>Acasă</button>
            <button type="button" onClick={goResults} aria-current={page === 'results' ? 'page' : undefined} className={`min-h-[48px] rounded-full px-3 py-2.5 hover:bg-white/10 sm:px-4 ${page === 'results' ? 'bg-[var(--red)] text-white' : ''}`}>Rezultate</button>
            <button type="button" onClick={goAbout} aria-current={page === 'about' ? 'page' : undefined} className={`min-h-[48px] rounded-full px-3 py-2.5 hover:bg-white/10 sm:px-4 ${page === 'about' ? 'bg-[var(--red)] text-white' : ''}`}>Despre noi</button>
            <button type="button" onClick={goCantonament} aria-current={page === 'cantonament' ? 'page' : undefined} className={`min-h-[48px] rounded-full px-3 py-2.5 hover:bg-white/10 sm:px-4 ${page === 'cantonament' ? 'bg-[var(--red)] text-white' : ''}`}>Cantonament</button>
            <button type="button" onClick={goInscriere} aria-current={page === 'inscriere' ? 'page' : undefined} className={`min-h-[48px] rounded-full px-3 py-2.5 hover:bg-white/10 sm:px-4 ${page === 'inscriere' ? 'bg-[var(--red)] text-white' : 'bg-[var(--red)] text-white hover:bg-[#b0161e]'}`}>Înscrie-te</button>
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
              <p className="mt-3 max-w-2xl text-[22px] font-bold leading-relaxed text-white/90">Vrei să joci la Viitorul Variaș? Completează formularul și antrenorii te vor contacta. Oricine poate încerca, indiferent de nivel!</p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[15px] font-bold tracking-wide">În parteneriat cu CSC Variaș</p>
              <article className="mt-9 rounded-[28px] border-[6px] border-black bg-white px-5 py-7 text-[#111] shadow-[0_22px_45px_rgba(0,0,0,0.55)] ring-4 ring-[var(--red)] sm:px-8 sm:py-9">
                <h2 className="font-display text-[clamp(1.9rem,5vw,2.5rem)] font-extrabold uppercase leading-[1.02] [overflow-wrap:anywhere]">Formular de înscriere</h2>
                <div className="my-4 h-1.5 w-16 rounded-full bg-[var(--red)]" aria-hidden="true" />
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="inscriere-copil" className="block text-[18px] font-extrabold">Nume copil</label>
                    <input id="inscriere-copil" value={childName} onChange={(e) => setChildName(e.target.value)} maxLength={100} className="mt-2 w-full rounded-2xl border-2 border-black/15 bg-[#f7f4f0] px-4 py-3.5 text-[18px] text-[#111] outline-none focus:border-[var(--red)]" placeholder="Numele complet al copilului" />
                  </div>
                  <div>
                    <label htmlFor="inscriere-an" className="block text-[18px] font-extrabold">Anul nașterii / Grupa</label>
                    <select id="inscriere-an" value={birthYear} onChange={(e) => setBirthYear(e.target.value)} className="mt-2 w-full rounded-2xl border-2 border-black/15 bg-[#f7f4f0] px-4 py-3.5 text-[18px] text-[#111] outline-none focus:border-[var(--red)]">
                      <option value="">Alege anul nașterii</option>
                      {groups.map((year) => (<option key={year} value={year}>{year}</option>))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="inscriere-parinte" className="block text-[18px] font-extrabold">Nume părinte</label>
                    <input id="inscriere-parinte" value={parentName} onChange={(e) => setParentName(e.target.value)} maxLength={100} className="mt-2 w-full rounded-2xl border-2 border-black/15 bg-[#f7f4f0] px-4 py-3.5 text-[18px] text-[#111] outline-none focus:border-[var(--red)]" placeholder="Numele părintelui" />
                  </div>
                  <div>
                    <label htmlFor="inscriere-telefon" className="block text-[18px] font-extrabold">Telefon părinte</label>
                    <input id="inscriere-telefon" type="tel" value={parentPhone} onChange={(e) => setParentPhone(e.target.value)} maxLength={30} className="mt-2 w-full rounded-2xl border-2 border-black/15 bg-[#f7f4f0] px-4 py-3.5 text-[18px] text-[#111] outline-none focus:border-[var(--red)]" placeholder="07xx xxx xxx" />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="inscriere-mesaj" className="block text-[18px] font-extrabold">Mesaj <span className="font-semibold text-[#666]">(opțional)</span></label>
                    <textarea id="inscriere-mesaj" value={enrollMessage} onChange={(e) => setEnrollMessage(e.target.value)} maxLength={500} rows={4} className="mt-2 w-full rounded-2xl border-2 border-black/15 bg-[#f7f4f0] px-4 py-3.5 text-[18px] text-[#111] outline-none focus:border-[var(--red)]" placeholder="Spune-ne ceva despre copil, dacă vrei." />
                  </div>
                </div>
                <button type="button" onClick={submitEnrollment} disabled={savingEnrollment} className="mt-6 inline-flex min-h-[64px] w-full items-center justify-center rounded-full bg-[var(--red)] px-8 text-[21px] font-extrabold text-white shadow-xl shadow-red-950/30 hover:bg-[#b0161e] disabled:opacity-60 sm:w-auto">{savingEnrollment ? 'Se trimite…' : 'Trimite înscrierea'}</button>
                {enrollStatus && <p role="status" className="mt-5 rounded-2xl bg-[#f7f4f0] px-5 py-4 text-[20px] font-extrabold leading-snug text-[#111] [overflow-wrap:anywhere]">{enrollStatus}</p>}
              </article>
              <article className="mt-6 rounded-[28px] border-[6px] border-black bg-white px-5 py-7 text-[#111] shadow-[0_22px_45px_rgba(0,0,0,0.55)] ring-4 ring-[var(--red)] sm:px-8 sm:py-8">
                <h2 className="font-display text-[clamp(1.9rem,5vw,2.5rem)] font-extrabold uppercase leading-[1.02] [overflow-wrap:anywhere]">Verifică statusul înscrierii</h2>
                <div className="my-4 h-1.5 w-16 rounded-full bg-[var(--red)]" aria-hidden="true" />
                <p className="text-[18px] leading-relaxed text-[#333]">Scrie numele copilului și telefonul părintelui, exact cum le-ai trecut în formular.</p>
                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="verifica-nume" className="block text-[18px] font-extrabold">Nume copil</label>
                    <input id="verifica-nume" value={checkName} onChange={(e) => setCheckName(e.target.value)} maxLength={100} className="mt-2 w-full rounded-2xl border-2 border-black/15 bg-[#f7f4f0] px-4 py-3.5 text-[18px] text-[#111] outline-none focus:border-[var(--red)]" placeholder="Numele copilului" />
                  </div>
                  <div>
                    <label htmlFor="verifica-telefon" className="block text-[18px] font-extrabold">Telefon</label>
                    <input id="verifica-telefon" type="tel" value={checkPhone} onChange={(e) => setCheckPhone(e.target.value)} maxLength={30} className="mt-2 w-full rounded-2xl border-2 border-black/15 bg-[#f7f4f0] px-4 py-3.5 text-[18px] text-[#111] outline-none focus:border-[var(--red)]" placeholder="Telefonul părintelui" />
                  </div>
                </div>
                <button type="button" onClick={checkEnrollmentStatus} disabled={checkingStatus} className="mt-5 inline-flex min-h-[60px] items-center justify-center rounded-full bg-[#111] px-8 text-[20px] font-extrabold text-white hover:bg-black disabled:opacity-60">{checkingStatus ? 'Se verifică…' : 'Verifică status'}</button>
                {statusResult && <p role="status" className="mt-5 rounded-2xl bg-[#f7f4f0] px-5 py-4 text-[20px] font-extrabold leading-snug text-[#111] [overflow-wrap:anywhere]">{statusResult}</p>}
              </article>
              <article className="mt-6 rounded-[28px] bg-black p-5 shadow-2xl ring-4 ring-[var(--red)] sm:p-7">
                <h2 className="font-display text-[30px] font-extrabold uppercase leading-none text-white">Contact rapid</h2>
                <p className="mt-2 text-[16px] text-white/65">Apasă pe numărul de telefon pentru a suna direct.</p>
                <div className="mt-5 space-y-3">
                  {contacts.map((person) => (
                    <div key={person.name} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/5 px-4 py-3">
                      <div><p className="text-[20px] font-extrabold leading-none text-white">{person.name}</p><p className="mt-1 text-[14px] text-white/60">{person.role}</p></div>
                      <a href={person.phoneHref} className="flex items-center gap-2 rounded-full bg-[var(--red)] px-5 py-3 text-[18px] font-extrabold text-white hover:bg-[#b0161e]"><Phone size={18} /> {person.phoneDisplay}</a>
                    </div>
                  ))}
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="flex items-center gap-3 rounded-2xl bg-black/25 px-5 py-4 ring-1 ring-white/15"><MapPin size={28} className="text-white" /><div><p className="font-display text-[24px] font-bold uppercase leading-none text-white">Stadionul Variaș</p><p className="mt-1 text-[15px] text-white/80">Locație antrenamente și meciuri</p></div></div>
                  <div className="flex items-center gap-3 rounded-2xl bg-black/25 px-5 py-4 ring-1 ring-white/15"><MapPin size={28} className="text-white" /><div><p className="font-display text-[24px] font-bold uppercase leading-none text-white">Sala Variaș</p><p className="mt-1 text-[15px] text-white/80">Antrenamente în sezonul rece</p></div></div>
                </div>
              </article>
              <div className="mt-10 flex flex-wrap gap-3">
                <button type="button" onClick={() => goHome('acasa')} className="inline-flex min-h-[60px] items-center justify-center rounded-full bg-[var(--red)] px-8 text-[20px] font-extrabold shadow-xl shadow-red-950/50 hover:bg-[#b0161e]">Înapoi la Acasă</button>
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
              <p className="mt-3 max-w-2xl text-[22px] font-bold leading-relaxed text-white/90">ACS Viitorul Variaș</p>
              <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-6">
                {aboutPhotos.map((photo) => (
                  <article key={photo.src} className="overflow-hidden rounded-[28px] border-[6px] border-black bg-white text-[#111] shadow-[0_22px_45px_rgba(0,0,0,0.55)] ring-4 ring-[var(--red)]">
                    <div className="border-b-[6px] border-[var(--red)] bg-black">
                      <img src={photo.src} alt={photo.alt} className="block h-[320px] w-full object-cover object-[center_35%] sm:h-[360px] lg:h-[340px]" />
                    </div>
                    <div className="px-5 py-6 sm:px-6 sm:py-7">
                      <div className="h-1.5 w-16 rounded-full bg-[var(--red)]" aria-hidden="true" />
                      <p className="mt-4 text-[21px] font-extrabold leading-snug text-[#111] [overflow-wrap:anywhere] sm:text-[23px]">{photo.description}</p>
                    </div>
                  </article>
                ))}
              </div>
              <div className="mt-10 space-y-6">
                <article className="rounded-[28px] border-[6px] border-black bg-white px-6 py-7 text-[#111] shadow-[0_22px_45px_rgba(0,0,0,0.55)] ring-4 ring-[var(--red)] sm:px-8 sm:py-8">
                  <p className="text-[21px] font-bold leading-relaxed [overflow-wrap:anywhere] sm:text-[23px]">ACS Viitorul Variaș este echipa de fotbal pentru copii din Variaș, în parteneriat cu CSC Variaș. Aici copiii învață fotbal cu bucurie, disciplină și prietenie.</p>
                </article>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <article className="rounded-[28px] border-[6px] border-black bg-white px-6 py-7 text-[#111] shadow-[0_22px_45px_rgba(0,0,0,0.55)] ring-4 ring-[var(--red)] sm:px-8 sm:py-8">
                    <h2 className="font-display text-[clamp(1.9rem,5vw,2.5rem)] font-extrabold uppercase leading-[1.02] [overflow-wrap:anywhere]">Cine suntem</h2>
                    <div className="my-4 h-1.5 w-16 rounded-full bg-[var(--red)]" aria-hidden="true" />
                    <p className="text-[20px] leading-relaxed text-[#333] [overflow-wrap:anywhere] sm:text-[21px]">Suntem o echipă de copii din Variaș și din împrejurimi, de la grupele mici până la grupele mari. Fiecare copil contează, indiferent de nivel.</p>
                  </article>
                  <article className="rounded-[28px] border-[6px] border-black bg-white px-6 py-7 text-[#111] shadow-[0_22px_45px_rgba(0,0,0,0.55)] ring-4 ring-[var(--red)] sm:px-8 sm:py-8">
                    <h2 className="font-display text-[clamp(1.9rem,5vw,2.5rem)] font-extrabold uppercase leading-[1.02] [overflow-wrap:anywhere]">Ce facem</h2>
                    <div className="my-4 h-1.5 w-16 rounded-full bg-[var(--red)]" aria-hidden="true" />
                    <p className="text-[20px] leading-relaxed text-[#333] [overflow-wrap:anywhere] sm:text-[21px]">Antrenamente adaptate pe vârstă, meciuri amicale, turnee și multă joacă. Învățăm pase, dribling, șut, dar cel mai mult învățăm să fim echipă.</p>
                  </article>
                  <article className="rounded-[28px] border-[6px] border-black bg-white px-6 py-7 text-[#111] shadow-[0_22px_45px_rgba(0,0,0,0.55)] ring-4 ring-[var(--red)] sm:px-8 sm:py-8">
                    <h2 className="font-display text-[clamp(1.9rem,5vw,2.5rem)] font-extrabold uppercase leading-[1.02] [overflow-wrap:anywhere]">Valorile noastre</h2>
                    <div className="my-4 h-1.5 w-16 rounded-full bg-[var(--red)]" aria-hidden="true" />
                    <p className="text-[20px] leading-relaxed text-[#333] [overflow-wrap:anywhere] sm:text-[21px]">Respect, fair-play, disciplină, prietenie și bucurie. Câștigăm împreună și pierdem împreună, mereu cu capul sus.</p>
                  </article>
                  <article className="rounded-[28px] border-[6px] border-black bg-white px-6 py-7 text-[#111] shadow-[0_22px_45px_rgba(0,0,0,0.55)] ring-4 ring-[var(--red)] sm:px-8 sm:py-8">
                    <h2 className="font-display text-[clamp(1.9rem,5vw,2.5rem)] font-extrabold uppercase leading-[1.02] [overflow-wrap:anywhere]">Antrenorii noștri</h2>
                    <div className="my-4 h-1.5 w-16 rounded-full bg-[var(--red)]" aria-hidden="true" />
                    <p className="text-[20px] leading-relaxed text-[#333] [overflow-wrap:anywhere] sm:text-[21px]">Antrenori care iubesc copiii și fotbalul, care îi încurajează la fiecare pas și îi ajută să crească frumos, pe teren și în afara lui.</p>
                  </article>
                  <article className="rounded-[28px] border-[6px] border-black bg-white px-6 py-7 text-[#111] shadow-[0_22px_45px_rgba(0,0,0,0.55)] ring-4 ring-[var(--red)] sm:px-8 sm:py-8 lg:col-span-2">
                    <h2 className="font-display text-[clamp(1.9rem,5vw,2.5rem)] font-extrabold uppercase leading-[1.02] [overflow-wrap:anywhere]">De ce Viitorul Variaș</h2>
                    <div className="my-4 h-1.5 w-16 rounded-full bg-[var(--red)]" aria-hidden="true" />
                    <p className="text-[20px] leading-relaxed text-[#333] [overflow-wrap:anywhere] sm:text-[21px]">Pentru că aici copilul tău face mișcare, își face prieteni pe viață și învață ce înseamnă o echipă adevărată.</p>
                  </article>
                </div>
              </div>
              <div className="mt-10 flex flex-wrap gap-3">
                <button type="button" onClick={() => goHome('acasa')} className="inline-flex min-h-[60px] items-center justify-center rounded-full bg-[var(--red)] px-8 text-[20px] font-extrabold shadow-xl shadow-red-950/50 hover:bg-[#b0161e]">Înapoi la Acasă</button>
              </div>
            </div>
          </section>
        </main>
      ) : page === 'results' ? (
        <main>
          <section className="relative overflow-hidden bg-[var(--ink)]">
            <div className="absolute inset-0 diagonal-stripes opacity-30" aria-hidden="true" />
            <div className="absolute left-0 top-0 h-full w-2 bg-[var(--red)] sm:w-4" aria-hidden="true" />
            <div className="absolute right-0 top-0 h-full w-2 bg-[var(--red)] sm:w-4" aria-hidden="true" />
            <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
              <h1 className="font-display text-[clamp(2.8rem,8vw,5rem)] font-extrabold uppercase leading-[0.9]">Rezultate</h1>
              <p className="mt-3 max-w-2xl text-[22px] font-bold leading-relaxed text-white/90">Turnee și meciuri</p>
              <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-6">
                {resultsPhotos.map((photo) => (
                  <article key={photo.src} className="overflow-hidden rounded-[28px] border-[6px] border-black bg-white text-[#111] shadow-[0_22px_45px_rgba(0,0,0,0.55)] ring-4 ring-[var(--red)]">
                    <div className="border-b-[6px] border-[var(--red)] bg-black">
                      <img src={photo.src} alt={photo.alt} className="block h-[320px] w-full object-cover object-[center_35%] sm:h-[360px] lg:h-[340px]" />
                    </div>
                    <div className="px-5 py-6 sm:px-6 sm:py-7">
                      <p className="font-display text-[clamp(1.9rem,5vw,2.5rem)] font-extrabold uppercase leading-[1.02] [overflow-wrap:anywhere]">{photo.result}</p>
                      <div className="my-4 h-1.5 w-16 rounded-full bg-[var(--red)]" aria-hidden="true" />
                      <p className="text-[21px] font-extrabold leading-snug text-[var(--red)] [overflow-wrap:anywhere] sm:text-[23px]">{photo.encouragement}</p>
                    </div>
                  </article>
                ))}
              </div>
              <div className="mt-10 rounded-[28px] border-4 border-white/90 bg-[var(--red)] px-6 py-6 text-center shadow-2xl sm:px-10 sm:py-8">
                <p className="font-display text-[clamp(1.8rem,6vw,2.8rem)] font-extrabold uppercase leading-[1.05] text-white [overflow-wrap:anywhere]">Indiferent de loc, voi sunteți deja câștigători!</p>
                <p className="mt-2 text-[20px] font-extrabold text-white [overflow-wrap:anywhere] sm:text-[22px]">Hai, Viitorul Variaș!</p>
              </div>
              <div className="mt-10 flex flex-wrap gap-3">
                <button type="button" onClick={() => goHome('acasa')} className="inline-flex min-h-[60px] items-center justify-center rounded-full bg-[var(--red)] px-8 text-[20px] font-extrabold shadow-xl shadow-red-950/50 hover:bg-[#b0161e]">Înapoi la Acasă</button>
              </div>
            </div>
          </section>
        </main>
      ) : page === 'cantonament' ? (
        <main>
          <section className="relative overflow-hidden bg-[var(--ink)]">
            <div className="absolute inset-0 diagonal-stripes opacity-30" aria-hidden="true" />
            <div className="absolute left-0 top-0 h-full w-2 bg-[var(--red)] sm:w-4" aria-hidden="true" />
            <div className="absolute right-0 top-0 h-full w-2 bg-[var(--red)] sm:w-4" aria-hidden="true" />
            <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
              <p className="text-[16px] font-extrabold uppercase tracking-[0.2em] text-[var(--red-bright)]">Cantonamente</p>
              <h1 className="mt-2 font-display text-[clamp(2.8rem,8vw,5rem)] font-extrabold uppercase leading-[0.9]">Cantonament</h1>
              <p className="mt-3 max-w-3xl text-[21px] font-bold leading-relaxed text-white/90">Cantonamentul e cea mai frumoasă parte din an. Plecăm împreună, ne antrenăm, jucăm la Cupa Mării Negre, mergem la plajă și ne întoarcem acasă mai uniți ca niciodată.</p>
              <div className="mt-9 grid gap-6 lg:grid-cols-2">
                <article className="rounded-[28px] border-[6px] border-black bg-white px-6 py-7 text-[#111] shadow-[0_22px_45px_rgba(0,0,0,0.55)] ring-4 ring-[var(--red)] sm:px-8">
                  <h2 className="font-display text-[clamp(1.9rem,5vw,2.5rem)] font-extrabold uppercase leading-[1.02]">Ce facem în cantonament</h2>
                  <div className="my-4 h-1.5 w-16 rounded-full bg-[var(--red)]" aria-hidden="true" />
                  <p className="text-[20px] leading-relaxed text-[#333]">Dimineața ne trezim devreme, ne antrenăm serios și jucăm meciuri tari, cu echipe din toată țara. După-amiaza mergem la mare, ne bălăcim, ne odihnim. Seara stăm împreună la povești, la jocuri și la râsete. Aici învățăm să ne ascultăm, să ne ajutăm și să nu renunțăm când e greu.</p>
                  <p className="mt-4 text-[20px] leading-relaxed text-[#333]">Nu e doar despre fotbal. E despre prietenie, despre cum ne purtăm unii cu alții și despre amintirile care rămân cu noi mult după ce se termină cantonamentul.</p>
                </article>
                <article className="rounded-[28px] border-[6px] border-black bg-white px-6 py-7 text-[#111] shadow-[0_22px_45px_rgba(0,0,0,0.55)] ring-4 ring-[var(--red)] sm:px-8">
                  <h2 className="font-display text-[clamp(1.9rem,5vw,2.5rem)] font-extrabold uppercase leading-[1.02]">Cum e o zi la cantonament</h2>
                  <div className="my-4 h-1.5 w-16 rounded-full bg-[var(--red)]" aria-hidden="true" />
                  <ul className="space-y-3 text-[20px] font-bold leading-snug text-[#333]">
                    <li>• Trezire + înviorare împreună</li>
                    <li>• Antrenament de dimineață + meciuri la Cupa Mării Negre</li>
                    <li>• Masă + odihnă</li>
                    <li>• Plajă + joacă împreună</li>
                    <li>• Seară împreună: povești, jocuri, râsete</li>
                  </ul>
                  <p className="mt-4 text-[19px] leading-relaxed text-[#555]">Fiecare copil e supravegheat de antrenori. Părinții primesc poze și noutăți pe parcursul cantonamentului.</p>
                </article>
              </div>
              <h2 className="mt-12 font-display text-[clamp(2.2rem,6vw,3.4rem)] font-extrabold uppercase leading-[0.95]">Poze din cantonament</h2>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {cantonamentPoze.map((poza) => (
                  <button key={poza.src} type="button" onClick={() => openLightbox(cantonamentPoze.map((p) => ({ src: p.src, alt: p.alt })), cantonamentPoze.findIndex((p) => p.src === poza.src))} className="overflow-hidden rounded-[20px] border-4 border-black bg-black shadow-xl ring-2 ring-[var(--red)]">
                    <PozaDinFolder src={poza.src} alt={poza.alt} className="block h-[180px] w-full object-cover sm:h-[200px]" />
                  </button>
                ))}
              </div>
              <h2 className="mt-12 font-display text-[clamp(2.2rem,6vw,3.4rem)] font-extrabold uppercase leading-[0.95]">Video</h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {cantonamentVideo.map((src, i) => (
                  <div key={src} className="overflow-hidden rounded-[24px] border-[6px] border-black bg-black shadow-2xl ring-4 ring-[var(--red)]">
                    <VideoDinFolder src={src} className="block aspect-video w-full bg-black" />
                    <p className="px-5 py-3 text-center text-[17px] font-bold text-white">Video cantonament {i + 1}</p>
                  </div>
                ))}
              </div>
              <div className="mt-10 flex flex-wrap gap-3">
                <button type="button" onClick={() => goHome('acasa')} className="inline-flex min-h-[60px] items-center justify-center rounded-full bg-[var(--red)] px-8 text-[20px] font-extrabold shadow-xl shadow-red-950/50 hover:bg-[#b0161e]">Înapoi la Acasă</button>
                <button type="button" onClick={goInscriere} className="inline-flex min-h-[60px] items-center justify-center rounded-full border-2 border-white/40 px-8 text-[20px] font-extrabold hover:bg-white/10">Vreau și eu la cantonament — Înscrie-te</button>
              </div>
            </div>
          </section>
        </main>
      ) : (
      <main>
        <section id="acasa" className="relative overflow-hidden bg-[var(--ink)]">
          <div className="absolute inset-0 diagonal-stripes opacity-40" aria-hidden="true" />
          <div className="absolute left-0 top-0 h-full w-2 bg-[var(--red)] sm:w-4" aria-hidden="true" />
          <div className="absolute right-0 top-0 h-full w-2 bg-[var(--red)] sm:w-4" aria-hidden="true" />
          <div className="absolute -right-24 top-0 h-72 w-72 rounded-full bg-[var(--red)] opacity-25 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-9 sm:px-6 sm:pt-14 lg:pb-16">
            <div className="mx-auto max-w-3xl text-center">
              <p className="animate-rise mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[15px] font-bold tracking-wide">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--red-bright)]" /> FOTBAL PENTRU COPII • VARIAȘ
              </p>
              <h1 className="animate-rise-2 font-display text-[clamp(3.4rem,11vw,6.8rem)] font-extrabold uppercase leading-[0.88] tracking-tight">
                ACS Viitorul<br /><span className="text-[var(--red-bright)]">Variaș</span>
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-[20px] font-bold leading-snug text-white/95 sm:text-[23px]">În parteneriat cu CSC Variaș</p>
              <p className="mx-auto mt-4 max-w-xl text-[18px] leading-relaxed text-white/80 sm:text-[20px]">Te așteptăm alături de noi, pe teren, unde copiii învață fotbal cu bucurie, își fac prieteni și cresc frumos, pas cu pas.</p>
              <div className="mt-6 flex flex-wrap justify-center gap-x-7 gap-y-2 text-[16px] font-bold text-white/75">
                <span className="flex items-center gap-2"><CalendarDays size={19} className="text-[var(--red-bright)]" /> Înscrieri deschise • 2013 – 2022</span>
                <span className="flex items-center gap-2"><MapPin size={19} className="text-[var(--red-bright)]" /> Stadionul Variaș • Sala Variaș</span>
              </div>
            </div>
            <figure className="animate-rise-3 mx-auto mt-9 max-w-[900px] overflow-hidden rounded-[28px] border-4 border-[var(--red)] bg-black shadow-2xl">
              <BannerAcasa />
            </figure>
          </div>
        </section>

        {/* ANTRENORI - sub banner */}
        <section id="antrenori" className="relative overflow-hidden bg-white text-[#111]">
          <div className="absolute left-0 top-0 h-full w-2 bg-[var(--red)] sm:w-4" aria-hidden="true" />
          <div className="absolute right-0 top-0 h-full w-2 bg-[var(--red)] sm:w-4" aria-hidden="true" />
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
            <div className="rounded-[28px] border-[6px] border-black bg-white px-5 py-7 shadow-[0_22px_45px_rgba(0,0,0,0.55)] ring-4 ring-[var(--red)] sm:px-8 sm:py-8">
              <h2 className="font-display text-[clamp(2.2rem,7vw,3.6rem)] font-extrabold uppercase leading-[0.9]">Antrenori</h2>
              <div className="my-4 h-1.5 w-16 rounded-full bg-[var(--red)]" aria-hidden="true" />
              <p className="text-[18px] font-bold leading-relaxed text-[#333]">Sună direct antrenorul pentru înscrieri sau întrebări.</p>
              <div className="mt-6 grid gap-4 grid-cols-1">
                {contacts.map((c) => (
                  <a key={c.name} href={c.phoneHref} className="flex items-center gap-3 rounded-2xl border-2 border-black/10 bg-[#f7f4f0] p-4 hover:border-[var(--red)]">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[var(--red)] text-white"><Phone size={22} /></span>
                    <span>
                      <span className="block font-display text-[21px] font-extrabold uppercase leading-none">{c.name}</span>
                      <span className="mt-1 block text-[17px] font-bold text-[#333]">{c.role}</span>
                      <span className="mt-0.5 block text-[18px] font-extrabold text-[var(--red)]">{c.phoneDisplay}</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
        {/* MESAJE - ULTIMELE ANUNTURI - sub antrenori, fara butoane */}
        <section id="mesaje-anunt" className="relative overflow-hidden bg-[#f7f4f0] text-[#111]">
          <div className="absolute left-0 top-0 h-full w-2 bg-[var(--red)] sm:w-4" aria-hidden="true" />
          <div className="absolute right-0 top-0 h-full w-2 bg-[var(--red)] sm:w-4" aria-hidden="true" />
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
            <h2 className="font-display text-[clamp(2.2rem,7vw,3.6rem)] font-extrabold uppercase leading-[0.9]">Mesaje <span className="text-[var(--red)]">- Ultimele anunțuri ale clubului</span></h2>
            <article className="mt-6 rounded-[28px] border-[6px] border-black bg-white px-5 py-7 shadow-[0_22px_45px_rgba(0,0,0,0.35)] ring-4 ring-[var(--red)] sm:px-8 sm:py-8">
              <div className="flex items-start gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[var(--red)] text-white"><Megaphone size={28} /></span>
                <div>
                  <h3 className="font-display text-[clamp(1.7rem,5vw,2.4rem)] font-extrabold uppercase leading-[1.02]">Înscrieri deschise pentru noul sezon!</h3>
                  <p className="mt-3 text-[19px] leading-relaxed text-[#333]">Te invităm să faci parte din echipa noastră. Locuri disponibile pentru grupele de copii 2013 - 2022. Antrenamente distractive, prieteni noi și multă mișcare. Indiferent dacă ai mai jucat sau ești la început, te așteptăm cu drag la antrenamente. Pentru înscrieri, sună unul dintre antrenori sau completează formularul de înscriere de pe site.</p>
                  <button type="button" onClick={goInscriere} className="mt-5 inline-flex min-h-[56px] items-center justify-center rounded-full bg-[var(--red)] px-8 text-[19px] font-extrabold text-white shadow-xl hover:bg-[#b0161e]">ÎNSCRIE-TE ACUM</button>
                </div>
              </div>
            </article>
          </div>
        </section>
        <section id="despre-noi" className="relative overflow-hidden bg-white text-[#111]">
          <div className="absolute left-0 top-0 h-full w-2 bg-[var(--red)] sm:w-4" aria-hidden="true" />
          <div className="absolute right-0 top-0 h-full w-2 bg-[var(--red)] sm:w-4" aria-hidden="true" />
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
            <div className="grid gap-10 lg:grid-cols-[.92fr_1.08fr] lg:gap-14">
              <div>
                <h2 className="font-display text-[clamp(2.7rem,8vw,4.4rem)] font-extrabold uppercase leading-[0.9]">Despre <span className="text-[var(--red)]">noi</span></h2>
                <p className="mt-5 text-[19px] font-bold leading-relaxed text-[#333]">ACS Viitorul Variaș este echipa unde copiii descoperă fotbalul cu bucurie, încredere și prietenie.</p>
                <div className="mt-7 hidden gap-3 lg:flex">
                  <div className="flex-1 rounded-2xl bg-[#111] p-4 text-white"><p className="font-display text-[34px] font-extrabold leading-none">10</p><p className="mt-1 text-[15px] font-bold text-white/70">ani de naștere, de la 2013 la 2022</p></div>
                  <div className="flex-1 rounded-2xl bg-[var(--red)] p-4 text-white"><p className="font-display text-[34px] font-extrabold leading-none">1</p><p className="mt-1 text-[15px] font-bold">echipă, aceeași bucurie</p></div>
                </div>
                <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {values.map(({ icon: Icon, title, text }) => (
                    <article key={title} className="rounded-2xl border border-black/10 bg-[#f7f4f0] p-5">
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--red)] text-white"><Icon size={22} /></span>
                      <h3 className="mt-3 font-display text-[24px] font-extrabold uppercase leading-none">{title}</h3>
                      <p className="mt-2 text-[16px] leading-relaxed text-[#555]">{text}</p>
                    </article>
                  ))}
                </div>
              </div>
              <div className="space-y-5 text-[18px] leading-[1.75] text-[#292929] sm:text-[19px]">
                <p><strong>ACS Viitorul Variaș</strong> este o echipă de fotbal pentru copii, creată din dragoste pentru sport și pentru comunitatea din Variaș. La noi, fiecare antrenament este o bucurie, iar fiecare copil are locul lui pe teren.</p>
                <p>Lucrăm <strong>în parteneriat cu CSC Variaș</strong>, iar împreună le oferim copiilor un cadru organizat, sigur și prietenos, în care sportul merge mână în mână cu educația și respectul.</p>
                <p>Pentru noi, <strong>fiecare copil contează</strong>. Antrenamentele sunt adaptate pe grupe și pe vârstă, astfel încât fiecare copil să învețe în ritmul lui, să capete încredere și să se bucure de joc.</p>
                <p>Credem în <strong>disciplină, respect, fair-play și spirit de echipă</strong>. Copiii învață să asculte, să se ajute, să joace corect și să se bucure de reușitele colegilor, nu doar de ale lor.</p>
                <p>Participăm la <strong>competiții, turnee și meciuri amicale</strong>, unde copiii trăiesc emoția jocului și își fac prieteni noi. Vă invităm cu drag la antrenamentele noastre — <strong>haideți să creștem împreună, pe teren!</strong></p>
              </div>
            </div>
          </div>
        </section>
        <section id="grupe" className="relative overflow-hidden bg-[var(--ink)] px-4 py-12 text-white sm:px-6 sm:py-16">
          <div className="absolute inset-0 diagonal-stripes opacity-30" aria-hidden="true" />
          <div className="absolute left-0 top-0 h-full w-2 bg-[var(--red)] sm:w-4" aria-hidden="true" />
          <div className="absolute right-0 top-0 h-full w-2 bg-[var(--red)] sm:w-4" aria-hidden="true" />
          <div className="relative mx-auto max-w-6xl">
            <h2 className="font-display text-[clamp(2.7rem,8vw,4.4rem)] font-extrabold uppercase leading-[0.9]">Grupe</h2>
            <p className="mt-3 max-w-2xl text-[19px] font-bold leading-relaxed text-white/85">Fiecare copil are locul lui în echipă. Alege grupa după anul nașterii.</p>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {groups.map((year) => (
                <article key={year} className="rounded-[24px] border-4 border-[var(--red)] bg-black px-4 py-6 text-center shadow-2xl">
                  <p className="font-display text-[clamp(2.6rem,7vw,3.8rem)] font-extrabold leading-none text-white">{year}</p>
                  <div className="mx-auto my-3 h-1.5 w-12 rounded-full bg-[var(--red)]" aria-hidden="true" />
                  <p className="text-[16px] font-extrabold uppercase tracking-wide text-white/80">Grupa {year}</p>
                </article>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { title: 'Antrenament adaptat pe vârstă', text: 'Exerciții potrivite pentru fiecare vârstă și nivel.' },
                { title: 'Dezvoltare fizică și mentală', text: 'Mișcare, încredere și bucurie la fiecare antrenament.' },
                { title: 'Disciplină / fair-play', text: 'Respect, reguli clare și joc corect, pe teren și în afara lui.' },
                { title: 'Competiții oficiale', text: 'Meciuri, turnee și experiențe adevărate de echipă.' },
              ].map((benefit) => (
                <article key={benefit.title} className="rounded-[24px] bg-[var(--red)] px-5 py-6 shadow-2xl">
                  <h3 className="font-display text-[26px] font-extrabold uppercase leading-[1.02] [overflow-wrap:anywhere]">{benefit.title}</h3>
                  <p className="mt-2 text-[17px] font-bold leading-snug text-white/90 [overflow-wrap:anywhere]">{benefit.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="momente" className="relative overflow-hidden bg-white px-4 py-12 text-[#111] sm:px-6 sm:py-16">
          <div className="absolute left-0 top-0 h-full w-2 bg-[var(--red)] sm:w-4" aria-hidden="true" />
          <div className="absolute right-0 top-0 h-full w-2 bg-[var(--red)] sm:w-4" aria-hidden="true" />
          <div className="relative mx-auto max-w-6xl">
            <h2 className="font-display text-[clamp(2.7rem,8vw,4.4rem)] font-extrabold uppercase leading-[0.9]">Momente <span className="text-[var(--red)]">cu echipa</span></h2>
            <p className="mt-3 max-w-2xl text-[19px] font-bold leading-relaxed text-[#444]">Apasă pe o poză pentru a o vedea mare. Fotografiile se schimbă singure, o dată la 5 secunde.</p>
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {moments.map((moment) => (
                <MomentSlideshow key={moment.title} moment={moment} onOpen={openLightbox} />
              ))}
            </div>
          </div>
        </section>
        <section id="galerie" className="relative overflow-hidden bg-[var(--ink)] px-4 py-12 text-white sm:px-6 sm:py-16">
          <div className="absolute left-0 top-0 h-full w-2 bg-[var(--red)] sm:w-4" aria-hidden="true" />
          <div className="absolute right-0 top-0 h-full w-2 bg-[var(--red)] sm:w-4" aria-hidden="true" />
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-[clamp(2.7rem,8vw,4.4rem)] font-extrabold uppercase leading-[0.9]">Din viața <span className="text-[var(--red)]">echipei</span></h2>
            <p className="mt-3 max-w-2xl text-[19px] text-white/85">Începem cu posterul echipei, apoi poze reale din meciul amical U10 / U13, jucat pe zăpadă, poze de la Party de Crăciun, de la meciul demonstrativ U10 U13 - Party Crăciun, poze de grup, poze de la turnee și petrecerea de sfârșit de tur. Fotografia se schimbă singură, iar tu o poți schimba oricând.</p>
            <div className="mt-8 rounded-[28px] border-[6px] border-black bg-black p-2 shadow-2xl outline outline-[3px] outline-[var(--red)] sm:p-3" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
              <div key={slide} className="animate-slide relative overflow-hidden rounded-[20px] bg-black text-white">
                <div className="relative h-[360px] w-full overflow-hidden bg-black sm:h-[480px] lg:h-[520px]">
                  <img src={current.image} alt={current.imageAlt} className="block h-full w-full object-cover object-center" />
                  <span className="absolute right-4 top-4 rounded-full bg-black/55 px-3 py-1 text-[15px] font-bold">{slide + 1} / {slides.length}</span>
                  <span className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1 text-[13px] font-extrabold uppercase tracking-widest">{current.kicker}</span>
                </div>
                <div className="flex items-center justify-between gap-3 bg-black px-4 py-3 sm:px-5">
                  <p className="min-w-0 text-[16px] font-bold leading-snug text-white/90 [overflow-wrap:anywhere] sm:text-[17px]">{current.caption}</p>
                  <p className="hidden shrink-0 text-[14px] font-semibold text-white/60 sm:block">{current.title}</p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 px-1 py-3 sm:px-2">
                <button type="button" onClick={() => goTo(slide - 1)} aria-label="Fotografia anterioară" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-black transition hover:bg-[var(--red)] hover:text-white"><ChevronLeft size={26} /></button>
                <div className="flex flex-wrap items-center justify-center gap-2" role="tablist" aria-label="Alege fotografia">
                  {slides.map((item, i) => (
                    <button key={item.title} type="button" role="tab" aria-selected={i === slide} aria-label={`Fotografia ${i + 1}: ${item.title}`} onClick={() => goTo(i)} className={`h-3.5 rounded-full transition-all ${i === slide ? 'w-9 bg-[var(--red)]' : 'w-3.5 bg-white/40 hover:bg-white/80'}`} />
                  ))}
                </div>
                <button type="button" onClick={() => goTo(slide + 1)} aria-label="Fotografia următoare" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-black transition hover:bg-[var(--red)] hover:text-white"><ChevronRight size={26} /></button>
              </div>
            </div>
            <p className="mt-3 text-center text-[15px] font-semibold text-white/70">{paused ? 'Prezentare oprită temporar' : 'Prezentarea rulează automat, o dată la 5 secunde'}</p>
          </div>
        </section>

        <section id="mesaje" className="relative overflow-hidden bg-white text-[#111]">
          <div className="absolute left-0 top-0 h-full w-2 bg-[var(--red)] sm:w-4" aria-hidden="true" />
          <div className="absolute right-0 top-0 h-full w-2 bg-[var(--red)] sm:w-4" aria-hidden="true" />
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
            <h2 className="font-display text-[clamp(2.7rem,8vw,4.4rem)] font-extrabold uppercase leading-[0.9]">Lasă un mesaj <span className="text-[var(--red)]">pentru club</span></h2>
            <p className="mt-3 max-w-2xl text-[19px] leading-relaxed text-[#444]">Lasă un mesaj de încurajare pentru copii. Mesajele se salvează pe site și ajung și pe emailul echipei. Mesajele sunt vizibile pentru toți vizitatorii paginii.</p>
            <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_1.2fr]">
              <div className="rounded-[28px] bg-[#111] p-5 text-white sm:p-7">
                <h3 className="font-display text-[28px] font-extrabold uppercase leading-none">Scrie un mesaj</h3>
                <label htmlFor="mesaj-nume" className="mt-5 block text-[17px] font-bold">Numele tău</label>
                <input id="mesaj-nume" value={guestName} onChange={(e) => setGuestName(e.target.value)} maxLength={80} className="mt-2 w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-[18px] text-white outline-none focus:border-[var(--red-bright)]" placeholder="Exemplu: Maria" />
                <label htmlFor="mesaj-text" className="mt-4 block text-[17px] font-bold">Mesajul tău</label>
                <textarea id="mesaj-text" value={guestText} onChange={(e) => setGuestText(e.target.value)} maxLength={500} rows={4} className="mt-2 w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-[18px] text-white outline-none focus:border-[var(--red-bright)]" placeholder="Hai, Viitorul Variaș!" />
                <button type="button" onClick={submitGuestMessage} disabled={savingMessage} className="mt-5 inline-flex min-h-[60px] w-full items-center justify-center rounded-full bg-[var(--red)] px-8 text-[20px] font-extrabold text-white hover:bg-[#b0161e] disabled:opacity-60">{savingMessage ? 'Se trimite…' : 'Trimite mesajul'}</button>
                {messageStatus && <p role="status" className="mt-3 text-[16px] font-semibold text-white/90 [overflow-wrap:anywhere]">{messageStatus}</p>}
              </div>
              <div>
                {messagesLoading && <p className="text-[18px] text-[#555]">Se încarcă mesajele…</p>}
                {messagesError && <p role="alert" className="text-[18px] font-bold text-[var(--red)]">{messagesError}</p>}
                {!messagesLoading && !messagesError && messages.length === 0 && <p className="rounded-2xl bg-[#f7f4f0] p-5 text-[18px] text-[#555]">Nu sunt încă mesaje. Fii primul care scrie!</p>}
                <div className="space-y-3">
                  {messages.map((item) => (
                    <article key={item.id} className="rounded-2xl border border-black/10 bg-[#f7f4f0] p-5">
                      <p className="font-display text-[24px] font-extrabold uppercase leading-none [overflow-wrap:anywhere]">{item.name}</p>
                      <p className="mt-2 text-[18px] leading-relaxed text-[#333] [overflow-wrap:anywhere]">{item.message}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      )}
      {lightbox && (
        <div role="dialog" aria-modal="true" aria-label="Fotografie mărită" className="fixed inset-0 z-50 overflow-y-auto bg-black/95 pt-[max(1rem,var(--safe-area-inset-top))] pb-6">
          <div className="min-h-full flex items-center justify-center px-4">
            <div className="w-full max-w-4xl">
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="text-[17px] font-bold text-white">{lightbox.index + 1} / {lightbox.photos.length}</p>
                <button type="button" onClick={() => setLightbox(null)} className="min-h-[48px] rounded-full bg-[var(--red)] px-5 text-[17px] font-extrabold text-white hover:bg-[#b0161e]">Închide</button>
              </div>
              <img src={lightbox.photos[lightbox.index].src} alt={lightbox.photos[lightbox.index].alt} className="mx-auto max-h-[calc(100dvh-var(--safe-area-inset-top)-6rem)] w-auto max-w-full rounded-2xl object-contain" />
              <div className="mt-4 flex items-center justify-between gap-3">
                <button type="button" onClick={() => setLightbox((current) => current ? { ...current, index: (current.index - 1 + current.photos.length) % current.photos.length } : current)} aria-label="Fotografia anterioară mărită" className="grid h-12 w-12 place-items-center rounded-full bg-white text-black hover:bg-[var(--red)] hover:text-white"><ChevronLeft size={26} /></button>
                <p className="min-w-0 text-center text-[16px] font-bold text-white/85 [overflow-wrap:anywhere]">{lightbox.photos[lightbox.index].alt}</p>
                <button type="button" onClick={() => setLightbox((current) => current ? { ...current, index: (current.index + 1) % current.photos.length } : current)} aria-label="Fotografia următoare mărită" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-black hover:bg-[var(--red)] hover:text-white"><ChevronRight size={26} /></button>
              </div>
            </div>
          </div>
        </div>
      )}
      <footer className="relative overflow-hidden bg-black text-white">
        <div className="absolute inset-0 diagonal-stripes opacity-20" aria-hidden="true" />
        <div className="relative mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <img src={logoUrl} alt="Logo ACS Viitorul Variaș" className="h-9 w-9 shrink-0 object-contain" />
            <span className="min-w-0 leading-tight">
              <span className="block text-[14px] font-extrabold uppercase tracking-wide">ACS Viitorul <span className="text-[var(--red-bright)]">Variaș</span></span>
              <span className="block text-[11px] font-semibold text-white/70">Echipă de Fotbal pentru Copii • Variaș • Timiș • România</span>
            </span>
          </div>
          <p className="hidden text-[12px] font-bold tracking-wider text-white/85 md:block">PASIUNE <span className="text-[var(--red-bright)]">|</span> ECHIPĂ <span className="text-[var(--red-bright)]">|</span> VIITOR</p>
          <div className="flex items-center gap-2">
            <a href="https://www.facebook.com/share/1FKbeqS2ZD/" target="_blank" rel="noreferrer" aria-label="Facebook ACS Viitorul Variaș" className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white hover:bg-[var(--red)]"><Facebook size={16} /></a>
            <a href="https://www.instagram.com/viitorul_varias" target="_blank" rel="noreferrer" aria-label="Instagram ACS Viitorul Variaș" className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white hover:bg-[var(--red)]"><Instagram size={16} /></a>
            <a href="https://www.youtube.com/@CscVariasjuniori" target="_blank" rel="noreferrer" aria-label="YouTube CSC Variaș Juniori" className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white hover:bg-[var(--red)]"><Youtube size={16} /></a>
            <span className="ml-1 text-[11px] font-semibold text-white/70">© 2025 ACS Viitorul Variaș</span>
          </div>
        </div>
      </footer>
      {showTop && (
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Înapoi sus" title="Înapoi sus" className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[var(--red)] text-white shadow-2xl shadow-black/50 ring-2 ring-white/90 transition hover:bg-[#b0161e] hover:-translate-y-0.5 active:scale-95">
          <ArrowUp size={26} strokeWidth={2.5} />
        </button>
      )}
    </div>
  );
}
