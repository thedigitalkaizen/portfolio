/* Hanif Shaikh — portfolio content. Edit text and numbers here; js/main.js only draws it. */
window.SITE = (() => {
const S = 'media/shots/';
return {

CONTACT: {
  email: 'info.thedigitalkaizen@gmail.com',
  phone: '+91 76664 59020',
  wa: '917666459020',
  linkedin: 'https://www.linkedin.com/in/hanifshaikh268/',
  // Contact form → CRM. In the Kaizen CRM (owner login): add a client called "Portfolio",
  // open its Lead API panel, create a key, and paste it below. Empty = the form falls back
  // to email and WhatsApp, as before.
  leadApi: 'https://script.google.com/macros/s/AKfycbx6EB2OdR0G_ALa753jCtawTBJqDJpvrKc3ipHGpTo6YASbF9d78AUZNH4ba4ZoHTRzKQ/exec',
  leadKey: '',
},

// Stats bar — Hanif's own numbers.
STATS: [
  { value: '50+', label: 'projects built' },
  { value: '50+', label: 'live online' },
  { value: '15+', label: 'CRMs & systems' },
  { value: '500+', label: 'reels produced' },
],

// The AI agent team that wanders the page. Each one points at something and reports a task.
AGENTS: [
  { name: 'Ads agent', color: '#3B82F6', tasks: ['Testing 6 new hooks', 'Moving budget to the winner', 'Pausing a tired creative', 'Checking cost per lead'] },
  { name: 'CRM agent', color: '#10B981', tasks: ['Routing a lead to the right branch', 'Logging a callback', 'Merging a duplicate', 'Alerting the branch head'] },
  { name: 'Content agent', color: '#EC4899', tasks: ['Drafting a Reel script', 'Writing 3 carousel hooks', 'Planning next week', 'Fixing a caption'] },
  { name: 'Design agent', color: '#8B5CF6', tasks: ['Cropping a cover', 'Checking contrast', 'Aligning this grid', 'Picking a blue'] },
  { name: 'Analytics agent', color: '#F59E0B', tasks: ['Reading yesterday’s ROAS', 'Spotting a drop-off', 'Building the weekly report', 'Tagging UTMs'] },
  { name: 'Automation agent', color: '#06B6D4', tasks: ['Sending a WhatsApp template', 'Scheduling a follow-up', 'Syncing Meta leads', 'Running the hourly job'] },
  { name: 'SEO agent', color: '#22C55E', tasks: ['Writing a meta title', 'Adding schema', 'Checking page speed', 'Fixing a broken link'] },
  { name: 'QA agent', color: '#F43F5E', tasks: ['Testing on a phone', 'Checking the form', 'Clicking every button', 'Signing off ✓'] },
  { name: 'Google Ads agent', color: '#4285F4', tasks: ['Adding negative keywords', 'Raising a bid on a winner', 'Writing RSA headlines', 'Checking search terms'] },
  { name: 'Pixel agent', color: '#A855F7', tasks: ['Firing a Lead event', 'Matching CAPI events', 'Checking event match quality', 'Deduplicating events'] },
  { name: 'Landing page agent', color: '#14B8A6', tasks: ['Shortening the form', 'Testing a new headline', 'Moving the CTA up', 'Compressing images'] },
  { name: 'Copy agent', color: '#FB923C', tasks: ['Rewriting a headline', 'Cutting 40 words', 'Writing the ad primary text', 'Testing a new offer line'] },
  { name: 'Video agent', color: '#E11D48', tasks: ['Cutting a 15s hook', 'Adding captions', 'Exporting 9:16', 'Syncing the voiceover'] },
  { name: 'Research agent', color: '#0EA5E9', tasks: ['Reading competitor ads', 'Listing customer objections', 'Mapping the funnel', 'Finding a new angle'] },
  { name: 'WhatsApp agent', color: '#25D366', tasks: ['Replying in 30 seconds', 'Sending the brochure', 'Booking a counselling call', 'Tagging a hot lead'] },
  { name: 'Report agent', color: '#EAB308', tasks: ['Pulling spend by campaign', 'Writing the client summary', 'Charting cost per lead', 'Sending the Monday report'] },
],

// Paste your IDs to switch tracking on (empty = off). GA4 looks like G-XXXXXXX; the Meta Pixel ID is a number.
ANALYTICS: { ga4: '', metaPixel: '' },

TICKER: ['Meta Ads', 'Google Ads', 'Lead generation', 'CRM', 'Landing pages', 'Pixel + CAPI', 'Automation', 'WhatsApp', 'Reels', 'Content strategy', 'SEO', 'Analytics', 'AI workflows'],

// Brands (flip cards). Front = name & sector, back = what I did.
BRANDS: [
  { ini: 'AS', name: 'Akbar Study Abroad', color: '#E11D48', look: 'bold', site: 'akbarstudy.com', sector: 'Education · study abroad', did: ['Meta Ads & lead generation', 'Lead Ops CRM built in-house', 'AI automation & WhatsApp follow-up'] },
  { ini: 'TC', name: 'Akbar Training Center', color: '#DC2626', look: 'caps', site: 'akbartrainingcenter.bh', sector: 'Aviation training · Bahrain', did: ['Meta lead campaigns', 'Social media', 'Branch landing pages'] },
  { ini: 'AU', name: 'Akbar Umrah', color: '#059669', look: 'serif', site: '', sector: 'Pilgrimage travel', did: ['Meta & Google Ads', 'Lead generation', 'Seasonal campaigns'] },
  { ini: 'AT', name: 'Akbar Travels', color: '#2563EB', look: 'bold', site: '', sector: 'Travel & tourism', did: ['Paid social', 'Offer creatives', 'Lead handling'] },
  { ini: 'AA', name: 'Akbar Academy', color: '#0EA5E9', look: 'caps', site: 'akbaracademy.com', sector: 'Aviation academy', did: ['Multi-country lead campaigns', 'Google Business profiles', 'WhatsApp follow-ups'] },
  { ini: 'SR', name: 'Saquib Realtors', color: '#0F766E', look: 'serif', site: '', sector: 'Real estate · UAE', did: ['Real estate marketing'] },
  { ini: 'AF', name: 'Auroflair', color: '#A855F7', look: 'serif', site: '', sector: 'D2C · perfume', did: ['UGC creative testing', 'CBO campaign structure', 'Post-purchase email flow'] },
  { ini: 'ST', name: 'Al Sabahat Tours', color: '#D97706', look: 'caps', site: '', sector: 'Tours & travel', did: ['Group package campaigns', 'Creatives', 'Lead forms'] },
  { ini: 'FZ', name: 'Flavourzy', color: '#EA580C', look: 'bold', site: '', sector: 'Food · D2C', did: ['Social media', 'Ad creatives', 'Online sales push'] },
  { ini: 'AR', name: 'Allahrakha Catering', color: '#B45309', look: 'serif', site: '', sector: 'Hospitality', did: ['Local lead generation', 'Event creatives', 'Enquiry handling'] },
  { ini: 'SA', name: 'Scholar Academy', color: '#4F46E5', look: 'mono', site: '', sector: 'Test prep', did: ['Admission campaigns', 'Landing pages', 'Lead follow-up'] },
],

// "What I bring" — each line points to the section that proves it.
BRING: [
  ['Marketing and building, in one person', 'I run the ads and I build what happens after the click — no hand-off gap.', '#work', 'See the builds'],
  ['Numbers first', 'CAC, ROAS, CPL and show-up rate decide every move, not vanity metrics.', '#cases', 'See the results'],
  ['Systems, not just campaigns', 'CRMs, tracking, routing and dashboards so no lead is lost.', '#leadops', 'See Lead Ops'],
  ['Content at volume', 'A faceless Reels pipeline and a planned calendar that keep brands posting.', '#reels', 'See the reels'],
  ['AI-native, practically', 'AI in the workflow — scripts, voiceovers, replies and reports — with human sign-off.', '#process', 'See how I work'],
  ['Multi-market', 'Campaigns across India and the Gulf: Bahrain, UAE, KSA, Qatar and Oman.', '#brands', 'See the brands'],
],

// Case studies — Hanif's own figures.
CASES: [
  { tag: 'D2C · PERFUME', title: 'Scaling a beauty brand past ₹15 lakh a month',
    challenge: 'High CAC and stalled revenue on Meta after early wins.',
    strategy: 'Rebuilt the funnel around UGC angles, creative testing velocity and a retention email flow.',
    execution: 'Launched 40+ creative variants a month, structured CBO campaigns and a 6-email post-purchase flow.',
    results: [['4.8x', 'ROAS'], ['62%', 'lower CAC'], ['3.1x', 'revenue']] },
  { tag: 'B2C · LEAD GEN', title: 'Cutting cost per lead by more than half',
    challenge: 'Expensive, low-intent leads from broad Google Search campaigns.',
    strategy: 'Tightened match types, added intent-based landing pages and a lead-scoring layer.',
    execution: 'Rebuilt the account structure, wrote 12 landing-page variants and connected CRM conversion tracking.',
    results: [['218%', 'more MQLs'], ['65%', 'lower CPL'], ['5.8x', 'pipeline']] },
  { tag: 'INTERNATIONAL · MULTI-LOCATION', title: 'Filling calendars for an aviation academy',
    challenge: 'Weak sales and local presence across 6 countries: Bahrain, UAE, KSA, Qatar, Oman and India.',
    strategy: 'Geo-targeted lead campaigns plus optimised Google Business profiles and a review engine.',
    execution: 'Ran location-split Meta lead forms, WhatsApp follow-ups and a landing page per branch.',
    results: [['2,500+', 'leads a quarter'], ['38%', 'show-up rate'], ['5.2x', 'ROAS']] },
  { tag: 'AGENCY OPS · CRM BUILD', title: 'A sales CRM that costs nothing to run',
    challenge: 'A new agency needed a lead pipeline with team logins, without paying monthly per-seat software fees.',
    strategy: 'Use tools the team already has: Google Sheets as the database and Apps Script as the backend, with the front end on free static hosting.',
    execution: 'Built owner and team logins, a pipeline view, owner alerts and a Lead API so every website form drops straight into the CRM.',
    results: [['₹0', 'monthly software cost'], ['1 API', 'for every web form'], ['Live', 'since Nov 2026']],
    link: ['https://thedigitalkaizen.github.io/crm/', 'Open the CRM'] },
  { tag: 'CONTENT SYSTEM · PLANNING', title: 'A content plan built on research, not guesswork',
    challenge: 'The posting plan had something almost every day: hard to keep up, and not what grows a small account.',
    strategy: 'Researched what works by format: Reels for reach, carousels for saves and LinkedIn. Set a rhythm the team can actually keep.',
    execution: 'Built a calendar with a full year planned on one screen. Every tick syncs to a Google Sheet, so the whole team sees what is done.',
    results: [['300', 'posts planned for 2027'], ['3', 'posts a week'], ['1', 'shared sheet, no lost updates']],
    link: ['https://thedigitalkaizen.github.io/content-calendar/', 'Open the calendar'] },
  { tag: 'TRAVEL · WEBSITE CONCEPT', title: 'A booking-first homepage for a Konkan bus operator',
    challenge: 'Bookings run on a white-label ticketing system that cannot be restyled from outside, and customers mostly arrive on phones.',
    strategy: 'Design around the three things a traveller wants: search a route, ask on WhatsApp or call, in English or Marathi.',
    execution: 'Built a concept homepage with route cards, a timetable view, a WhatsApp quote form and a sticky Call, WhatsApp and Book bar on mobile.',
    results: [['2', 'languages: English & मराठी'], ['1 tap', 'to call, WhatsApp or book'], ['Live', 'concept preview']],
    link: ['https://thedigitalkaizen.github.io/Kokanbus/', 'See the concept'] },
],

// Lead Ops result tiles — DEMO values (XX) until real figures are supplied.
RESULTS: [
  { value: 'XX+', label: 'leads handled a month' },
  { value: 'XX%', label: 'faster first contact' },
  { value: 'XX', label: 'hours saved a week' },
  { value: 'XX%', label: 'more leads followed up' },
],
// Shown instead of RESULTS while any value above still contains XX.
RESULT_POINTS: [
  'Every Meta lead lands in the CRM on its own — no spreadsheets',
  'Each lead is routed to the right branch and counsellor',
  'Follow-ups go out on WhatsApp automatically',
  'Managers see every branch in one dashboard',
],

LEADOPS: [
  ['Meta Ads, synced every hour', 'Spend, leads and cost per lead pulled from Meta into the CRM automatically — no exports, no copy-paste.', 'leadops-meta-ads'],
  ['Landing pages that track properly', 'A landing page for each branch, with the Meta Pixel and Conversions API, so every lead is counted once and credited right.', 'leadops-landing-pages'],
  ['Every lead to the right branch', 'Each lead is assigned to the right branch the moment it arrives, and the branch manager is alerted.', 'leadops-overview'],
  ['Follow-up that runs itself', 'Scheduled automations and approved WhatsApp templates, so no lead waits for a reply.', 'leadops-automation'],
  ['From enquiry to visa', 'Applications, offers, deadlines and visa status in one place — plus an app for students.', 'leadops-applications'],
],

CATS: { systems: 'Systems & CRM', apps: 'Apps', web: 'Websites', content: 'Content & video' },
PROJECTS: [
  { cat: 'systems', title: 'Lead Ops', for: 'Akbar Study Abroad · in-house', text: 'The CRM the study-abroad team runs on — from the Meta ad to the visa.', points: ['Meta Ads synced in every hour', 'Leads auto-assigned to the right branch', 'Applications, deadlines and a student app'], tags: ['Apps Script', 'Meta Marketing API', 'Pixel + CAPI', 'WhatsApp'], img: S + 'leadops-overview.webp', video: 'media/leadops-demo.mp4', badge: 'Private · figures blurred' },
  { cat: 'web', title: 'Agency website', for: 'Own studio', text: 'A fast static site with its own build system, made to turn ad clicks into calls.', points: ['Industry landing pages for ads', 'Book-a-call with an email code', 'Requests drop straight into the CRM'], tags: ['HTML/CSS/JS', 'Node build', 'GitHub Actions', 'Schema'], img: S + 'site.webp', tall: true, url: 'https://thedigitalkaizen.github.io/Kaizen/' },
  { cat: 'systems', title: 'Agency CRM', for: 'Own studio', text: 'A sales pipeline on Google Sheets — free to host, with logins for the team.', points: ['Owner and team logins', 'One-click booking-link emails', 'Lead API for every web form'], tags: ['Apps Script', 'Google Sheets', 'GitHub Pages'], img: S + 'crm.webp', url: 'https://thedigitalkaizen.github.io/crm/' },
  { cat: 'systems', title: 'Content calendar', for: 'Own studio', text: 'A year of posts on one screen; every tick syncs to a Google Sheet.', points: ['Month, year and search views', '3-a-week rhythm built in', 'Add content from the page'], tags: ['JavaScript', 'Apps Script', 'Google Sheets'], img: S + 'calendar.webp', tall: true, url: 'https://thedigitalkaizen.github.io/content-calendar/' },
  { cat: 'systems', title: 'WhatsApp auto-replier', for: 'White-label product', text: 'An AI assistant that answers WhatsApp enquiries for a business, in its own voice.', points: ['WhatsApp Cloud API webhook', 'AI replies from the business’s own info', 'Ready for one-click hosting'], tags: ['Node.js', 'WhatsApp API', 'AI', 'Docker'], chat: true, badge: 'Demo chat' },
  { cat: 'apps', title: 'Kaizen Fit Coach', for: 'SaaS for gym coaches', text: 'Coaches add a client in one click; clients log every set from their phone.', points: ['73-exercise library and muscle map', 'Set-by-set logging and progress', 'One hub for every coach'], tags: ['Apps Script', 'PWA', 'Licensing'], img: S + 'fitcoach-site.webp', tall: true, url: 'https://thedigitalkaizen.github.io/KaizenFitCoach/', video: 'media/fitcoach.mp4' },
  { cat: 'apps', title: 'SocialPilot', for: 'Prototype', text: 'A social-media operating system in one file — plan, write, schedule and read results.', points: ['Dashboard with what’s working', 'AI suggestions for what to post next', 'Runs offline from a single file'], tags: ['JavaScript', 'AI', 'Single file'], img: S + 'socialpilot.webp', badge: 'Prototype' },
  { cat: 'apps', title: 'Kaizen Fit', for: 'Personal app', text: 'An offline gym tracker with a real anatomy map — and data locked with your PIN.', points: ['AES-encrypted on the phone', 'Works with no internet', 'Installable app'], tags: ['PWA', 'Web Crypto', 'IndexedDB'], img: S + 'fitgym.webp', phone: true, url: 'https://thedigitalkaizen.github.io/KaizenFit/' },
  { cat: 'apps', title: 'Turf Cricket Pro', for: 'Side project', text: 'Ball-by-ball scoring for weekend turf matches, built to fit one phone screen.', points: ['Live scoring pad', 'Scorecards and match history', 'Works offline'], tags: ['PWA', 'JavaScript'], img: S + 'cricket.webp', phone: true, url: 'https://hanif-243.github.io/turf-cricket-pro/' },
  { cat: 'apps', title: 'Punch 2027', for: 'Personal tool', text: 'One-tap punch in and out that writes straight to my attendance sheet.', points: ['PIN-protected', 'Syncs to Google Sheets', 'A year-in-review screen'], tags: ['PWA', 'Apps Script'], img: S + 'punch.webp', phone: true, url: 'https://hanif-243.github.io/Attendance/' },
  { cat: 'web', title: 'Konkan bus redesign', for: 'Concept · travel', text: 'A booking-first homepage concept for a Mumbai–Konkan bus operator.', points: ['Search card up front', 'Coach types and routes', 'Seasonal offers banner'], tags: ['HTML/CSS', 'UX', 'Concept'], img: S + 'kokanbus.webp', tall: true, url: 'https://thedigitalkaizen.github.io/Kokanbus/', badge: 'Concept' },
  { cat: 'content', title: 'Faceless Reels pipeline', for: 'Own studio', text: 'Write the beats in one file; voiceover, motion and render come out the other end.', points: ['AI voiceover with timing', 'Motion graphics from HTML', 'Covers made from the hook'], tags: ['HyperFrames', 'Python', 'TTS', 'FFmpeg'], poster: 'media/poster/launch.webp', video: 'media/launch.mp4' },
  { cat: 'content', title: 'Lead Ops walkthrough', for: 'Personal', text: 'A one-minute walkthrough cut from rebuilt demo dashboards, with every figure and name blurred.', points: ['Demo data only', 'Eight screens, one story', 'Cut with FFmpeg'], tags: ['HTML', 'Headless Chrome', 'FFmpeg'], poster: 'media/poster/leadops-demo.webp', video: 'media/leadops-demo.mp4' },
],

REELS: [
  ['01-agency-guessing', 'Is your agency guessing?'], ['02-meta-columns', 'The Meta columns that matter'],
  ['03-form-question', 'One form question that filters leads'], ['04-study-abroad-openers', 'Openers for study-abroad ads'],
  ['05-umrah-travel-winter', 'Umrah travel, winter season'], ['06-boost-vs-ads-manager', 'Boost vs Ads Manager'],
  ['07-december-ad-costs', 'Why December ads cost more'], ['08-how-we-pick-tests', 'How to pick what to test'],
  ['09-january-first-step', 'Your first step in January'],
],
VORTEX_SHOTS: ['leadops-overview', 'site', 'calendar', 'leadops-meta-ads', 'fitcoach-site', 'socialpilot', 'kokanbus', 'crm', 'leadops-automation'],


// Process — written as code, one file per step.
PROCESS: [
  ['Research', 'Who buys, and why.', ['Customer interviews & comments', 'Competitor ad library', 'Funnel drop-off map'], 'search'],
  ['Strategy', 'One offer, one funnel.', ['A clear promise', 'Ad → page → CRM → call', 'Cost per qualified lead as the goal'], 'compass'],
  ['Content', "Test, don't guess.", ['12 hooks to test', 'Reels & carousels', 'Landing page v1 → v3'], 'pen'],
  ['Launch', 'Tracked from day one.', ['Pixel + Conversions API checked', 'CRM routing live', 'Campaigns published'], 'rocket'],
  ['Optimise', 'Cut losers, feed winners.', ['Pause weak creatives', 'Scale ad sets under target', 'Retest the top hooks'], 'sliders'],
  ['Report', 'One page, every Monday.', ['Leads, CPL and ROAS', 'What changed', 'What happens next'], 'chart'],
  ['Scale', 'Double down on what works.', ['Budget moves to winners', 'Next city or market', 'Repeat the loop'], 'trend'],
],

// Toolkit sphere — groups light up their tools.
TOOLGROUPS: [
  ['Paid media', 'Ads that pay back.', ['Meta Ads', 'Google Ads', 'Pixel + CAPI', 'Lead forms', 'UTM', 'Ad Library']],
  ['CRM & automation', 'Nothing falls through.', ['Apps Script', 'Google Sheets', 'WhatsApp API', 'Webhooks', 'Email flows', 'HubSpot']],
  ['Content & design', 'Made to stop the scroll.', ['Canva', 'Photoshop', 'Figma', 'CapCut', 'HyperFrames', 'Premiere']],
  ['Web & build', 'Pages that load and convert.', ['HTML/CSS/JS', 'WordPress', 'Node.js', 'PWA', 'GitHub Pages', 'Netlify']],
  ['Data & AI', 'Decide with numbers, ship with AI.', ['GA4', 'Looker Studio', 'Claude', 'ChatGPT', 'Notion', 'SEO']],
],

CERTS: [
  ['G', 'Google Ads', 'Search & Measurement'], ['M', 'Meta', 'Certified Media Buyer'], ['Hs', 'HubSpot', 'Inbound Marketing'],
  ['Cr', 'Coursera', 'Digital Marketing'], ['in', 'LinkedIn Learning', 'Content Strategy'], ['GA', 'Google Analytics', 'GA4 Certified'],
],

// Only real reviews go here. These three come from Hanif's earlier site (shaikhhanif.netlify.app).
TESTIMONIALS: [
  { quote: 'Hanif transformed our paid spend into a real growth engine. ROAS nearly doubled in one quarter and reporting was finally something I could trust.', name: 'Amaan Shaikh', role: 'Founder, Auroflair' },
  { quote: 'One of the sharpest performance marketers I’ve worked with. He thinks in funnels and numbers, not vanity metrics — and it shows in the pipeline.', name: 'Haris Rahim', role: 'Head of Growth, Akbar Study Abroad' },
  { quote: 'Creative that actually converts. Our cost per lead dropped by half while volume went up. Genuinely a partner, not just a freelancer.', name: 'Sara Khan', role: 'Marketing Lead' },
],

// SAMPLE_REVIEWS: placeholders to preview the 50+ review wall. They are NOT real.
// They only show on localhost or with ?demo=reviews — never on the live site.
// Replace them with real client reviews (add to TESTIMONIALS) before going public.
SAMPLE_REVIEWS: [
  { quote: 'Our enquiries finally came with the details we needed. Follow-ups stopped slipping.', name: 'Client name XX', role: 'Education · XX' },
  { quote: 'He set up the pixel properly for the first time. Reporting now matches the CRM.', name: 'Client name XX', role: 'Real estate · XX' },
  { quote: 'Clear weekly reports, no jargon. I always know where the money went.', name: 'Client name XX', role: 'D2C brand · XX' },
  { quote: 'The WhatsApp follow-up flow alone paid for the project.', name: 'Client name XX', role: 'Travel · XX' },
  { quote: 'Fast, honest and calm under pressure during our launch week.', name: 'Client name XX', role: 'Retail · XX' },
  { quote: "He killed the ads that weren't working on day three. No ego, just results.", name: 'Client name XX', role: 'Clinic · XX' },
  { quote: 'Landing page went live in days, not weeks, and it converts better than the old one.', name: 'Client name XX', role: 'Coaching · XX' },
  { quote: 'Our team actually uses the CRM he built. That never happened before.', name: 'Client name XX', role: 'Education · XX' },
  { quote: 'Explains numbers in a way the whole team understands.', name: 'Client name XX', role: 'Hospitality · XX' },
  { quote: 'The Reels plan gave us three months of content in one sitting.', name: 'Client name XX', role: 'Food brand · XX' },
  { quote: 'He thinks like an owner, not an agency.', name: 'Client name XX', role: 'Consulting · XX' },
  { quote: 'Lead quality went up and our sales team noticed in the first month.', name: 'Client name XX', role: 'Real estate · XX' },
  { quote: 'Very structured. Every test had a reason and a result.', name: 'Client name XX', role: 'SaaS · XX' },
  { quote: 'He fixed tracking we had been paying for and never got working.', name: 'Client name XX', role: 'E-commerce · XX' },
  { quote: 'Our cost per lead dropped by XX% while volume stayed up.', name: 'Client name XX', role: 'Education · XX' },
  { quote: 'Great at turning a messy brief into a clear plan.', name: 'Client name XX', role: 'Events · XX' },
  { quote: 'Replies quickly, delivers on time, and flags problems early.', name: 'Client name XX', role: 'Travel · XX' },
  { quote: 'The automation saves our counsellors hours every week.', name: 'Client name XX', role: 'Education · XX' },
  { quote: "He built our dashboard in Sheets and it's the first thing I open every morning.", name: 'Client name XX', role: 'Retail · XX' },
  { quote: 'Creative testing was organised for the first time — hooks, angles, formats.', name: 'Client name XX', role: 'D2C brand · XX' },
  { quote: 'We stopped guessing which branch was performing. Now we know.', name: 'Client name XX', role: 'Multi-branch business · XX' },
  { quote: 'He understood our audience in the Gulf better than we did.', name: 'Client name XX', role: 'Umrah & travel · XX' },
  { quote: 'Honest about what would not work, which saved us money.', name: 'Client name XX', role: 'Startup · XX' },
  { quote: 'The website looks premium and loads fast on phones.', name: 'Client name XX', role: 'Catering · XX' },
  { quote: 'Our show-up rate improved once the reminders went out automatically.', name: 'Client name XX', role: 'Coaching · XX' },
  { quote: 'Good with both ads and the tech behind them — rare combination.', name: 'Client name XX', role: 'Agency partner · XX' },
  { quote: 'Set up Google Ads from scratch with clean structure and naming.', name: 'Client name XX', role: 'Clinic · XX' },
  { quote: 'Our team learned a lot just from working alongside him.', name: 'Client name XX', role: 'Education · XX' },
  { quote: 'Strategy, execution and reporting from one person. Easy to work with.', name: 'Client name XX', role: 'Hospitality · XX' },
  { quote: 'Every lead now has an owner and a next step.', name: 'Client name XX', role: 'Real estate · XX' },
  { quote: 'He made our brand look consistent across every post.', name: 'Client name XX', role: 'Fashion · XX' },
  { quote: 'The monthly review calls are the most useful hour of my month.', name: 'Client name XX', role: 'Founder · XX' },
  { quote: 'ROAS went from XX to XX in one quarter.', name: 'Client name XX', role: 'E-commerce · XX' },
  { quote: 'He built a system, not just a campaign.', name: 'Client name XX', role: 'Education · XX' },
  { quote: 'No long contracts, no fluff — just work that moves numbers.', name: 'Client name XX', role: 'Small business · XX' },
  { quote: 'Our ad account was a mess. He cleaned it up in a week.', name: 'Client name XX', role: 'Retail · XX' },
  { quote: 'Very good at spotting where leads drop off in the funnel.', name: 'Client name XX', role: 'SaaS · XX' },
  { quote: 'The lead form changes alone lifted conversions by XX%.', name: 'Client name XX', role: 'Coaching · XX' },
  { quote: 'Patient with our team and very clear with instructions.', name: 'Client name XX', role: 'Travel · XX' },
  { quote: "He handled Meta, Google and WhatsApp so we didn't need three vendors.", name: 'Client name XX', role: 'Clinic · XX' },
  { quote: 'Our Reels started getting saves and DMs, not just views.', name: 'Client name XX', role: 'Food brand · XX' },
  { quote: 'Smart with budget. Small spend, real results.', name: 'Client name XX', role: 'Startup · XX' },
  { quote: 'The CRM handles all our branches without confusion.', name: 'Client name XX', role: 'Multi-branch business · XX' },
  { quote: 'He documents everything, so nothing depends on one person.', name: 'Client name XX', role: 'Agency partner · XX' },
  { quote: 'Our sales calls are with better-qualified people now.', name: 'Client name XX', role: 'Consulting · XX' },
  { quote: 'The website, ads and follow-up finally work as one system.', name: 'Client name XX', role: 'Education · XX' },
  { quote: 'Quick to adapt when the market changed mid-campaign.', name: 'Client name XX', role: 'Real estate · XX' },
  { quote: 'Reliable. I never have to chase him for an update.', name: 'Client name XX', role: 'Founder · XX' },
  { quote: 'He turned our WhatsApp chaos into a proper pipeline.', name: 'Client name XX', role: 'Travel · XX' },
  { quote: 'Would hire again without a second thought.', name: 'Client name XX', role: 'D2C brand · XX' }
],

FAQ: [
  ['What do you actually do?', 'Performance marketing — Meta and Google Ads — plus the systems behind it: landing pages, tracking, CRM, WhatsApp follow-up and reporting. I plan it, build it and run it.'],
  ['Do you only run ads, or build too?', 'Both. Most of the systems on this page — CRMs, dashboards, apps and the content pipeline — I built myself.'],
  ['Which industries have you worked in?', 'Education and study abroad, aviation training, travel and Umrah, D2C (perfume and food), hospitality and test prep — across India and the Gulf.'],
  ['Do you take freelance projects?', 'Yes, selected projects — campaigns, CRM builds, landing pages and content systems. Message me with what you need.'],
  ['How do you report results?', 'One clear weekly report: leads, cost per lead, ROAS and what changes next. No vanity metrics.'],
  ['How quickly do you reply?', 'Within a day on WhatsApp or email.'],
],

};
})();
