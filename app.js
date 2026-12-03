const CONFIG = { supabaseUrl: '', supabaseAnonKey: '' };
const ORGANIZER_ONLY = true;
const categories = [
  { name: 'Steder å være', icon: '⌂', description: 'Klubber og møteplasser' },
  { name: 'Aktiviteter og hobbyer', icon: '✳', description: 'Finn noe du liker' },
  { name: 'Arrangementer og ferie', icon: '▦', description: 'Dette skjer snart' },
  { name: 'Jobb og utdanning', icon: '↗', description: 'Jobb, skole og veiledning' },
  { name: 'Helse og seksualitet', icon: '♡', description: 'Snakk med noen' },
  { name: 'Psykisk helse og støtte', icon: '☼', description: 'Hjelp når du trenger det' },
  { name: 'Trygghet og rettigheter', icon: '◈', description: 'Råd og støtte' },
  { name: 'Lån utstyr', icon: '↔', description: 'Lån gratis i nærmiljøet' },
  { name: 'Søk støtte', icon: '＋', description: 'Støtte til dine ideer' },
  { name: 'Vær med og bestem', icon: '◎', description: 'Påvirk tilbudene rundt deg' }
];
const seedOffers = [
  { id: 'oppsal', title: 'Oppsalklubben', category: 'Steder å være', description: 'Fritidsklubb for barn og ungdom i Østensjø. Se Bydel Østensjøs nettside for aktiviteter og tilbud.', address: 'Vetlandsveien 99, 0685 Oslo', latitude: 59.894173, longitude: 10.842007, schedule: 'Se kommunens side for gjeldende klubbkvelder.', url: 'https://www.oslo.kommune.no/natur-kultur-og-fritid/fritidsklubber/oppsalklubben/' },
  { id: 'boler', title: 'Bøler fritidsklubb', category: 'Steder å være', description: 'Aktivitetstilbud for barn og ungdom. Se Bydel Østensjøs nettside for aktiviteter og tilbud.', address: 'Bølerlia 3 A, 0691 Oslo', latitude: 59.882805, longitude: 10.844006, schedule: 'Se kommunens side for gjeldende klubbkvelder.', url: 'https://www.oslo.kommune.no/natur-kultur-og-fritid/fritidsklubber/boler-fritidsklubb/' },
  { id: 'klubb1', title: 'Klubb1 på Manglerud', category: 'Steder å være', description: 'Fritidstilbud primært for barn og ungdom fra Abildsø, Høyenhall og Manglerud. Se kommunens nettside for innholdet i tilbudet.', address: 'Plogveien 22, 0681 Oslo', latitude: 59.895848, longitude: 10.826207, schedule: 'Se kommunens side for gjeldende klubbkvelder.', url: 'https://www.oslo.kommune.no/natur-kultur-og-fritid/fritidsklubber/klubb1/' },
  { id: 'stikkontakten', title: 'Stikkontakten Gamingsenter', category: 'Steder å være', description: 'Eget gamingsenter med gaming-PC-er, VR, simulatorer, konsoller, turneringer og LAN. Gratis inngang. Ungdomsklubb for 8. klasse–18 år og juniortilbud for 5.–7. klasse. Påmelding via Spond.', address: 'General Ruges vei 102, 0694 Oslo', latitude: 59.869719, longitude: 10.848339, schedule: 'Se kommunens side for aktuelle ukedager og aldersgrupper.', url: 'https://www.oslo.kommune.no/natur-kultur-og-fritid/fritidsklubber/stikkontakten-gamingsenter/' },
  { id: 'skullerud', title: 'Skullerud aktivitetshus', category: 'Steder å være', subject: 'Fritidsklubb · musikk · arrangementer', description: 'Kommunal, rusfri fritidsklubb for ungdom fra 8. klasse til og med 18 år i Bydel Østensjø. Her finnes blant annet biljard, bordtennis, PlayStation, brettspill og matlaging. Musikkbingen har musikkstudio og øvingslokale med kurs og workshop. Aktivitetshuset har også konsertscene, festivaler, leksehjelp og jobbsøkerkurs.\n\nFredag kl. 17–23: Warhammer-klubben Kluffen.\nLørdag kl. 17–23: Fotballkafé for 18+.', address: 'General Ruges vei 102, 0694 Oslo', latitude: 59.869719, longitude: 10.848339, schedule: 'Tirsdag, torsdag, fredag og lørdag. Følg Instagram for oppdaterte helgetider.', url: 'https://www.oslo.kommune.no/natur-kultur-og-fritid/fritidsklubber/skullerud-aktivitetshus/' },
  { id: 'abildso', title: 'Abildsøklubben', category: 'Steder å være', description: 'Rusfritt aktivitetstilbud for barn fra 5. til 7. klasse.', address: 'Enebakkveien 264, 1187 Oslo', latitude: 59.881372, longitude: 10.825395, schedule: 'Se kommunens side for gjeldende klubbkvelder.', url: 'https://www.oslo.kommune.no/natur-kultur-og-fritid/fritidsklubber/abildsoklubben/' },
  { id: 'deichman-oppsal', title: 'Deichman Oppsal', category: 'Steder å være', description: 'Bibliotek på Oppsal senter. Se bibliotekets side for tilbud, åpningstider og arrangementer.', address: 'Vetlandsveien 101, 0685 Oslo', latitude: 59.89413, longitude: 10.842276, url: 'https://deichman.no/bibliotekene/oppsal' },
  { id: 'deichman-boler', title: 'Deichman Bøler', category: 'Steder å være', description: 'Bibliotek på Bøler senter. Se bibliotekets side for tilbud, åpningstider og arrangementer.', address: 'Bølerlia 3C, 0691 Oslo', latitude: 59.882629, longitude: 10.844305, url: 'https://deichman.no/bibliotekene/bøler' },
  { id: 'manglerud-bad', title: 'Manglerud bad', category: 'Aktiviteter og hobbyer', description: 'Kommunalt svømmeanlegg. Se kommunens side for basseng, åpningstider og inngangsbilletter.', address: 'Plogveien 22, 0681 Oslo', latitude: 59.895848, longitude: 10.826207, url: 'https://www.oslo.kommune.no/natur-kultur-og-fritid/svommehaller-i-oslo/manglerud-bad/' },
  { id: 'hfu', title: 'Helsestasjon for ungdom', category: 'Helse og seksualitet', description: 'Gratis helsetilbud for ungdom 12–24 år. Snakk med helsesykepleier.', address: 'Bogerudveien 15, 0692 Oslo', latitude: 59.878125, longitude: 10.837502, url: 'https://www.oslo.kommune.no/helse-og-omsorg/helsetjenester/helsestasjon-og-vaksine/helsestasjon-for-ungdom-hfu/' },
  { id: 'bua', title: 'BUA Østensjø', category: 'Lån utstyr', description: 'Lån sports- og friluftsutstyr gratis. Sjekk BUA for utlånssted, utstyr og åpningstider før du drar.', latitude: null, longitude: null, url: 'https://www.bua.no/finn-bua' },
  { id: 'work', title: '@WORK Østensjø', category: 'Jobb og utdanning', description: 'Jobbtiltak for ungdom 14–19 år som bor i bydelen. Tilbyr deltidsjobber, sommerjobber og kurs i jobbsøking, personlig økonomi og entreprenørskap. Kurstilbud kan også brukes av ungdom opptil 26 år.', url: 'https://www.oslo.kommune.no/jobb-i-oslo-kommune/jobb-til-unge/jobb-til-ungdom-i-bydel-ostensjo/', latitude: null, longitude: null },
  { id: 'utekontakten', title: 'Utekontakten Østensjø', category: 'Psykisk helse og støtte', description: 'Oppsøkende hjelp for ungdom 10–23 år. Utekontakten møter ungdom der de er, på dagtid og kveldstid. Ta kontakt direkte for avtale.', url: 'https://www.oslo.kommune.no/helse-og-omsorg/barn-ungdom-og-familie/barnevern-og-foreldreveiledning/utekontakter-i-bydelene/' },
  { id: 'alarmtelefon', title: 'Alarmtelefonen for barn og unge', category: 'Trygghet og rettigheter', description: 'Gratis og anonym hjelp når barn og unge opplever vold, overgrep eller andre vanskelige situasjoner. Døgnåpen telefon: 116 111.', url: 'https://www.116111.no/' },
  { id: 'ungdomsrad', title: 'Østensjø ungdomsråd', category: 'Vær med og bestem', description: 'Gi innspill til utviklingen av bydelen. Se kommunens side for møteinformasjon og hvordan du kan delta.', url: 'https://www.oslo.kommune.no/bydeler/bydel-ostensjo/politikk-og-politiske-moter/medvirkningsrad-i-bydel-ostensjo/ostensjo-ungdomsrad/' },

];
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]);
const publicOffers = [...seedOffers];
let events = [];
let db = null;
let directoryMap = null;
let fullMap = null;
let activeCategory = '';
let detailReturn = 'explore';
let authView = 'login';
const OSTENSJO_BOUNDS = L.latLngBounds([[59.845, 10.765], [59.935, 10.935]]);
const views = { home: $('#homePage'), explore: $('#browsePage'), map: $('#mapPage'), events: $('#eventsOnlyPage'), detail: $('#detailPage') };
const homeContent = $$('.home-content');
let selectedCategory = '';
let currentView = 'home';
let hoveredOfferId = '';
let mapPanFrame = 0;

async function setupDatabase() {
  try {
    const response = await fetch('/api/config');
    if (!response.ok) return;
    const config = await response.json();
    if (config.supabaseUrl && config.supabaseAnonKey && window.supabase) {
      db = window.supabase.createClient(config.supabaseUrl, config.supabaseAnonKey);
      document.body.dataset.supabaseReady = 'true';
    }
  } catch {}
}
function imageURL(item) { return item.image_url || item.imageUrl || ''; }
function captureAuthTokensFromHash() {
  const payload = new URLSearchParams(location.hash.replace(/^#\/?/, ''));
  const flow = new URLSearchParams(location.search).get('flow');
  const tokenType = payload.get('type');
  const code = new URLSearchParams(location.search).get('code');
  if (tokenType === 'recovery' || flow === 'recovery') document.body.dataset.authFlow = 'recovery';
  if (tokenType === 'invite' || (code && flow !== 'recovery')) document.body.dataset.authFlow = 'invite';
}
function categoryOptions() { return categories.map(category => `<option value="${escapeHTML(category.name)}">${escapeHTML(category.name)}</option>`).join(''); }
function renderCategoryTiles() {
  $('#categoryGrid').innerHTML = categories.map(category => `<a class="category-card" href="#kategori/${encodeURIComponent(category.name)}"><span class="category-icon" aria-hidden="true">${category.icon}</span><strong>${escapeHTML(category.name)}</strong><small>${escapeHTML(category.description)}</small><span class="category-arrow" aria-hidden="true">↗</span></a>`).join('');
}
function renderDirectory() {
  const query = $('#searchInput').value.trim().toLocaleLowerCase('no');
  const filter = selectedCategory || $('#categoryFilter').value;
  const list = publicOffers.filter(item => (!filter || item.category === filter) && (!query || `${item.title} ${item.category} ${item.description || ''} ${item.address || ''}`.toLocaleLowerCase('no').includes(query)));
  const eventList = events.filter(item => !item.event_date || item.event_date >= new Date().toISOString().slice(0, 10)).filter(item => (!query || `${item.title} ${item.category || ''} ${item.subject || ''} ${item.description || ''} ${item.address || ''} ${item.organizer || ''}`.toLocaleLowerCase('no').includes(query)));
  const allItems = [...list, ...eventList];
  $('#browseTitle').textContent = filter || (query ? 'Søkeresultater' : 'Utforsk alle tilbud');
  $('#categoryFilter').value = filter;
  $('#directoryMap').hidden = Boolean(filter);
  $('#directoryGrid').innerHTML = allItems.length ? allItems.map(item => events.includes(item) ? eventCard(item) : offerCard(item)).join('') : '<p class="empty-note">Ingen tilbud funnet. Prøv et annet søk.</p>';
  if (directoryMap) updateMarkers(directoryMap, allItems);
  applyMapHover(directoryMap, allItems);
}
function offerCard(item) {
  const image = imageURL(item);
  const mappable = Boolean(item.latitude && item.longitude);
  return `<article class="directory-card${mappable ? ' map-linked' : ''}" tabindex="0" role="link" data-offer="${escapeHTML(item.id)}"${mappable ? ` data-map-item="${escapeHTML(item.id)}"` : ''}>${image ? `<img src="${escapeHTML(image)}" alt="" loading="lazy">` : '<div class="directory-placeholder"></div>'}<div class="directory-card-copy"><p class="eyebrow">${escapeHTML(item.category)}</p><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.description || item.subject || '')}</p><small>${escapeHTML(item.address || item.schedule || 'Se tilbudet →')}</small></div></article>`;
}
function eventCard(event) {
  const image = imageURL(event);
  const mappable = Boolean(event.latitude && event.longitude);
  const date = event.event_date ? new Intl.DateTimeFormat('no-NO', { day:'numeric', month:'long' }).format(new Date(`${event.event_date}T12:00:00`)) : '';
  return `<article class="event-card${mappable ? ' map-linked' : ''}" tabindex="0" role="link" data-event="${escapeHTML(event.id)}"${mappable ? ` data-map-item="${escapeHTML(event.id)}"` : ''}>${image ? `<img src="${escapeHTML(image)}" alt="" loading="lazy">` : '<div class="event-placeholder"></div>'}<div class="event-copy"><p class="eyebrow">${escapeHTML(event.category || 'ARRANGEMENT')}</p><h3>${escapeHTML(event.title)}</h3>${event.subject ? `<p>${escapeHTML(event.subject)}</p>` : ''}<div class="event-meta">${date ? `<span>▦ ${escapeHTML(date)}</span>` : ''}${event.event_time ? `<span>◷ ${escapeHTML(event.event_time)}</span>` : ''}${event.address ? `<span>⌖ ${escapeHTML(event.address)}</span>` : ''}</div><p>${escapeHTML(event.organizer || '')}</p></div></article>`;
}
function renderEvents() {
  const upcoming = events.filter(event => !event.event_date || event.event_date >= new Date().toISOString().slice(0,10)).sort((a,b) => (a.event_date || '').localeCompare(b.event_date || ''));
  const content = upcoming.length ? upcoming.map(eventCard).join('') : '<p class="empty-note">Ingen nye arrangementer akkurat nå. Sjekk innom igjen snart.</p>';
  $('#eventGrid').innerHTML = content;
  $('#allEventsGrid').innerHTML = content;
  const offerCount = $('#offerCount');
  if (offerCount) offerCount.textContent = `${publicOffers.length} tilbud i bydelen`;
  if (currentView === 'explore' || currentView === 'category') renderDirectory();
  if (fullMap) updateMarkers(fullMap, filteredMapItems(activeCategory));
}
function switchView(name, options = {}) {
  const page = name === 'events' ? 'events' : name === 'map' ? 'map' : name === 'explore' || name === 'category' ? 'explore' : 'home';
  currentView = name;
  const isHome = name === 'home';
  homeContent.forEach(section => { section.hidden = !isHome; });
  Object.values(views).forEach(view => { view.hidden = true; });
  views.home.hidden = !isHome;
  if (name === 'detail') views.detail.hidden = false;
  else if (!isHome) views[page].hidden = false;
  $$('.nav-link').forEach(link => link.classList.toggle('active', link.dataset.page === page));
  $('.main-nav').classList.remove('open');
  $('.menu-toggle').setAttribute('aria-expanded','false');
  if (name === 'explore' || name === 'category') {
    selectedCategory = name === 'category' ? selectedCategory : '';
    $('#categoryFilter').value = selectedCategory;
    renderDirectory();
    setTimeout(() => directoryMap?.invalidateSize(), 80);
  }
  if (name === 'map') { renderMapFilters(); createFullMap(); setTimeout(() => fullMap?.invalidateSize(), 80); }
  if (!options.keepHash) {
    if (name === 'detail') history.replaceState(null, '', location.hash);
    else if (name === 'category') history.replaceState(null, '', `#kategori/${encodeURIComponent(selectedCategory)}`);
    else history.replaceState(null, '', `#${page === 'explore' ? 'utforsk' : page === 'events' ? 'arrangementer' : page === 'map' ? 'kart' : 'hjem'}`);
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
}
function itemById(id) { return publicOffers.find(item => String(item.id) === String(id)) || events.find(item => String(item.id) === String(id)); }
function showDetail(item, returnPage = 'explore') {
  if (!item) return;
  detailReturn = returnPage;
  const image = imageURL(item);
  const safeUrl = /^https:\/\//i.test(item.url || '') ? item.url : '';
  const description = escapeHTML(item.description || item.subject || '').replace(/(?:https:\/\/[^\s<]+)/g, url => `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`);
  const qrImage = /^https:\/\//i.test(item.qr_image_url || '') ? `<img class="detail-image qr-image" src="${escapeHTML(item.qr_image_url)}" alt="QR-kode">` : '';
  const isEvent = Boolean(item.event_date || item.organizer);
  const ownsItem = Boolean(item.owner_id && document.body.dataset.userId === item.owner_id);
  const date = item.event_date ? new Intl.DateTimeFormat('no-NO', { day:'numeric', month:'long', year:'numeric' }).format(new Date(`${item.event_date}T12:00:00`)) : '';
  $('#detailPage').innerHTML = `<button class="page-back" type="button" data-home-back>← Til hjem</button><div class="detail-hero">${image ? `<img class="detail-image" src="${escapeHTML(image)}" alt="">` : '<div class="detail-image"></div>'}<div class="detail-copy"><p class="eyebrow">${escapeHTML(item.category || 'ARRANGEMENT')}</p><h1>${escapeHTML(item.title)}</h1>${item.subject ? `<p class="detail-subject">${escapeHTML(item.subject)}</p>` : ''}<div class="detail-description">${description}</div>${qrImage}<div class="detail-facts">${item.address ? `<p><strong>Sted</strong>${escapeHTML(item.address)}</p>` : ''}${date ? `<p><strong>Dato</strong>${escapeHTML(date)}</p>` : ''}${item.event_time ? `<p><strong>Tid</strong>${escapeHTML(item.event_time)}</p>` : ''}${item.schedule ? `<p><strong>Timeplan</strong>${escapeHTML(item.schedule)}</p>` : ''}${item.organizer ? `<p><strong>Arrangør</strong>${escapeHTML(item.organizer)}</p>` : ''}</div><div class="detail-actions">${safeUrl ? `<a class="button button-dark" href="${escapeHTML(safeUrl)}" target="_blank" rel="noopener noreferrer">Mer informasjon ↗</a>` : ''}${item.latitude && item.longitude ? `<a class="button button-outline" href="https://www.openstreetmap.org/directions?to=${encodeURIComponent(item.latitude)},${encodeURIComponent(item.longitude)}" target="_blank" rel="noopener noreferrer">Veibeskrivelse ↗</a>` : ''}${ownsItem ? `<button type="button" class="button button-outline" data-edit-offer="${escapeHTML(item.id)}" data-kind="${isEvent ? 'event' : 'place'}">Rediger informasjon</button>` : ''}</div></div></div>`;
  $('#detailPage [data-home-back]').addEventListener('click', () => { selectedCategory = ''; switchView('home'); });
  const edit = $('#detailPage [data-edit-offer]');
  if (edit) edit.addEventListener('click', () => openEntry(item, edit.dataset.kind));
  history.replaceState(null, '', `#tilbud/${encodeURIComponent(item.id)}`);
  switchView('detail', { keepHash: true });
}
function filteredMapItems(category = '') { return [...publicOffers, ...events].filter(item => item.latitude && item.longitude && (!category || item.category === category)); }
const categoryColors = { 'Steder å være':'#e25355', 'Aktiviteter og hobbyer':'#c9eaf7', 'Arrangementer og ferie':'#e25355', 'Jobb og utdanning':'#281a15', 'Helse og seksualitet':'#e25355', 'Psykisk helse og støtte':'#281a15', 'Trygghet og rettigheter':'#c9eaf7', 'Lån utstyr':'#e5decf', 'Søk støtte':'#281a15', 'Vær med og bestem':'#e5decf' };
function markerIcon(category, event = false) {
  const color = event ? categoryColors['Arrangementer og ferie'] : categoryColors[category] || '#281a15';
  return L.divIcon({ className: '', html: `<span class="marker-dot${event ? ' event-marker' : ''}" style="--marker-color:${color}"></span>`, iconSize:[12,12], iconAnchor:[6,6] });
}
function updateMarkers(map, items) {
  if (!window.L || !map) return;
  if (mapPanFrame) cancelAnimationFrame(mapPanFrame);
  mapPanFrame = 0;
  if (map._hoverMarker) { map._hoverMarker.setZIndexOffset(0); map._hoverMarker = null; }
  const markersById = new Map();
  if (map._markers) map._markers.forEach(marker => marker.remove());
  map._markersById = new Map();
  if (!map._offerZoomHandler) {
    map._offerZoomHandler = () => {
      if (!map._offerItems || map._refreshingOfferMarkers) return;
      map._refreshingOfferMarkers = true;
      requestAnimationFrame(() => {
        updateMarkers(map, map._offerItems);
        map._refreshingOfferMarkers = false;
      });
    };
    map.on('zoomend', map._offerZoomHandler);
  }
  map._offerItems = items;
  const locatedItems = items.filter(item => item.latitude && item.longitude);
  const groups = new Map();
  locatedItems.forEach(item => {
    const key = `${Number(item.latitude).toFixed(5)},${Number(item.longitude).toFixed(5)}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  });
  const iconForItem = item => markerIcon(item.category, events.includes(item));
  map._markers = [];
  groups.forEach(group => {
    group.forEach((item, index) => {
      const base = [Number(item.latitude), Number(item.longitude)];
      const marker = L.marker(base, { icon: iconForItem(item), zIndexOffset: index }).addTo(map);
      marker._offerId = String(item.id);
      marker._offerCategory = item.category;
      marker._isEvent = events.includes(item);
      marker.on('add', () => marker.getElement()?.classList.toggle('map-highlight', hoveredOfferId === marker._offerId));
      markersById.set(String(item.id), marker);
      if (group.length === 2) {
        const point = map.project(base, map.getZoom());
        marker.setLatLng(map.unproject(L.point(point.x + (index === 0 ? -5 : 5), point.y), map.getZoom()));
      }
      if (group.length > 1) marker.bindTooltip(escapeHTML(item.title), { direction: 'top', offset: [0, -10] });
      const isEvent = events.includes(item);
      const label = isEvent ? 'Arrangement' : item.category;
      marker.bindPopup(`<div class="popup-title">${escapeHTML(item.title)}</div><div class="popup-category">${escapeHTML(label)}</div><button class="popup-link" type="button" data-popup-offer="${escapeHTML(item.id)}">${isEvent ? 'Se arrangement →' : 'Se tilbud →'}</button>`);
      marker.on('popupopen', event => {
        const button = event.popup.getElement().querySelector(`[data-popup-offer="${CSS.escape(String(item.id))}"]`);
        button?.addEventListener('click', () => showDetail(item, location.hash.includes('kart') ? 'map' : 'explore'));
      });
      map._markers.push(marker);
    });
  });
  map._markersById = markersById;
  applyMapHover(map, map._markerItems || items);
}
function applyMapHover(map, items = []) {
  if (!map || !map._markersById) return;
  const marker = hoveredOfferId ? map._markersById.get(String(hoveredOfferId)) : null;
  const card = hoveredOfferId ? $(`[data-map-item="${CSS.escape(String(hoveredOfferId))}"]`, $('#directoryGrid')) : null;
  $$('.map-linked', $('#directoryGrid')).forEach(item => item.classList.toggle('is-map-active', item.dataset.mapItem === hoveredOfferId));
  if (!marker) {
    if (map._hoverMarker) {
      map._hoverMarker.setZIndexOffset(0);
      map._hoverMarker.getElement()?.classList.remove('map-highlight');
    }
    map._hoverMarker = null;
    return;
  }
  if (map._hoverMarker && map._hoverMarker !== marker) {
    map._hoverMarker.setZIndexOffset(0);
    map._hoverMarker.getElement()?.classList.remove('map-highlight');
  }
  map._hoverMarker = marker;
  marker.setZIndexOffset(1000);
  marker.getElement()?.classList.add('map-highlight');
  marker.setIcon(markerIcon(marker._offerCategory || '', marker._isEvent));
  if (!card || !map.getContainer().isConnected || $('#directoryMap').hidden) return;
  if (mapPanFrame) cancelAnimationFrame(mapPanFrame);
  mapPanFrame = requestAnimationFrame(() => {
    if (hoveredOfferId !== marker._offerId) return;
    const padding = { x: Math.min(105, map.getSize().x * 0.26), y: Math.min(90, map.getSize().y * 0.22) };
    const point = map.latLngToContainerPoint(marker.getLatLng());
    const target = L.point(map.getSize().x - padding.x, map.getSize().y / 2);
    if (Math.abs(point.x - target.x) > 14 || Math.abs(point.y - target.y) > 14) map.panTo(marker.getLatLng(), { animate: !window.matchMedia('(prefers-reduced-motion: reduce)').matches, duration: 0.65, easeLinearity: 0.3, noMoveStart: true });
  });
}
function createDirectoryMap() {
  if (!window.L || directoryMap) return;
  directoryMap = L.map('map', { scrollWheelZoom: false, maxBounds: OSTENSJO_BOUNDS, maxBoundsViscosity: 1, minZoom: 12 });
  addTiles(directoryMap);
  addBoroughBoundary(directoryMap);
  directoryMap.fitBounds(OSTENSJO_BOUNDS, { padding: [12, 12] });
  updateMarkers(directoryMap, [...publicOffers, ...events]);
}
function addTiles(map) { L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom:19, attribution:'&copy; OpenStreetMap' }).addTo(map); }
function addBoroughBoundary(map) {
  if (!Array.isArray(OSTENSJO_BOUNDARY) || !OSTENSJO_BOUNDARY.length) return;
  L.polyline(OSTENSJO_BOUNDARY, { color: '#e25355', weight: 3, opacity: 0.95, lineCap: 'round', lineJoin: 'round', interactive: false }).addTo(map);
}
function renderMapFilters() {
  const mapCategories = [...new Set([...publicOffers, ...events].filter(item => item.latitude && item.longitude).map(item => item.category))];
  $('#mapFilters').innerHTML = `<button class="map-filter ${!activeCategory?'active':''}" type="button" data-map-filter="">Alle</button>` + mapCategories.map(name => `<button class="map-filter ${activeCategory === name?'active':''}" type="button" data-map-filter="${escapeHTML(name)}"><span class="legend-dot" style="--marker-color:${categoryColors[name] || '#596b70'}"></span>${escapeHTML(name)}</button>`).join('');
  $('#mapLegend').innerHTML = `<span class="legend-item"><span class="legend-dot event-marker" style="--marker-color:${categoryColors['Arrangementer og ferie']}"></span>Arrangementer</span>` + mapCategories.map(name => `<span class="legend-item"><span class="legend-dot" style="--marker-color:${categoryColors[name] || '#596b70'}"></span>${escapeHTML(name)}</span>`).join('');
}
function createFullMap() {
  if (!window.L) return;
  if (!fullMap) {
    fullMap = L.map('fullMap', { maxBounds: OSTENSJO_BOUNDS, maxBoundsViscosity: 1, minZoom: 12 });
    addTiles(fullMap);
    addBoroughBoundary(fullMap);
  }
  fullMap.fitBounds(OSTENSJO_BOUNDS, { padding: [16, 16] });
  updateMarkers(fullMap, filteredMapItems(activeCategory));
}
function loadSeedEvents() { events = []; renderEvents(); }
async function loadContent() {
  if (!db) { loadSeedEvents(); return; }
  const { data, error } = await db.from('offers').select('*').eq('published', true).order('title');
  if (!error && data) {
    const savedById = new Map(data.map(row => [row.id, row]));
    const correctedSeedIds = new Set(['oppsal','boler','klubb1','stikkontakten','skullerud','abildso','deichman-oppsal','deichman-boler','manglerud-bad','hfu']);
    const offers = seedOffers.map(item => correctedSeedIds.has(item.id) ? { ...item, ...savedById.get(item.id), latitude: item.latitude, longitude: item.longitude } : savedById.get(item.id) || item);
    const customOffers = data.filter(item => !correctedSeedIds.has(item.id));
    publicOffers.splice(0, publicOffers.length, ...offers, ...customOffers.filter(item => !offers.some(offer => offer.id === item.id)));
  }
  const result = await db.from('events').select('*').eq('published', true).gte('event_date', new Date().toISOString().slice(0,10)).order('event_date');
  events = !result.error && result.data ? result.data : [];
  events.forEach(event => { event.category = 'Arrangementer og ferie'; });
  renderMapFilters();
  renderEvents();
  if (directoryMap) updateMarkers(directoryMap, [...publicOffers, ...events]);
}
function bytesToBase64(file) { return new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(String(reader.result).split(',')[1]); reader.onerror = reject; reader.readAsDataURL(file); }); }
function fillFormCategories(selected = '') { const select = $('#entryForm [name=category]'); select.innerHTML = categoryOptions(); if (selected) select.value = selected; }
function openEntry(item = null, kind = item?.event_date || item?.organizer ? 'event' : 'place') {
  const form = $('#entryForm');
  form.reset();
  $('#entryStatus').textContent = '';
  form.dataset.id = item?.id || '';
  $('#entryForm [name=image]').value = '';
  $('#entryForm [name=qrImage]').value = '';
  $('#editorHeading').textContent = item ? 'Oppdater informasjon.' : 'Nytt tilbud.';
  fillFormCategories(item?.category);
  for (const key of ['title','subject','description','address','schedule','eventDate','eventTime','organizer','latitude','longitude']) if (item && form.elements[key]) form.elements[key].value = item[key === 'eventDate' ? 'event_date' : key === 'eventTime' ? 'event_time' : key] || '';
  form.elements.kind.value = item ? kind : 'place';
  updateEventFields();
  $('#editorDialog').showModal();
}
function updateEventFields() { const eventMode = $('#entryForm').elements.kind.value === 'event'; $('.event-fields').hidden = !eventMode; $('#entryForm').elements.eventDate.required = eventMode; $('#entryForm').elements.organizer.required = eventMode; }
async function submitEntry(event) {
  event.preventDefault();
  if (!db) { $('#entryStatus').textContent = 'Innlogging og publisering krever Supabase-oppsett. Se supabase/README.md.'; return; }
  const form = event.currentTarget;
  const button = $('button[type=submit]', form);
  const status = $('#entryStatus');
  button.disabled = true; status.textContent = 'Lagrer …';
  try {
    const values = new FormData(form);
    const imageFile = values.get('image');
    const qrFile = values.get('qrImage');
    const id = form.dataset.id || crypto.randomUUID();
    const existing = form.dataset.id ? itemById(form.dataset.id) : null;
    let imageUrl = '';
    let qrUrl = '';
    const { data: authData, error: authError } = await db.auth.getUser();
    if (authError || !authData.user) throw new Error('Logg inn på nytt før du publiserer.');
    const { data: organizer, error: organizerError } = await db.from('organizers').select('user_id').eq('user_id', authData.user.id).maybeSingle();
    if (organizerError || !organizer) throw new Error('Kontoen din har ikke tilgang til å publisere.');
    if (imageFile?.size) imageUrl = await uploadImage(imageFile, id);
    if (qrFile?.size) qrUrl = await uploadImage(qrFile, `${id}-qr`);
    const description = values.get('description') || '';
    const isEvent = values.get('kind') === 'event';
    const record = { id, owner_id: authData.user.id, title: values.get('title').trim(), subject: values.get('subject').trim(), category: values.get('category'), description, address: values.get('address').trim(), schedule: values.get('schedule').trim(), latitude: values.get('latitude') ? Number(values.get('latitude')) : null, longitude: values.get('longitude') ? Number(values.get('longitude')) : null, image_url: imageUrl || existing?.image_url || null, qr_image_url: qrUrl || existing?.qr_image_url || null, published: true, updated_at: new Date().toISOString() };
    const table = isEvent ? 'events' : 'offers';
    if (isEvent) Object.assign(record, { event_date: values.get('eventDate'), event_time: values.get('eventTime'), organizer: values.get('organizer').trim() });
    if (existing && existing.owner_id !== authData.user.id) throw new Error('Du kan bare redigere innhold du selv har publisert.');
    const { error } = await db.from(table).upsert(record);
    if (error) throw error;
    $('#editorDialog').close();
    await loadContent();
    if (isEvent) switchView('events'); else { renderDirectory(); showDetail(publicOffers.find(offer => String(offer.id) === String(id)), 'explore'); }
  } catch (error) { status.textContent = error.message || 'Kunne ikke lagre. Prøv igjen.'; }
  finally { button.disabled = false; }
}
async function uploadImage(file, id) {
  if (!['image/jpeg','image/png','image/webp'].includes(file.type) || file.size > 5*1024*1024) throw new Error('Bruk JPG, PNG eller WebP under 5 MB.');
  const ext = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg';
  const path = `${(await db.auth.getUser()).data.user.id}/${id}/${crypto.randomUUID()}.${ext}`;
  const { error } = await db.storage.from('uploads').upload(path, file, { contentType:file.type, upsert:false });
  if (error) throw error;
  return db.storage.from('uploads').getPublicUrl(path).data.publicUrl;
}
function setAuthView(view) {
  authView = view;
  const invite = view === 'invite';
  const recovery = view === 'recovery';
  const setup = invite || recovery;
  $('#loginStatus').textContent = '';
  $('#authHeading').textContent = invite ? 'Lag passord.' : recovery ? 'Nytt passord.' : 'Logg inn.';
  $('#authCopy').textContent = invite ? 'Velg et passord for arrangørkontoen din.' : recovery ? 'Velg et nytt passord for kontoen din.' : 'Logg inn med kontoen du har fått av UngØstensjø.';
  $('#authEmailLabel').hidden = setup;
  $('#authPasswordLabel').hidden = setup;
  $('#authNewPasswordLabel').hidden = !setup;
  $('#authConfirmLabel').hidden = !invite;
  $('#forgotPasswordButton').hidden = setup;
  $('#loginPassword').required = !setup;
  $('#loginPassword').autocomplete = 'current-password';
  $('#loginPassword').minLength = 0;
  $('#newPassword').required = recovery;
  $('#newPassword').minLength = recovery ? 8 : 0;
  $('#confirmPassword').required = invite;
  $('#confirmPassword').minLength = invite ? 8 : 0;
  $('#authConfirmLabel').firstChild.textContent = 'Bekreft passord';
  $('#authSubmit').innerHTML = setup ? 'Lagre passord <span aria-hidden="true">→</span>' : 'Logg inn <span aria-hidden="true">→</span>';
}
async function login(event) {
  event.preventDefault();
  const status = $('#loginStatus'); status.textContent = '';
  const submitButton = $('#authSubmit');
  if (!db) { status.textContent = 'Innlogging er ikke tilgjengelig akkurat nå. Last siden på nytt.'; return; }
  if (authView === 'invite' || authView === 'recovery') {
    submitButton.disabled = true;
    try {
    const password = $('#newPassword').value;
    if (password.length < 8) { status.textContent = 'Passordet må ha minst 8 tegn.'; return; }
    if (authView === 'invite' && password !== $('#confirmPassword').value) { status.textContent = 'Passordene er ikke like.'; return; }
    if (authView === 'invite') {
      const { data } = await db.auth.getUser();
      if (!data.user || !await isActiveOrganizer(data.user.id)) {
        await db.auth.signOut();
        status.textContent = 'Denne kontoen har ikke fått arrangørtilgang. Kontakt UngØstensjø.';
        return;
      }
    }
    status.textContent = 'Lagrer passord …';
    const { error } = await db.auth.updateUser({ password });
    if (error) { status.textContent = error.message.toLowerCase().includes('password') ? 'Velg et sterkere passord med minst 8 tegn.' : 'Passordet kunne ikke lagres. Åpne invitasjonslenken på nytt.'; return; }
    $('#loginEmail').value = '';
    $('#loginPassword').value = '';
    $('#newPassword').value = '';
    $('#confirmPassword').value = '';
    document.body.dataset.authFlow = '';
    setAuthView('login');
    await db.auth.signOut();
    status.textContent = 'Passordet er lagret. Logg inn med e-postadressen og det nye passordet.';
    } catch { status.textContent = 'Noe gikk galt. Prøv invitasjonslenken på nytt.'; }
    finally { submitButton.disabled = false; }
    return;
  }
  submitButton.disabled = true;
  try {
  status.textContent = 'Logger inn …';
  const { error } = await db.auth.signInWithPassword({ email:$('#loginEmail').value.trim(), password:$('#loginPassword').value });
  if (error) { status.textContent = 'Kunne ikke logge inn. Sjekk e-post og passord.'; return; }
  {
    const { data } = await db.auth.getUser();
    if (!data.user || !await isActiveOrganizer(data.user.id)) {
      await db.auth.signOut();
      status.textContent = 'Denne kontoen har ikke fått arrangørtilgang. Kontakt UngØstensjø.';
      return;
    }
  }
  $('#authDialog').close(); $('#loginForm').reset(); await updateSession(); await loadContent();
  } catch { status.textContent = 'Noe gikk galt. Prøv igjen.'; }
  finally { submitButton.disabled = false; }
}
async function isActiveOrganizer(userId) {
  const { data, error } = await db.from('organizers').select('user_id').eq('user_id', userId).maybeSingle();
  return !error && Boolean(data);
}
async function requestPasswordReset() {
  const email = $('#loginEmail').value.trim();
  const status = $('#loginStatus');
  if (!email) { $('#loginEmail').focus(); status.textContent = 'Skriv inn e-postadressen først.'; return; }
  if (!db) { status.textContent = 'Tilbakestilling av passord er ikke konfigurert.'; return; }
  status.textContent = 'Sender lenke …';
  const { error } = await db.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/?flow=recovery` });
  status.textContent = error ? 'Kunne ikke sende lenke. Vent litt og prøv igjen.' : 'Hvis kontoen finnes, er en lenke sendt til e-posten.';
}
async function logout() {
  if (!db) return;
  const { error } = await db.auth.signOut();
  if (error) { window.alert('Kunne ikke logge ut. Prøv igjen.'); return; }
  await updateSession();
  await loadContent();
  switchView('home');
}
async function updateSession() {
  if (!db) return;
  const { data } = await db.auth.getSession();
  if (data.session && !await isActiveOrganizer(data.session.user.id)) await db.auth.signOut();
  const { data: current } = await db.auth.getSession();
  const session = current.session;
  const isLoggedIn = Boolean(session);
  $('#adminFab').hidden = !isLoggedIn;
  document.body.dataset.userId = session?.user.id || '';
  $$('.login-open').forEach(button => { button.textContent = isLoggedIn ? 'Logg ut ↗' : 'For arrangører ↗'; });
  if (!db.auth._ungostensjoListener) {
    db.auth._ungostensjoListener = true;
    db.auth.onAuthStateChange((_event, nextSession) => {
      $('#adminFab').hidden = !nextSession;
      document.body.dataset.userId = nextSession?.user.id || '';
      $('.login-open').textContent = nextSession ? 'Logg ut ↗' : 'For arrangører ↗';
      if (nextSession) setTimeout(loadContent, 0);
      else {
        publicOffers.splice(0, publicOffers.length, ...seedOffers);
        events = [];
        renderEvents();
        renderDirectory();
        showDetail(itemById(location.hash.replace('#tilbud/', '')), detailReturn);
      }
    });
  }
}
function route() {
  const hash = location.hash;
  if (hash.startsWith('#tilbud/')) { const id = decodeURIComponent(hash.slice('#tilbud/'.length)); const item = itemById(id); if (item) showDetail(item, 'explore'); else switchView('explore', { keepHash:true }); }
  else if (hash.startsWith('#kategori/')) { selectedCategory = decodeURIComponent(hash.slice('#kategori/'.length)); switchView('category', { keepHash:true }); }
  else if (hash === '#utforsk') { selectedCategory = ''; switchView('explore', { keepHash:true }); }
  else if (hash === '#kart') switchView('map', { keepHash:true });
  else if (hash === '#arrangementer') switchView('events', { keepHash:true });
  else switchView('home', { keepHash:true });
}
  renderCategoryTiles();
  renderMapFilters();
$('#categoryFilter').insertAdjacentHTML('beforeend', categoryOptions());
fillFormCategories();
if (window.L) createDirectoryMap();
captureAuthTokensFromHash();
setupDatabase().then(async () => {
  if (!db) return;
  const url = new URL(location.href);
  const authError = url.searchParams.get('error_description') || url.searchParams.get('error');
  const authFlow = document.body.dataset.authFlow || (url.searchParams.get('flow') === 'recovery' ? 'recovery' : '');
  if (authFlow) {
    const code = url.searchParams.get('code');
    if (code) {
      const { error } = await db.auth.exchangeCodeForSession(code);
      if (error) {
        $('#loginStatus').textContent = 'Lenken er utløpt eller allerede brukt. Be om en ny invitasjon.';
        document.body.dataset.authFlow = '';
        history.replaceState(null, '', `${location.pathname}#hjem`);
      }
    }
    setAuthView(document.body.dataset.authFlow || 'login');
    $('#authDialog').showModal();
  } else if (authError) {
    $('#loginStatus').textContent = authError.toLowerCase().includes('expired') ? 'Invitasjonslenken er utløpt. Be om en ny invitasjon.' : 'Kunne ikke bekrefte lenken. Be om en ny invitasjon eller tilbakestill passordet.';
    setAuthView('login');
    $('#authDialog').showModal();
    history.replaceState(null, '', `${location.pathname}${location.search.includes('flow=recovery') ? '?flow=recovery' : ''}#hjem`);
  }
  updateSession();
  loadContent();
});

$$('.nav-link').forEach(link => link.addEventListener('click', event => { event.preventDefault(); selectedCategory = ''; switchView(link.dataset.page); }));
$$('[data-home-back]').forEach(button => button.addEventListener('click', () => { selectedCategory = ''; switchView('home'); }));
$$('.brand').forEach(link => link.addEventListener('click', event => { event.preventDefault(); selectedCategory = ''; switchView('home'); }));
$('.menu-toggle').addEventListener('click', () => { const nav = $('.main-nav'); const open = nav.classList.toggle('open'); $('.menu-toggle').setAttribute('aria-expanded', String(open)); });
$('#searchInput').addEventListener('input', renderDirectory);
$('#categoryFilter').addEventListener('change', () => { selectedCategory = ''; renderDirectory(); });
$('#showMapButton').addEventListener('click', () => { switchView('map'); });
$('#mapFilters').addEventListener('click', event => { const button = event.target.closest('[data-map-filter]'); if (!button) return; activeCategory = button.dataset.mapFilter; renderMapFilters(); createFullMap(); });
  $('#directoryGrid').addEventListener('mouseover', event => {
  const card = event.target.closest('[data-map-item]');
  if (!card || !$('#directoryGrid').contains(card)) return;
  if (hoveredOfferId === card.dataset.mapItem) return;
  hoveredOfferId = card.dataset.mapItem;
  applyMapHover(directoryMap);
});
$('#directoryGrid').addEventListener('mouseout', event => {
  const card = event.target.closest('[data-map-item]');
  if (!card || card.contains(event.relatedTarget)) return;
  hoveredOfferId = '';
  applyMapHover(directoryMap);
});
$('#directoryGrid').addEventListener('focusin', event => {
  const card = event.target.closest('[data-map-item]');
  if (!card) return;
  hoveredOfferId = card.dataset.mapItem;
  applyMapHover(directoryMap);
});
$('#directoryGrid').addEventListener('focusout', event => {
  if (event.relatedTarget?.closest?.('[data-map-item]')) return;
  hoveredOfferId = '';
  applyMapHover(directoryMap);
});
$('#directoryGrid').addEventListener('click', event => {
    const offer = event.target.closest('[data-offer]');
    const eventCardElement = event.target.closest('[data-event]');
    if (offer) showDetail(itemById(offer.dataset.offer), 'explore');
    else if (eventCardElement) showDetail(itemById(eventCardElement.dataset.event), 'explore');
  });
  $('#directoryGrid').addEventListener('keydown', event => {
    if (event.key !== 'Enter') return;
    const card = event.target.closest('[data-offer], [data-event]');
    if (card) showDetail(itemById(card.dataset.offer || card.dataset.event), 'explore');
  });
$('#eventGrid').addEventListener('click', event => { const card = event.target.closest('[data-event]'); if (card) showDetail(itemById(card.dataset.event), 'events'); });
$('#allEventsGrid').addEventListener('click', event => { const card = event.target.closest('[data-event]'); if (card) showDetail(itemById(card.dataset.event), 'events'); });
$('#eventGrid').addEventListener('keydown', event => { if (event.key === 'Enter' && event.target.matches('[data-event]')) showDetail(itemById(event.target.dataset.event), 'events'); });
$('#allEventsGrid').addEventListener('keydown', event => { if (event.key === 'Enter' && event.target.matches('[data-event]')) showDetail(itemById(event.target.dataset.event), 'events'); });
$$('.login-open').forEach(button => button.addEventListener('click', async () => { if (db) { const { data } = await db.auth.getSession(); if (data.session) { await logout(); return; } } $('#loginStatus').textContent = ''; setAuthView(document.body.dataset.authFlow || 'login'); $('#authDialog').showModal(); }));
$$('[data-close-dialog]').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
$('#loginForm').addEventListener('submit', login);
$('#forgotPasswordButton').addEventListener('click', requestPasswordReset);
$('#entryForm').addEventListener('submit', submitEntry);
$('#entryForm').elements.kind.addEventListener('change', updateEventFields);
$('#adminFab').addEventListener('click', () => openEntry());
window.addEventListener('hashchange', route);
window.addEventListener('resize', () => { directoryMap?.invalidateSize(); fullMap?.invalidateSize(); });
route();
