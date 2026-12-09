// Portfolio, console edition. The bottom screen picks; the top screen shows.
(() => {
  const TOOLS = 'sources/PlatanoTeam%20In-House%20Custom%20Tools/';
  const ARCH = 'sources/Project%20Archives/';
  const GH = 'https://github.com/dxgamer955/';

  // Toolkit, grouped like the classic page. White-only logos are listed in DARK_LOGOS and get a dark tile.
  const SKILL_GROUPS = [
    { name:'Code & web', color:'#5aa9e6', items:[
      ['cplusplus.svg','C++'],['c.svg','C'],['csharp.svg','C#'],['java.svg','Java'],['python.svg','Python'],['javascript.svg','JavaScript'],
      ['typescript.svg','TypeScript'],['html5.svg','HTML5'],['css3.svg','CSS3'],['react.svg','React'],['threejs.svg','Three.js'],['arjs-studio-user.png','AR.js'],
      ['mysql.svg','MySQL'],['qt6.svg','Qt'],['vba-user.png','VBA'] ]},
    { name:'Games & hardware', color:'#e8573c', items:[
      ['nintendo-ds-console.png','Nintendo DS'],['espressif.svg','ESP32'],['arduino.svg','Arduino'],['texas-instruments.svg','Texas Instr.'],['meta.svg','Meta Quest'],['android.svg','Android'],
      ['unity.svg','Unity'],['godot.svg','Godot'],['gamemaker.svg','GameMaker'],['raylib.png','raylib'],['sdl2.svg','SDL2'],['opengl.svg','OpenGL'],
      ['6502.svg','6502'],['logisim-user.svg','Logisim'],['3dvista.ico','3DVista'],['itchio.svg','itch.io'] ]},
    { name:'Art & audio', color:'#c58af9', items:[
      ['blender.svg','Blender'],['aseprite.png','Aseprite'],['graphicsgale.png','GraphicsGale'],['paintdotnet-user.png','Paint.NET'],['gimp.svg','GIMP'],['inkscape.svg','Inkscape'],
      ['pinta.png','Pinta'],['flstudio-user.png','FL Studio'],['famitracker.png','FamiTracker'],['audacity-user.svg','Audacity'],['filmora.svg','Filmora'],['obs.svg','OBS'] ]},
    { name:'Dev & systems', color:'#80c45a', items:[
      ['git.svg','Git'],['github.svg','GitHub'],['linux.svg','Linux'],['debian.svg','Debian'],['archlinux.svg','Arch'],['ubuntu.svg','Ubuntu'],
      ['windows.svg','Windows'],['cmake.svg','CMake'],['docker.svg','Docker'],['electron.svg','Electron'],['npm.svg','npm'],['vscode.svg','VS Code'],
      ['visual-studio.svg','Visual Studio'],['clion.svg','CLion'],['android-studio.svg','Android Studio'],['cursor.svg','Cursor'],['obsidian.svg','Obsidian'] ]},
  ];
  const DARK_LOGOS = new Set(['meta.svg','inkscape.svg','obs.svg','cursor.svg','logisim-user.svg']);
  const SKILL_COUNT = SKILL_GROUPS.reduce((n, g) => n + g.items.length, 0);

  // kind: 'image' (banner, cover), 'icon' (logo, contain), 'text' (no image: glyph tile)
  const CATEGORIES = [
    { id:'games', label:'Games', items:[
      { title:'Dark Light', year:'In development', img:'games/Dark-Light/DL_Banner_2026.png?v=16de9bd2ef73', badge:'Featured',
        desc:'A pixel-art adventure in development at Platano Team. My work spans development, game design, world building, and the many small decisions that turn an idea into a complete game.',
        tags:['Game development','Pixel art','Game design'], links:[['Open game page','dark-light-game.html']] },
      { title:'The Beaver Hero', year:'Full Edition', img:'games/tbh-v2.png',
        desc:'An arcade game about repairing a damaged dam. The Full Edition includes 36 levels, three minigames, an original story, and more than 36 songs.',
        tags:['Development','Arcade design','36 levels'], links:[['Play on itch.io','https://platanoteam.itch.io/the-beaver-hero-full-edition']] },
      { title:'Vuela Pichón 2', short:'Vuela Pichón 2', year:'Arcade', img:'games/vp2-v2.png',
        desc:'An arcade game from Platano Team and the sequel to Vuela Pichón.',
        tags:['Arcade','Platano Team'], links:[['Play on itch.io','https://platanoteam.itch.io/vuela-pichon-2']] },
      { title:'Dual Cats', year:'Platformer · RPG', img:'games/dc.png',
        desc:'A platformer RPG made for Global Game Jam 2022.',
        tags:['Platformer','RPG','Game jam'], links:[['Play on itch.io','https://platanoteam.itch.io/dual-cats-ggj22']] },
      { title:'Risky Rescue', year:'Arcade · Stealth', img:'games/rr.png',
        desc:'An arcade stealth game from Platano Team.',
        tags:['Arcade','Stealth'], links:[['Play on itch.io','https://platanoteam.itch.io/risky-rescue']] },
      { title:'We Need Cows', year:'Arcade', img:'games/wnc.png',
        desc:'An arcade game from Platano Team.',
        tags:['Arcade'], links:[['Play on itch.io','https://platanoteam.itch.io/we-need-cows']] },
      { title:'Rocks', year:'Arcade', img:'games/rcks.png',
        desc:'An arcade game from Platano Team.',
        tags:['Arcade'], links:[['Play on itch.io','https://platanoteam.itch.io/rocks-144mb']] },
      { title:'Retro Grass Cutter Simulator', short:'Grass Cutter', year:'Simulation', img:'games/gcs-v2.png',
        desc:'A retro-styled grass-cutting simulator from Platano Team.',
        tags:['Simulation','Retro'], links:[['Play on itch.io','https://platanoteam.itch.io/retro-grass-cutter-simulator']] },
      { title:'Bugy Cat', year:'RPG · Demo', img:'games/bcd.png',
        desc:'An RPG demo from Platano Team, available on Game Jolt.',
        tags:['RPG','Demo'], links:[['Play on Game Jolt','https://gamejolt.com/games/Bugy_Cat_Demo/252278']] },
      { title:'Pong Remastered', year:'Arcade classic', img:'games/pgm.png',
        desc:'A remastered take on the arcade classic, available on Game Jolt.',
        tags:['Arcade','Classic'], links:[['Play on Game Jolt','https://gamejolt.com/games/pongremaster/198928']] },
      { title:'Jovani Vazquez: The Game DS', short:'JVTG DS', year:'2022', img:'games/Projects/PTDSG-IMGS/JVTG-BNR.png',
        desc:'A Nintendo DS homebrew game. It runs on original hardware and can also be played in the browser emulator on this site.',
        tags:['Nintendo DS','Homebrew','Playable online'], links:[['Play in browser','games/Projects/JVTGDS.html']] },
      { title:'Pancho Maker DS Beta 1.3', short:'Pancho Maker DS', year:'Beta 1.3', img:'games/Projects/PTDSG-IMGS/PMDS-BNR.png',
        desc:'A deliciously unusual Nintendo DS homebrew experiment. Build, explore, and discover this evolving beta.',
        tags:['Nintendo DS','Homebrew','Playable online'], links:[['Play in browser','games/Projects/PMDSBETA1.3.html']] },
      { title:'Project Beta 2015', short:'Project Beta 2015', year:'2015', img:'games/Projects/PTDSG-IMGS/PB2015-BNR.png',
        desc:'An early Nintendo DS homebrew experiment, preserved as a playable piece of Platano Team history.',
        tags:['Nintendo DS','Homebrew','Playable online'], links:[['Play in browser','games/Projects/PB2015.html']] },
    ]},
    { id:'projects', label:'Projects', items:[
      { title:'DentalVR Training', short:'DentalVR', year:'2025—2026', img:'sources/project-banners/dt_banner.png?v=3d1229affdfe', badge:'Capstone',
        desc:'An integrated VR dental training platform for Meta Quest 3 with four procedures, free practice and test modes, scoring, role-based web dashboards, and synchronized results.',
        tags:['Meta Quest 3','Unity','Web dashboard','Team project'], links:[] },
      { title:'MOFONGO32 Engine', short:'MOFONGO32', year:'Open source', img:'sources/project-banners/me32_banner.png?v=51c04e091bfb',
        desc:'A dual-ESP32 8-bit video game console with real hardware gameplay.',
        tags:['ESP32','Embedded','Hardware','MIT'], links:[['View on GitHub',GH+'MOFONGO32-Videogame-Console']] },
      { title:'Old Netflix', year:'2025', img:'sources/project-banners/on_banner.png?v=5a7a7bff72cf',
        desc:'A connected web and Android movie-rental platform with authentication, role-based access, catalog search, personal queues, viewing history, and shared MySQL data.',
        tags:['Web','Android','MySQL','Team project'], links:[] },
      { title:'Caguas Magic AR V2', short:'Caguas AR', year:'2025', kind:'text', glyph:'AR',
        desc:'An educational and cultural AR experience with 3D models of historical buildings, monuments, and landmarks in Caguas, Puerto Rico.',
        tags:['AR.js','Three.js','Web AR'], links:[['View on GitHub',GH+'Caguas-Magic-AR-V2']] },
      { title:'Castlevania ReBirth PC Port', short:'CV ReBirth PC', year:'WIP', kind:'text', glyph:'PC',
        desc:'A work-in-progress decompilation and native PC port of Castlevania: The Adventure ReBirth, with documentation tools and a runtime built on SDL2 and OpenGL.',
        tags:['C++','SDL2','OpenGL','Reverse engineering'], links:[['View on GitHub',GH+'cvrebirth-decomp-and-pc-port']] },
      { title:'Symphony of the Night DS', short:'SOTN DS', year:'WIP', kind:'text', glyph:'DS',
        desc:'An experimental Nintendo DS port of Castlevania: Symphony of the Night. The repository shares progress, screenshots, and technical documentation.',
        tags:['Nintendo DS','Port'], links:[['View on GitHub',GH+'sotn_nds_port']] },
      { title:'DS Game Making Diary', short:'DS Diary', year:'Web', kind:'text', glyph:'✎',
        desc:'A personal website dedicated to Nintendo DS game making.',
        tags:['Web development','Nintendo DS'], links:[['View on GitHub',GH+'dsgamemakingdiary.github.io']] },
      { title:'Platano Team Website', short:'This website', year:'Web', kind:'text', glyph:'www',
        desc:'The source and history behind the studio website, game archive, and project pages, including this console.',
        tags:['Web development','Game archive'], links:[['View on GitHub',GH+'platanoteam']] },
    ]},
    { id:'tools', label:'Tools', items:[
      { title:'Platano Engine', year:'2024—', kind:'icon', img:TOOLS+'Engines/Platano%20Engine/platano-engine-logo.png', desc:'A game engine for Windows and Linux games at Platano Team, built on raylib.', tags:['Engine','raylib'] },
      { title:'Nitratano Engine', year:'2025—', kind:'icon', img:TOOLS+'Engines/Nitratano%20Engine/nitratano-engine-logo.png', desc:'An in-house engine based on Nitro Engine for Nintendo DS homebrew projects.', tags:['Engine','Nintendo DS'] },
      { title:'Ultimate Dark Light Dev Tool', short:'Ultimate DL Tool', year:'2026', kind:'icon', img:TOOLS+'Image%20Tools/Ultimate%20Dark%20Light%20Dev%20Tool/icon.png', desc:'A unified evolution of Dark Light Pixelixer PRO and DX Remove BG, with more options and workflow improvements.', tags:['Image tools','Dark Light'] },
      { title:'Dark Light Pixelixer', short:'Pixelixer', year:'2025', kind:'icon', img:TOOLS+'Image%20Tools/Dark%20Light%20Pixelixer/icon.png', desc:'A pixel-art production utility for Dark Light image processing and visual workflow experiments.', tags:['Image tools','Pixel art'] },
      { title:'Dark Light Pixelixer PRO', short:'Pixelixer PRO', year:'2025', kind:'icon', img:TOOLS+'Image%20Tools/Dark%20Light%20Pixelixer%20PRO/icon.png', desc:'An expanded Pixelixer workflow for more advanced Dark Light art preparation.', tags:['Image tools','Pixel art'] },
      { title:'DX Remove BG', year:'2025', kind:'icon', img:TOOLS+'Image%20Tools/DX%20Remove%20BG/icon.png', desc:'A background-removal helper for preparing transparent assets and faster image cleanup.', tags:['Image tools'] },
      { title:'Dark Light Scene Organizer', short:'Scene Organizer', year:'2026', kind:'icon', img:TOOLS+'Image%20Tools/Dark%20Light%20Scene%20Organizer/ICON.png', desc:'A production organizer for Dark Light scene assets, references, and image-based pipeline work.', tags:['Pipeline','Dark Light'] },
      { title:'PDN Layer Exporter', short:'PDN Exporter', year:'2026', kind:'icon', img:TOOLS+'Image%20Tools/PDN%20Layer%20Exporter/ICON.png', desc:'A Paint.NET helper for exporting layered artwork into usable production assets.', tags:['Paint.NET','Pipeline'] },
    ]},
    { id:'archive', label:'Archive', items:[
      { title:'First Fan Game Demo', year:'2016', img:ARCH+'2016/PlatanoTeam%20First%20Fan%20Game%20Demo%20Undertale/SS.png', desc:'An early fan-game demo and learning experiment from the first era of Platano Team.', tags:['Fan game demo'] },
      { title:'Animated Waterpaper', year:'2017', img:ARCH+'2017/PlatanoTeam%20Animated%20WATERPAPER/ss.png', desc:'A small animated wallpaper made while exploring desktop visuals and motion.', tags:['Desktop experiment'] },
      { title:'Chotadrones', year:'2020', img:ARCH+'2020/Chotadrones/chota_poster_ss.png', desc:'A university project with presentation material and app visuals built around a drone concept.', tags:['University project'] },
      { title:'BlackBoard Launcher', year:'2022', img:ARCH+'2022/BlackBoard%20Launcher/bb_launcher.png', desc:'A launcher-style utility prototype for classwork and everyday student workflows.', tags:['Utility prototype'] },
      { title:'Clash Royale Gem Generator', short:'CR Gem Gen', year:'2022', img:ARCH+'2022/CLASH%20ROYALE%20GEM%20GENERATOR/crgg_ss.png', desc:'A joke desktop app and interface experiment made as a playful learning project.', tags:['Joke app'] },
      { title:'Free Vbuck Generator', short:'Vbuck Gen', year:'2022', img:ARCH+'2022/Free%20Vbuck%20Generator/Screenshot%202026-08-15%20145728.png', desc:'A parody utility interface made to practice app layout, forms, and desktop presentation.', tags:['Parody utility'] },
      { title:'Jailbreak', year:'2022', img:ARCH+'2022/Jailbreak/apple_jailbraker.png', desc:'A small personal tool concept focused on interface design and app packaging practice.', tags:['App concept'] },
      { title:'Jovanni Crack', year:'2022', img:ARCH+'2022/JOVANNI%20CRACK/jovanni_crack_ss.png', desc:'A humorous desktop experiment from the archive of personal learning projects.', tags:['Personal experiment'] },
      { title:'EIM', year:'2023', img:ARCH+'2023/EIM/eim_ss.png', desc:'A compact application prototype kept as part of the personal development archive.', tags:['Application prototype'] },
      { title:'RacimOS Multitool', short:'RacimOS', year:'2023', img:ARCH+'2023/RacimOS%20Multitool/Screenshot%202026-08-15%20150230.png', desc:'A multi-tool app experiment with a larger desktop interface and utility-focused layout.', tags:['Multitool app'] },
      { title:'PGP', year:'2024', img:ARCH+'2024/PGP/pgp_ss.png', desc:'A smaller 2024 prototype kept in the archive as a personal development milestone.', tags:['Prototype'] },
      { title:'Old Netflix (study)', short:'Old Netflix', year:'2025', img:ARCH+'2025/Old%20Netflix/ss%20(1).png', desc:'A web interface study inspired by older streaming-service layouts.', tags:['Interface study'] },
    ]},
    { id:'about', label:'About', items:[
      { title:'Eric Roquel', short:'Profile', special:'profile', img:'sources/PG.png' },
      { title:'Experience', special:'experience', kind:'text', glyph:'XP' },
      { title:'Toolkit', special:'toolkit', kind:'text', glyph:'⚙' },
      { title:'History', special:'history', kind:'text', glyph:'2015' },
    ]},
    { id:'contact', label:'Contact', items:[
      { title:'Email', kind:'text', glyph:'@', desc:'For business inquiries and project collaborations.', tags:['platanoteamvg@gmail.com'], links:[['Send email','mailto:platanoteamvg@gmail.com']] },
      { title:'GitHub', kind:'icon', light:true, img:'sources/skills/github.svg', desc:'Source code for my games, ports, hardware, and tools.', links:[['Open GitHub',GH.slice(0,-1)],['All repositories',GH.slice(0,-1)+'?tab=repositories']] },
      { title:'LinkedIn', kind:'text', glyph:'in', desc:'Full professional profile, education, and certifications.', links:[['Open LinkedIn','https://pr.linkedin.com/in/eric-roquel-b9a327236']] },
      { title:'itch.io', kind:'icon', img:'sources/skills/itchio.svg', desc:'Play Platano Team games.', links:[['itch.io','https://platanoteam.itch.io/'],['Game Jolt','https://gamejolt.com/@dxgamer955/games'],['Google Play','https://play.google.com/store/apps/dev?id=5990959788918298239']] },
      { title:'Music', kind:'text', glyph:'♪', desc:'Soundtracks and chiptune made along the way.', links:[['Spotify','https://open.spotify.com/artist/7oiIyR3E3Q3A56AVSX9YMb'],['SoundCloud','https://soundcloud.com/user-536135182']] },
      { title:'Social', kind:'text', glyph:'#', desc:'Follow Platano Team updates.', links:[['YouTube','https://www.youtube.com/@platanoteamPR'],['PlatanoGamesDX','https://www.youtube.com/@PlatanoGamesDX'],['X','https://x.com/PlatanoTeamVG'],['Instagram','https://www.instagram.com/platanoteam_videogames'],['Bluesky','https://bsky.app/profile/platanoteam.bsky.social']] },
    ]},
  ];

  const $ = s => document.querySelector(s);
  const tabsEl = $('#tabs'), gridEl = $('#grid'), detailEl = $('#detail');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let cat = 0, sel = 0;

  // ---- Sound: tiny square-wave blips, only after a user gesture ----
  let audio = null, soundOn = localStorage.getItem('ds-sound') !== 'off';
  const pill = $('#sound-pill');
  const toggle = $('#sound-toggle');
  const syncPill = () => {
    pill.classList.toggle('off', !soundOn); pill.textContent = soundOn ? 'SOUND ON' : 'SOUND OFF';
    toggle.setAttribute('aria-pressed', soundOn); toggle.textContent = soundOn ? '♪ Sound on' : '♪ Sound off';
  };
  function blip(freqs, len = .05) {
    if (!soundOn) return;
    try {
      audio ||= new (window.AudioContext || window.webkitAudioContext)();
      let t = audio.currentTime;
      for (const f of freqs) {
        const o = audio.createOscillator(), g = audio.createGain();
        o.type = 'square'; o.frequency.value = f;
        g.gain.setValueAtTime(.035, t); g.gain.exponentialRampToValueAtTime(.0001, t + len);
        o.connect(g).connect(audio.destination); o.start(t); o.stop(t + len); t += len * .8;
      }
    } catch { /* audio is optional */ }
  }
  const sfx = { move:() => blip([880]), tab:() => blip([520, 780]), open:() => blip([660, 990, 1320], .06), back:() => blip([500, 330]) };

  // ---- Render ----
  function renderTabs() {
    tabsEl.innerHTML = CATEGORIES.map((c, i) =>
      `<button class="tab" role="tab" id="tab-${c.id}" aria-selected="${i === cat}" tabindex="${i === cat ? 0 : -1}" data-i="${i}">${esc(c.label)}</button>`).join('');
  }
  function thumbStyle(it) {
    if (!it.img) return '';
    return `style="background-image:url('${it.img.replace(/'/g, '%27')}')"`;
  }
  function renderGrid() {
    const items = CATEGORIES[cat].items;
    gridEl.setAttribute('aria-labelledby', `tab-${CATEGORIES[cat].id}`);
    gridEl.innerHTML = items.map((it, i) => {
      const cls = it.kind === 'icon' ? `thumb icon${it.light ? ' light' : ''}` : 'thumb';
      const inner = it.kind === 'text' || !it.img ? esc(it.glyph || it.title[0]) : '';
      return `<button class="tile" role="option" aria-selected="${i === sel}" tabindex="${i === sel ? 0 : -1}" data-i="${i}" aria-label="${esc(it.title)}">
        <span class="${cls}" ${it.kind === 'text' ? '' : thumbStyle(it)}>${inner}</span>
        <span class="label">${esc(it.short || it.title)}</span></button>`;
    }).join('');
  }
  const linksHtml = (links = []) => links.length ? `<div class="actions">${links.map(([label, url], i) =>
    `<a href="${esc(url)}" class="${i ? 'alt' : ''}"${/^https?:/.test(url) ? ' target="_blank" rel="noopener"' : ''}>${i ? '' : '<b>A</b>'}${esc(label)}</a>`).join('')}</div>` : '';
  const tagsHtml = (tags = []) => tags.length ? `<div class="tags">${tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>` : '';

  const SPECIAL = {
    profile: it => `<div class="profile"><img src="${it.img}" alt="Eric Roquel"><div>
      <h1>Eric Roquel</h1><p class="meta">Computer engineer · game developer</p>
      <p class="desc">I build games, software, and hardware experiments from Puerto Rico. Since founding <a href="index.html">Platano Team</a> in 2015, I've been bringing original worlds and useful tools to life, with music along the way.</p>
      <dl class="stats"><dt>Alias</dt><dd>dxgamer955</dd><dt>Since</dt><dd>2015</dd><dt>Focus</dt><dd>Indie games, DS homebrew</dd><dt>From</dt><dd>Puerto Rico</dd></dl>
      ${linksHtml([['GitHub','https://github.com/dxgamer955'],['Email','mailto:platanoteamvg@gmail.com']])}</div></div>`,
    experience: () => `<div class="detail-body"><h1>Experience</h1><p class="meta">Beyond the games</p>
      <ul class="timeline">
        <li><b>2025—26</b>DentalVR Training: capstone pairing a Meta Quest 3 dental simulator with a web platform for assignments and performance.</li>
        <li><b>2025</b>AR for Puerto Rico: educational AR with 3D models of landmarks in Caguas.</li>
        <li><b>2025</b>Augmented Reality Certification, Universidad Ana G. Méndez.</li>
        <li><b>2020—26</b>Universidad Ana G. Méndez, alongside independent work at Platano Team.</li>
      </ul>${linksHtml([['Full LinkedIn profile','https://pr.linkedin.com/in/eric-roquel-b9a327236']])}</div>`,
    toolkit: () => `<div class="detail-body"><h1>Toolkit</h1><p class="meta">${SKILL_COUNT} tools in ${SKILL_GROUPS.length} groups</p>
      ${SKILL_GROUPS.map(g => `<section class="skill-group" style="--group:${g.color}">
        <h2><span>${esc(g.name)}</span><small>${g.items.length}</small></h2>
        <ul class="skill-wall">${g.items.map(([f, n]) => `<li title="${esc(n)}">
          <span class="skill-icon${DARK_LOGOS.has(f) ? ' dark' : ''}"><img src="sources/skills/${f}" alt="" loading="lazy"></span>
          <span class="skill-name">${esc(n)}</span></li>`).join('')}</ul></section>`).join('')}</div>`,
    history: () => `<div class="detail-body"><h1>A short history</h1><p class="meta">2015 → today</p>
      <ul class="timeline">
        <li><b>2015</b>Founded Platano Team in Puerto Rico.</li>
        <li><b>2017</b>Started releasing games for Android and the web.</li>
        <li><b>2022</b>Began publishing Nintendo DS homebrew projects.</li>
        <li><b>Today</b>Developing Dark Light and building smaller experiments.</li>
      </ul></div>`,
  };

  function renderDetail() {
    const it = CATEGORIES[cat].items[sel];
    if (it.special) { detailEl.innerHTML = SPECIAL[it.special](it); detailEl.scrollTop = 0; return; }
    const media = it.img
      ? `<div class="detail-media${it.kind === 'icon' ? ' contain' : ''}${it.light ? ' light' : ''}" style="--img:url('${it.img.replace(/'/g, '%27')}')"><img src="${it.img}" alt="${esc(it.title)}">${it.badge ? `<span class="badge">${esc(it.badge)}</span>` : ''}</div>`
      : '';
    detailEl.innerHTML = `${media}<div class="detail-body">
      <h1>${esc(it.title)}</h1>${it.year ? `<p class="meta">${esc(it.year)}</p>` : ''}
      <p class="desc">${esc(it.desc || '')}</p>${tagsHtml(it.tags)}${linksHtml(it.links)}</div>`;
    detailEl.scrollTop = 0;
  }

  function select(i, focus = true) {
    const n = CATEGORIES[cat].items.length;
    i = Math.max(0, Math.min(n - 1, i));
    if (i !== sel) sfx.move();
    sel = i;
    gridEl.querySelectorAll('.tile').forEach((t, k) => { t.setAttribute('aria-selected', k === sel); t.tabIndex = k === sel ? 0 : -1; });
    const tile = gridEl.children[sel];
    tile.scrollIntoView({ block: 'nearest' });
    if (focus) tile.focus({ preventScroll: true });
    renderDetail();
  }
  function setCat(i, focus = true) {
    cat = (i + CATEGORIES.length) % CATEGORIES.length; sel = 0;
    sfx.tab(); renderTabs(); renderGrid(); renderDetail();
    if (focus) gridEl.children[0].focus();
    history.replaceState(null, '', '#' + CATEGORIES[cat].id);
  }
  function open() {
    const a = detailEl.querySelector('.actions a');
    if (a) { sfx.open(); a.click(); } else sfx.back();
  }
  const cols = () => getComputedStyle(gridEl).gridTemplateColumns.split(' ').length;

  // ---- Input ----
  function press(key) {
    switch (key) {
      case 'left': select(sel - 1); break;
      case 'right': select(sel + 1); break;
      case 'up': select(sel - cols()); break;
      case 'down': select(sel + cols()); break;
      case 'l': setCat(cat - 1); break;
      case 'r': setCat(cat + 1); break;
      case 'a': open(); break;
      case 'b': case 'start': sfx.back(); setCat(0); break;
      case 'select': case 'x': soundOn = !soundOn; localStorage.setItem('ds-sound', soundOn ? 'on' : 'off'); syncPill(); blip([700]); break;
      case 'y': detailEl.scrollBy({ top: 120, behavior: 'smooth' }); break;
    }
  }
  const KEYS = { ArrowLeft:'left', ArrowRight:'right', ArrowUp:'up', ArrowDown:'down', q:'l', Q:'l', e:'r', E:'r', PageUp:'l', PageDown:'r' };
  document.addEventListener('keydown', ev => {
    if (ev.altKey || ev.ctrlKey || ev.metaKey) return;
    const inMenu = ev.target.closest?.('#bottom-screen') || ev.target === document.body;
    if (!inMenu) return;
    const k = KEYS[ev.key] || (ev.key === 'Enter' && ev.target.classList.contains('tile') ? 'a' : null) || (ev.key === 'Escape' ? 'b' : null);
    if (!k) return;
    ev.preventDefault(); press(k);
    const btn = document.querySelector(`.d-${k}, .b-${k}`);
    if (btn) { btn.classList.add('pressed'); setTimeout(() => btn.classList.remove('pressed'), 120); }
  });
  tabsEl.addEventListener('click', ev => { const b = ev.target.closest('.tab'); if (b) setCat(+b.dataset.i, false); });
  gridEl.addEventListener('click', ev => {
    const t = ev.target.closest('.tile'); if (!t) return;
    const i = +t.dataset.i;
    if (i === sel) open(); else select(i);
    // On phones the screens are stacked: bring the detail screen into view after a tap.
    const top = $('#top-screen').getBoundingClientRect();
    if (top.top < -40 || top.top > innerHeight) $('#top-screen').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  toggle.addEventListener('click', () => press('select'));
  document.querySelectorAll('[data-dir],[data-key]').forEach(b =>
    b.addEventListener('click', () => press(b.dataset.dir || b.dataset.key)));

  // ---- Boot ----
  const start = CATEGORIES.findIndex(c => '#' + c.id === location.hash);
  cat = start < 0 ? 0 : start;
  syncPill(); renderTabs(); renderGrid(); renderDetail();
  const boot = $('#boot');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  setTimeout(() => boot.classList.add('done'), reduced ? 0 : 1300);
})();
