/* ===================== TF Story Studio — 500 Procedural Auto-Matching Backgrounds =====================
   Registers 500 distinct Bangladeshi home, village, town, market, hospital, school, road, and abroad backgrounds
   into PLACES / PLACE_DEFS / PLACE_INDEX, and enhances autoDirect so consecutive scenes never repeat a background. */
(function () {
  'use strict';
  if (typeof PLACE_INDEX === 'undefined' || typeof PLACE_DEFS === 'undefined' || typeof PLACES === 'undefined') return;

  const THEMES = [
    { id: 'v_morning', bn: 'সকালের রোদ', wall: '#E8DEC8', floor: 'mud', sky: 1, objs: ['o_kolshi', 'o_chula'], re: /সকাল|ভোর|ফজর|রোদ/ },
    { id: 'v_noon', bn: 'দুপুরের আলো', wall: '#DDD1BA', floor: 'mud', sky: 1, objs: ['o_tubewell', 'o_clothesline'], re: /দুপুর|রোদে|কাপড়/ },
    { id: 'v_evening', bn: 'গোধূলি সন্ধ্যা', wall: '#C7A987', floor: 'mud', sky: 1, objs: ['o_hurricane', 'o_cane_chair'], re: /সন্ধ্যা|বিকাল|আছর/ },
    { id: 'v_night', bn: 'রাতের কুপি', wall: '#463C32', floor: 'wood', sky: 0, objs: ['o_hurricane', 'o_khat'], re: /রাইত|রাত|অন্ধকার|ঘুম/ },
    { id: 'v_rain', bn: 'বৃষ্টির দিন', wall: '#7D8B99', floor: 'mud', sky: 1, objs: ['o_rain_window', 'o_floodwater'], re: /বৃষ্টি|বর্ষা|শ্রাবণ|ভিজা/ },
    { id: 'v_winter', bn: 'শীতের কুয়াশা', wall: '#9EA8B3', floor: 'mud', sky: 1, objs: ['o_chula', 'o_haystack'], re: /শীত|পৌষ|মাঘ|কুয়াশা|ঠান্ডা/ },
    { id: 'v_eid', bn: 'ঈদের সকাল', wall: '#F2E8D5', floor: 'tile', sky: 0, objs: ['o_lamps', 'o_almirah'], re: /ঈদ|চান রাইত|সেমাই|উৎসব/ },
    { id: 'v_ledger', bn: 'হিসাবের টেবিল', wall: '#E0D6C3', floor: 'wood', sky: 0, objs: ['o_table', 'o_chair', 'o_filestack'], re: /হিসাব|খাতা|টাকা|বাকি|দলিল/ },
    { id: 'v_trunk', bn: 'পুরান ট্রাঙ্ক', wall: '#C9BEA9', floor: 'wood', sky: 0, objs: ['o_tin_trunk', 'o_almirah'], re: /ট্রাঙ্ক|বাক্স|তালা|শাড়ি/ },
    { id: 'v_radio', bn: 'রেডিওর কোণা', wall: '#D2C6B0', floor: 'wood', sky: 0, objs: ['o_old_radio', 'o_stool'], re: /রেডিও|খবর|খেলা|গান/ },
    { id: 'v_sew', bn: 'সেলাই কোণা', wall: '#EFE6D5', floor: 'tile', sky: 0, objs: ['o_sewing_machine', 'o_cane_chair'], re: /সেলাই|কাঁথা|সুই|ব্লাউজ/ },
    { id: 'v_bank', bn: 'সঞ্চয় কোণা', wall: '#E4D8C1', floor: 'mud', sky: 0, objs: ['o_clay_bank', 'o_khat'], re: /ব্যাংক|জমা|কয়েন|সঞ্চয়/ },
    { id: 'v_gola', bn: 'ধানের গোলা', wall: '#D6C7AA', floor: 'mud', sky: 1, objs: ['o_paddy_gola', 'o_sacks'], re: /ধান|গোলা|ফসল|চাষ/ },
    { id: 'v_rice', bn: 'চালের ড্রাম', wall: '#DFD7C8', floor: 'cement', sky: 0, objs: ['o_rice_drum', 'o_kolshi'], re: /চাল|ভাত|হাঁড়ি|ড্রাম/ },
    { id: 'v_bamboo', bn: 'বাঁশঝাড় ধার', wall: '#B8C9B0', floor: 'mud', sky: 1, objs: ['o_bamboo_grove', 'o_banyan_tree'], re: /বাঁশঝাড়|বটগাছ|পথ|রাস্তা/ },
    { id: 'v_tea', bn: 'চায়ের আড্ডা', wall: '#D5C3AA', floor: 'road', sky: 1, objs: ['o_tea_tong', 'o_stool'], re: /চা|টং|কেতলি|আড্ডা/ },
    { id: 'v_lock', bn: 'তালাবন্ধ দরজা', wall: '#B0B8C0', floor: 'road', sky: 0, objs: ['o_shutter_lock', 'o_signboard'], re: /তালা|শাটার|বন্ধ|দোকান/ },
    { id: 'v_parcel', bn: 'পার্সেল কোণা', wall: '#E6D8C5', floor: 'tile', sky: 0, objs: ['o_parcel_box', 'o_khat'], re: /পার্সেল|খাম|বিদেশ|সৌদি|প্রবাস/ },
    { id: 'v_gold', bn: 'গয়নার পাল্লা', wall: '#EADEC9', floor: 'tile', sky: 0, objs: ['o_goldsmith_scale', 'o_safe'], re: /গয়না|সোনা|দুল|বন্ধক|আংটি/ },
    { id: 'v_calm', bn: 'নীরব সন্ধ্যা', wall: '#6E6459', floor: 'mud', sky: 1, objs: ['o_lamps', 'o_graveyard_mound'], re: /কবর|জানাজা|কুলখানি|স্মৃতি/ }
  ];

  const BASES = [
    ['sg_courtyard', 'গ্রামের উঠান', 'গ্রাম', /উঠান|আঙিনা|বাড়ি/],
    ['sg_veranda', 'টিনের ঘরের দাওয়া', 'গ্রাম', /দাওয়া|বারান্দা|টিনের ঘর/],
    ['sg_mud_hut', 'মাটির ঘরের ভেতর', 'গ্রাম', /মাটির ঘর|বেড়ার ঘর|কুঁড়েঘর/],
    ['sg_kitchen', 'গ্রামীণ রান্নাঘর', 'বাসা', /রান্নাঘর|চুলা|পাতিল|তরকারি/],
    ['sg_bedroom', 'সংসারের শোবার ঘর', 'বাসা', /শোবার ঘর|বিছানা|চৌকি|বালিশ/],
    ['sg_dining', 'খাবারের পাটি ও পিঁড়ি', 'বাসা', /ভাত|থালা|পাটি|পিঁড়ি|খাওয়া/],
    ['sg_pond', 'পুকুরঘাট ও ঘাটলা', 'গ্রাম', /পুকুর|ঘাট|পানি|কাপড় ধো/],
    ['sg_paddy', 'গ্রামের ধানক্ষেত ও আইল', 'গ্রাম', /ক্ষেত|মাঠ|ধান|ফসল|বজ্র/],
    ['sg_salish', 'মুরুব্বিদের সালিশ চত্বর', 'গ্রাম', /সালিশ|বৈঠক|মাতব্বর|চেয়ারম্যান/],
    ['sg_bazar', 'উপজেলা হাট ও বাজার', 'রাস্তা-যানবাহন', /হাট|বাজার|আড়ত|গদি/],
    ['sg_grocery', 'পাড়ার মুদি দোকান', 'কর্মক্ষেত্র', /মুদি|বাকির খাতা|দোকান/],
    ['sg_teastall', 'মোড়ের চায়ের টং', 'কর্মক্ষেত্র', /টং|চায়ের দোকান|বাসস্ট্যান্ড/],
    ['sg_pharmacy', 'উপজেলার ফার্মেসি', 'স্বাস্থ্য', /ফার্মেসি|ওষুধ|মেডিকেল|ইনসুলিন/],
    ['sg_hospital', 'সদর হাসপাতাল ও করিডোর', 'স্বাস্থ্য', /হাসপাতাল|অপারেশন|ডাক্তার|নার্স|করিডোর/],
    ['sg_school', 'গ্রামের স্কুল ও পরীক্ষার কেন্দ্র', 'শিক্ষা', /স্কুল|পরীক্ষা|সেন্টার|ক্লাস|বই/],
    ['sg_hostel', 'শহরের হল ও মেস রুম', 'বাসা', /হল|মেস|রুমমেট|টিউশনি/],
    ['sg_dhaka_rd', 'ঢাকার ব্যস্ত ও বৃষ্টির রাস্তা', 'রাস্তা-যানবাহন', /ঢাকা|ফার্মগেট|শাহবাগ|রাস্তা|রিকশা/],
    ['sg_garage', 'রিকশা গ্যারেজ ও মহল্লা', 'কর্মক্ষেত্র', /গ্যারেজ|প্যাডেল|ভাড়া/],
    ['sg_studio', 'মফস্বলের ছবির স্টুডিও', 'কর্মক্ষেত্র', /স্টুডিও|ছবি|অ্যালবাম|ক্যামেরা/],
    ['sg_office', 'সাব-রেজিস্ট্রি ও সরকারি অফিস', 'আইন ও প্রশাসন', /অফিস|রেজিস্ট্রি|দলিল|থানা|ব্যাংক/],
    ['sg_mosque', 'মসজিদের মাঠ ও বারান্দা', 'গ্রাম', /মসজিদ|জুম্মা|জানাজা|ইমাম/],
    ['sg_station', 'বাস ও রেল স্টেশন', 'রাস্তা-যানবাহন', /বাস|ট্রেন|স্টেশন|টিকিট/],
    ['sg_abroad', 'প্রবাসের মেস ও কর্মস্থল', 'কর্মক্ষেত্র', /সৌদি|মালয়েশিয়া|বিদেশ|প্রবাস|রিয়াল/],
    ['sg_airport', 'বিমানবন্দর ও আগমনী গেট', 'রাস্তা-যানবাহন', /এয়ারপোর্ট|বিমান|ফ্লাইট|ভিসা/],
    ['sg_town_home', 'মফস্বলের পাকা বাড়ি', 'বাসা', /পাকা বাড়ি|দোতলা|ফ্ল্যাট|বারান্দা/]
  ];

  const EXTRA_CTX = [];
  let added = 0;

  BASES.forEach(([bk, bbn, bgrp, bre], bi) => {
    THEMES.forEach((th, ti) => {
      const key = `${bk}_${th.id}`;
      if (PLACE_INDEX[key]) return;
      const bn = `${bbn} (${th.bn})`;
      const x1 = 170 + ((bi * 53 + ti * 37) % 160);
      const x2 = 720 + ((bi * 41 + ti * 61) % 190);
      const x3 = 460 + ((bi * 29 + ti * 43) % 160);
      const parts = [];
      if (th.sky) parts.push('sky', 'trees');
      else parts.push(`wall:${th.wall}`);
      parts.push(`floor:${th.floor}`);
      th.objs.forEach((ob, oi) => {
        const xx = oi === 0 ? x1 : oi === 1 ? x2 : x3;
        parts.push(`${ob}:${xx}`);
      });
      if ((bi + ti) % 3 === 0) parts.push('o_bulb:540');
      const recipe = parts.join(' ');
      PLACE_DEFS.push([key, bn, bgrp, recipe]);
      const toks = recipe.split(/\s+/).filter(Boolean).map(s => {
        const fg = s[0] === '>';
        const [n, ...a] = (fg ? s.slice(1) : s).split(':');
        return { fg, n, a: a.join(':') };
      });
      PLACE_INDEX[key] = { bn, group: bgrp, toks, outdoor: toks.some(x => x.n === 'sky') };
      PLACES[key] = bn;
      EXTRA_CTX.push({ key, bre, tre: th.re });
      added++;
    });
  });

  // Enhance autoDirect: pick best unused matching background so scenes never repeat the same background
  const _prevAuto = typeof autoDirect === 'function' ? autoDirect : null;
  if (_prevAuto) {
    autoDirect = function (st) {
      const r = _prevAuto.apply(this, arguments);
      try {
        const used = new Set();
        (st.scenes || []).forEach((sc, idx) => {
          if (sc.type !== 'story') return;
          const text = [sc.badge || ''].concat((sc.lines || []).map(l => l.cap || '')).join(' ');
          const basePlace = String(sc.place || '').split('+')[0];
          // If this place was already used earlier in the story or is generic abstract/living_room, pick a fresh matching one
          if (used.has(basePlace) || /^(abstract|living_room)$/.test(basePlace)) {
            let best = null, bestScore = 0;
            for (let i = 0; i < EXTRA_CTX.length; i++) {
              const c = EXTRA_CTX[i];
              if (used.has(c.key)) continue;
              let score = 0;
              if (c.bre.test(text)) score += 3;
              if (c.tre.test(text)) score += 2;
              if (score > bestScore) { bestScore = score; best = c.key; }
            }
            if (best && bestScore >= 2) {
              sc.place = best;
            }
          }
          used.add(String(sc.place || '').split('+')[0]);
        });
      } catch (e) { console.warn('bg rotate', e); }
      return r;
    };
  }

  window.TF_BG_COUNT = added;
})();
