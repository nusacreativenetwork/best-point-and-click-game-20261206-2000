// Warung Senja — dialogue.
// One job: the words. A queue of { speaker, text } lines, shown one at a
// time in the dialogue box; the NPC lines branch on the flags in state.js,
// so Pak Darso and Si Oren remember what Rani already did.

import { state } from './state.js';

// Queue lines, then open the box on the first one.
export function say(lines) {
  state.dialogue.push(...lines);
  if (!state.dialogueOpen) advanceDialogue();
}

// Show the next queued line, or close the box when the queue is empty.
// Returns true while a line is on screen.
export function advanceDialogue() {
  const next = state.dialogue.shift();
  if (next) {
    state.dialogueLine = next;
    state.dialogueOpen = true;
    return true;
  }
  state.dialogueLine = null;
  state.dialogueOpen = false;
  return false;
}

export function dialogueBusy() {
  return state.dialogueOpen;
}

// ---- Pak Darso: the NPC who remembers ----
// His greeting changes with what Rani has already done for him.
export function darsoLines() {
  const f = state.flags;
  if (f.recipeFound) {
    return [
      { speaker: 'Pak Darso', text: 'Halaman resepnya ketemu?! Wah, Rani... nenekmu pasti senyum-senyum di sana.' },
      { speaker: 'Rani', text: 'Berkat Bapak juga. Besok subuh, sambal Senja kembali!' },
      { speaker: 'Pak Darso', text: 'Kalau begitu sate malam ini gratis. Makan dulu, juaranya pasar!' },
    ];
  }
  if (f.spoonReturned && !f.hintGiven) {
    f.hintGiven = true;
    return [
      { speaker: 'Pak Darso', text: 'Nah, sendokku! Terima kasih, Nak. Dengar ya — tadi aku lihat bayangan kecil lari ke gang belakang.' },
      { speaker: 'Pak Darso', text: 'Ia menjatuhkan sesuatu yang berkilau... mungkin kancing baju. Coba terangi sudut gelap di gang itu.' },
      { speaker: 'Rani', text: 'Sudut gelap... Lenteraku bisa membantu. Terima kasih, Pak!' },
    ];
  }
  if (f.spoonReturned) {
    return [
      { speaker: 'Pak Darso', text: 'Gang belakang, Nak. Terangi sudut gelapnya — pencuri itu menjatuhkan sesuatu di sana.' },
      { speaker: 'Rani', text: 'Baik, Pak. Saya cek sekarang.' },
    ];
  }
  if (!f.metDarso) {
    f.metDarso = true;
    return [
      { speaker: 'Rani', text: 'Pak Darso, halaman resep nenek hilang! Seseorang mengambilnya dari warungku tadi sore.' },
      { speaker: 'Pak Darso', text: 'Astagfirullah... resep Sambal Senja itu? Nak, sebelum subuh harus ketemu, lomba masak besok!' },
      { speaker: 'Pak Darso', text: 'Tapi... sendok kayu kesayanganku juga hilang, terselip di bawah gerobak ini. Bantu cari dulu? Nanti kubantu ingat-ingat soal pencurinya.' },
      { speaker: 'Rani', text: 'Baik, Pak. Saya cari sendoknya dulu.' },
    ];
  }
  return [
    { speaker: 'Pak Darso', text: 'Sendok kayuku terselip di bawah gerobak, Nak. Cari di sana dulu, ya.' },
    { speaker: 'Rani', text: 'Sebentar, Pak — saya periksa gerobaknya.' },
  ];
}

// Darso recognises the brass button — proof the thief wore a jacket.
export function darsoButtonLines() {
  state.flags.buttonShown = true;
  return [
    { speaker: 'Rani', text: 'Pak, saya menemukan kancing kuningan ini di gang. Milik siapa, ya?' },
    { speaker: 'Pak Darso', text: 'Kancing kuningan... itu kancing jaket tukang antar kayu! Tapi kenapa dia mengambil resep?' },
    { speaker: 'Pak Darso', text: 'Hmm, atau... bukan orangnya. Kucing oranye itu sering mencuri barang berkilau ke dapur tua.' },
    { speaker: 'Rani', text: 'Kucing oranye... ke dapur tua. Saya tahu ke mana harus pergi.' },
  ];
}

// Si Oren the cat: first a riddle in meows, then gratitude.
export function catLines() {
  const f = state.flags;
  if (f.catFed) {
    return [
      { speaker: 'Si Oren', text: 'Meong! (Kucing itu mendengkur puas dan menggesekkan kepalanya ke kaki Rani.)' },
      { speaker: 'Rani', text: 'Sama-sama, Oren. Lain kali minta saja, jangan mencuri ya?' },
    ];
  }
  return [
    { speaker: 'Si Oren', text: 'Mrrr... (Kucing oranye itu meringkuk erat di atas tumpukan kertas, matanya mengawasi Rani.)' },
    { speaker: 'Rani', text: 'Itu halaman resep nenekku, Oren. Kau menggunakannya sebagai sarang, ya? Kau pasti lapar...' },
    { speaker: 'Si Oren', text: 'Meong. (Ekornya bergerak pelan. Ia melirik ke arah meja dapur — ada klepon di sana.)' },
  ];
}

// Rani talking to herself: the look lines and small asides.
export function raniLine(text) {
  return [{ speaker: 'Rani', text }];
}
