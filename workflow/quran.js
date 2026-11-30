// Alfred Script Filter for Quran.com. Run with: osascript -l JavaScript quran.js "<query>"
// Accepts: "7:172", "7:172-173", "7 172", "7", "baqarah 255", "baqarah 1-5", or free text (search).
const SURAHS = [["Al-Fatihah", "The Opener", 7], ["Al-Baqarah", "The Cow", 286], ["Ali 'Imran", "Family of Imran", 200], ["An-Nisa", "The Women", 176], ["Al-Ma'idah", "The Table Spread", 120], ["Al-An'am", "The Cattle", 165], ["Al-A'raf", "The Heights", 206], ["Al-Anfal", "The Spoils of War", 75], ["At-Tawbah", "The Repentance", 129], ["Yunus", "Jonah", 109], ["Hud", "Hud", 123], ["Yusuf", "Joseph", 111], ["Ar-Ra'd", "The Thunder", 43], ["Ibrahim", "Abraham", 52], ["Al-Hijr", "The Rocky Tract", 99], ["An-Nahl", "The Bee", 128], ["Al-Isra", "The Night Journey", 111], ["Al-Kahf", "The Cave", 110], ["Maryam", "Mary", 98], ["Taha", "Ta-Ha", 135], ["Al-Anbya", "The Prophets", 112], ["Al-Hajj", "The Pilgrimage", 78], ["Al-Mu'minun", "The Believers", 118], ["An-Nur", "The Light", 64], ["Al-Furqan", "The Criterion", 77], ["Ash-Shu'ara", "The Poets", 227], ["An-Naml", "The Ant", 93], ["Al-Qasas", "The Stories", 88], ["Al-'Ankabut", "The Spider", 69], ["Ar-Rum", "The Romans", 60], ["Luqman", "Luqman", 34], ["As-Sajdah", "The Prostration", 30], ["Al-Ahzab", "The Combined Forces", 73], ["Saba", "Sheba", 54], ["Fatir", "Originator", 45], ["Ya-Sin", "Ya Sin", 83], ["As-Saffat", "Those who set the Ranks", 182], ["Sad", "The Letter \"Saad\"", 88], ["Az-Zumar", "The Troops", 75], ["Ghafir", "The Forgiver", 85], ["Fussilat", "Explained in Detail", 54], ["Ash-Shuraa", "The Consultation", 53], ["Az-Zukhruf", "The Ornaments of Gold", 89], ["Ad-Dukhan", "The Smoke", 59], ["Al-Jathiyah", "The Crouching", 37], ["Al-Ahqaf", "The Wind-Curved Sandhills", 35], ["Muhammad", "Muhammad", 38], ["Al-Fath", "The Victory", 29], ["Al-Hujurat", "The Rooms", 18], ["Qaf", "The Letter \"Qaf\"", 45], ["Adh-Dhariyat", "The Winnowing Winds", 60], ["At-Tur", "The Mount", 49], ["An-Najm", "The Star", 62], ["Al-Qamar", "The Moon", 55], ["Ar-Rahman", "The Beneficent", 78], ["Al-Waqi'ah", "The Inevitable", 96], ["Al-Hadid", "The Iron", 29], ["Al-Mujadila", "The Pleading Woman", 22], ["Al-Hashr", "The Exile", 24], ["Al-Mumtahanah", "She that is to be examined", 13], ["As-Saf", "The Ranks", 14], ["Al-Jumu'ah", "The Congregation, Friday", 11], ["Al-Munafiqun", "The Hypocrites", 11], ["At-Taghabun", "The Mutual Disillusion", 18], ["At-Talaq", "The Divorce", 12], ["At-Tahrim", "The Prohibition", 12], ["Al-Mulk", "The Sovereignty", 30], ["Al-Qalam", "The Pen", 52], ["Al-Haqqah", "The Reality", 52], ["Al-Ma'arij", "The Ascending Stairways", 44], ["Nuh", "Noah", 28], ["Al-Jinn", "The Jinn", 28], ["Al-Muzzammil", "The Enshrouded One", 20], ["Al-Muddaththir", "The Cloaked One", 56], ["Al-Qiyamah", "The Resurrection", 40], ["Al-Insan", "The Man", 31], ["Al-Mursalat", "The Emissaries", 50], ["An-Naba", "The Tidings", 40], ["An-Nazi'at", "Those who drag forth", 46], ["'Abasa", "He Frowned", 42], ["At-Takwir", "The Overthrowing", 29], ["Al-Infitar", "The Cleaving", 19], ["Al-Mutaffifin", "The Defrauding", 36], ["Al-Inshiqaq", "The Sundering", 25], ["Al-Buruj", "The Mansions of the Stars", 22], ["At-Tariq", "The Nightcommer", 17], ["Al-A'la", "The Most High", 19], ["Al-Ghashiyah", "The Overwhelming", 26], ["Al-Fajr", "The Dawn", 30], ["Al-Balad", "The City", 20], ["Ash-Shams", "The Sun", 15], ["Al-Layl", "The Night", 21], ["Ad-Duhaa", "The Morning Hours", 11], ["Ash-Sharh", "The Relief", 8], ["At-Tin", "The Fig", 8], ["Al-'Alaq", "The Clot", 19], ["Al-Qadr", "The Power", 5], ["Al-Bayyinah", "The Clear Proof", 8], ["Az-Zalzalah", "The Earthquake", 8], ["Al-'Adiyat", "The Courser", 11], ["Al-Qari'ah", "The Calamity", 11], ["At-Takathur", "The Rivalry in world increase", 8], ["Al-'Asr", "The Declining Day", 3], ["Al-Humazah", "The Traducer", 9], ["Al-Fil", "The Elephant", 5], ["Quraysh", "Quraysh", 4], ["Al-Ma'un", "The Small kindnesses", 7], ["Al-Kawthar", "The Abundance", 3], ["Al-Kafirun", "The Disbelievers", 6], ["An-Nasr", "The Divine Support", 3], ["Al-Masad", "The Palm Fiber", 5], ["Al-Ikhlas", "The Sincerity", 4], ["Al-Falaq", "The Daybreak", 5], ["An-Nas", "Mankind", 6]];

function norm(s) {
  return s.toLowerCase().replace(/[^a-z0-9]/g, "").replace(/^(al|an|ar|as|at|ash|az|ad|adh)(?=[a-z]{3})/, "");
}

function findSurah(name) {
  const q = norm(name);
  if (q.length < 3) return 0;
  for (let i = 0; i < SURAHS.length; i++) if (norm(SURAHS[i][0]) === q) return i + 1;
  for (let i = 0; i < SURAHS.length; i++) if (norm(SURAHS[i][0]).startsWith(q)) return i + 1;
  for (let i = 0; i < SURAHS.length; i++) if (norm(SURAHS[i][1]) === q || norm(SURAHS[i][1]).startsWith(q)) return i + 1;
  return 0;
}

function item(title, subtitle, url, valid) {
  return { title, subtitle, arg: url, valid: valid !== false, quicklookurl: url, text: { copy: url } };
}

function run(argv) {
  const raw = (argv[0] || "").trim();
  const items = [];
  if (!raw) {
    items.push(item("Open Quran.com", "Type 7:172, 7:172-173, a surah number, a surah name, or search text", "https://quran.com"));
    return JSON.stringify({ items });
  }

  // <surah>[: or space]<from>[-<to>]   where surah is a number or a name
  const m = raw.match(/^(.+?)\s*(?:[:.\s]\s*(\d+)\s*(?:[-–—]\s*(\d+))?)?$/);
  let surah = 0, from = 0, to = 0;
  if (m) {
    surah = /^\d+$/.test(m[1]) ? parseInt(m[1], 10) : findSurah(m[1]);
    from = m[2] ? parseInt(m[2], 10) : 0;
    to = m[3] ? parseInt(m[3], 10) : 0;
  }

  if (surah >= 1 && surah <= 114) {
    const [name, meaning, count] = SURAHS[surah - 1];
    const label = `${surah}. ${name} (${meaning})`;
    if (!from) {
      items.push(item(`Surah ${label}`, `${count} verses · Open on Quran.com`, `https://quran.com/${surah}`));
    } else if (from > count) {
      items.push(item(`${name} has only ${count} verses`, `Verse ${from} doesn't exist in Surah ${label}`, "", false));
    } else {
      if (to && to < from) [from, to] = [to, from];
      if (to > count) to = count;
      const range = to && to !== from ? `${from}-${to}` : `${from}`;
      items.push(item(`${surah}:${range} · ${name}`, `${meaning} · Open on Quran.com`, `https://quran.com/${surah}/${range}`));
    }
  } else if (/^\d+(\s*[:.\s]\s*\d+.*)?$/.test(raw)) {
    items.push(item("There are 114 surahs", "Try a surah between 1 and 114", "", false));
  }

  items.push(item(`Search Quran.com for "${raw}"`, "Search translations and Arabic text", `https://quran.com/search?q=${encodeURIComponent(raw)}`));
  return JSON.stringify({ items });
}
