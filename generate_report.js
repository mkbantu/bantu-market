const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const outputPath = path.join(__dirname, 'Bantu_Market_Report.pdf');
const doc = new PDFDocument({ margin: 56, size: 'A4' });

doc.pipe(fs.createWriteStream(outputPath));

const darkBlue = '#16213e';
const lightBlue = '#e8edf7';
const white = '#ffffff';
const black = '#111111';
const grey = '#555555';

// ── Title ──────────────────────────────────────────────────────────────
doc.fillColor(darkBlue).fontSize(22).font('Helvetica-Bold')
   .text('Bantu Market — Multi-Market Digital Platform', { align: 'center' });
doc.moveDown(0.3);
doc.fillColor(grey).fontSize(13).font('Helvetica')
   .text('A Scalable Web Platform for Modern Markets Across Rwanda  |  Pilot: Rubavu Modern Market', { align: 'center' });

doc.moveDown(1);
doc.moveTo(56, doc.y).lineTo(539, doc.y).strokeColor(darkBlue).lineWidth(1.5).stroke();
doc.moveDown(1);

// ── Section helper ─────────────────────────────────────────────────────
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

// ── Motivation ─────────────────────────────────────────────────────────
sectionTitle('What Caused This Idea?');

bodyText(
  'The idea for this project was born from a personal and direct experience. Two family members ' +
  'work as sellers inside the Rubavu Modern Market in Gisenyi, selling clothes. One day, a WhatsApp ' +
  'status was posted showing someone wearing the clothes they sell — a simple act of promotion. ' +
  'But the problem became immediately clear: a WhatsApp status is only visible to people already ' +
  'in your contact list. No new customer, no stranger, no one outside that small circle could ever ' +
  'see it. Shortly after, another family member posted the same products on Instagram — but with ' +
  'very few followers, the post reached almost nobody. These two moments, one after the other, ' +
  'raised a simple but important question: if a seller has their own stall in a modern, official ' +
  'market, why should their only promotion tool be a WhatsApp status seen by 50 contacts?'
);

bodyText(
  'That question grew into a bigger observation. The Rubavu Modern Market is a brand new, ' +
  'four-level structure with 1,500 individual stalls — each seller has their own door, their ' +
  'own space, their own business. Yet digitally, they are completely invisible. This is not ' +
  'just one family\'s problem — it is the reality of every seller in every modern market in Rwanda. ' +
  'From this personal story came the vision of a dedicated web platform where each seller gets ' +
  'their own digital storefront, visible to anyone in Rwanda or beyond, managed and trusted ' +
  'under the authority of the market leader. No more depending on personal contacts or follower ' +
  'counts — every seller deserves a professional digital presence as modern as the market they work in.'
);

// ── The Problem ────────────────────────────────────────────────────────
sectionTitle('The Problem');

bodyText(
  'Modern organized markets across Rwanda, such as the Rubavu Modern Market (1,500 stalls, opened ' +
  'December 2025, managed by RICO Ltd), lack any digital presence. Sellers depend entirely on physical ' +
  'foot traffic to reach customers, while potential buyers outside the market have no way of knowing ' +
  'what products are available, from which stall, or at what price. This problem is not unique to one ' +
  'market — it affects every modern market in Rwanda. A single scalable web platform, ricomarket.rw, ' +
  'would host a dedicated space for each market, where every seller gets a personal digital page to ' +
  'list and promote their products, starting with Rubavu Modern Market as the pilot and expanding to ' +
  'other markets across the country.'
);

bodyText(
  'The platform is built on a multi-market architecture: one website hosts multiple markets, each ' +
  'with its own section (e.g., rubavu.ricomarket.rw, nyabugogo.ricomarket.rw). Each market\'s leader ' +
  'acts as an admin who controls access — only verified sellers of that market can register. This ' +
  'structure guarantees trust and eliminates fraud, because no outsider can pose as a seller. ' +
  'At the national level, since all markets and their transactions are recorded on one platform, ' +
  'the Rwanda Revenue Authority (RRA) gains a powerful tool to monitor revenue across all registered ' +
  'markets and ensure fair tax collection — directly supporting Rwanda\'s Vision 2050 goal of a ' +
  'transparent and digitally-driven economy.'
);

// ── Table helper ───────────────────────────────────────────────────────
function drawTable(headers, rows, colWidths) {
  const startX = 56;
  const rowHeight = 28;
  const totalWidth = colWidths.reduce((a, b) => a + b, 0);
  let y = doc.y;

  // Header row
  doc.rect(startX, y, totalWidth, rowHeight).fill(darkBlue);
  let x = startX;
  headers.forEach((h, i) => {
    doc.fillColor(white).fontSize(10).font('Helvetica-Bold')
       .text(h, x + 6, y + 8, { width: colWidths[i] - 12, lineBreak: false });
    x += colWidths[i];
  });
  y += rowHeight;

  // Data rows
  rows.forEach((row, rowIdx) => {
    const bg = rowIdx % 2 === 0 ? lightBlue : white;
    doc.rect(startX, y, totalWidth, rowHeight).fill(bg);

    // border
    doc.rect(startX, y, totalWidth, rowHeight).strokeColor('#aaaaaa').lineWidth(0.4).stroke();

    x = startX;
    row.forEach((cell, i) => {
      doc.fillColor(black).fontSize(10).font('Helvetica')
         .text(cell, x + 6, y + 8, { width: colWidths[i] - 12, lineBreak: false });
      x += colWidths[i];
    });
    y += rowHeight;
  });

  doc.y = y + 10;
  doc.moveDown(0.3);
}

// ── Key Users ──────────────────────────────────────────────────────────
sectionTitle('Key Users — Internal Users (Beneficiaries)');

drawTable(
  ['User', 'Benefit'],
  [
    ['Market Sellers',         'Each gets a digital storefront to promote products to customers nationwide'],
    ['Customers',              'Browse products from any registered market on one trusted platform'],
    ['Market Leader / Admin',  'Manages their own market space; approves only verified sellers in their market'],
    ['Platform Super Admin',   'Onboards new markets; oversees the entire multi-market platform'],
  ],
  [175, 308]
);

// ── Key Partners ───────────────────────────────────────────────────────
sectionTitle('Key Partners — External Users');

drawTable(
  ['Partner', 'Role'],
  [
    ['Market Authorities (e.g. RICO Ltd)', 'Each manages their own market space and verifies their sellers'],
    ['Ministry of Trade & Industry',       'Supports platform alignment with Rwanda Vision 2050'],
    ['Rwanda Revenue Authority (RRA)',     'Monitors all markets\' revenue data on the platform for taxation'],
    ['Suppliers / Wholesalers',            'Restock sellers; referenced in product listings per market'],
    ['Delivery / Logistics Services',      'Fulfill customer orders across all markets on the platform'],
    ['Payment Providers (e.g. MoMo)',      'Enable secure mobile payments for every market on the platform'],
  ],
  [210, 273]
);

// ── Why This Matters ───────────────────────────────────────────────────
sectionTitle('Why This Matters');

doc.fillColor(black).fontSize(11).font('Helvetica')
   .text('As a multi-market SaaS platform (piloted at Rubavu Modern Market), this project solves problems at four levels:', { lineGap: 4 });
doc.moveDown(0.4);

const points = [
  ['Seller level',   'Every seller in any registered market gets a digital page to promote their products.'],
  ['Customer level', 'Customers browse products from multiple markets on one single trusted platform.'],
  ['Market level',   'Each market leader independently manages their own sellers and digital storefront.'],
  ['Government level', 'RRA tracks revenue across all markets on the platform for nationwide fair taxation.'],
];

points.forEach(([label, text]) => {
  doc.fillColor(darkBlue).fontSize(11).font('Helvetica-Bold')
     .text(`• ${label}  `, { continued: true });
  doc.fillColor(black).font('Helvetica').text(text, { lineGap: 4 });
  doc.moveDown(0.3);
});

// ── Footer ─────────────────────────────────────────────────────────────
doc.moveDown(2);
doc.moveTo(56, doc.y).lineTo(539, doc.y).strokeColor(darkBlue).lineWidth(0.5).stroke();
doc.moveDown(0.4);
doc.fillColor(grey).fontSize(9).font('Helvetica')
   .text('Bantu Market — Multi-Market Platform  |  Pilot: Rubavu Modern Market, Rwanda  |  2026', { align: 'center' });

doc.end();

doc.on('finish', () => {
  console.log(`PDF saved to: ${outputPath}`);
});
