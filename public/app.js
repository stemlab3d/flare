const styles = {
  heels: { number: '01', kicker: 'A LITTLE LIFT. A LOT OF PRESENCE.', title: 'The statement heel.', description: 'Sculpted silhouettes, pointed toes, and playful finishes. From classic pumps to occasion-ready designs, heels bring a distinct point of view to a wardrobe.', tags: ['Evening moments', 'Expressive details', 'Classic silhouettes'] },
  flats: { number: '02', kicker: 'EVERYDAY RHYTHM. INDIVIDUAL STYLE.', title: 'The everyday flat.', description: 'Ballet-inspired shapes, polished loafers, and easy slip-ons. Flats offer a versatile starting point for daily dressing, with room to explore textures, toe shapes, and decorative details.', tags: ['Daily dressing', 'Versatile shapes', 'Understated details'] },
  sandals: { number: '03', kicker: 'OPEN AIR. OPEN POSSIBILITIES.', title: 'The effortless sandal.', description: 'Minimal straps, open silhouettes, and a lighter mood. From simple slides to dressier heeled designs, sandals offer a wide canvas for warm-weather style.', tags: ['Warm-weather style', 'Strappy silhouettes', 'From day to evening'] }
};
const tabs = [...document.querySelectorAll('[data-style]')];
function selectStyle(tab) {
  const style = styles[tab.dataset.style];
  tabs.forEach(item => { const selected = item === tab; item.setAttribute('aria-selected', String(selected)); item.tabIndex = selected ? 0 : -1; });
  document.querySelector('#style-panel').setAttribute('aria-labelledby', tab.id);
  document.querySelector('.style-number').textContent = style.number;
  document.querySelector('#style-kicker').textContent = style.kicker;
  document.querySelector('#style-title').textContent = style.title;
  document.querySelector('#style-description').textContent = style.description;
  document.querySelector('#style-tags').replaceChildren(...style.tags.map(text => { const tag = document.createElement('span'); tag.textContent = text; return tag; }));
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectStyle(tab));
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next !== undefined) { event.preventDefault(); selectStyle(tabs[next]); tabs[next].focus(); }
  });
});
document.querySelector('#year').textContent = new Date().getFullYear();
