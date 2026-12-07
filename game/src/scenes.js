// Warung Senja — scene definitions.
// One job: what each place contains. A hotspot is a named, visible thing Rani
// can walk to and act on: its screen box, where Rani stands to use it, the
// verb the cursor shows, and the look line she says about it. What happens
// when Rani uses one lives in puzzles.js, never here.

import { state } from './state.js';

// Hotspot shape: { id, label, verb, x, y, w, h, standX, look }
// x,y,w,h is the click box; standX is where Rani walks to before acting.

export const SCENES = {
  stall: {
    name: 'Warung Senja',
    sub: 'Pasar malam — gerobak sate Pak Darso',
    hotspots: [
      {
        id: 'darso', label: 'Pak Darso', verb: 'Bicara', x: 640, y: 300, w: 110, h: 130,
        standX: 590,
        look: 'Pak Darso, juragan sate paling ramah di pasar ini. Kumisnya saja sudah hafal semua pelanggan.',
      },
      {
        id: 'gerobak', label: 'Gerobak Sate', verb: 'Periksa', x: 500, y: 330, w: 150, h: 100,
        standX: 500,
        look: 'Gerobak kayu Pak Darso: arang masih membara, sate menari di atasnya. Di bawah gerobak ada yang terselip.',
      },
      {
        id: 'wajan', label: 'Wajan Sambal', verb: 'Periksa', x: 330, y: 340, w: 110, h: 80,
        standX: 380,
        look: 'Wajan sambal Senja — resep warisan nenek. Tanpa halaman resep yang hilang, sambal ini takkan pernah sama.',
      },
      {
        id: 'lampion', label: 'Lampion', verb: 'Lihat', x: 180, y: 90, w: 130, h: 90,
        standX: 240,
        look: 'Lampion kertas merah-kuning bergoyang pelan. Cahayanya yang membuat pasar ini terasa seperti senja selamanya.',
      },
      {
        id: 'menu', label: 'Papan Menu', verb: 'Baca', x: 790, y: 150, w: 110, h: 120,
        standX: 800,
        look: '“SATE AYAM 10RB — SAMBAL SENJA (HABIS) — TEH MELATI 5RB”. Tulisan “HABIS” itu baru ditambahkan tadi pagi.',
      },
    ],
    exits: [
      { id: 'toAlley', label: 'Ke Gang', x: 908, y: 380, w: 52, h: 90, to: 'alley' },
    ],
  },

  alley: {
    name: 'Gang Belakang',
    sub: 'Gang gelap di belakang pasar',
    hotspots: [
      {
        id: 'sudut', label: 'Sudut Gelap', verb: 'Terangi', x: 120, y: 300, w: 140, h: 130,
        standX: 220,
        look: 'Sudut gang ini gelap pekat. Ada sesuatu yang berkilau samar di sana — tapi mataku tak sanggup melihatnya.',
      },
      {
        id: 'peti', label: 'Peti Kayu', verb: 'Buka', x: 380, y: 350, w: 120, h: 80,
        standX: 440,
        look: 'Peti kayu tua, tutupnya setengah terbuka. Bau kapur barus dan kayu lapuk.',
      },
      {
        id: 'pintu', label: 'Pintu Dapur Tua', verb: 'Buka', x: 640, y: 250, w: 110, h: 180,
        standX: 660,
        look: 'Pintu dapur tua warung yang sudah lama tak dipakai. Gemboknya berkarat — tapi kuncinya mungkin masih ada di sekitar sini.',
      },
      {
        id: 'genangan', label: 'Genangan Air', verb: 'Lihat', x: 760, y: 410, w: 140, h: 40,
        standX: 800,
        look: 'Genangan air memantulkan lampion pasar. Ada jejak kaki kecil berlari ke arah pintu dapur.',
      },
      {
        id: 'poster', label: 'Poster Lomba Masak', verb: 'Baca', x: 520, y: 130, w: 90, h: 120,
        standX: 560,
        look: '“LOMBA MASAK PASAR SENJA — Besok subuh! Hadiah: Piala Emas + 500rb.” Nenek pasti bangga kalau aku menang.',
      },
    ],
    exits: [
      { id: 'toStall', label: 'Ke Pasar', x: 0, y: 380, w: 52, h: 90, to: 'stall' },
    ],
  },

  kitchen: {
    name: 'Dapur Tua',
    sub: 'Dapur yang sudah lama tak dipakai',
    hotspots: [
      {
        id: 'kucing', label: 'Si Oren', verb: 'Bicara', x: 600, y: 330, w: 120, h: 100,
        standX: 560,
        look: 'Seekor kucing oranye meringkuk di atas tumpukan kertas. Di bawahnya — itu... halaman resep nenek?!',
      },
      {
        id: 'meja', label: 'Meja Dapur', verb: 'Periksa', x: 300, y: 330, w: 170, h: 100,
        standX: 380,
        look: 'Meja dapur berdebu. Ada sebungkus klepon yang masih segar — entah siapa yang menaruhnya di sini.',
      },
      {
        id: 'tungku', label: 'Tungku Tua', verb: 'Periksa', x: 110, y: 330, w: 110, h: 100,
        standX: 180,
        look: 'Tungku tanah liat yang sudah dingin bertahun-tahun. Nenek dulu memasak sambal Senja di tungku seperti ini.',
      },
      {
        id: 'rak', label: 'Rak Bumbu', verb: 'Periksa', x: 780, y: 180, w: 130, h: 130,
        standX: 800,
        look: 'Rak bumbu: cabai kering, kunyit, lengkuas, dan daun jeruk. Semua masih tersusun rapi, seperti menunggu seseorang kembali.',
      },
      {
        id: 'jendela', label: 'Jendela Kecil', verb: 'Lihat', x: 420, y: 120, w: 110, h: 110,
        standX: 470,
        look: 'Dari jendela kecil ini terlihat lampu-lampu pasar. Fajar masih beberapa jam lagi — masih ada waktu.',
      },
    ],
    exits: [
      { id: 'toAlley', label: 'Ke Gang', x: 0, y: 380, w: 52, h: 90, to: 'alley' },
    ],
  },
};

export function currentScene() {
  return SCENES[state.scene];
}

// Find the hotspot (or exit) whose box contains the point, scene first.
export function hotspotAt(sceneName, px, py) {
  const scene = SCENES[sceneName];
  for (const hs of scene.hotspots) {
    if (px >= hs.x && px <= hs.x + hs.w && py >= hs.y && py <= hs.y + hs.h) return { kind: 'hotspot', ...hs };
  }
  for (const ex of scene.exits) {
    if (px >= ex.x && px <= ex.x + ex.w && py >= ex.y && py <= ex.y + ex.h) return { kind: 'exit', ...ex };
  }
  return null;
}
