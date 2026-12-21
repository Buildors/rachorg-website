import { chapters } from "./david-chipperfield-text.mjs";

const slug = "david-chipperfield";
const title = "David Chipperfield";
const headline = "David Chipperfield and the Staircase Berlin Lost";
const category = "Construction and the Built Environment";
const deck = "In March 2009, some 35,000 people came to see an empty museum. David Chipperfield had given Berlin back its grand staircase. What he left out of the room is still worth arguing about.";
const recognitionSummary = "For restoring the route through Berlin’s Neues Museum while preserving the physical evidence of the war that broke it apart.";

const photographs = {
  "portrait": {
    "caption": "David Chipperfield on August 27, 2012.",
    "alt": "David Chipperfield smiles with his arms folded, wearing a black shirt and a wristwatch.",
    "width": 1000,
    "height": 1500,
    "creator": "Bruno Cordioli",
    "creatorType": "Person",
    "account": "Br1.com",
    "source": "https://commons.wikimedia.org/wiki/File:David_Chipperfield.JPG",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Resized and re-encoded. The full portrait is available at the source link.",
    "repository": "Wikimedia Commons",
    "credit": "Bruno Cordioli",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:David_Chipperfield.JPG&oldid=1148179734"
  },
  "henley": {
    "caption": "The River & Rowing Museum in Henley-on-Thames on May 28, 2005. A large door opens directly into the boat hall.",
    "alt": "A tall rectangular door interrupts the oak boards on the gable above a glass-walled lower floor raised on pillars.",
    "width": 1500,
    "height": 1208,
    "creator": "Rowland Shaw",
    "creatorType": "Person",
    "account": "Ratarsed",
    "source": "https://commons.wikimedia.org/wiki/File:River-Rowing-Museum-Henley.jpg",
    "license": "CC BY-SA 2.5",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5/",
    "changes": "Lightened by Bonzo* and perspective corrected by Arch2all. Resized and re-encoded by RACH.",
    "repository": "Wikimedia Commons",
    "credit": "Rowland Shaw",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:River-Rowing-Museum-Henley.jpg&oldid=1269388977"
  },
  "ruin": {
    "caption": "The front of the Neues Museum in East Berlin on April 15, 1985, before emergency roofing went up the following year.",
    "alt": "Pale sky shows through three empty openings beneath the sculpted pediment of the damaged museum.",
    "width": 1500,
    "height": 1000,
    "creator": "Mhzellers1958",
    "creatorType": "Person",
    "account": "Mhzellers1958",
    "source": "https://commons.wikimedia.org/wiki/File:Front_view_of_the_ruin_of_the_Neus_Musem_in_Berlin.JPG",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "Mhzellers1958",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Front_view_of_the_ruin_of_the_Neus_Musem_in_Berlin.JPG&oldid=1262227297"
  },
  "steps": {
    "caption": "Visitors on the steps of the James-Simon-Galerie on Berlin’s Museum Island, July 13, 2019.",
    "alt": "Crowds cross the pavement and climb wide white steps beside a row of slender columns under a blue sky.",
    "width": 1500,
    "height": 991,
    "creator": "Fridolin freudenfett",
    "creatorType": "Person",
    "account": "Fridolin freudenfett",
    "source": "https://commons.wikimedia.org/wiki/File:James-Simon-Galerie_Treppe.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "Fridolin freudenfett",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:James-Simon-Galerie_Treppe.jpg&oldid=1231970889"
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
    "A straight path for a racing eight",
    "henley"
  ],
  [
    "What survived on Museum Island",
    "ruin"
  ],
  [
    "A second staircase for Berlin",
    "steps"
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
    "1953",
    "Born in London. Grows up on a farm in Devon."
  ],
  [
    "1976",
    "Graduates from Kingston School of Art."
  ],
  [
    "1980",
    "Graduates from the Architectural Association in London."
  ],
  [
    "1985",
    "Founds David Chipperfield Architects."
  ],
  [
    "1990",
    "Completes Toyota Auto Kyoto."
  ],
  [
    "1997",
    "Wins the Neues Museum competition and finishes the River & Rowing Museum."
  ],
  [
    "1998",
    "Opens a Berlin office."
  ],
  [
    "2009",
    "The Neues Museum reopens in Berlin."
  ],
  [
    "2017",
    "Founds Fundación RIA in Galicia."
  ],
  [
    "2019",
    "The James-Simon-Galerie opens on Museum Island."
  ],
  [
    "2023",
    "Receives the Pritzker Architecture Prize."
  ],
  [
    "2026",
    "Supports protection for the Henley museum and works on the National Archaeological Museum in Athens."
  ]
];

const body = `<article class="profile-article">
  <header class="profile-intro">
    ${figure("portrait")}
    <div class="profile-intro-copy">
      <p class="profile-series-label">RACH Profiles · ${category}</p>
      <p class="profile-deck">${deck}</p>
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 21, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <h2>David Chipperfield’s timeline</h2>
        <ul>${timeline.map(([date, event]) => `<li><strong>${escape(date)}</strong> · ${escape(event)}</li>`).join("")}</ul>
      </section>
      <section id="reporting" class="profile-methodology"><h2>Reporting and corrections</h2>
        <p>RACH independently selected David Chipperfield for this profile and prepared the biography with AI assistance. RACH used museum records, construction credits, published interviews and independent reporting. RACH conducted no interview for this article. The Athens plans come from the design team. The figures for Henley come from the museum charity and its trustees. RACH paraphrased German-language accounts of the Berlin projects in English. The recognition judgment is RACH’s own. Reporting through December 21, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=David%20Chipperfield%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const davidChipperfield = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "50% 20%", imageCreatorType: portrait.creatorType, imageCreator: portrait.creator, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: portrait.credit,
  imageCreditText: `${portrait.credit}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-21", dateModified: "2026-12-21", reportingCutoff: "2026-12-21",
  about: {name: title, jobTitle: "Founder and principal, David Chipperfield Architects", sameAs: ["https://davidchipperfield.com/people/david-chipperfield"]},
  wordCount, body, sources
};
