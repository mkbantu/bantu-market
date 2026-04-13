const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const outputPath = path.join(__dirname, 'Bantu_Market_Tech_Stack.pdf');
const doc = new PDFDocument({ margin: 56, size: 'A4' });

doc.pipe(fs.createWriteStream(outputPath));

const darkBlue  = '#16213e';
const lightBlue = '#e8edf7';
const white      = '#ffffff';
const black      = '#111111';
const grey       = '#555555';
const green      = '#1a6b3c';

// ── Title ───────────────────────────────────────────────────────────────
doc.fillColor(darkBlue).fontSize(22).font('Helvetica-Bold')
   .text('Bantu Market — Technologies & Languages', { align: 'center' });
doc.moveDown(0.3);
doc.fillColor(grey).fontSize(13).font('Helvetica')
   .text('Full Tech Stack for the Multi-Market Digital Platform  |  ricomarket.rw', { align: 'center' });
doc.moveDown(0.5);
doc.fillColor(green).fontSize(10).font('Helvetica-Bold')
   .text('Updated Stack — Includes Mobile App (PWA) Support', { align: 'center' });

doc.moveDown(1);
doc.moveTo(56, doc.y).lineTo(539, doc.y).strokeColor(darkBlue).lineWidth(1.5).stroke();
doc.moveDown(1);

// ── Helpers ─────────────────────────────────────────────────────────────
function sectionTitle(title) {
  doc.moveDown(0.5);
  doc.fillColor(darkBlue).fontSize(13).font('Helvetica-Bold').text(title);
  doc.moveDown(0.4);
  doc.moveTo(56, doc.y).lineTo(539, doc.y).strokeColor(darkBlue).lineWidth(0.5).stroke();
  doc.moveDown(0.5);
}

function bodyText(text) {
  doc.fillColor(black).fontSize(11).font('Helvetica').text(text, { align: 'justify', lineGap: 4 });
  doc.moveDown(0.6);
}

function drawTable(headers, rows, colWidths) {
  const startX    = 56;
  const rowHeight = 28;
  const totalWidth = colWidths.reduce((a, b) => a + b, 0);
  let y = doc.y;

  // Header
  doc.rect(startX, y, totalWidth, rowHeight).fill(darkBlue);
  let x = startX;
  headers.forEach((h, i) => {
    doc.fillColor(white).fontSize(10).font('Helvetica-Bold')
       .text(h, x + 6, y + 8, { width: colWidths[i] - 12, lineBreak: false });
    x += colWidths[i];
  });
  y += rowHeight;

  // Rows
  rows.forEach((row, rowIdx) => {
    const bg = rowIdx % 2 === 0 ? lightBlue : white;
    doc.rect(startX, y, totalWidth, rowHeight).fill(bg);
    doc.rect(startX, y, totalWidth, rowHeight).strokeColor('#aaaaaa').lineWidth(0.4).stroke();
    x = startX;
    row.forEach((cell, i) => {
      // Highlight cells that say "NEW" or "UPDATED"
      const isTag = cell === 'NEW' || cell === 'UPDATED';
      doc.fillColor(isTag ? green : black)
         .fontSize(10)
         .font(isTag ? 'Helvetica-Bold' : 'Helvetica')
         .text(cell, x + 6, y + 8, { width: colWidths[i] - 12, lineBreak: false });
      x += colWidths[i];
    });
    y += rowHeight;
  });

  doc.y = y + 10;
  doc.moveDown(0.3);
}

// ── Overview ────────────────────────────────────────────────────────────
sectionTitle('Overview');

bodyText(
  'Bantu Market is a full-stack web and mobile platform built with TypeScript and JavaScript. ' +
  'The platform runs as a web app accessible from any browser, and as an installable mobile app ' +
  'on Android and iOS via Progressive Web App (PWA) technology — no app store required. ' +
  'The stack was selected based on current industry best practices: Drizzle ORM replaces Prisma ' +
  'for better performance, Clerk replaces NextAuth for simpler role-based authentication, and ' +
  'Shadcn/ui is added on top of Tailwind CSS for ready-made, professional UI components.'
);

// ── Languages ───────────────────────────────────────────────────────────
sectionTitle('Programming Languages');

drawTable(
  ['Language', 'Where Used', 'Purpose'],
  [
    ['TypeScript',  'Frontend & Backend', 'Primary language — type-safe JavaScript for the entire app'],
    ['JavaScript',  'Config & Scripts',   'Build configs, Node scripts, and tooling configuration'],
    ['SQL',         'Database queries',   'Relational queries via Drizzle ORM against PostgreSQL'],
    ['HTML',        'UI Templates',       'Rendered via React/JSX components in Next.js'],
    ['CSS',         'Styling',            'Utility classes via Tailwind CSS; global styles where needed'],
  ],
  [110, 130, 243]
);

// ── Frontend ─────────────────────────────────────────────────────────────
sectionTitle('Frontend');

drawTable(
  ['Technology',   'Version',  'Role',                                                         'Status'],
  [
    ['Next.js',      '14',  'Main framework — routing, SSR, API routes, subdomain support',    ''],
    ['React',        '18',  'UI component library powering all pages and interfaces',           ''],
    ['Tailwind CSS', '3',   'Utility-first CSS framework for fast, consistent styling',         ''],
    ['Shadcn/ui',    'latest', 'Pre-built accessible UI components built on Tailwind CSS',      'NEW'],
    ['TypeScript',   '5',   'Type safety across all frontend components and pages',             ''],
    ['next-pwa',     'latest', 'Turns the web app into an installable mobile app (PWA)',        'NEW'],
  ],
  [130, 60, 230, 63]
);

bodyText(
  'Shadcn/ui provides production-ready components — buttons, modals, forms, tables, navigation — ' +
  'all styled with Tailwind and fully customizable. This means the UI is built faster without ' +
  'sacrificing design quality. next-pwa adds a service worker and app manifest to the Next.js app, ' +
  'allowing users on Android and iOS to install Bantu Market on their home screen directly from ' +
  'the browser — it behaves like a native app with offline support and push notifications.'
);

// ── Mobile App (PWA) ──────────────────────────────────────────────────────
sectionTitle('Mobile App — Progressive Web App (PWA)');

drawTable(
  ['Feature',              'Description'],
  [
    ['Install on Home Screen', 'Users tap "Add to Home Screen" in their browser — app icon appears like native'],
    ['Works Offline',          'Service worker caches pages so the app works without internet connection'],
    ['Push Notifications',     'Platform can send notifications to sellers and customers on their phones'],
    ['Android & iOS',          'Works on all modern Android and iPhone devices — no app store needed'],
    ['One Codebase',           'Same Next.js code powers both the website and the mobile app — no duplication'],
  ],
  [190, 293]
);

bodyText(
  'For a future phase, a dedicated React Native + Expo app can be built that connects to the same ' +
  'backend API. This would allow publishing on the Google Play Store and Apple App Store for users ' +
  'who prefer to download a native app. The PWA approach covers the immediate need with minimal ' +
  'extra effort while the platform is still growing.'
);

// ── Backend ──────────────────────────────────────────────────────────────
sectionTitle('Backend');

drawTable(
  ['Technology',        'Version',  'Role',                                                        'Status'],
  [
    ['Next.js API Routes', '14',    'Server-side API endpoints built directly into the Next.js app', ''],
    ['Node.js',            '20 LTS','Runtime environment for all server-side logic',                 ''],
    ['Drizzle ORM',        'latest','Type-safe, lightweight database client for PostgreSQL',         'NEW'],
    ['Clerk',              'latest','Authentication — login, sessions, and role-based access',       'NEW'],
  ],
  [155, 65, 230, 63]
);

bodyText(
  'Drizzle ORM replaces Prisma as the database layer. It is significantly faster, has a smaller ' +
  'bundle size, and uses raw SQL under the hood — giving full control without sacrificing type safety. ' +
  'Clerk replaces NextAuth and handles the entire authentication system: sign up, login, sessions, ' +
  'and role management (Seller, Market Admin, Super Admin) are all configured through the Clerk dashboard ' +
  'without writing custom auth logic. This saves significant development time.'
);

// ── Database ─────────────────────────────────────────────────────────────
sectionTitle('Database');

drawTable(
  ['Technology',  'Role'],
  [
    ['PostgreSQL',   'Primary relational database — stores markets, sellers, products, orders, users'],
    ['Drizzle ORM',  'Schema definition, migrations, and type-safe query layer over PostgreSQL'],
    ['Supabase',     'Managed PostgreSQL hosting — automatic backups, scaling, and a built-in dashboard'],
  ],
  [160, 323]
);

// ── Auth & Roles ──────────────────────────────────────────────────────────
sectionTitle('Authentication & Role System — Powered by Clerk');

drawTable(
  ['Role',             'Access Level'],
  [
    ['Customer (Public)',   'Browse markets, view seller pages and products — no login required'],
    ['Seller',             'Login required — manage their own products and storefront only'],
    ['Market Admin',       'Login required — approve sellers, manage their market section'],
    ['Super Admin',        'Full access — add new markets, manage all admins and platform settings'],
  ],
  [175, 308]
);

bodyText(
  'Clerk manages all user accounts and sessions. Each user is assigned a role stored in Clerk\'s ' +
  'metadata. When a user logs in, their role is read from Clerk and used to determine which pages ' +
  'and API routes they can access. Market admins only see their own market; sellers only see their ' +
  'own products. The super admin has access to everything.'
);

// ── Payments ──────────────────────────────────────────────────────────────
sectionTitle('Payments & Mobile Money');

drawTable(
  ['Provider / Technology',  'Role'],
  [
    ['MTN Mobile Money (MoMo)', 'Primary payment — Rwanda\'s most used mobile payment method'],
    ['Airtel Money',            'Secondary mobile payment option for broader national coverage'],
    ['MoMo API (REST)',         'Server-side payment initiation and webhook-based confirmation'],
  ],
  [200, 283]
);

// ── Hosting & DevOps ───────────────────────────────────────────────────────
sectionTitle('Hosting & Deployment');

drawTable(
  ['Service',        'Provider',        'Role'],
  [
    ['Frontend + API + PWA', 'Vercel',    'Hosts Next.js app and PWA; handles market subdomains automatically'],
    ['Database',             'Supabase',  'Managed PostgreSQL — backups, monitoring, and scaling included'],
    ['File Storage',         'Cloudinary','Stores product images and seller profile photos'],
    ['Domain',               'ricomarket.rw', 'Main domain; per-market subdomains (rubavu.ricomarket.rw)'],
  ],
  [155, 110, 218]
);

// ── Dev Tools ──────────────────────────────────────────────────────────────
sectionTitle('Developer Tools');

drawTable(
  ['Tool',           'Purpose'],
  [
    ['Git & GitHub',     'Version control and code collaboration'],
    ['VS Code',          'Primary code editor'],
    ['ESLint + Prettier','Code linting and automatic formatting'],
    ['Drizzle Studio',   'Visual database browser — view and edit database records during development'],
    ['Clerk Dashboard',  'Manage users, roles, and sessions through a visual admin panel'],
  ],
  [160, 323]
);

// ── Summary ────────────────────────────────────────────────────────────────
sectionTitle('Stack Summary');

drawTable(
  ['Layer',        'Technology',                    'Status'],
  [
    ['Language',     'TypeScript + JavaScript',       ''],
    ['Framework',    'Next.js 14 (App Router)',        ''],
    ['UI',           'Tailwind CSS + Shadcn/ui',       'UPDATED'],
    ['ORM',          'Drizzle ORM',                   'UPDATED'],
    ['Auth',         'Clerk',                         'UPDATED'],
    ['Mobile',       'PWA via next-pwa',              'NEW'],
    ['Database',     'PostgreSQL on Supabase',         ''],
    ['Images',       'Cloudinary',                    ''],
    ['Hosting',      'Vercel',                        ''],
    ['Payments',     'MTN MoMo + Airtel Money',        ''],
  ],
  [130, 220, 133]
);

// ── Technology Comparisons ────────────────────────────────────────────────
doc.addPage();
sectionTitle('Technology Comparisons — Why We Chose What We Chose');

bodyText(
  'Before finalising the stack, competing technologies were evaluated for each layer of the platform. ' +
  'The table below shows what was considered, what was chosen, and the reason for each decision.'
);

drawTable(
  ['Layer', 'Chosen', 'Alternatives Considered', 'Why We Chose It'],
  [
    ['Framework',   'Next.js 14',    'Remix, SvelteKit, Nuxt.js',        'Best React ecosystem, SSR, subdomain routing, Vercel integration'],
    ['UI Library',  'Shadcn/ui',     'Bootstrap, Material UI (MUI)',      'Built on Tailwind, fully customizable, no unnecessary dependencies'],
    ['ORM',         'Drizzle ORM',   'Prisma, TypeORM, Sequelize',        'Faster, lighter, raw SQL control with full TypeScript type safety'],
    ['Auth',        'Clerk',         'NextAuth.js, Auth0, Supabase Auth', 'Easiest setup, role management built-in, saves weeks of auth code'],
    ['DB Host',     'Supabase',      'Neon, PlanetScale, Railway',        'Managed PostgreSQL, free tier, built-in dashboard and backups'],
    ['Hosting',     'Vercel',        'Netlify, Cloudflare Pages, Railway','Optimized for Next.js, automatic subdomain support, free tier'],
    ['Images',      'Cloudinary',    'AWS S3, Uploadthing, Bunny.net',    'Free tier, automatic image optimization, easy Next.js integration'],
    ['Mobile',      'PWA (next-pwa)','React Native, Flutter',             'One codebase — no separate app, works on all phones immediately'],
    ['CSS',         'Tailwind CSS',  'Plain CSS, Styled Components',      'Fast development, consistent design system, works great with Shadcn'],
    ['Payments',    'MTN MoMo API',  'Stripe, Flutterwave, PayPal',       'Rwanda\'s #1 mobile payment — most sellers and customers already use it'],
  ],
  [65, 80, 148, 190]
);

// ── Future Phase — React Native ───────────────────────────────────────────
sectionTitle('Future Phase — React Native + Expo (Native Mobile App)');

bodyText(
  'Once the web app and PWA are live and the platform has active users, the next phase will be ' +
  'building a dedicated native mobile app using React Native and Expo. This app will connect to ' +
  'the exact same backend API already built for the web app — no backend changes needed.'
);

drawTable(
  ['Technology',    'Role'],
  [
    ['React Native', 'Build native iOS and Android apps using the same React knowledge as the web app'],
    ['Expo',         'Development toolkit that simplifies building, testing, and publishing React Native apps'],
    ['Expo Go',      'Test the app on a real phone instantly during development — no build needed'],
    ['EAS Build',    'Expo Application Services — builds and publishes the app to Google Play and App Store'],
  ],
  [155, 328]
);

drawTable(
  ['Milestone',                  'Description'],
  [
    ['Phase 1 (Now)',             'Web app + PWA — users install from browser, works on all phones'],
    ['Phase 2 (After launch)',    'React Native app — published on Google Play Store (Android)'],
    ['Phase 3 (Growth stage)',    'iOS App Store submission — requires Apple Developer account'],
  ],
  [175, 308]
);

bodyText(
  'The PWA covers the immediate need: sellers and customers can add Bantu Market to their phone\'s ' +
  'home screen from day one without any app store. The React Native app is a future investment that ' +
  'gives a more polished native experience and increases discoverability through app store listings.'
);

// ── Footer ─────────────────────────────────────────────────────────────
doc.moveDown(2);
doc.moveTo(56, doc.y).lineTo(539, doc.y).strokeColor(darkBlue).lineWidth(0.5).stroke();
doc.moveDown(0.4);
doc.fillColor(grey).fontSize(9).font('Helvetica')
   .text('Bantu Market — Tech Stack Reference  |  Multi-Market Platform  |  Rwanda  |  2026', { align: 'center' });

doc.end();

doc.on('finish', () => {
  console.log(`PDF saved to: ${outputPath}`);
});
