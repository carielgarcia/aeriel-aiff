/* EXCUSE ME — harm reduction & pocket gear: gum, sunnies, earplugs, solo Rosa, Reduciendo Daño & drug testing v2. */
'use strict';
/* ---- consolidated from story_v16.js ---- */
(function () {
  const EM = window.EM;
  const T = EM.T, L = EM.logic, U = EM.ui, Z = EM.zones;
  const D = EM.DIALOGUES, S = EM.scripts, story = EM.story;
  const t = function (en, es, pt) { return T(en, es, pt); };
  const K = function (tone, tx, o) { return Object.assign({ tone: tone, t: tx }, o || {}); };
  const NF = EM.NF;

  const inv = function (s) { s.inv = s.inv || { gum: 0, sunglasses: 0, earplugs: 0, acc: {} }; s.inv.acc = s.inv.acc || {}; return s.inv; };
  const worn = function (s) { s.worn = s.worn || { sunglasses: false, earplugs: false, acc: {} }; s.worn.acc = s.worn.acc || {}; return s.worn; };
  const NAMES = {
    gum: t('GUM', 'CHICLE', 'CHICLETE'), sunglasses: t('SUNGLASSES', 'LENTES DE SOL', 'ÓCULOS ESCUROS'), earplugs: t('EARPLUGS', 'TAPONES PARA LOS OÍDOS', 'PROTETORES DE OUVIDO'),
    necklace: t('NECKLACE', 'COLLAR', 'COLAR'), rings: t('RINGS', 'ANILLOS', 'ANÉIS'), chain: t('CHAIN', 'CADENA', 'CORRENTE'), bracelet: t('BRACELET', 'PULSERA', 'PULSEIRA'), earrings: t('EARRINGS', 'ARETES', 'BRINCOS')
  };
  const ACC = {
    necklace: t('kissing luck', 'suerte en los besos', 'sorte nos beijos'), rings: t('a little FUN', 'un poco de DIVERSIÓN', 'um pouco de DIVERSÃO'),
    chain: t('a little SOCIAL', 'un poco de SOCIAL', 'um pouco de SOCIAL'), bracelet: t('a little HEALTH', 'un poco de SALUD', 'um pouco de SAÚDE'), earrings: t('calms WEIRDNESS', 'calma la RAREZA', 'acalma a ESTRANHEZA')
  };
  EM.FXNAME.gum = t('CHEWING', 'MASCANDO', 'MASCANDO');
  const wornAccCount = function (s) { const w = worn(s).acc; return Object.keys(w).filter(function (k) { return w[k]; }).length; };
  const sun = function (s) { return !!(s && worn(s).sunglasses); };
  const plugs = function (s) { return !!(s && worn(s).earplugs); };

  /* ============================================================ GUM */
  EM.giveGum = function (from) {
    const s = EM.state, i = inv(s); if (i.gum >= 5) return false;
    i.gum++;
    U.toast({ icon: 'spark', kind: 'good', ms: 4200, text: from ? t(`${from} offers you a stick of gum. (ITEMS: I)`, `${from} te ofrece un chicle. (OBJETOS: I)`, `${from} te oferece um chiclete. (ITENS: I)`) : t(`You pocket a stick of gum. (ITEMS: I)`, `Te guardas un chicle. (OBJETOS: I)`, `Você guarda um chiclete. (ITENS: I)`) });
    return true;
  };
  S.chew = function () {
    const s = EM.state, i = inv(s); if (i.gum <= 0 || s.fx.gum) return;
    i.gum--; s.fx.gum = 30;
    const drugged = !!(s.fx.mdma || s.fx.meth || s.fx.coke || s.fx.ket);
    U.toast({ icon: 'spark', kind: 'good', ms: 5200, text: drugged
      ? t(`Mint. Your jaw finds something useful to do. ${s.fx.coke ? 'The coke makes it twice as good.' : 'The room gets friendlier.'}`, `Menta. Tu mandíbula encuentra algo útil que hacer. ${s.fx.coke ? 'Con la coca es el doble de bueno.' : 'El cuarto se vuelve más amable.'}`, `Menta. Sua mandíbula encontra algo útil pra fazer. ${s.fx.coke ? 'Com a coca fica duas vezes melhor.' : 'A sala fica mais amigável.'}`)
      : t(`Mint. Fresh breath, brave mouth.`, `Menta. Aliento fresco, boca valiente.`, `Menta. Hálito fresco, boca corajosa.`) });
  };

  /* ============================================================ WORN THINGS */
  function applyEars() { if (EM.audio) { EM.audio.vol = plugs(EM.state) ? 0.5 : 1; if (EM.audio.ctx) EM.audio.applyMute(); } }
  function toggle(kind) {
    const s = EM.state, w = worn(s);
    if (kind === 'sunglasses') {
      w.sunglasses = !w.sunglasses;
      U.toast({ icon: 'eyes', kind: 'info', ms: 5200, text: w.sunglasses
        ? t(`Sunglasses on. You feel like somebody. You can only see a small circle around you.`, `Lentes puestos. Te sientes alguien. Solo ves un círculo pequeño a tu alrededor.`, `Óculos no rosto. Você se sente alguém. Só enxerga um pequeno círculo à sua volta.`)
        : t(`Sunglasses off. The room is large again.`, `Sin lentes. El cuarto vuelve a ser grande.`, `Sem óculos. A sala volta a ser grande.`) });
    } else if (kind === 'earplugs') {
      w.earplugs = !w.earplugs; applyEars();
      U.toast({ icon: 'cross', kind: 'info', ms: 5200, text: w.earplugs
        ? t(`Earplugs in. The bass is a hug now. Conversations will be hard.`, `Tapones puestos. El bajo es un abrazo ahora. Las conversaciones serán difíciles.`, `Protetores no ouvido. O grave agora é um abraço. Conversas vão ficar difíceis.`)
        : t(`Earplugs out. Everything is loud and wonderful.`, `Sin tapones. Todo es fuerte y maravilloso.`, `Sem protetores. Tudo é alto e maravilhoso.`) });
    } else if (ACC[kind]) {
      w.acc[kind] = !w.acc[kind];
      if (w.acc[kind] && wornAccCount(s) > 1 && !s.flags.acc_warn) {
        s.flags.acc_warn = true;
        U.toast({ icon: 'spark', kind: 'good', ms: 5000, text: t(`All of it, at once. Nobody here is grading. Wear what you like.`, `Todo junto. Aquí nadie califica. Usa lo que quieras.`, `Tudo junto. Aqui ninguém dá nota. Use o que quiser.`) });
      }
    }
    if (U.hud) U.hud();
  }

  /* rows in the ITEMS menu */
  EM.menuItems = EM.menuItems || [];
  EM.menuItems.push(function (box, s) {
    const i = inv(s), w = worn(s);
    const row = function (label, btn, run, disabled) {
      const r = U.el('div', 'stashrow');
      r.appendChild(U.el('span', 'stl', label));
      const b = U.el('button', '', btn); b.type = 'button'; b.disabled = !!disabled;
      b.addEventListener('click', function () { run(); U.renderMenu(); });
      r.appendChild(b); box.appendChild(r);
    };
    const tr = EM.tr;
    if (i.gum > 0) row(tr(NAMES.gum) + ' ×' + i.gum + (s.fx.gum ? ' — ' + tr(EM.FXNAME.gum) + ' (' + Math.ceil(s.fx.gum) + ' min)' : ''), tr(t('CHEW', 'MASCAR', 'MASCAR')), S.chew, !!s.fx.gum);
    if (i.sunglasses > 0) row(tr(NAMES.sunglasses) + (w.sunglasses ? ' — ' + tr(t('ON', 'PUESTOS', 'NO ROSTO')) : ''), tr(w.sunglasses ? t('TAKE OFF', 'QUITAR', 'TIRAR') : t('PUT ON', 'PONER', 'COLOCAR')), function () { toggle('sunglasses'); });
    if (i.earplugs > 0) row(tr(NAMES.earplugs) + (w.earplugs ? ' — ' + tr(t('IN', 'PUESTOS', 'COLOCADOS')) : ''), tr(w.earplugs ? t('TAKE OUT', 'SACAR', 'TIRAR') : t('PUT IN', 'PONER', 'COLOCAR')), function () { toggle('earplugs'); });
    Object.keys(ACC).forEach(function (k) {
      if (!i.acc[k]) return;
      row(tr(NAMES[k]) + ' (' + tr(ACC[k]) + ')' + (w.acc[k] ? ' — ' + tr(t('WORN', 'PUESTO', 'USANDO')) : ''), tr(w.acc[k] ? t('TAKE OFF', 'QUITAR', 'TIRAR') : t('PUT ON', 'PONER', 'COLOCAR')), function () { toggle(k); });
    });
  });

  /* ============================================================ EFFECTS */
  /* confidence: sunglasses make the good social moments better and the bad ones smaller */
  const apply0 = L.apply;
  L.apply = function (e) {
    const s = EM.state;
    if (e && s && sun(s) && e.soc) e = Object.assign({}, e, { soc: e.soc > 0 ? e.soc * 1.25 : e.soc * 0.75 });
    return apply0.call(this, e);
  };
  /* kissing: gum, sunglasses and a necklace each help */
  /* each person you can ask reads something different in your pockets (the game never shows these numbers;
     the ask scene gives a tell instead, see EM.flirtTell) */
  const READS = {
    vera: function (s) { const n = wornAccCount(s); return n === 1 ? 0.08 : n >= 2 ? 0.12 : 0; },
    ines: function (s) { return (s.drinks >= 1 ? -0.08 : 0) + (L.req({ item: 'water' }) ? 0.06 : 0); },
    rafa: function (s) { return sun(s) ? -0.15 : 0; },
    mina: function (s) { return plugs(s) ? 0.08 : 0; },
    nox: function (s) { return plugs(s) ? -0.20 : 0; },
    ludo: function (s) { return L.dizzy() > 0 ? -0.12 : 0; }
  };
  const TELLS = {
    vera: function (s) {
      const n = wornAccCount(s);
      return n >= 2 ? t(`Her eyes travel over your jewellery. "That's a lot of opinion. I like opinions."`, `Su mirada recorre tus accesorios. «Eso es mucha opinión. Me gustan las opiniones».`, `O olhar dela passa pelos seus acessórios. «Isso é muita opinião. Eu gosto de opinião».`)
        : n === 1 ? t(`She approves of exactly one accessory. You can tell.`, `Aprueba exactamente un accesorio. Se nota.`, `Ela aprova exatamente um acessório. Dá pra perceber.`) : null;
    },
    ines: function (s) {
      return s.drinks >= 1 ? t(`She glances at your cup, then away.`, `Mira tu vaso y luego a otro lado.`, `Ela olha seu copo e depois pro lado.`)
        : L.req({ item: 'water' }) ? t(`She notices the bottle in your hand. Her shoulders drop a little.`, `Nota la botella en tu mano. Se le bajan un poco los hombros.`, `Ela repara na garrafa na sua mão. Os ombros dela relaxam um pouco.`) : null;
    },
    rafa: function (s) { return sun(s) ? t(`He looks at your sunglasses. "I can't tell if you're joking."`, `Mira tus lentes de sol. «No sé si estás bromeando».`, `Ele olha seus óculos escuros. «Não sei se você tá brincando».`) : null; },
    mina: function (s) { return plugs(s) ? t(`She spots the foam in your ears and nods once, approving.`, `Ve la espuma en tus oídos y asiente una vez, aprobando.`, `Ela vê a espuma nos seus ouvidos e assente uma vez, aprovando.`) : null; },
    nox: function (s) { return plugs(s) ? t(`"I can't tell if you hear me." A hand hovers near your ear. "Take them out?"`, `«No sé si me oyes». Una mano flota cerca de tu oído. «¿Te los quitas?»`, `«Não sei se você me ouve». Uma mão paira perto do seu ouvido. «Tira eles?»`) : null; },
    ludo: function () { return L.dizzy() > 0 ? t(`He watches you steady yourself on the rail. "Sit first?"`, `Te ve apoyarte en la baranda. «¿Te sientas primero?»`, `Ele te vê se apoiar no parapeito. «Senta primeiro?»`) : null; }
  };
  EM.flirtTell = function (id) { const s = EM.state, f = TELLS[id]; return s && f ? f(s) : null; };
  const mc0 = L.makeoutChance;
  L.makeoutChance = function (base, who) {
    const p = mc0(base, who), s = EM.state; if (!s) return p;
    let add = 0;
    if (s.fx.gum) add += 0.08;
    if (sun(s)) add += 0.08;
    if (worn(s).acc.necklace) add += 0.05;
    if (who && READS[who]) add += READS[who](s);
    return Math.max(0.12, Math.min(0.97, p + add));
  };
  /* the engine asks how often a glare turns into a scene */
  EM.hostileMul = function () { return sun(EM.state) ? 0.5 : 1; };

  const minute0 = L.minute;
  L.minute = function () {
    minute0();
    const s = EM.state; if (!s || s.ended) return;
    if (s.fx.gum && (s.fx.mdma || s.fx.meth || s.fx.coke || s.fx.ket)) L.stat('fun', s.fx.coke ? 0.3 : 0.15);
    const w = worn(s).acc;
    if (w.rings) L.stat('fun', 0.05);
    if (w.chain) L.stat('soc', 0.05);
    if (w.bracelet) L.stat('hp', 0.05);
    if (w.earrings) L.stat('weird', -0.04);
  };

  /* speakers, crowds with sunglasses */
  const speakerCache = {};
  function speakers(zid) {
    if (speakerCache[zid]) return speakerCache[zid];
    const z = Z[zid], out = []; if (!z) return (speakerCache[zid] = out);
    for (let y = 0; y < z.h; y++) for (let x = 0; x < z.w; x++) if (z.tiles[y * z.w + x] === EM.TL.SPEAKER) out.push([x + 0.5, y + 0.5]);
    return (speakerCache[zid] = out);
  }
  let earWarn = 0, sunCrowd = 0;
  const tick0 = story.tick;
  story.tick = function (dt) {
    if (tick0) tick0(dt);
    const s = EM.state, E = EM.engine; if (!s || s.ended || !E) return;
    /* dancing next to the speakers hurts, and the closer the worse */
    if (E.dancing && !plugs(s) && !(EM.noSpeakerDrain && EM.noSpeakerDrain())) {
      const list = speakers(s.zone); let d = 99;
      list.forEach(function (p) { d = Math.min(d, Math.hypot(p[0] * 16 - s.x, p[1] * 16 - s.y) / 16); });
      if (d < 8) {
        L.stat('hp', -0.25 * (1 - d / 8) * dt);
        earWarn -= dt;
        if (earWarn <= 0) { earWarn = 40; U.toast({ icon: 'cross', kind: 'bad', ms: 5600, text: t(`Your ears are ringing. The speakers are right there. Reduciendo Daño has earplugs.`, `Te zumban los oídos. Las bocinas están ahí mismo. Reduciendo Daño tiene tapones.`, `Seus ouvidos estão zumbindo. As caixas estão ali do lado. A Reduciendo Daño tem protetores de ouvido.`) }); }
      }
    }
    /* sunglasses in a crowd read as strange */
    if (sun(s) && E.moving && (E.crowdAt(s.x, s.y) > 0 || E.crowdAt(s.x + 12, s.y) > 0 || E.crowdAt(s.x - 12, s.y) > 0 || E.crowdAt(s.x, s.y + 12) > 0 || E.crowdAt(s.x, s.y - 12) > 0)) {
      L.stat('soc', -0.08 * dt * (EM.bumpMul ? EM.bumpMul() : 1));
      sunCrowd -= dt;
      if (sunCrowd <= 0) { sunCrowd = 60; U.toast({ icon: 'eyes', kind: 'info', ms: 4200, text: t(`You bump into people you cannot see coming. Sorry, sorry, sorry.`, `Chocas con gente que no ves venir. Perdón, perdón, perdón.`, `Você esbarra em gente que não vê chegar. Desculpa, desculpa, desculpa.`) }); }
    }
  };
  /* the player wears them on screen too (engine.js reads s.worn) */

  /* ============================================================ CONVERSATIONS: gum offers and earplug misfires */
  D.earplug_fail = {
    who: 'luisa', role: t('YOUR EARPLUGS', 'TUS TAPONES', 'SEUS PROTETORES'), forced: true, start: 'a', nodes: {
      a: {
        text: t(`The mouth is moving. The words are somewhere behind the foam in your ears. You catch "…the…" and a lot of enthusiasm. They are waiting for you to answer. Maybe take the earplugs out for this one?`, `La boca se mueve. Las palabras están detrás de la espuma de tus oídos. Alcanzas a oír «…el…» y mucho entusiasmo. Esperan que respondas. ¿Quizás conviene sacarte los tapones para esta?`, `A boca se mexe. As palavras estão atrás da espuma nos seus ouvidos. Você capta «…o…» e muito entusiasmo. Esperam sua resposta. Que tal tirar os protetores pra essa?`),
        choices: [
          K('care', t(`Take the earplugs out and say "sorry, say that again?"`, `Sacarte los tapones y decir «perdón, ¿me lo repites?»`, `Tirar os protetores e dizer «desculpa, repete?»`), { call: 'ep_remove', next: null, free: true }),
          K('chill', t(`Smile and nod, and move along.`, `Sonreír, asentir y seguir.`, `Sorrir, assentir e seguir andando.`), { do: { soc: -1 }, next: null, free: true, react: t(`You nod at what may have been a question. They look unsure. You both move on.`, `Asientes a lo que quizás fue una pregunta. Dudan. Ambos siguen.`, `Você assente pro que talvez fosse uma pergunta. Ficam em dúvida. Os dois seguem.`) })
        ]
      }
    }
  };
  let retry = null;
  S.ep_remove = function () {
    const s = EM.state; worn(s).earplugs = false; applyEars();
    U.toast({ icon: 'cross', kind: 'info', ms: 3500, text: t(`Earplugs out. You can hear them now.`, `Tapones fuera. Ahora los oyes.`, `Protetores fora. Agora você ouve.`) });
    if (retry) { const r = retry; retry = null; setTimeout(function () { if (!EM.state.ended && !U.D) U.startDialogue(r.id, r.opts); }, 120); }
  };
  const sd0 = U.startDialogue;
  U.startDialogue = function (id, opts) {
    const s = EM.state, def = D[id];
    if (s && opts && opts.npc && def && !def.forced && id !== 'pickpocket' && id !== 'earplug_fail' && s.stats) {
      if (plugs(s) && Math.random() < (EM.misfireP ? EM.misfireP() : 0.25)) { retry = { id: id, opts: opts }; sd0('earplug_fail', { npc: opts.npc }); return; }
      s.gumOffered = s.gumOffered || {};
      if (!s.gumOffered[opts.npc] && Math.random() < 0.10 && inv(s).gum < 5) {
        s.gumOffered[opts.npc] = true;
        const nm = EM.CAST[opts.npc] && EM.CAST[opts.npc].name ? EM.CAST[opts.npc].name.charAt(0) + EM.CAST[opts.npc].name.slice(1).toLowerCase() : null;
        EM.giveGum(nm);
      }
    }
    sd0(id, opts);
  };

  /* story_v23 adds its own accessories and reads the same helpers */
  EM.items16 = { ACC: ACC, NAMES: NAMES, inv: inv, worn: worn, count: wornAccCount, sun: sun, plugs: plugs };

  EM.objects.find = EM.objects.talk || function (ent) { U.startDialogue(ent.def.dlg, {}); };

  /* gum at the bar and outside */
  if (D.bar_menu) D.bar_menu.nodes.a.choices.splice(2, 0, K('yes', t(`A stick of gum from the bowl.`, `Un chicle del tazón.`, `Um chiclete da tigela.`), { req: function (s) { return inv(s).gum < 5; }, call: 'take_gum', free: true, next: null }));
  S.take_gum = function () { EM.giveGum(); };
  D.obj_kiosk = {
    start: 'a', nodes: {
      a: {
        text: t(`A kiosk on the pavement with a bowl of gum next to the lighters. A handwritten sign: TAKE ONE. The man inside is asleep with his eyes open.`, `Un quiosco en la banqueta con un tazón de chicles junto a los encendedores. Un cartel a mano: TOMA UNO. El señor de adentro duerme con los ojos abiertos.`, `Uma banca na calçada com uma tigela de chiclete do lado dos isqueiros. Um cartaz à mão: PEGUE UM. O homem lá dentro dorme de olhos abertos.`),
        choices: [
          K('yes', t(`Take a stick of gum.`, `Tomar un chicle.`, `Pegar um chiclete.`), { req: function (s) { return inv(s).gum < 5; }, call: 'take_gum', free: true, next: null }),
          K('chill', t(`Leave it.`, `Dejarlo.`, `Deixar.`), { free: true, next: null })
        ]
      }
    }
  };
  Z.doors.obj({ id: 'kiosk', kind: 'find', x: 9, y: 5, w: 1, h: 1, label: t('KIOSK', 'QUIOSCO', 'BANCA'), dlg: 'obj_kiosk' });

  /* ============================================================ FINDS LYING AROUND */
  const FINDS = [
    { id: 'sg_court', zone: 'courtyard', x: 20, y: 6, kind: 'sunglasses', text: t(`A pair of sunglasses on the bench, one arm folded under the other, abandoned by someone who understood the night was over.`, `Unos lentes de sol en la banca, una patilla doblada bajo la otra, abandonados por alguien que entendió que la noche había terminado.`, `Um óculos escuro no banco, uma haste dobrada sob a outra, abandonado por alguém que entendeu que a noite tinha acabado.`) },
    { id: 'sg_foyer', zone: 'foyer', x: 7, y: 7, kind: 'sunglasses', text: t(`Sunglasses on the floor by the coat check, trodden on but alive. Lost property of a good night.`, `Lentes de sol en el piso junto al guardarropa, pisados pero vivos. Objeto perdido de una buena noche.`, `Óculos escuro no chão perto da chapelaria, pisado mas vivo. Achado e perdido de uma boa noite.`) },
    { id: 'sg_attic', zone: 'attic', x: 34, y: 9, kind: 'sunglasses', text: t(`Sunglasses on a speaker cabinet. Dark, big, and very sure of themselves.`, `Lentes de sol sobre un gabinete de bocina. Oscuros, enormes y muy seguros de sí mismos.`, `Óculos escuro em cima de uma caixa de som. Escuro, enorme e muito seguro de si.`) },
    { id: 'acc_necklace', zone: 'restrooms', x: 14, y: 8, kind: 'necklace', text: t(`A thin necklace on the edge of the sink, with a tiny moon. Somebody took it off to wash their face and forgot.`, `Un collar fino en el borde del lavamanos, con una lunita. Alguien se lo quitó para lavarse la cara y se olvidó.`, `Um colar fino na beira da pia, com uma lua pequenininha. Alguém tirou pra lavar o rosto e esqueceu.`) },
    { id: 'acc_rings', zone: 'attic', x: 4, y: 15, kind: 'rings', text: t(`Three rings in a row on the floor, as if a hand had been there a second ago and left the jewellery behind.`, `Tres anillos en fila en el piso, como si una mano hubiera estado ahí hace un segundo y dejado las joyas.`, `Três anéis em fila no chão, como se uma mão tivesse estado ali um segundo atrás e deixado as joias.`) },
    { id: 'acc_chain', zone: 'main', x: 36, y: 4, kind: 'chain', text: t(`A heavy silver chain, warm, lying near the speakers. It has a lot of opinions and one clasp.`, `Una cadena de plata pesada, tibia, tirada junto a las bocinas. Tiene muchas opiniones y un solo broche.`, `Uma corrente de prata pesada, morna, jogada perto das caixas. Tem muitas opiniões e um fecho só.`) },
    { id: 'acc_bracelet', zone: 'courtyard', x: 27, y: 5, kind: 'bracelet', text: t(`A beaded bracelet on the fence, spelling a name nobody here will answer to.`, `Una pulsera de cuentas en la reja, que deletrea un nombre al que nadie aquí responde.`, `Uma pulseira de miçangas na grade, soletrando um nome a que ninguém aqui atende.`) },
    { id: 'acc_earrings', zone: 'foyer', x: 10, y: 7, kind: 'earrings', text: t(`Two earrings next to each other on the floor, a matched pair that was clearly worth being careful with.`, `Dos aretes juntos en el piso, un par igualito que claramente valía la pena cuidar.`, `Dois brincos lado a lado no chão, um par igualzinho que claramente valia a pena cuidar.`) }
  ];
  FINDS.forEach(function (f) {
    D['pick_' + f.id] = {
      start: 'a', nodes: { a: {
        text: f.text,
        choices: [
          K('yes', t(`Pick it up.`, `Recogerlo.`, `Pegar.`), { call: 'pk_' + f.id, free: true, next: null }),
          K('chill', t(`Leave it.`, `Dejarlo.`, `Deixar.`), { free: true, next: null })
        ]
      } }
    };
    S['pk_' + f.id] = function () {
      const s = EM.state, i = inv(s);
      s.flags['found_' + f.id] = true;
      if (f.kind === 'sunglasses') i.sunglasses++; else i.acc[f.kind] = 1;
      U.toast({ icon: 'star', kind: 'good', ms: 5200, text: t(`You found: ${EM.tr(NAMES[f.kind]).toLowerCase()}. (ITEMS: I)`, `Encontraste: ${EM.tr(NAMES[f.kind]).toLowerCase()}. (OBJETOS: I)`, `Você achou: ${EM.tr(NAMES[f.kind]).toLowerCase()}. (ITENS: I)`) });
    };
    Z[f.zone].obj({ id: 'find_' + f.id, kind: 'find', x: f.x, y: f.y, w: 1, h: 1, label: t('LOOK', 'MIRAR', 'MIRAR'), dlg: 'pick_' + f.id, when: NF('found_' + f.id) });
  });

  /* ============================================================ REDUCIENDO DAÑO: EARPLUGS */
  if (D.nuri) {
    D.nuri.nodes.ep = {
      text: function (s) {
        return inv(s).earplugs >= 2
          ? t(`"You've got two pairs already. That is one more than most of the room."`, `«Ya tienes dos pares. Es uno más que la mayoría del salón».`, `«Você já tem dois pares. É um a mais que a maioria da sala».`)
          : t(`Isi opens a little tin. "Foam ones. Good for the speakers, not for conversation: if you keep them in, a quarter of what people say to you will bounce off. Pop them out when somebody needs you. Dance with them, talk without them."`, `Isi abre una latita. «De espuma. Buenos para las bocinas, malos para conversar: si los dejas puestos, una cuarta parte de lo que te digan va a rebotar. Sácalos cuando alguien te necesite. Baila con ellos, habla sin ellos».`, `A Isi abre uma latinha. «De espuma. Bons pra caixa de som, ruins pra conversa: se deixar, um quarto do que falarem com você vai ricochetear. Tira quando alguém precisar de você. Dança com eles, conversa sem eles».`);
      },
      once: true, do: { soc: 1, flag: 'earplugs_known' }, call: 'give_earplugs', next: 'a'
    };
    D.nuri.nodes.a.choices.splice(2, 0, K('ask', t(`"Do you have earplugs?"`, `«¿Tienen tapones para los oídos?»`, `«Vocês têm protetor de ouvido?»`), { do: { soc: -1, hp: 5, weird: -5 }, next: 'ep', free: true }));
  }
  S.give_earplugs = function () {
    const s = EM.state, i = inv(s); if (i.earplugs >= 2) return;
    i.earplugs++;
    U.toast({ icon: 'cross', kind: 'good', ms: 5000, text: t(`Earplugs from Reduciendo Daño. (ITEMS: I)`, `Tapones de Reduciendo Daño. (OBJETOS: I)`, `Protetores de ouvido da Reduciendo Daño. (ITENS: I)`) });
  };

  /* ============================================================ ROSA: befriend her without the stall */
  const RD = D.rosa_wait;
  if (RD) {
    const a = RD.nodes.a;
    a.choices.splice(1, 0,
      K('ask', t(`"How long is your shift?"`, `«¿Cuánto dura tu turno?»`, `«Quanto tempo dura seu turno?»`), { next: 'shift' }),
      K('care', t(`Offer your water. "You must be thirsty."`, `Ofrecerle tu agua. «Debes tener sed».`, `Oferecer sua água. «Você deve estar com sede».`), { req: { item: 'water', no: 'rosa_t2' }, do: { item: { water: -1 }, care: 1, soc: 2, flag: 'rosa_t2' }, next: 'water' }),
      K('ask', t(`"Is there anything I can do to help?"`, `«¿Hay algo que pueda hacer para ayudar?»`, `«Tem algo que eu possa fazer pra ajudar?»`), { req: function (s) { return !s.flags.rosa_met; }, next: 'trust_check' })
    );
    RD.nodes.shift = { text: t(`"Since eight. Nine hours? I stopped counting at the third bucket." She wrings the mop. "Usually people ask where the toilet is."`, `«Desde las ocho. ¿Nueve horas? Dejé de contar en el tercer balde». Escurre el trapeador. «Normalmente me preguntan dónde está el baño».`, `«Desde as oito. Nove horas? Parei de contar no terceiro balde». Ela torce o esfregão. «Normalmente me perguntam onde fica o banheiro».`), once: true, do: { soc: 1, flag: 'rosa_t1' }, next: 'a' };
    RD.nodes.water = { text: t(`Rosa takes the bottle as if it were evidence, drinks half of it in one long swallow, and hands it back. "Nobody has offered me anything since six." She looks at you properly for the first time.`, `Rosa toma la botella como si fuera evidencia, se bebe la mitad de un trago largo y te la devuelve. «Nadie me ha ofrecido nada desde las seis». Te mira bien por primera vez.`, `A Rosa pega a garrafa como se fosse prova, bebe metade num gole longo e devolve. «Ninguém me oferece nada desde as seis». Ela te olha direito pela primeira vez.`), next: 'a' };
    RD.nodes.trust_check = { branch: [
      { req: function (s) { return !!(s.flags.rosa_t1 || s.flags.rosa_t2); }, to: 'trust' },
      { req: function () { return true; }, to: 'notyet' }
    ] };
    RD.nodes.notyet = { text: t(`"Maybe." She does not stop mopping. "Ask me after you've said something kind. Or brought something. I know the type who asks for a favour first."`, `«Quizás». No deja de trapear. «Pregúntame después de decir algo amable. O de traer algo. Conozco al tipo que pide primero el favor».`, `«Talvez». Ela não para de passar o esfregão. «Pergunta de novo depois de dizer algo gentil. Ou trazer algo. Conheço o tipo que pede o favor primeiro».`), next: 'a' };
    RD.nodes.trust = { text: t(`Rosa leans the mop on the sink. "Okay. You can talk to me. I have things that need legs." She nods at the staff corridor. "You didn't have to go into a stall to get here."`, `Rosa apoya el trapeador en el lavamanos. «Bueno. Puedes hablar conmigo. Tengo cosas que necesitan piernas». Señala el pasillo de staff con la cabeza. «No tuviste que entrar a una cabina para llegar aquí».`, `A Rosa encosta o esfregão na pia. «Tá bom. Você pode falar comigo. Tenho coisas que precisam de pernas». Ela aponta o corredor do staff com o queixo. «Você não precisou entrar numa cabine pra chegar até aqui».`), do: { flag: ['rosa_met', 'rosa_ok', 'rosa_friend', 'quiet_known'], soc: 3, fun: 2 }, next: null };
  }
  /* if you already know her, the stall scene skips the interrogation */
  if (D.rosa_confront) {
    D.rosa_confront.nodes.known = { text: t(`You file out of the stall and Rosa is already there, mop in hand. She counts you with her chin, then lowers the mop. "I know you. Tell me first next time. Doors closed, elbows in, nobody sick behind them. Go on."`, `Salen de la cabina y Rosa ya está ahí, con el trapeador. Te cuenta con la barbilla y baja el trapeador. «A ti te conozco. Avísame primero la próxima. Con la puerta cerrada, los codos adentro, y nadie enfermo detrás. Anda».`, `Vocês saem da cabine e a Rosa já tá lá, de esfregão na mão. Ela conta vocês com o queixo e abaixa o esfregão. «Você eu conheço. Me avisa primeiro da próxima. Porta fechada, cotovelo pra dentro, ninguém passando mal atrás. Vai».`), do: { flag: ['rosa_ally', 'quiet_known'], quest: { q4: 'done', q5: 'active' }, at: 215, soc: 2 }, next: null };
    D.rosa_confront.nodes.st = { branch: [{ req: { flag: 'rosa_friend' }, to: 'known' }, { req: function () { return true; }, to: 'a' }] };
    D.rosa_confront.start = 'st';
  }
  /* more to talk about once she trusts you */
  const RA = D.rosa_again && D.rosa_again.nodes;
  if (RA && RA.after) {
    RA.after.choices.splice(1, 0,
      K('ask', t(`"Any tips for the club?"`, `«¿Algún consejo para el club?»`, `«Alguma dica pro clube?»`), { next: 'tips' }),
      K('ask', t(`"How did you end up here?"`, `«¿Cómo llegaste aquí?»`, `«Como você veio parar aqui?»`), { next: 'story' }),
      K('ask', t(`"Is the music always this loud?"`, `«¿La música siempre suena tan fuerte?»`, `«A música é sempre tão alta?»`), { next: 'loud' })
    );
    RA.tips = { text: t(`"Things get left behind in places people sit. Sunglasses, rings, a chain once. Smoking area, the foyer, the attic, the sink in here. Wear the whole jewellery shop if you like." She taps the side of her head. "And don't wear the sunglasses in a crowd unless you like walking into people."`, `«Las cosas se quedan donde la gente se sienta. Lentes de sol, anillos, una vez una cadena. La zona de fumar, el foyer, el ático, el lavamanos de aquí. No te pongas una joyería entera: la gente mira». Se golpea la sien. «Y no uses los lentes entre la multitud, a menos que te guste chocar con gente».`, `«As coisas ficam onde as pessoas sentam. Óculos escuros, anéis, uma vez uma corrente. Área de fumantes, foyer, sótão, a pia daqui. Não coloque uma joalheria inteira: o povo olha». Ela bate na lateral da cabeça. «E não use óculos escuros no meio da multidão, a menos que goste de esbarrar nas pessoas».`), once: true, do: { soc: 1, flag: 'rosa_tips' }, next: 'after' };
    RA.story = { text: t(`"I came for a night job to pay for night school. Nobody told me the toilets would become my university." She almost smiles. "Fourteen years. Every bucket taught me something about people."`, `«Vine por un trabajo nocturno para pagar la escuela nocturna. Nadie me dijo que los baños serían mi universidad». Casi sonríe. «Catorce años. Cada balde me enseñó algo sobre la gente».`, `«Vim por um emprego noturno pra pagar a escola noturna. Ninguém me disse que o banheiro ia virar minha universidade». Ela quase sorri. «Quatorze anos. Cada balde me ensinou algo sobre as pessoas».`), once: true, do: { soc: 2, fun: 1, flag: 'rosa_story' }, next: 'after' };
    RA.loud = { text: t(`"Louder than it should be. Your ears will tell you tomorrow. The harm reduction table has earplugs: ask for them. Wear them to dance, take them out to talk, or you'll nod at everything like a pigeon."`, `«Más fuerte de lo que debería. Tus oídos te lo dirán mañana. La mesa de reducción de daños tiene tapones: pídelos. Úsalos para bailar, quítatelos para hablar o asentirás a todo como una paloma».`, `«Mais alta do que devia. Seus ouvidos vão te contar amanhã. A mesa de redução de danos tem protetor de ouvido: pede. Usa pra dançar, tira pra conversar, ou vai concordar com tudo feito pombo».`), once: true, do: { soc: 1, flag: 'earplugs_known' }, next: 'after' };
  }
})();

/* ---- consolidated from story_v20.js ---- */
(function () {
  const EM = window.EM;
  const T = EM.T, L = EM.logic, U = EM.ui, Z = EM.zones;
  const D = EM.DIALOGUES, S = EM.scripts, story = EM.story;
  const t = function (en, es, pt) { return T(en, es, pt); };
  const K = function (tone, tx, o) { return Object.assign({ tone: tone, t: tx }, o || {}); };
  const RD = 'Reduciendo Daño';
  const lookOf = function (o) { return Object.assign({ skin: 2, hair: 2, hc: 0, expr: 1, top: 0, tc: 1, bottom: 1, bc: 1, acc: 0, wide: false }, o); };
  function cast(id, name, o) { EM.CAST[id] = { name: name, look: lookOf(o) }; }

  /* ------------------------------------------------ Isi: brown skin, black T-shirt that says RD */
  Object.assign(EM.CAST.nuri.look, { skin: 3, top: 0, tc: 1, tee: 'RD', teeC: '#FFFFFF' });
  [D.nuri, D.nuri_after].forEach(function (d) { if (d) d.role = t(RD.toUpperCase(), RD.toUpperCase(), RD.toUpperCase()); });
  Object.keys(D).forEach(function (k) { if (D[k] && D[k].who === 'nuri' && D[k].role) D[k].role = t(RD.toUpperCase(), RD.toUpperCase(), RD.toUpperCase()); });

  D.nuri.nodes.rd = {
    text: [
      t(`"${RD} is who we are. We're here so people can check what they have and decide with more information, with no judgement and nobody taking names. The black T-shirts are us. Ask any of us."`, `«${RD} es quienes somos. Estamos para que la gente pueda revisar lo que tiene y decidir con más información, sin juicios y sin que nadie anote nombres. Las camisetas negras somos nosotres. Pregúntale a cualquiera».`, `«${RD} é quem a gente é. Estamos aqui pra que as pessoas possam conferir o que têm e decidir com mais informação, sem julgamento e sem ninguém anotar nome. As camisetas pretas somos nós. Pergunta pra qualquer um».`),
      t(`She tilts her head toward the left. "And the man in the black T-shirt over there, Camilo, is the founder of the real foundation, the one in Chile. We borrowed his name for tonight. Go say hi. He loves it."`, `Inclina la cabeza hacia la izquierda. «Y el señor de la camiseta negra de allá, Camilo, es el fundador de la fundación de verdad, la de Chile. Le pedimos prestado el nombre por esta noche. Ve a saludarlo. Le encanta».`, `Ela inclina a cabeça pra esquerda. «E o cara de camiseta preta ali, o Camilo, é o fundador da fundação de verdade, a do Chile. A gente pegou o nome dele emprestado por essa noite. Vai lá dar um oi. Ele adora».`)
    ], once: true, do: { soc: 1, flag: 'rd_known' }, next: 'a'
  };
  D.nuri.nodes.a.choices.splice(1, 0, K('ask', t(`"Who is ${RD}?"`, `«¿Quiénes son ${RD}?»`, `«Quem é a ${RD}?»`), { do: { soc: -1, weird: -1 }, next: 'rd', free: true }));

  /* ------------------------------------------------ the crew flanking the stand: black and neon T-shirts, not talkers */
  const crew = [
    ['rd1', 'RD', { skin: 4, hc: 7, top: 0, ac: 1, bottom: 1, acc: 0 }, 12.5, 3.5],
    ['rd2', 'RD', { skin: 1, hc: 9, top: 0, ac: 2, bottom: 2, acc: 2 }, 17.5, 3.5],
    ['rd3', 'RD', { skin: 2, hc: 0, top: 0, ac: 0, bottom: 0, acc: 4 }, 12.5, 5.5]
  ];
  crew.forEach(function (c) {
    cast(c[0], c[1], Object.assign({ tee: 'RD', teeC: 'neon', tc: 1 }, c[2]));
    Z.welfare.npc({ id: c[0], x: c[3], y: c[4], dir: 'd', reach: 12, decor: true });
  });
  Z.welfare.signs.forEach(function (sg) { if (sg.text === 'CHECK') { sg.text = RD.toUpperCase(); sg.x = 13; sg.y = 1; } });

  /* ------------------------------------------------ Camilo O., a few steps to the left of the stand */
  cast('camilo', 'CAMILO O.', { skin: 0, hair: 1, hc: 1, expr: 1, top: 0, tc: 1, bottom: 0, bc: 1, acc: 0, ac: 3 });
  D.camilo = {
    who: 'camilo', role: t('FOUNDER // REDUCIENDO DAÑO', 'FUNDADOR // REDUCIENDO DAÑO', 'FUNDADOR // REDUCIENDO DAÑO'), start: 'a', nodes: {
      a: {
        text: t(`A man in a plain black T-shirt stands a few steps from the stand, watching it the way people watch something they care about. He notices you and smiles. "Hi. I'm Camilo. Camilo O."`, `Un hombre con una camiseta negra lisa está parado a unos pasos del stand, mirándolo como se mira algo que se quiere. Te nota y sonríe. «Hola. Soy Camilo. Camilo O.»`, `Um homem de camiseta preta lisa tá parado a alguns passos do stand, olhando pra ele do jeito que se olha pra algo de que se gosta. Ele te nota e sorri. «Oi. Eu sou o Camilo. Camilo O.»`),
        do: { flag: 'camilo_met' },
        choices: [
          K('ask', t(`"Who are you?"`, `«¿Quién eres?»`, `«Quem é você?»`), { do: { soc: -1, weird: -1 }, next: 'who' }),
          K('ask', t(`"Where can I follow you?"`, `«¿Dónde te puedo seguir?»`, `«Onde posso te seguir?»`), { do: { soc: -1, weird: -1 }, next: 'insta' }),
          K('chill', t(`"Just saying hi."`, `«Solo saludo».`, `«Só vim dar um oi».`), { do: { soc: 2, fun: 1 }, next: null, free: true })
        ]
      },
      who: {
        text: [
          t(`"I'm the founder of the real ${RD} Foundation. We're based in Chile, and we do real harm reduction, like the stand you see here. This is a game, but the work is true."`, `«Soy el fundador de la Fundación ${RD} de verdad. Estamos en Chile y hacemos reducción de daños de verdad, como el stand que ves aquí. Esto es un juego, pero el trabajo es real».`, `«Eu sou o fundador da Fundação ${RD} de verdade. A gente é do Chile e faz redução de danos de verdade, como o stand que você vê aqui. Isso é um jogo, mas o trabalho é real».`)
        ], do: { soc: 3, fun: 1, flag: 'camilo_who' }, next: 'a2'
      },
      a2: {
        text: t(`He looks at the stand, at Isi, at the people in black and neon T-shirts. "I'm very happy to see us in here. Come by when you can."`, `Mira el stand, a Isi, a la gente de camisetas negras y neón. «Me da mucha alegría vernos aquí adentro. Pasa cuando puedas».`, `Ele olha o stand, a Isi, o pessoal de camisetas pretas e neon. «Fico muito feliz de ver a gente aqui dentro. Passa lá quando puder».`),
        choices: [
          K('ask', t(`"Where can I follow you?"`, `«¿Dónde te puedo seguir?»`, `«Onde posso te seguir?»`), { do: { soc: -1, weird: -1 }, next: 'insta' }),
          K('chill', t(`"Thank you for what you do."`, `«Gracias por lo que hacen».`, `«Obrigado pelo que vocês fazem».`), { do: { soc: 3, fun: 2, flag: 'camilo_thanked' }, next: null, free: true, react: t(`He puts a hand on his chest. "Thank you for listening."`, `Se lleva una mano al pecho. «Gracias por escuchar».`, `Ele põe a mão no peito. «Obrigado por ouvir».`) })
        ]
      },
      insta: {
        text: t(`"On Instagram: reduciendodano.cl. Follow us, it's where the real work lives."`, `«En Instagram: reduciendodano.cl. Síguenos, ahí vive el trabajo de verdad».`, `«No Instagram: reduciendodano.cl. Segue a gente, é onde o trabalho de verdade acontece».`),
        do: { soc: 2, flag: 'camilo_insta' },
        choices: [
          K('yes', t(`"Following, right now."`, `«Los sigo ahora mismo».`, `«Tô seguindo agora mesmo».`), { do: { fun: 2, soc: 2 }, next: null, free: true, react: t(`He grins. "Thank you. Say hi to Isi on your way."`, `Sonríe. «Gracias. Saluda a Isi de mi parte».`, `Ele abre um sorriso. «Valeu. Dá um oi pra Isi por mim».`) }),
          K('chill', t(`"I'll look you up later."`, `«Los busco más tarde».`, `«Te procuro mais tarde».`), { do: { soc: -1, weird: 1 }, next: null, free: true })
        ]
      }
    }
  };
  Z.welfare.npc({ id: 'camilo', x: 8.5, y: 4.5, dlg: 'camilo', dir: 'r', reach: 18 });

  /* ------------------------------------------------ overheard reminders + RD crew barks */
  const OVERHEARD = [
    t(`Overheard: "Come on, let's go test our substances at the ${RD} stand."`, `Se oye: «Vamos, vamos a testear nuestras sustancias al stand de ${RD}».`, `Se ouve: «Bora, vamos testar nossas substâncias no stand da ${RD}».`),
    t(`Overheard: "Did you test it yet? ${RD} is in the quiet room."`, `Se oye: «¿Ya lo testeaste? ${RD} está en la sala tranquila».`, `Se ouve: «Já testou? A ${RD} tá na sala de calma».`),
    t(`Overheard: "Nobody takes anything before ${RD} has looked at it. House rule."`, `Se oye: «Nadie toma nada antes de que ${RD} lo mire. Regla de la casa».`, `Se ouve: «Ninguém toma nada antes de a ${RD} olhar. Regra da casa».`),
    t(`Overheard: "Test first, dance after. ${RD}, quiet room, free."`, `Se oye: «Primero se testea, después se baila. ${RD}, sala tranquila, gratis».`, `Se ouve: «Primeiro testa, depois dança. ${RD}, sala de calma, de graça».`),
    t(`Overheard: "My friend swears by the ${RD} stand. I'm going to go and see."`, `Se oye: «Mi amiga jura por el stand de ${RD}. Voy a ir a ver».`, `Se ouve: «Minha amiga é fã do stand da ${RD}. Vou lá ver».`),
    t(`Overheard: "Let's take it to ${RD} first. It's the one with the black T-shirts."`, `Se oye: «Llevémoslo primero a ${RD}. Los de las camisetas negras».`, `Se ouve: «Vamos levar primeiro na ${RD}. O pessoal das camisetas pretas».`)
  ];
  const CREW = [
    t(`RD crew: "Water's free. So are the questions."`, `Equipo RD: «El agua es gratis. Las preguntas también».`, `Equipe RD: «A água é de graça. As perguntas também».`),
    t(`RD crew: "If you brought something, Isi can look at it. No names, no judgement."`, `Equipo RD: «Si trajiste algo, Isi lo puede mirar. Sin nombres, sin juicios».`, `Equipe RD: «Se você trouxe algo, a Isi pode olhar. Sem nome, sem julgamento».`),
    t(`RD crew: "Sit down for a minute. The night will still be here."`, `Equipo RD: «Siéntate un minuto. La noche va a seguir aquí».`, `Equipe RD: «Senta um minutinho. A noite continua aqui».`)
  ];
  let nextOverheard = 0, nextCrew = 0;
  const minute0 = L.minute;
  L.minute = function () {
    minute0();
    const s = EM.state; if (!s || s.ended) return;
    if (s.zone !== 'welfare' && s.time >= nextOverheard && Math.random() < 0.18) {
      nextOverheard = s.time + 35;
      U.toast({ icon: 'cross', kind: 'info', ms: 5200, text: EM.pick(OVERHEARD) });
    }
  };
  const tick0 = story.tick;
  story.tick = function (dt) {
    if (tick0) tick0(dt);
    const s = EM.state; if (!s || s.zone !== 'welfare' || s.ended || !EM.engine) return;
    nextCrew -= dt;
    if (nextCrew > 0) return;
    const near = ['rd1', 'rd2', 'rd3'].some(function (id) {
      const e = EM.zones.welfare.ents.find(function (x) { return x.id === id; });
      return e && Math.hypot(e.x * 16 - s.x, e.y * 16 - s.y) < 56;
    });
    if (near) { nextCrew = 45; U.toast({ icon: 'cross', kind: 'bark', ms: 4200, text: EM.pick(CREW) }); } else nextCrew = 4;
  };

  /* ------------------------------------------------ the friends' pill: results read from the same model */
  const pillPages = function (s) { return EM.drugs.pages(s.pill.comp || 'mdma', 'mdma'); };
  if (D.nuri_result) {
    const N = D.nuri_result.nodes;
    ['pure', 'mix', 'fake'].forEach(function (k) { if (N[k]) N[k].text = pillPages; });
    N.mda = { text: pillPages, next: 'decide_mda' };
    N.start.branch.unshift({ req: function (s) { return s.pill.comp === 'mda'; }, to: 'mda' });
    if (N.decide_mix) {
      N.decide_mda = Object.assign({}, N.decide_mix, {
        text: t(`BENJA: "…MDA. Not MDMA. So it is a cousin? It still works like the good thing, right? RIGHT?" He holds the pill in both hands.`, `BENJA: «…MDA. No es MDMA. ¿O sea que es un primo? ¿Igual funciona como la cosa buena, no? ¿¿NO??» Sostiene la pastilla con las dos manos.`, `BENJA: «…MDA. Não é MDMA. Então é um primo? Mesmo assim funciona como a coisa boa, né? NÉ?» Ele segura o comprimido com as duas mãos.`),
        choices: N.decide_mix.choices.map(function (c) { return Object.assign({}, c); })
      });
    }
  }
  const ape = S.applyPillEffects;
  S.applyPillEffects = function (who, careful) {
    ape(who, careful);
    const s = EM.state;
    if (s.pill && s.pill.comp === 'mda') {
      s.fx.mdma = Math.round((s.fx.mdma || 240) * 1.5);
      L.apply({ weird: 4, hp: -1, flag: 'took_mda' });
      U.toast({ icon: 'heart', kind: 'info', ms: 5500, text: t('Slower to arrive than you expected. A warm hum, and it is going to last longer than you planned.', 'Tarda más en llegar de lo que esperabas. Un zumbido tibio, y va a durar más de lo que planeaste.', 'Demora mais pra chegar do que você esperava. Um zumbido morno, e vai durar mais do que você planejou.') });
    }
  };

  /* ------------------------------------------------ Isi, plain and direct + alcohol + dubstep gag */
  const greeting = [
    t(`"Hi. I'm Isi, from ${RD}. Water on the left, notebook on the right. We don't take names. What do you need?" Her black T-shirt says RD.`, `«Hola. Soy Isi, de ${RD}. Agua a la izquierda, cuaderno a la derecha. No anotamos nombres. ¿Qué necesitas?» Su camiseta negra dice RD.`, `«Oi. Sou a Isi, da ${RD}. Água à esquerda, caderno à direita. A gente não anota nomes. Do que você precisa?» A camiseta preta dela diz RD.`),
    t(`"One reminder for everyone: alcohol is a drug too. We don't test it, but give it the same care as anything else you take."`, `«Un recordatorio para todos: el alcohol también es una droga. No lo testeamos, pero cuídalo igual que cualquier otra cosa que consumas».`, `«Um lembrete pra todo mundo: o álcool também é uma droga. A gente não testa, mas tenha o mesmo cuidado que teria com qualquer outra coisa que você consumir».`)
  ];
  const GAG = [
    t(`"Still no dubstep. I started a petition. It has one signature, mine, twice."`, `«Todavía no hay dubstep. Empecé una petición. Tiene una firma, la mía, dos veces».`, `«Ainda sem dubstep. Comecei um abaixo-assinado. Tem uma assinatura, a minha, duas vezes».`),
    t(`"Night after night, and the DJ says 'we'll see'. I saw Skrillex once. One time. I know what a good drop does to a room."`, `«Noche tras noche, y el DJ dice “ya veremos”. Yo vi a Skrillex una vez. Una sola. Sé lo que hace un buen drop en una sala».`, `«Noite após noite, e a DJ diz “a gente vê”. Eu vi o Skrillex uma vez. Uma só. Eu sei o que um bom drop faz com uma sala».`),
    t(`"I hum wobbles under my breath at the table. The patients are calmer. This is unrelated. Also: Skrillex. Once."`, `«Tarareo wobbles entre dientes en la mesa. Los pacientes están más tranquilos. Esto no tiene relación. Además: Skrillex. Una vez».`, `«Cantarolo wobbles entre os dentes na mesa. Os pacientes estão mais calmos. Isso não tem relação. Além disso: Skrillex. Uma vez».`),
    t(`"One wobble at 3 a.m. would heal this whole venue. I say it as someone who saw Skrillex once."`, `«Un wobble a las 3 de la mañana sanaría todo este local. Lo digo como alguien que vio a Skrillex una vez».`, `«Um wobble às 3 da manhã curaria este local inteiro. Falo como alguém que viu o Skrillex uma vez».`)
  ];
  D.nuri.nodes.a.text = function (s) {
    const lvl = (s.gags && s.gags.isi) || 0;
    return lvl >= 2 ? greeting.concat([GAG[Math.min(lvl - 2, GAG.length - 1)]]) : greeting;
  };
  D.nuri.nodes.explain.text = [
    t(`"We scrape a little off your sample and put a drop of reagent on it. The colour tells us what is in there. Pills get three reagents: Marquis, Froehde and Simmons. Powders get two: Morris and Liebermann."`, `«Raspamos un poco de tu muestra y le ponemos una gota de reactivo. El color nos dice qué hay adentro. A las pastillas les hacemos tres reactivos: Marquis, Froehde y Simmons. A los polvos, dos: Morris y Liebermann».`, `«A gente raspa um pouco da sua amostra e coloca uma gota de reagente. A cor diz o que tem ali dentro. Comprimidos levam três reagentes: Marquis, Froehde e Simmons. Pós levam dois: Morris e Liebermann».`),
    t(`"A test only shows what it can see. It does not tell me how strong something is, or how your body will react. I don't tell anyone what to do. You decide."`, `«Un test solo muestra lo que alcanza a ver. No me dice qué tan fuerte es algo ni cómo va a reaccionar tu cuerpo. Yo no le digo a nadie qué hacer. Tú decides».`, `«Um teste só mostra o que ele consegue ver. Não me diz a força nem como o seu corpo vai reagir. Eu não digo a ninguém o que fazer. Você decide».`)
  ];
  const alcohol = {
    text: t(`"No, we don't test alcohol. But alcohol is a psychoactive substance, and it deserves the same care as any other drug. Know how much you are having, go slowly, drink water, and don't mix it with other things."`, `«No, el alcohol no lo testeamos. Pero el alcohol es una sustancia psicoactiva y merece el mismo cuidado que cualquier otra droga. Sabe cuánto estás tomando, ve despacio, toma agua y no lo mezcles con otras cosas».`, `«Não, álcool a gente não testa. Mas o álcool é uma substância psicoativa e merece o mesmo cuidado que qualquer outra droga. Saiba quanto você está bebendo, vá devagar, beba água e não misture com outras coisas».`),
    choices: [K('chill', t(`"Thanks. I'll take it slow."`, `«Gracias. Voy a ir despacio».`, `«Valeu. Vou com calma».`), { do: { soc: 2, care: 1 }, next: null, free: true })]
  };
  const ask = K('ask', t(`"Do you test alcohol?"`, `«¿Testean el alcohol?»`, `«Vocês testam álcool?»`), { do: { soc: -1, weird: -2 }, next: 'alcohol', free: true });
  const dubAsk = K('ask', t(`"Tell me about the dubstep."`, `«Cuéntame del dubstep».`, `«Me conta do dubstep».`), { do: { fun: 10, hp: 10, weird: -5 }, next: 'dub', free: true });
  D.nuri.nodes.dub = {
    text: [
      t(`"Dubstep. Finally, someone asks." Isi sits up straight. "A good drop is a whole room breathing out at the same time. For four seconds nobody is thinking about anything. In my work, four seconds of that is a lot."`, `«Dubstep. Por fin alguien pregunta». Isi se endereza. «Un buen drop es una sala entera soltando el aire al mismo tiempo. Durante cuatro segundos nadie piensa en nada. En mi trabajo, cuatro segundos disso es mucho».`, `«Dubstep. Finalmente alguém pergunta». A Isi se endireita. «Um bom drop é uma sala inteira soltando o ar ao mesmo tempo. Durante quatro segundos ninguém pensa em nada. No meu trabalho, quatro segundos disso é muito».`),
      t(`"I saw Skrillex once. One time. I think about it more than I should."`, `«Yo vi a Skrillex una vez. Una sola. Lo pienso más de lo que debería».`, `«Eu vi o Skrillex uma vez. Uma só. Penso nisso mais do que deveria».`),
      t(`"So if you see the DJ: one wobble. Just one. I will bring water for everyone."`, `«Así que si ves al DJ: un wobble. Solo uno. Yo llevo agua para todos».`, `«Então se você encontrar a DJ: um wobble. Só um. Eu levo água pra todo mundo».`)
    ],
    do: { soc: 2, fun: 2, flag: 'isi_chatted' },
    choices: [
      K('ask', t(`"Skrillex? Really?"`, `«¿Skrillex? ¿En serio?»`, `«Skrillex? Sério?»`), { do: { fun: 2, soc: 1 }, next: 'skrillex', free: true }),
      K('yes', t(`"I'll tell them."`, `«Se lo digo».`, `«Eu falo com ela».`), { do: { fun: 3, soc: 3, flag: 'req_wobble' }, next: null, react: t(`"Thank you. Say it was me. Say Isi, quiet room, one wobble."`, `«Gracias. Diles que fui yo. Di Isi, sala tranquila, un wobble».`, `«Valeu. Diz que fui eu. Diz Isi, sala de calma, um wobble».`) }),
      K('chill', t(`"Maybe later."`, `«Quizás más tarde».`, `«Talvez mais tarde».`), { do: { fun: -1, soc: -1 }, next: null, free: true })
    ]
  };
  D.nuri.nodes.skrillex = {
    text: t(`"Really. Once. I was standing at the back, a drop landed, and a stranger hugged me. I never found that stranger again. I never found a drop like that again either."`, `«En serio. Una vez. Estaba parada al fondo, cayó un drop y un desconocido me abrazó. Nunca volví a encontrar a ese desconocido. Tampoco volví a encontrar un drop así».`, `«Sério. Uma vez. Eu estava no fundo, um drop caiu e um estranho me abraçou. Nunca mais encontrei esse estranho. Também nunca mais encontrei um drop assim».`),
    choices: [K('chill', t(`"That's a good story."`, `«Es una buena historia».`, `«É uma boa história».`), { do: { soc: 2, fun: 2 }, next: null, free: true })]
  };
  D.nuri.nodes.alcohol = alcohol;
  D.nuri.nodes.a.choices.push(dubAsk);
  D.nuri.nodes.a.choices.push(ask);
  if (D.nuri_after) { D.nuri_after.nodes.alcohol = alcohol; D.nuri_after.nodes.a.choices.push(ask); D.nuri_after.nodes.dub = D.nuri.nodes.dub; D.nuri_after.nodes.skrillex = D.nuri.nodes.skrillex; D.nuri_after.nodes.a.choices.push(dubAsk); }
})();
