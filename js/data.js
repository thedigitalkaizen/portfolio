/* Hanif Shaikh — portfolio content. Edit text and numbers here; js/main.js only draws it. */
window.SITE = (() => {
const S = 'media/shots/';
return {

CONTACT: {
  email: 'info.thedigitalkaizen@gmail.com',
  phone: '+91 76664 59020',
  wa: '917666459020',
  linkedin: 'https://www.linkedin.com/in/hanifshaikh268/',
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
  { name: 'Ads agent', color: '#B4873A', tasks: ['Testing 6 new hooks', 'Moving budget to the winner', 'Pausing a tired creative', 'Checking cost per lead'] },
  { name: 'CRM agent', color: '#2F6F5E', tasks: ['Routing a lead to Mumbai', 'Logging a callback', 'Merging a duplicate', 'Alerting the branch head'] },
  { name: 'Content agent', color: '#8A4B6E', tasks: ['Drafting a Reel script', 'Writing 3 carousel hooks', 'Planning next week', 'Fixing a caption'] },
  { name: 'Design agent', color: '#3E5C9A', tasks: ['Cropping a cover', 'Checking contrast', 'Aligning this grid', 'Picking a gold'] },
  { name: 'Analytics agent', color: '#6B5B2E', tasks: ['Reading yesterday’s ROAS', 'Spotting a drop-off', 'Building the weekly report', 'Tagging UTMs'] },
  { name: 'Automation agent', color: '#9A4A32', tasks: ['Sending a WhatsApp template', 'Scheduling a follow-up', 'Syncing Meta leads', 'Running the hourly job'] },
  { name: 'SEO agent', color: '#46607A', tasks: ['Writing a meta title', 'Adding schema', 'Checking page speed', 'Fixing a broken link'] },
  { name: 'QA agent', color: '#555049', tasks: ['Testing on a phone', 'Checking the form', 'Clicking every button', 'Signing off ✓'] },
],

TICKER: ['Meta Ads', 'Google Ads', 'Lead generation', 'CRM', 'Landing pages', 'Pixel + CAPI', 'Automation', 'WhatsApp', 'Reels', 'Content strategy', 'SEO', 'Analytics', 'AI workflows'],

// Brands (flip cards). Front = name & sector, back = what I did.
BRANDS: [
  { ini: 'AS', name: 'Akbar Study Abroad', sector: 'Education · study abroad', did: ['Meta Ads & lead generation', 'Lead Ops CRM built in-house', 'AI automation & WhatsApp follow-up'] },
  { ini: 'TC', name: 'Akbar Training Center', sector: 'Aviation training · Bahrain', did: ['Meta lead campaigns', 'Social media', 'Branch landing pages'] },
  { ini: 'AU', name: 'Akbar Umrah', sector: 'Pilgrimage travel', did: ['Meta & Google Ads', 'Lead generation', 'Seasonal campaigns'] },
  { ini: 'AT', name: 'Akbar Travels', sector: 'Travel & tourism', did: ['Paid social', 'Offer creatives', 'Lead handling'] },
  { ini: 'AA', name: 'Akbar Academy', sector: 'Aviation academy', did: ['Multi-country lead campaigns', 'Google Business profiles', 'WhatsApp follow-ups'] },
  { ini: 'AF', name: 'Auroflair', sector: 'D2C · perfume', did: ['UGC creative testing', 'CBO campaign structure', 'Post-purchase email flow'] },
  { ini: 'ST', name: 'Al Sabahat Tours', sector: 'Tours & travel', did: ['Group package campaigns', 'Creatives', 'Lead forms'] },
  { ini: 'FZ', name: 'Flavourzy', sector: 'Food · D2C', did: ['Social media', 'Ad creatives', 'Online sales push'] },
  { ini: 'AR', name: 'Allahrakha Catering', sector: 'Hospitality', did: ['Local lead generation', 'Event creatives', 'Enquiry handling'] },
  { ini: 'SA', name: 'Scholar Academy', sector: 'Test prep', did: ['Admission campaigns', 'Landing pages', 'Lead follow-up'] },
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
],

// Lead Ops result tiles — DEMO values (XX) until real figures are supplied.
RESULTS: [
  { value: 'XX+', label: 'leads handled a month' },
  { value: 'XX%', label: 'faster first contact' },
  { value: 'XX', label: 'hours saved a week' },
  { value: 'XX%', label: 'more leads followed up' },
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
  { cat: 'systems', title: 'Lead Ops', for: 'Akbar Study Abroad · in-house', text: 'The CRM the study-abroad team runs on — from the Meta ad to the visa.', points: ['Meta Ads synced in every hour', 'Leads auto-assigned to the right branch', 'Applications, deadlines and a student app'], tags: ['Apps Script', 'Meta Marketing API', 'Pixel + CAPI', 'WhatsApp'], img: S + 'leadops-overview.jpg', video: 'media/leadops.mp4', badge: 'Private · figures blurred' },
  { cat: 'web', title: 'Agency website', for: 'Own studio', text: 'A fast static site with its own build system, made to turn ad clicks into calls.', points: ['Industry landing pages for ads', 'Book-a-call with an email code', 'Requests drop straight into the CRM'], tags: ['HTML/CSS/JS', 'Node build', 'GitHub Actions', 'Schema'], img: S + 'site.jpg', tall: true, url: 'https://thedigitalkaizen.github.io/Kaizen/' },
  { cat: 'systems', title: 'Agency CRM', for: 'Own studio', text: 'A sales pipeline on Google Sheets — free to host, with logins for the team.', points: ['Owner and team logins', 'One-click booking-link emails', 'Lead API for every web form'], tags: ['Apps Script', 'Google Sheets', 'GitHub Pages'], img: S + 'crm.jpg', url: 'https://thedigitalkaizen.github.io/crm/' },
  { cat: 'systems', title: 'Content calendar', for: 'Own studio', text: 'A year of posts on one screen; every tick syncs to a Google Sheet.', points: ['Month, year and search views', '3-a-week rhythm built in', 'Add content from the page'], tags: ['JavaScript', 'Apps Script', 'Google Sheets'], img: S + 'calendar.jpg', tall: true, url: 'https://thedigitalkaizen.github.io/content-calendar/' },
  { cat: 'systems', title: 'WhatsApp auto-replier', for: 'White-label product', text: 'An AI assistant that answers WhatsApp enquiries for a business, in its own voice.', points: ['WhatsApp Cloud API webhook', 'AI replies from the business’s own info', 'Ready for one-click hosting'], tags: ['Node.js', 'WhatsApp API', 'AI', 'Docker'], chat: true, badge: 'Demo chat' },
  { cat: 'apps', title: 'Kaizen Fit Coach', for: 'SaaS for gym coaches', text: 'Coaches add a client in one click; clients log every set from their phone.', points: ['73-exercise library and muscle map', 'Set-by-set logging and progress', 'One hub for every coach'], tags: ['Apps Script', 'PWA', 'Licensing'], img: S + 'fitcoach-site.jpg', tall: true, url: 'https://thedigitalkaizen.github.io/KaizenFitCoach/', video: 'media/fitcoach.mp4' },
  { cat: 'apps', title: 'SocialPilot', for: 'Prototype', text: 'A social-media operating system in one file — plan, write, schedule and read results.', points: ['Dashboard with what’s working', 'AI suggestions for what to post next', 'Runs offline from a single file'], tags: ['JavaScript', 'AI', 'Single file'], img: S + 'socialpilot.jpg', badge: 'Prototype' },
  { cat: 'apps', title: 'Kaizen Fit', for: 'Personal app', text: 'An offline gym tracker with a real anatomy map — and data locked with your PIN.', points: ['AES-encrypted on the phone', 'Works with no internet', 'Installable app'], tags: ['PWA', 'Web Crypto', 'IndexedDB'], img: S + 'fitgym.jpg', phone: true, url: 'https://thedigitalkaizen.github.io/KaizenFit/' },
  { cat: 'apps', title: 'Turf Cricket Pro', for: 'Side project', text: 'Ball-by-ball scoring for weekend turf matches, built to fit one phone screen.', points: ['Live scoring pad', 'Scorecards and match history', 'Works offline'], tags: ['PWA', 'JavaScript'], img: S + 'cricket.jpg', phone: true, url: 'https://hanif-243.github.io/turf-cricket-pro/' },
  { cat: 'apps', title: 'Punch 2027', for: 'Personal tool', text: 'One-tap punch in and out that writes straight to my attendance sheet.', points: ['PIN-protected', 'Syncs to Google Sheets', 'A year-in-review screen'], tags: ['PWA', 'Apps Script'], img: S + 'punch.jpg', phone: true, url: 'https://hanif-243.github.io/Attendance/' },
  { cat: 'web', title: 'Konkan bus redesign', for: 'Concept · travel', text: 'A booking-first homepage concept for a Mumbai–Konkan bus operator.', points: ['Search card up front', 'Coach types and routes', 'Seasonal offers banner'], tags: ['HTML/CSS', 'UX', 'Concept'], img: S + 'kokanbus.jpg', tall: true, url: 'https://thedigitalkaizen.github.io/Kokanbus/', badge: 'Concept' },
  { cat: 'content', title: 'Faceless Reels pipeline', for: 'Own studio', text: 'Write the beats in one file; voiceover, motion and render come out the other end.', points: ['AI voiceover with timing', 'Motion graphics from HTML', 'Covers made from the hook'], tags: ['HyperFrames', 'Python', 'TTS', 'FFmpeg'], poster: 'media/poster/launch.jpg', video: 'media/launch.mp4' },
  { cat: 'content', title: 'Portfolio film', for: 'Personal', text: 'A two-minute film built from blurred CRM screens and an original score.', points: ['Private data blurred', 'Original synthesised music', 'Cut for Reels and LinkedIn'], tags: ['HyperFrames', 'GSAP', 'FFmpeg'], poster: 'media/poster/showreel.jpg', video: 'media/showreel.mp4' },
],

REELS: [
  ['01-agency-guessing', 'Is your agency guessing?'], ['02-meta-columns', 'The Meta columns that matter'],
  ['03-form-question', 'One form question that filters leads'], ['04-study-abroad-openers', 'Openers for study-abroad ads'],
  ['05-umrah-travel-winter', 'Umrah travel, winter season'], ['06-boost-vs-ads-manager', 'Boost vs Ads Manager'],
  ['07-december-ad-costs', 'Why December ads cost more'], ['08-how-we-pick-tests', 'How to pick what to test'],
  ['09-january-first-step', 'Your first step in January'],
],
VORTEX_SHOTS: ['leadops-overview', 'site', 'calendar', 'leadops-meta-ads', 'fitcoach-site', 'socialpilot', 'kokanbus', 'crm', 'leadops-automation'],

CHAPTERS: [
  ['Hook', 'Ideas vs. execution', 0], ['Identity', 'Who I am', 8], ['Showreel', 'Real screens', 18],
  ['Strategy', 'How I think', 35], ['Capabilities', 'What I build', 50], ['Case study', 'Lead Ops', 68],
  ['Signature', 'Worth remembering', 85], ['Outro', "Let's talk", 102],
],
SR_END: 120,

// Process — written as code, one file per step.
PROCESS: [
  ['01-research.md', 'Research', 'Audience, market and competitor deep-dive.', '# who buys, and why\naudience:  interview(5) + comments\nmarket:    competitors.adLibrary()\nfunnel:    find(dropOff)'],
  ['02-strategy.yml', 'Strategy', 'Funnel, offer and channel plan.', 'offer:    one clear promise\nfunnel:   ad → page → CRM → call\nchannels: [meta, google, whatsapp]\nkpi:      cost_per_qualified_lead'],
  ['03-content.txt', 'Content', 'Creative and copy production.', 'hooks    ×12   # test, don\'t guess\nreels    ×4\ncarousel ×2\nlanding  v1 → v3'],
  ['04-launch.sh', 'Launch', 'Campaign build and go-live.', '$ pixel --capi --verify   ✓\n$ crm route --by=branch   ✓\n$ campaigns publish       ✓ live'],
  ['05-optimize.js', 'Optimise', 'Test, iterate, improve.', 'if (creative.ctr < 0.8) pause(creative)\nif (adset.cpl < target) scale(adset, 1.2)\nretest(hooks.top(3))'],
  ['06-report.csv', 'Report', 'Insights and clear reporting.', 'week, leads, cpl, roas\nW1,   ...,   ...,  ...\n# one page, every Monday\n# what changed + what next'],
  ['07-scale.ts', 'Scale', 'Double down on what wins.', 'winners.forEach(w =>\n  budget.shift(w, "+20%"))\nmarkets.add("next-city")\nrepeat(process)'],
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

TESTIMONIALS: [
  { quote: 'Hanif transformed our paid spend into a real growth engine. ROAS nearly doubled in one quarter and reporting was finally something I could trust.', name: 'Amaan Shaikh', role: 'Founder, Auroflair' },
  { quote: 'One of the sharpest performance marketers I’ve worked with. He thinks in funnels and numbers, not vanity metrics — and it shows in the pipeline.', name: 'Haris Rahim', role: 'Head of Growth, Akbar Study Abroad' },
  { quote: 'Creative that actually converts. Our cost per lead dropped by half while volume went up. Genuinely a partner, not just a freelancer.', name: 'Sara Khan', role: 'Marketing Lead' },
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
