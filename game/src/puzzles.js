// Warung Senja — puzzles.
// One job: what happens when Rani acts. Every hotspot click and every
// inventory-use lands here, and every answer follows from the story: the
// spoon earns Darso's memory, the lantern earns the button, the key earns
// the kitchen, and something sweet earns the recipe back. Nothing is solved
// by combining everything with everything — wrong pairings get a story
// reason, not a shrug.

import { state } from './state.js';
import { say, darsoLines, darsoButtonLines, catLines, raniLine } from './dialogue.js';
import { addItem, hasItem, removeItem } from './inventory.js';
import { playPickup, playUnlock, playWin } from './audio.js';

// Walk to the hotspot, then do its thing. Called by input.js after the
// walk finishes; input.js never decides outcomes itself.
export function actOnHotspot(hotspot) {
  const f = state.flags;
  switch (hotspot.id) {
    case 'darso': {
      say(darsoLines());
      return;
    }
    case 'gerobak': {
      if (!f.spoonFound) {
        f.spoonFound = true;
        addItem('sendok');
        playPickup();
        say([
          { speaker: 'Rani', text: 'Ini dia — sendok kayu Pak Darso, terselip di bawah gerobak!' },
          { speaker: 'Rani', text: 'Sebaiknya segera kukembalikan. Mungkin beliau ingat sesuatu tentang pencurinya.' },
        ]);
      } else if (hasItem('koin') && !f.sateBought) {
        say(raniLine('Arang masih membara. Sate di sini selalu habis sebelum tengah malam.'));
      } else {
        say(raniLine('Gerobak kayu Pak Darso. Sendoknya sudah kembali ke tangan yang benar.'));
      }
      return;
    }
    case 'wajan':
      say(raniLine(hotspot.look));
      return;
    case 'lampion':
      say(raniLine(hotspot.look));
      return;
    case 'menu':
      say(raniLine(hotspot.look));
      return;
    case 'sudut': {
      if (!f.alleyLit) {
        say(raniLine('Gelap sekali. Lenteraku bisa menerangi sudut ini — kalau aku menggunakannya.'));
      } else if (!f.buttonFound) {
        f.buttonFound = true;
        addItem('kancing');
        playPickup();
        say([
          { speaker: 'Rani', text: 'Dalam cahaya lentera... sebuah kancing kuningan! Si pencuri menjatuhkannya saat berlari.' },
          { speaker: 'Rani', text: 'Pak Darso mungkin mengenal kancing ini. Sebaiknya kutunjukkan padanya.' },
        ]);
      } else {
        say(raniLine('Sudut gang itu kini terang. Tak ada lagi yang tersembunyi di sini.'));
      }
      return;
    }
    case 'peti': {
      if (!f.alleyLit) {
        say(raniLine('Peti ini gelap dan tertutup rapat. Aku butuh cahaya dulu untuk melihat isinya.'));
      } else if (!f.keyFound) {
        f.keyFound = true;
        addItem('kunci');
        playPickup();
        say([
          { speaker: 'Rani', text: 'Di dalam peti... kunci besi tua! Bentuknya persis seperti gembok pintu dapur tua.' },
          { speaker: 'Rani', text: 'Dapur tua itu sudah bertahun-tahun terkunci. Apa yang disembunyikan di dalamnya?' },
        ]);
      } else {
        say(raniLine('Peti kayu itu kini kosong. Hanya bau kapur barus yang tertinggal.'));
      }
      return;
    }
    case 'pintu': {
      if (!f.doorUnlocked) {
        say(raniLine('Terkunci. Gembok berkarat ini butuh kunci tua — mungkin ada di sekitar gang ini.'));
      } else {
        goToScene('kitchen', 'alley');
      }
      return;
    }
    case 'genangan':
      say(raniLine(hotspot.look));
      return;
    case 'poster':
      say(raniLine(hotspot.look));
      return;
    case 'kucing': {
      say(catLines());
      return;
    }
    case 'meja': {
      if (!f.kleponTaken) {
        f.kleponTaken = true;
        addItem('klepon');
        playPickup();
        say([
          { speaker: 'Rani', text: 'Sebungkus klepon segar di atas meja! Manis dan kenyal — persis yang disukai kucing oranye.' },
          { speaker: 'Rani', text: 'Si Oren pasti mau menukar halaman resepku dengan ini.' },
        ]);
      } else {
        say(raniLine('Meja dapur itu kini kosong. Debu dan kenangan nenek saja yang tertinggal.'));
      }
      return;
    }
    case 'tungku':
      say(raniLine(hotspot.look));
      return;
    case 'rak':
      say(raniLine(hotspot.look));
      return;
    case 'jendela':
      say(raniLine(hotspot.look));
      return;
    default:
      say(raniLine(hotspot.look));
  }
}

// Use an armed inventory item on a hotspot. Returns true when the pairing
// did something; story-wrong pairings answer with a reason.
export function useItemOn(itemId, hotspot) {
  const f = state.flags;
  switch (hotspot.id) {
    case 'darso': {
      if (itemId === 'sendok' && !f.spoonReturned) {
        f.spoonReturned = true;
        removeItem('sendok');
        playPickup();
        say([
          { speaker: 'Rani', text: 'Pak, sendok kayunya ketemu! Ini, terselip di bawah gerobak.' },
          ...darsoLines(),
        ]);
        return true;
      }
      if (itemId === 'kancing' && !f.buttonShown) {
        say(darsoButtonLines());
        return true;
      }
      if (itemId === 'koin' && !f.sateBought) {
        f.sateBought = true;
        removeItem('koin');
        addItem('sate');
        playPickup();
        say([
          { speaker: 'Pak Darso', text: 'Satu tusuk sate ayam, Nak. Masih hangat, baru turun dari arang!' },
          { speaker: 'Rani', text: 'Terima kasih, Pak. Wanginya saja sudah membuat perutku bernyanyi.' },
        ]);
        return true;
      }
      if (itemId === 'koin') {
        say(raniLine('Aku sudah membelanjakan koinku. Sate ini cukup untuk malam ini.'));
        return true;
      }
      say(raniLine(`Pak Darso menatap ${itemName(itemId)} itu, lalu menggeleng pelan. "Bukan itu yang kucari, Nak."`));
      return true;
    }
    case 'sudut': {
      if (itemId === 'lentera' && !f.alleyLit) {
        f.alleyLit = true;
        playUnlock();
        say([
          { speaker: 'Rani', text: 'Cahaya lentera menyapu sudut gelap itu... ada sesuatu yang berkilau di lantai!' },
          { speaker: 'Rani', text: 'Dan peti kayu di sebelahnya kini terlihat jelas. Sebaiknya kuperiksa keduanya.' },
        ]);
        return true;
      }
      say(raniLine('Sudut itu sudah terang benderang. Tak perlu cahaya lagi.'));
      return true;
    }
    case 'pintu': {
      if (itemId === 'kunci' && !f.doorUnlocked) {
        f.doorUnlocked = true;
        removeItem('kunci');
        playUnlock();
        say([
          { speaker: 'Rani', text: 'Kunci tua itu berputar dengan bunyi berderit... gemboknya terbuka!' },
          { speaker: 'Rani', text: 'Dapur tua... apa yang menungguku di dalam?' },
        ]);
        return true;
      }
      say(raniLine('Gembok itu hanya mau dibuka kunci tuanya. Benda lain takkan mempan.'));
      return true;
    }
    case 'kucing': {
      if (itemId === 'klepon' && !f.catFed) {
        f.catFed = true;
        removeItem('klepon');
        playPickup();
        say([
          { speaker: 'Rani', text: 'Ini, Oren. Klepon untukmu — manis dan kenyal, seperti yang kau suka.' },
          { speaker: 'Si Oren', text: 'Meong! (Kucing itu melahap kleponnya, lalu berdiri dan meregangkan badan.)' },
          { speaker: 'Rani', text: 'Nah... sarang kertasmu itu... itu halaman resep nenekku!' },
        ]);
        // The page itself is handed over once this dialogue finishes: the
        // main loop watches for catFed + an empty dialogue queue and grants
        // it there, so the win never depends on a timer.
        return true;
      }
      if (itemId === 'sate') {
        say([
          { speaker: 'Si Oren', text: 'Meong. (Kucing itu mengendus sate, lalu menoleh. Ia mau yang manis, bukan yang gurih.)' },
          { speaker: 'Rani', text: 'Dia tidak mau sate. Dia mau klepon — yang manis. Ada di meja dapur itu.' },
        ]);
        return true;
      }
      say(raniLine(`Si Oren mengendus ${itemName(itemId)} itu, lalu kembali meringkuk. Bukan itu yang ia mau.`));
      return true;
    }
    default: {
      say(raniLine(`Tidak ada gunanya memakai ${itemName(itemId)} di sini.`));
      return true;
    }
  }
}

function itemName(id) {
  const names = {
    lentera: 'lentera ini', koin: 'koin ini', sendok: 'sendok kayu ini',
    kancing: 'kancing ini', kunci: 'kunci tua ini', klepon: 'klepon ini',
    sate: 'sate ini', resep: 'halaman resep ini',
  };
  return names[id] ?? 'benda ini';
}

// The win itself: called by the main loop once the cat has been fed and the
// thank-you dialogue has played out. Kept here so the ending stays one
// decision, in the puzzle module, not scattered across the loop.
export function grantRecipePage() {
  const f = state.flags;
  if (!f.catFed || f.recipeFound) return;
  f.recipeFound = true;
  addItem('resep');
  playWin();
  say([
    { speaker: 'Rani', text: 'Halaman resep Sambal Senja... tulisan tangan nenek, masih utuh!' },
    { speaker: 'Rani', text: 'Besok subuh, di lomba masak, sambal ini akan kembali. Terima kasih, Oren.' },
  ]);
  f.won = true;
}

// Move Rani to another scene through an exit arrow. She enters from the side
// she came from: out the right edge of the stall into the alley's left side,
// back through the kitchen door into the alley's right side, and so on.
export function goToScene(to, from) {
  state.scene = to;
  state.selectedItem = null;
  state.hovered = null;
  state.walkTarget = null;
  state.player.moving = false;
  if (to === 'alley') state.player.x = from === 'kitchen' ? 700 : 90;
  else if (to === 'stall') state.player.x = 880;
  else if (to === 'kitchen') state.player.x = 90;
  state.player.facing = state.player.x < 480 ? 1 : -1;
}
