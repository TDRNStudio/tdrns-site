// Still to fill in (German law, § 5 DDG, asks for a full name and a serviceable address).
// Until both are here, the Impressum and privacy pages say the details are being added.
// The c/o line and its number must stay: without them letters do not arrive (Impressum-Privatschutz).
const legal = { name: 'Mihai Ionel Cristian Danaila', address: 'c/o IP-Management #13552<br>Ludwig-Erhard-Str. 18<br>20459 Hamburg<br>Germany' };
export const legalComplete = Boolean(legal.name && legal.address);

// The wordmark, redrawn as vectors from Logo_B.jpeg. w = letter width, col = its share of the full logo.
export const letters = [
  { x: 253, w: 260, col: 294, word: 'Think', line: 'Start from a real problem, often one of our own.', d: 'M253 837H513V868H399V1036H366V868H253Z' },
  { x: 547, w: 258, col: 268, word: 'Design', line: 'Decide how it should feel to use before it is built.', d: 'M547 837H705C761 837 805 881 805 937S761 1036 705 1036H547V1004H700C740 1004 772 975 772 936S740 868 700 868H547Z' },
  { x: 815, w: 273, col: 315, word: 'Refine', line: 'Test it, cut what gets in the way, fix the small things.', d: 'M815 837H1018C1057 837 1088 865 1088 898S1057 958 1018 958H964L1076 1036H1015L869 927H1013C1036 927 1053 914 1053 897S1036 868 1013 868H837Z' },
  { x: 1130, w: 245, col: 277, word: 'Navigate', line: 'Watch how people use it and correct the course.', d: 'M1130 826L1342 982V837H1375V1048L1163 891V1036H1130Z' },
  { x: 1407, w: 271, col: 271, word: 'Ship', line: 'Release it finished, then look after it.', d: 'M1663 837L1644 868H1475C1455 868 1441 879 1441 894S1455 920 1475 920H1615C1653 920 1678 946 1678 978S1650 1036 1615 1036H1415L1433 1004H1611C1631 1004 1643 993 1643 978S1631 952 1611 952H1470C1432 952 1407 927 1407 894S1435 837 1470 837Z' },
];
const word = `<ol class="word">${letters.map(l => `<li><svg style="--w:${(l.w / l.col * 100).toFixed(2)}%" viewBox="${l.x} 826 ${l.w} 222" aria-hidden="true"><path d="${l.d}"/></svg><div><b>${l.word}</b><p>${l.line}</p></div></li>`).join('')}</ol>`;

const files = `<figure class="files"><div class="sheet"><p>Before</p><ul><li>IMG_2041.jpg</li><li>scan (3) final.pdf</li><li>Untitled-7.xlsx</li></ul></div><div class="sheet after"><p>After</p><ul><li>2026-12-04 receipt.jpg</li><li>2026-12-09 contract.pdf</li><li>2026-12-15 budget.xlsx</li></ul></div><figcaption>An example of the kind of job we mean: a folder that sorts and names itself.</figcaption></figure>`;

const card = (x, r, face) => `<g transform="translate(${x} 34) rotate(${r} 60 84)"><rect width="120" height="168" rx="14" fill="#fff"/>${face}</g>`;
const sun = '<circle cx="60" cy="84" r="30" fill="#f7b52c"/>';
const back = '<rect x="9" y="9" width="102" height="150" rx="8" fill="#5a2ea6"/><path d="M60 46L88 84L60 122L32 84Z" fill="#8f63dc"/>';
const cards = `<svg class="cards" viewBox="0 0 460 236" role="img" aria-label="Three playing cards. Two show the same sun, one is face down.">${card(30, -7, sun)}${card(170, 2, back)}${card(310, 8, sun)}</svg>`;

// News: newest first. Copy one entry, change its id, date and text, then run the build.
const posts = [
  { id: 'two-more-games', date: '2026-12-23', when: '23 December 2026', title: 'Two more games on the way', body: `<p><b>PaperPlane Odyssey</b> is a calm flying game: one finger, one paper plane and a trail of glowing rings through the forest.</p><p><b>Wayspark</b> follows Vega, a lost astronaut who brings dark planets back to life on the way home.</p><p>Both are coming soon to Android, like Wobble Wood, Zing and KiloFit. Nothing is released yet. When something is, you will read it here.</p>` },
  { id: 'five-words', date: '2026-12-21', when: '21 December 2026', title: 'Five letters, five words', body: `<p>TDRNS now stands for Think, Design, Refine, Navigate, Ship. Each letter is a step we go through with everything we make, in that order.</p><p>The website changed along with it. Games, apps and solutions each have their own page, and this one is where we will post releases and progress.</p>` },
  { id: 'workbench', date: '2026-12-21', when: '21 December 2026', title: 'What we are working on', body: `<p><b>Wobble Wood</b>, our block-building game for Android, is finished enough to test. We are about to try it on real phones.</p><p><b>KiloFit</b>, which compresses photos to an exact size in KB, has its first version built and is being prepared for Google Play.</p><p><b>Zing: Matching Cards</b>, a memory game, is still in development.</p>` },
];

const head = (t, lead, cls = '') => `<section class="band head ${cls}"><h1>${t}</h1><p class="lead">${lead}</p></section>`;

export const pages = [
{ path: '/', title: 'TDRNS Studio: games, apps and solutions', desc: 'TDRNS is an independent studio making games, apps and practical software. Think. Design. Refine. Navigate. Ship.', body: `
<section class="band hero">
<h1 class="sr">TDRNS: Think. Design. Refine. Navigate. Ship.</h1>
${word}
<p class="lead">TDRNS is an independent studio making games, apps and practical software.</p>
</section>
<section class="shelves" aria-label="What we make">
<a class="shelf games" href="/games/"><div><h2>TDRNS Games</h2><p>Small games that are easy to pick up. Stack blocks in Wobble Wood, glide through forests in PaperPlane Odyssey, relight planets in Wayspark or find pairs in Zing. All coming soon.</p><span class="go">See the games</span></div><img src="/assets/wobble-bridge.webp" width="600" height="1067" alt="Wobble Wood on a phone: a green arch over two teal pillars on a wooden board"></a>
<a class="shelf apps" href="/apps/"><div><h2>TDRNS Apps</h2><p>Apps that do one job well. KiloFit gets a photo down to the exact size a form asks for. Coming soon.</p><span class="go">See the apps</span></div><img src="/assets/kilofit-icon.webp" width="512" height="512" alt="KiloFit app icon: a photo being pressed down to size"></a>
<a class="shelf sol" href="/solutions/"><div><h2>TDRNS Solutions</h2><p>Tools, automations and templates that take repetitive work off your hands.</p><span class="go">See the solutions</span></div><div class="mini" aria-hidden="true"><s>scan (3) final.pdf</s><b>2026-12-09 contract.pdf</b></div></a>
</section>
<section class="band latest"><h2>TDRNS News</h2><ul>${posts.slice(0, 3).map(p => `<li><time datetime="${p.date}">${p.when}</time><a href="/news/#${p.id}">${p.title}</a></li>`).join('')}</ul></section>` },

{ path: '/games/', title: 'TDRNS Games', desc: 'Games by TDRNS Studio, coming soon to Android: Wobble Wood, PaperPlane Odyssey, Wayspark and Zing: Matching Cards.', body: `
${head('TDRNS Games', 'Games you understand in seconds and play at your own pace.', 'sky')}
<section class="band sky product"><div><h2>Wobble Wood</h2><p class="status">Coming soon to Android</p>
<p>How tall can you build before the tower wobbles? Drag wooden blocks onto the board, bridge two pillars, balance a roof on top, and hold it steady to raise the next flag.</p>
<ul class="facts"><li>Swipe to spin the board and line up the next block</li><li>Turn, tip or fine-tune any piece before you place it</li><li>Plays offline, with no ads, purchases or accounts</li></ul><a class="next" href="/news/#workbench">See how it is coming along</a></div>
<div class="phones"><img loading="lazy" src="/assets/wobble-castle.webp" width="600" height="1067" alt="A castle of green arches and red roofs in Wobble Wood"><img src="/assets/wobble-star.webp" width="600" height="1067" alt="A celebration after reaching the next level in Wobble Wood"></div></section>
<section class="band dusk product"><div><h2>PaperPlane Odyssey</h2><p class="status">Coming soon to Android</p>
<p>Press, drag and let the plane glide. Follow a winding trail between tall trees, pass through the glowing rings and keep your chain going while the wind picks up.</p>
<ul class="facts"><li>Twelve forests, from morning mist to a night of falling stars</li><li>Sixteen folded planes, won by flying</li><li>No ads, purchases or accounts</li></ul><a class="next" href="/news/#two-more-games">Read the announcement</a></div>
<div class="phones"><img loading="lazy" src="/assets/paperplane-afterglow.webp" width="600" height="1067" alt="A paper plane passing through a glowing ring in a forest at dusk in PaperPlane Odyssey"><img loading="lazy" src="/assets/paperplane-northern-lights.webp" width="600" height="1067" alt="A paper plane flying through a dark forest under green northern lights"></div></section>
<section class="band teal product"><div><h2>Wayspark</h2><p class="status">Coming soon to Android</p>
<p>Vega is lost, far from home, among planets that have gone dark. Mine crystals, turn them into energy, bring each world back to life and launch for the next one.</p>
<ul class="facts"><li>Five worlds, from the red dust of Rubra to the floating islands of Fractis</li><li>Move with one finger; the mining laser starts by itself</li><li>Short expeditions, with a story that leads home</li></ul><a class="next" href="/news/#two-more-games">Read the announcement</a></div>
<div class="phones"><img loading="lazy" src="/assets/wayspark-rubra.webp" width="600" height="1067" alt="Vega at the base on the red planet Rubra, beside the rocket Swift, in Wayspark"><img loading="lazy" src="/assets/wayspark-luma.webp" width="600" height="1067" alt="Vega mining a pink crystal among glowing mushrooms on the planet Luma"></div></section>
<section class="band plum product"><div><h2>Zing: Matching Cards</h2><p class="status">Coming soon to Android</p><p>A memory game about finding pairs. Remember where the cards are, chain matches into combos, and play efficiently to earn up to three stars.</p></div>${cards}</section>` },

{ path: '/apps/', title: 'TDRNS Apps', desc: 'Apps by TDRNS Studio. KiloFit compresses photos to an exact size in KB, on your phone and offline. Coming soon to Android.', body: `
${head('TDRNS Apps', 'Apps that do one job and stay out of your way.', 'blue')}
<section class="band blue product"><div><h2>KiloFit</h2><p class="status">Coming soon to Android</p>
<p>Need a photo under 200 KB for a form, or ten photos under 10 MB for an email? Choose the size. KiloFit finds the sharpest result that fits.</p>
<ul class="facts"><li>Up to 50 photos at once, or a whole set fitted into one total size</li><li>Before and after comparison, down to single pixels</li><li>JPEG, PNG, WebP and HEIC photos</li><li>Photos are compressed on your phone. The app has no internet access</li><li>Free, with no ads and no account</li></ul><a class="next" href="/news/#workbench">See how it is coming along</a></div>
<img class="icon" src="/assets/kilofit-icon.webp" width="512" height="512" alt="KiloFit app icon: a photo being pressed down to size"></section>` },

{ path: '/solutions/', title: 'TDRNS Solutions', desc: 'Tools, automations, templates and AI skills by TDRNS Studio, for work that repeats itself.', body: `
${head('TDRNS Solutions', 'Practical software for the work that keeps repeating itself.', 'red')}
<section class="band red">${files}</section>
<section class="band"><h2>What belongs here</h2><dl class="rows">
<div><dt>Automation</dt><dd>Scripts that do the boring part of a task for you.</dd></div>
<div><dt>Tools</dt><dd>Small utilities with a single purpose.</dd></div>
<div><dt>Templates</dt><dd>Starting points with the first decisions already made.</dd></div>
<div><dt>Databases</dt><dd>Clean, structured data that is ready to use.</dd></div>
<div><dt>AI skills</dt><dd>Prompts, agents and workflows built around a real task.</dd></div>
</dl></section>
<section class="band ask"><h2>Nothing is released here yet</h2><p>We are choosing what to build first. If a task eats your time every week, tell us about it. It could become the first one.</p><a class="btn" href="mailto:hello@tdrns.com?subject=An%20idea%20for%20TDRNS%20Solutions">Send us an idea</a></section>` },

{ path: '/news/', title: 'TDRNS News', desc: 'Releases and progress from TDRNS Studio.', body: `
${head('TDRNS News', 'Releases and progress from the studio.')}
<section class="band posts">${posts.map(p => `<article id="${p.id}"><time datetime="${p.date}">${p.when}</time><div><h2>${p.title}</h2>${p.body}</div></article>`).join('')}</section>` },

{ path: '/about/', title: 'About TDRNS', desc: 'TDRNS stands for Think, Design, Refine, Navigate, Ship: the five steps behind everything the studio makes.', body: `
${head('About TDRNS', 'An independent software studio with a wide shelf and one way of working.')}
<section class="band hero"><h2>What the name means</h2>${word}</section>
<section class="band cols"><div><h2>What we make</h2><p>Most studios pick one kind of product. We make <a href="/games/">games</a>, <a href="/apps/">apps</a> and <a href="/solutions/">practical tools</a>, and take each of them through the same five steps.</p></div>
<div><h2>What you can expect</h2><ul class="facts"><li>A release does what its page says</li><li>It works the first time, with clear setup and sensible defaults</li><li>If something takes longer than it should, that is our bug, not yours</li><li>Small details count, down to the error messages</li></ul></div></section>` },

{ path: '/contact/', title: 'Contact TDRNS', desc: 'Get in touch with TDRNS Studio by email, Instagram or TikTok.', body: `
${head('Contact', 'Questions, bugs, ideas or press: one address for everything.')}
<section class="band"><a class="mail" href="mailto:hello@tdrns.com">hello@tdrns.com</a>
<p class="note">Reporting a bug? Tell us the product, your device and what happened just before it.</p>
<dl class="rows"><div><dt>Instagram</dt><dd><a href="https://www.instagram.com/tdrns_studio/" rel="me noopener">@tdrns_studio</a></dd></div><div><dt>TikTok</dt><dd><a href="https://www.tiktok.com/@tdrns.com" rel="me noopener">@tdrns.com</a></dd></div></dl></section>` },

{ path: '/legal/', title: 'Legal: TDRNS Studio', desc: 'Impressum, privacy policy and terms of use for tdrns.com.', body: `
${head('Legal', 'Who runs this site, what happens to your data, and the terms for using it.')}
<section class="band"><dl class="rows"><div><dt><a href="/impressum/">Impressum</a></dt><dd>Provider details required by German law.</dd></div><div><dt><a href="/privacy/">Privacy policy</a></dt><dd>What is processed when you visit this site or write to us.</dd></div><div><dt><a href="/terms/">Terms of use</a></dt><dd>The rules for using this website.</dd></div></dl><p class="note">Each app and game will have its own privacy policy, linked from its page.</p></section>` },

{ path: '/impressum/', noindex: true, title: 'Impressum: TDRNS Studio', desc: 'Provider details for tdrns.com.', body: `
${head('Impressum', 'Provider details under § 5 DDG (Angaben gemäß § 5 DDG).')}
<section class="band prose"><h2>Provider</h2><p>TDRNS Studio${legalComplete ? `<br>${legal.name}<br>${legal.address}` : ''}</p>${legalComplete ? '' : '<p>The full name and postal address of the provider are being added to this page. Until then, please write to the email address below.</p>'}<h2>Contact</h2><p>Email: <a href="mailto:hello@tdrns.com">hello@tdrns.com</a></p></section>` },

{ path: '/privacy/', title: 'Privacy policy: TDRNS Studio', desc: 'How tdrns.com handles personal data: no cookies, no analytics, no advertising.', body: `
${head('Privacy policy', 'We set no cookies and use no analytics, advertising or tracking on this website.')}
<section class="band prose"><p>Last updated: 21 December 2026. This policy covers tdrns.com. Apps and games have their own policies.</p>
<h2>Who is responsible</h2><p>TDRNS Studio, <a href="mailto:hello@tdrns.com">hello@tdrns.com</a>. ${legalComplete ? 'The full name and address are in the <a href="/impressum/">Impressum</a>.' : 'The full name and address are being added to the <a href="/impressum/">Impressum</a>.'}</p>
<h2>When you visit</h2><p>The site is hosted on GitHub Pages, a service of GitHub, Inc. in the United States. To deliver the pages and keep the service secure, GitHub processes technical data such as your IP address. We do not receive these logs. The legal basis is our legitimate interest in running a secure website (Art. 6(1)(f) GDPR). Data may be processed in the United States. GitHub explains the details and its transfer safeguards in the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">GitHub privacy statement</a>.</p>
<p>The font and images are served from this site. No content is loaded from other companies.</p>
<h2>When you write to us</h2><p>We use your email address and message to answer you. The legal basis is our legitimate interest in replying, or steps towards a contract if that is what you are writing about (Art. 6(1)(f) or (b) GDPR). Our mailbox runs on Google Workspace, so Google processes the messages for us. We delete them when they are no longer needed, unless the law requires us to keep them.</p>
<h2>Links to other sites</h2><p>Instagram and TikTok are plain links. Those companies receive data only if you open them, and their own policies then apply.</p>
<h2>Your rights</h2><p>You can ask for access to your data, correction, deletion, restriction or a portable copy, and you can object to processing based on legitimate interest. Write to <a href="mailto:hello@tdrns.com">hello@tdrns.com</a>. You can also complain to a data protection authority. The one for private organisations in Bavaria is the <a href="https://www.lda.bayern.de/" rel="noopener">Bayerisches Landesamt für Datenschutzaufsicht</a>.</p>
<h2>Changes</h2><p>If the site starts handling data differently, we will update this page first.</p></section>` },

{ path: '/paperplane/privacy/', title: 'Privacy policy: PaperPlane Odyssey', desc: 'PaperPlane Odyssey collects no personal data: no ads, no analytics, no account and no internet access.', body: `
${head('PaperPlane Odyssey: privacy policy', 'The game collects no personal data. It has no ads, no analytics, no account and no internet access.')}
<section class="band prose"><p>Last updated: 24 December 2026. This policy covers the Android game PaperPlane Odyssey by TDRNS Studio (studio.tdrns.paperplane).</p>
<h2>Who is responsible</h2><p>TDRNS Studio, <a href="mailto:hello@tdrns.com">hello@tdrns.com</a>. ${legalComplete ? 'The full name and address are in the <a href="/impressum/">Impressum</a>.' : 'The full name and address are being added to the <a href="/impressum/">Impressum</a>.'}</p>
<h2>What the game collects</h2><p>Nothing. The game does not ask Android for internet access, so it cannot send anything to us or to anyone else. It contains no advertising, does not use your advertising ID and sells nothing.</p>
<h2>What stays on your phone</h2><p>Your progress (rings, scores, medals, the planes and forests you unlocked) and your sound and vibration settings are saved on your phone. We cannot see them. They are deleted when you uninstall the game or clear its data. If Android backup is switched on, your phone may keep a copy in your own Google account. Google handles that copy, and you can switch it off in your phone's settings.</p>
<h2>Permissions</h2><p>The game uses one permission: vibration, for small taps you can feel. You can switch it off on the pause screen.</p>
<h2>Google Play</h2><p>You get the game from Google Play. Google processes data about downloads and, if you allow it on your phone, about crashes and performance. We see this as statistics and technical reports, without your name, and use it to fix problems. The legal basis is our legitimate interest in a game that works (Art. 6(1)(f) GDPR). Reviews you post on Google Play are public. The <a href="https://policies.google.com/privacy" rel="noopener">Google privacy policy</a> applies.</p>
<h2>If you help us test</h2><p>You join a closed test yourself, through our testers' group on Google Groups. The group holds the email address of your Google account, and Google Play uses it to let you install the test version. Other members cannot see your address. We use it only for the test. You can leave the group at any time, and we delete the list of members when the test is over. The legal basis is your consent (Art. 6(1)(a) GDPR), which you can withdraw at any time.</p>
<h2>How we protect and keep data</h2><p>Your progress is in the game's private storage, which Android keeps closed to other apps. It stays there until you uninstall the game or clear its data. Only TDRNS Studio can open the list of testers and our mailbox, and both are in Google accounts protected by two-step verification. We keep testers' addresses until the test is over, and emails only for as long as we need them to help you, unless the law requires us to keep them longer.</p>
<h2>When you open this page or write to us</h2><p>The link in the game opens this page in your browser. What happens then, and when you send us an email, is described in the <a href="/privacy/">privacy policy of tdrns.com</a>.</p>
<h2>Children</h2><p>The game is made for players aged 13 and over. It collects no data from anyone, whatever their age.</p>
<h2>Your rights</h2><p>You can ask for access to your data, correction, deletion, restriction or a portable copy, and you can object to processing based on legitimate interest. Write to <a href="mailto:hello@tdrns.com">hello@tdrns.com</a>. You can also complain to a data protection authority. The one for private organisations in Bavaria is the <a href="https://www.lda.bayern.de/" rel="noopener">Bayerisches Landesamt für Datenschutzaufsicht</a>.</p>
<h2>Changes</h2><p>If a later version handles data differently, we will update this page before that version is released.</p></section>` },

{ path: '/terms/', title: 'Terms of use: TDRNS Studio', desc: 'Terms for using the tdrns.com website.', body: `
${head('Terms of use', 'These terms cover the website. Apps, games and tools may come with their own.')}
<section class="band prose"><p>Last updated: 21 December 2026.</p>
<h2>Using the site</h2><p>You are free to read, link to and share these pages. Please do not try to disrupt the site or use it for anything unlawful.</p>
<h2>Our content</h2><p>The TDRNS name, logo, texts, images and product artwork belong to TDRNS Studio unless stated otherwise. The Archivo typeface is used under the SIL Open Font License. Ask before reusing them beyond what the law allows. Press may use the product images when writing about our products.</p>
<h2>Products in progress</h2><p>Some pages describe products that are not released yet. Features and dates can change.</p>
<h2>External links</h2><p>We check links when we add them, but other sites are run by other people. If one leads somewhere it should not, tell us and we will remove it.</p>
<h2>Liability</h2><p>We keep the information here accurate but cannot promise it is always complete or available. Our liability under the law, including for intent, gross negligence and injury to life, body or health, is not limited by these terms.</p>
<h2>Law</h2><p>German law applies. If you are a consumer, the mandatory protections of the country you live in still apply.</p></section>` },

{ path: '/404.html', noindex: true, title: 'Page not found: TDRNS Studio', desc: 'This page does not exist.', body: `
${head('This page does not exist', 'The link may be old or mistyped.')}
<section class="band"><a class="btn" href="/">Go to the homepage</a></section>` },
];
