import { chapters } from "./daniel-libeskind-text.mjs";

const slug = "daniel-libeskind";
const title = "Daniel Libeskind";
const headline = "Daniel Libeskind and the Space a City Keeps";
const category = "Construction and the Built Environment";
const deck = "At an oval kitchen table in the Bronx, Daniel Libeskind struggled to draw parallel lines. Years later, he helped New York decide which parts of sixteen acres in Lower Manhattan to leave open.";
const recognitionSummary = "For preserving the memory of lost communities in Berlin and Lower Manhattan and creating places for older New Yorkers to live and meet their neighbors.";

const photographs = {
  "portrait": {
    "caption": "Daniel Libeskind at a steel beam signing for the World Trade Center in Battery Park, New York, on December 17, 2006.",
    "alt": "Libeskind stands at the center of a crowd in a black leather coat, resting his chin on his hand.",
    "width": 1000,
    "height": 1500,
    "creator": "Pixel23",
    "creatorType": "Person",
    "account": "Pixel23",
    "source": "https://commons.wikimedia.org/wiki/File:Libeskind.jpg",
    "license": "CC BY-SA 2.5",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5/",
    "changes": "Resized and re-encoded. Cropped for display on the archive card.",
    "repository": "Wikimedia Commons",
    "credit": "Pixel23",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Libeskind.jpg&oldid=1153366728"
  },
  "berlin": {
    "caption": "The Jewish Museum Berlin in 2013. Narrow windows cut across the zinc exterior of Libeskind’s addition.",
    "alt": "Diagonal slits cross a gray metal facade beside trees and the edge of an older yellow building.",
    "width": 1500,
    "height": 1000,
    "creator": "Tanweer Morshed",
    "creatorType": "Person",
    "account": "Tanweer Morshed",
    "source": "https://commons.wikimedia.org/wiki/File:Jewish_museum_front_view.JPG",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "Tanweer Morshed",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Jewish_museum_front_view.JPG&oldid=1265042235"
  },
  "denver": {
    "caption": "The Denver Art Museum’s Frederic C. Hamilton Building, seen from the northeast in 2018.",
    "alt": "A pointed section of the titanium-clad museum projects high above a pedestrian plaza under blue sky.",
    "width": 1500,
    "height": 1057,
    "creator": "Sarbjit Bahga",
    "creatorType": "Person",
    "account": "Sarbjit Bahga",
    "source": "https://commons.wikimedia.org/wiki/File:Denver_Art_Museum_-_Frederic_C._Hamilton_building._View_from_north-east.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "Sarbjit Bahga",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Denver_Art_Museum_-_Frederic_C._Hamilton_building._View_from_north-east.jpg&oldid=1143455647"
  },
  "genoa": {
    "caption": "Libeskind at the Palazzo Ducale in Genoa, Italy, in March 2019.",
    "alt": "Libeskind, wearing glasses and a green jacket, leans toward a seated man in a room with red curtains.",
    "width": 1125,
    "height": 1500,
    "creator": "1Divad",
    "creatorType": "Person",
    "account": "1Divad",
    "source": "https://commons.wikimedia.org/wiki/File:Daniel_Libeskind,_Genova,_Palazzo_Ducale,_05.03.19.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "1Divad",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Daniel_Libeskind,_Genova,_Palazzo_Ducale,_05.03.19.jpg&oldid=1164679269"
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
    "Two museums and a missing floor",
    "berlin"
  ],
  [
    "Where do you hang the painting?",
    "denver"
  ],
  [
    "The view from the fifteenth floor",
    "genoa"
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
    "1946",
    "Born in Łódź, Poland."
  ],
  [
    "1957",
    "Moves with his family to Israel."
  ],
  [
    "1959",
    "Arrives in New York and settles in the Bronx."
  ],
  [
    "1969",
    "Marries Nina Lewis."
  ],
  [
    "1970",
    "Earns his architecture degree at Cooper Union."
  ],
  [
    "1978",
    "Takes charge of architecture at Cranbrook."
  ],
  [
    "1989",
    "Wins the Berlin museum competition and starts a practice with Nina."
  ],
  [
    "1998",
    "Completes the Felix Nussbaum Haus in Osnabrück."
  ],
  [
    "2001",
    "The Jewish Museum Berlin opens to the public."
  ],
  [
    "2003",
    "Wins the World Trade Center master plan competition."
  ],
  [
    "2006",
    "The Hamilton Building opens in Denver."
  ],
  [
    "2024",
    "New York City announces completion of the Atrium at Sumner."
  ],
  [
    "2026",
    "Receives the Praemium Imperiale for architecture in Tokyo."
  ]
];

const body = `<article class="profile-article">
  <header class="profile-intro">
    ${figure("portrait")}
    <div class="profile-intro-copy">
      <p class="profile-series-label">RACH Profiles · ${category}</p>
      <p class="profile-deck">${deck}</p>
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 26, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <h2>Daniel Libeskind’s timeline</h2>
        <ul>${timeline.map(([date, event]) => `<li><strong>${escape(date)}</strong> · ${escape(event)}</li>`).join("")}</ul>
      </section>
      <section id="reporting" class="profile-methodology"><h2>Reporting and corrections</h2>
        <p>RACH independently selected Daniel Libeskind for this profile and prepared the biography with AI assistance. RACH used firsthand accounts, public and museum records, published interviews and independent reporting. RACH conducted no interview for this article. The accounts of childhood and family decisions draw on published recollections by Daniel and Nina Libeskind. Studio Libeskind supplied the published project descriptions and status listings for Shanghai and Jerusalem. The account of the completed Brooklyn apartments follows the city’s announcement. The recognition judgment is RACH’s own. Reporting through December 26, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Daniel%20Libeskind%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const danielLibeskind = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "50% 24%", imageCreatorType: portrait.creatorType, imageCreator: portrait.creator, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: portrait.credit,
  imageCreditText: `${portrait.credit}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-26", dateModified: "2026-12-26", reportingCutoff: "2026-12-26",
  about: {name: title, jobTitle: "Principal Design Architect at Studio Libeskind", sameAs: ["https://libeskind.com/people/daniel-libeskind/"]},
  wordCount, body, sources
};
