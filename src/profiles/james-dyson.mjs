import { chapters } from "./james-dyson-text.mjs";

const slug = "james-dyson";
const title = "James Dyson";
const headline = "James Dyson and the Case for Seeing the Dirt";
const category = "Technology";
const deck = "James Dyson wanted people to see what came out of their carpets. First he had to find a way to catch the dust they couldn’t see.";
const recognitionSummary = "For adapting industrial cyclone technology to household cleaning and giving young designers paid opportunities to learn engineering by making things.";

const photographs = {
  "portrait": {
    "caption": "James Dyson on July 10, 2015, the year he became a Fellow of the Royal Society.",
    "alt": "James Dyson in a black suit, patterned tie and red shirt with a white collar, against a gray background.",
    "width": 1000,
    "height": 1500,
    "creator": "The Royal Society",
    "creatorType": "Organization",
    "account": "Royal Society uploader",
    "source": "https://commons.wikimedia.org/wiki/File:Sir_James_Dyson_CBE_FREng_FRS.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Resized and re-encoded. Cropped for display on the archive card.",
    "repository": "Wikimedia Commons",
    "credit": "The Royal Society",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Sir_James_Dyson_CBE_FREng_FRS.jpg&oldid=1183634536"
  },
  "dc01": {
    "caption": "The Dyson DC01, photographed in 2019. A clear bin surrounds the yellow cyclone assembly.",
    "alt": "A gray upright vacuum with yellow detailing on the head and a yellow cylinder visible through the clear collector.",
    "width": 999,
    "height": 1500,
    "creator": "Lankyrider",
    "creatorType": "Person",
    "account": "Lankyrider",
    "source": "https://commons.wikimedia.org/wiki/File:Dyson_DC01._01.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "Lankyrider",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Dyson_DC01._01.jpg&oldid=954648186"
  },
  "washer": {
    "caption": "Dyson with his ContraRotator washing machine.",
    "alt": "In a black-and-white photograph Dyson looks through the large round door of his washing machine.",
    "width": 1500,
    "height": 981,
    "creator": "Michiel Hendryckx",
    "creatorType": "Person",
    "account": "Michiel Hendryckx",
    "source": "https://commons.wikimedia.org/wiki/File:James_Dyson_4.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Cropped by Sebastian Wallroth. Resized and re-encoded by RACH.",
    "repository": "Wikimedia Commons",
    "credit": "Michiel Hendryckx",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:James_Dyson_4.jpg&oldid=1324237192"
  },
  "airblade": {
    "caption": "A wall-mounted Dyson Airblade hand dryer, photographed in April 2019.",
    "alt": "A gray dryer on a tiled wall has two curved openings where users lower their hands.",
    "width": 1103,
    "height": 1500,
    "creator": "Santeri Viinamäki",
    "creatorType": "Person",
    "account": "Zunter",
    "source": "https://commons.wikimedia.org/wiki/File:Dyson_Airblade_hand_dryer_20190410.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "Santeri Viinamäki",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Dyson_Airblade_hand_dryer_20190410.jpg&oldid=1216426491"
  }
};

function imagePath(key) {
  return `/assets/profiles/${slug}-${key}.jpg`;
}

function creditMarkup(photo) {
  const credit = escape(photo.credit);
  if (!photo.creator) return `<span itemprop="creditText">${credit}</span>`;
  const name = escape(photo.creator);
  return credit.replace(name, () => `<span itemprop="creator" itemscope itemtype="https://schema.org/${photo.creatorType}"><span itemprop="name">${name}</span></span>`);
}

function figure(key) {
  const photo = photographs[key];
  const lead = key === "portrait";
  return `<figure itemscope itemtype="https://schema.org/ImageObject" class="profile-portrait${lead ? "" : " profile-archive-photo"}">
    <img itemprop="contentUrl" src="${imagePath(key)}" width="${photo.width}" height="${photo.height}" alt="${escape(photo.alt)}" style="height:auto;aspect-ratio:auto;filter:none"${lead ? "" : ' loading="lazy"'}>
    <figcaption>${escape(photo.caption)} ${creditMarkup(photo)}. <a itemprop="acquireLicensePage" href="${escape(photo.source)}">Original photograph</a>.
    <a itemprop="license" rel="license" href="${escape(photo.licenseUrl)}">${escape(photo.license)}</a>. ${escape(photo.changes)}</figcaption>
  </figure>`;
}

function escape(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function chapterId(chapter) {
  return chapter.heading.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
}

const uniqueSources = new Map();
for (const chapter of chapters) {
  for (const source of chapter.sources) {
    if (!uniqueSources.has(source.url)) {
      uniqueSources.set(source.url, {...source, id: uniqueSources.size + 1});
    }
  }
}
const sources = [...uniqueSources.values()];
const illustrations = new Map([
  [
    "The dirt on display",
    "dc01"
  ],
  [
    "Two drums and a difficult price",
    "washer"
  ],
  [
    "A pair of hands that worked all night",
    "airblade"
  ]
]);

function renderChapter(chapter) {
  const references = chapter.sources.map(source => {
    const {id} = uniqueSources.get(source.url);
    return `<a href="#source-${id}" aria-label="Source ${id}">${id}</a>`;
  }).join(", ");
  const paragraphs = chapter.paragraphs.map((paragraph, index) => {
    const text = escape(paragraph).replace(/\*([^*]+)\*/g, "<em>$1</em>");
    const citation = index === chapter.paragraphs.length - 1 ? `<sup class="source-ref">${references}</sup>` : "";
    return `<p>${text}${citation}</p>`;
  }).join("\n");
  const key = illustrations.get(chapter.heading);
  return `<section class="profile-section" id="${chapterId(chapter)}">
    <h2>${escape(chapter.heading)}</h2>${paragraphs}${key ? figure(key) : ""}
  </section>`;
}

const wordCount = chapters.flatMap(chapter => chapter.paragraphs)
  .reduce((count, paragraph) => count + paragraph.trim().split(/\s+/).length, 0);

const timeline = [
  [
    "1947",
    "Born in May. Grows up on the North Norfolk coast."
  ],
  [
    "1966",
    "Enters the Royal College of Art."
  ],
  [
    "1970",
    "Goes to work full time for Jeremy Fry at Rotork."
  ],
  [
    "1974",
    "Leaves to develop the Ballbarrow business."
  ],
  [
    "1978",
    "Works on separating excess powder from air in the Ballbarrow factory."
  ],
  [
    "1986",
    "Production of the G-Force begins in Japan."
  ],
  [
    "1993",
    "Launches the DC01 in Britain."
  ],
  [
    "2000",
    "Introduces the ContraRotator washing machine."
  ],
  [
    "2002",
    "Establishes the James Dyson Foundation."
  ],
  [
    "2006",
    "Introduces the Airblade."
  ],
  [
    "2017",
    "Opens the Dyson Institute of Engineering and Technology."
  ],
  [
    "2019",
    "Cancels the electric car project."
  ],
  [
    "2026",
    "Recognizes Sentinel and Rumble Rims in the James Dyson Award."
  ]
];

const body = `<article class="profile-article">
  <header class="profile-intro">
    ${figure("portrait")}
    <div class="profile-intro-copy">
      <p class="profile-series-label">RACH Profiles · ${category}</p>
      <p class="profile-deck">${deck}</p>
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 25, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
    </div>
  </header>
  <div class="profile-content-grid">
    <nav class="profile-toc" aria-label="In this profile">
      <p class="eyebrow">In this profile</p>
      ${chapters.map(chapter => `<a href="#${chapterId(chapter)}">${escape(chapter.heading)}</a>`).join("\n")}
      <a href="#profile-timeline">Timeline</a>
      <a href="#reporting">Reporting and corrections</a><a href="#sources-heading">Sources</a>
    </nav>
    <div class="profile-copy">
      ${chapters.map(renderChapter).join("\n")}
      <section class="profile-section" id="profile-timeline">
        <h2>James Dyson’s timeline</h2>
        <ul>${timeline.map(([date, event]) => `<li><strong>${escape(date)}</strong> · ${escape(event)}</li>`).join("")}</ul>
      </section>
      <section id="reporting" class="profile-methodology"><h2>Reporting and corrections</h2>
        <p>RACH independently selected James Dyson for this profile and prepared the biography with AI assistance. RACH used firsthand accounts, patent and museum records, published interviews and independent reporting. RACH conducted no interview for this article. The prototype count and accounts of household life come from Dyson’s recollections. Market share, investment and graduate retention figures are attributed to the company. The Royal Society supplied the portrait through Wikimedia Commons. The recognition judgment is RACH’s own. Reporting through December 25, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=James%20Dyson%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const jamesDyson = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "50% 36%", imageCreatorType: portrait.creatorType, imageCreator: portrait.creator, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: portrait.credit,
  imageCreditText: `${portrait.credit}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-25", dateModified: "2026-12-25", reportingCutoff: "2026-12-25",
  about: {name: title, jobTitle: "Founder of Dyson", sameAs: ["https://www.dyson.co.uk/james-dyson"]},
  wordCount, body, sources
};
