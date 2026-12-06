import {games} from './catalogue.mjs?v=1';

const $ = id => document.getElementById(id);
const [search,group,spin,disc,result,spinPlay,player,gameFrame] =
  ['search','group','spin','disc','result','spin-play','player','game'].map($);
const fullscreenTarget = player.querySelector('.player-shell');
const root = new URL('../', import.meta.url);
const shades = ['#226655','#f3c778','#566cb1','#9bd4b9','#a5545c','#a4cbe0'];
const byId = new Map(games.map(game=>[game.id, game]));
let choices = [], rotation = 0, spinTimer = 0, opened = null, returnFocus = null;
let nativeFullscreen = false;

for (const name of new Set(games.map(game=>game.group))) group.add(new Option(name,name));

function displayGames() {
  clearTimeout(spinTimer);
  const query = search.value.trim().toLocaleLowerCase('en-AU');
  choices = games.filter(game=> (!group.value || group.value === game.group) &&
    [game.name,game.description,game.group].join(' ').toLocaleLowerCase('en-AU').includes(query));
  result.textContent = '';
  spinPlay.hidden = true;
  spin.disabled = !choices.length;
  spin.textContent = 'Spin the wheel';
  $('count').textContent = choices.length === 1 ? '1 game' : `${choices.length} games`;
  disc.style.background = choices.length ? `conic-gradient(${choices.map((_,i)=>
    `${shades[i%shades.length]} ${i*360/choices.length}deg ${(i+1)*360/choices.length}deg`).join(',')})` : '#cbdcd6';
  $('games').replaceChildren(...choices.map(game=>{
    const card = document.createElement('article');
    card.className = 'card';
    const label = document.createElement('p');
    label.className = 'eyebrow';
    label.textContent = game.group;
    const heading = document.createElement('h3');
    heading.textContent = game.name;
    const detail = document.createElement('p');
    detail.textContent = game.description || 'Open the activity and play.';
    const link = document.createElement('a');
    link.className = 'button';
    link.textContent = 'Play';
    link.setAttribute('aria-label', `Play ${game.name}`);
    link.href = new URL(game.path,root);
    link.dataset.play = game.id;
    card.append(label,heading,detail,link);
    return card;
  }));
  if (!choices.length) $('games').textContent = 'No matching games. Try another search or collection.';
}

function reveal(game) {
  result.textContent = `The wheel picked ${game.name}!`;
  spinPlay.href = new URL(game.path,root);
  spinPlay.dataset.play = game.id;
  spinPlay.textContent = 'Play this game →';
  spinPlay.hidden = false;
  spin.disabled = false;
  spin.textContent = 'Spin again';
}
spin.addEventListener('click',()=>{
  if (!choices.length) return;
  const at = Math.floor(Math.random()*choices.length);
  const game = choices[at];
  const angle = (360-(at+.5)*360/choices.length+360)%360;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  rotation += (reduce?0:5)*360 + (angle-rotation%360+360)%360;
  disc.style.transform = `rotate(${rotation}deg)`;
  spin.disabled = true;
  spinPlay.hidden = true;
  result.textContent = 'Spinning…';
  if (reduce) reveal(game);
  else spinTimer=setTimeout(()=>reveal(game),2650);
});

function updateFullscreen(on) {
  player.classList.toggle('is-fullscreen',on);
  $('fullscreen').setAttribute('aria-pressed',String(on));
  $('fullscreen').textContent = on ? 'Exit fullscreen' : '⛶ Game fullscreen';
}
async function leaveFullscreen() {
  if (document.fullscreenElement === fullscreenTarget) await document.exitFullscreen().catch(()=>{});
  if (document.fullscreenElement !== fullscreenTarget) updateFullscreen(false);
}
$('fullscreen').addEventListener('click',async()=>{
  if (player.classList.contains('is-fullscreen')) return leaveFullscreen();
  updateFullscreen(true);
  if (fullscreenTarget.requestFullscreen) {
    try { await fullscreenTarget.requestFullscreen(); }
    catch { /* A full-viewport fallback remains active in iframe and phone browsers. */ }
  }
});
document.addEventListener('fullscreenchange',()=>{
  if (document.fullscreenElement === fullscreenTarget) nativeFullscreen = true;
  else if (nativeFullscreen && !document.fullscreenElement) {
    nativeFullscreen = false;
    updateFullscreen(false);
  }
});
function closePlayer() { player.close(); }
$('close').addEventListener('click', closePlayer);
player.addEventListener('cancel', event => {
  if (!player.classList.contains('is-fullscreen')) return;
  event.preventDefault();
  void leaveFullscreen();
});
player.addEventListener('close',()=>{
  void leaveFullscreen();
  gameFrame.src = 'about:blank';
  document.documentElement.classList.remove('game-open');
  opened = null;
  returnFocus?.focus();
});
function launch(game, opener) {
  opened = game;
  returnFocus = opener;
  $('playing').textContent = game.name;
  $('original').href = new URL(game.path,root);
  gameFrame.title = game.name;
  gameFrame.src = new URL(game.path,root);
  document.documentElement.classList.add('game-open');
  player.showModal();
  $('fullscreen').focus();
}
document.addEventListener('click',e=>{
  const link = e.target.closest('[data-play]');
  const game = byId.get(link?.dataset.play);
  if (!game || !player.showModal || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  launch(game,link);
});
gameFrame.addEventListener('load',()=>{
  // The catalogue points to existing first-party documents. Don't alter game
  // logic or hide any controls. An original link is always available.
  try {
    const doc = gameFrame.contentDocument;
    if (!opened || !doc || doc.URL === 'about:blank') return;
    const style = doc.createElement('style');
    style.textContent = '#scisimsSiteNav,.scisims-float'+(opened.hide?','+opened.hide:'')+'{display:none!important}';
    doc.head.append(style);
    doc.addEventListener('keydown',event=>{
      // Let game-level dialogs and the game's own shortcuts handle Escape first.
      if (event.key !== 'Escape' || event.defaultPrevented || doc.fullscreenElement ||
          doc.querySelector('dialog[open]') || !player.classList.contains('is-fullscreen')) return;
      queueMicrotask(()=>{if (!event.defaultPrevented) void leaveFullscreen();});
    });
  } catch { /* Retain the original tab link if a game navigates away. */ }
});
search.addEventListener('input',displayGames);
group.addEventListener('change',displayGames);
displayGames();
