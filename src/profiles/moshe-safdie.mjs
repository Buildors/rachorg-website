import { chapters } from "./moshe-safdie-text.mjs";

const slug = "moshe-safdie";
const title = "Moshe Safdie";
const headline = "Moshe Safdie and the Garden Above the Street";
const category = "Construction and the Built Environment";
const deck = "At Habitat 67 in Montreal, the roof of one family’s home became another family’s garden. Moshe Safdie built part of the neighborhood he had imagined as a student, then spent decades trying to make the idea work for more people.";
const recognitionSummary = "For bringing gardens, daylight and shared outdoor streets to high-density housing at Habitat 67 and carrying those ideas into civic buildings around the world.";

const photographs = {
  "portrait": {
    "caption": "Moshe Safdie in May 2017, fifty years after Habitat 67 opened in Montréal.",
    "alt": "Moshe Safdie, wearing a brown jacket and an open-collared shirt, sits beside a window.",
    "width": 1440,
    "height": 960,
    "creator": "Joi Ito",
    "source": "https://commons.wikimedia.org/wiki/File:Moshe_Safdie_2017.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained. The archive card crops the image for display.",
    "credit": "Joi Ito",
    "account": "Joi Ito",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Moshe_Safdie_2017.jpg&oldid=1012756510",
    "repository": "Wikimedia Commons"
  },
  "habitat": {
    "caption": "At Habitat 67 in Montréal, one apartment’s setback leaves room for a neighbor’s garden terrace. Trees rise between the concrete homes in this 2019 view.",
    "alt": "Stacked concrete apartment blocks project over green spaces at Habitat 67, with trees and shrubs on the terraces.",
    "width": 1440,
    "height": 1182,
    "creator": "Dllu",
    "source": "https://commons.wikimedia.org/wiki/File:Habitat_67_2019_dllu_01.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "credit": "Dllu",
    "account": "Dllu",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Habitat_67_2019_dllu_01.jpg&oldid=1290536934",
    "repository": "Wikimedia Commons"
  },
  "singapore": {
    "caption": "The SkyPark spans the three hotel towers of Marina Bay Sands. The view across Singapore’s Marina Bay was photographed in November 2010.",
    "alt": "Three illuminated hotel towers carry a continuous rooftop deck above Singapore’s waterfront, with their lights reflected in the bay.",
    "width": 1440,
    "height": 960,
    "creator": "Someformofhuman",
    "source": "https://commons.wikimedia.org/wiki/File:Marina_Bay_Sands_in_the_evening_-_20101120.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "credit": "Someformofhuman",
    "account": "Someformofhuman",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Marina_Bay_Sands_in_the_evening_-_20101120.jpg&oldid=1236999149",
    "repository": "Wikimedia Commons"
  },
  "bridges": {
    "caption": "The curved roofs of Crystal Bridges Museum of American Art seen from a wooded trail in Bentonville, Arkansas, in 2016, before the museum’s expansion.",
    "alt": "Low curved roofs of the Crystal Bridges museum appear between leafy trees under a blue sky.",
    "width": 1440,
    "height": 810,
    "creator": "Brandonrush",
    "source": "https://commons.wikimedia.org/wiki/File:Crystal_Bridges_from_trail.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "credit": "Brandonrush",
    "account": "Brandonrush",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Crystal_Bridges_from_trail.jpg&oldid=1155605690",
    "repository": "Wikimedia Commons"
  }
};

function imagePath(key) {
  return `/assets/profiles/${slug}-${key}.jpg`;
}

function figure(key) {
  const photo = photographs[key];
  const lead = key === "portrait";
  return `<figure class="profile-portrait${lead ? "" : " profile-archive-photo"}">
    <img src="${imagePath(key)}" width="${photo.width}" height="${photo.height}" alt="${escape(photo.alt)}" style="height:auto;aspect-ratio:auto;filter:none"${lead ? "" : ' loading="lazy"'}>
    <figcaption>${escape(photo.caption)} ${escape(photo.credit)}, <a href="${escape(photo.source)}">${escape(photo.repository)}</a>.
    <a rel="license" href="${escape(photo.licenseUrl)}">${escape(photo.license)}</a>. ${escape(photo.changes)}</figcaption>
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
    "On the garden terraces",
    "habitat"
  ],
  [
    "Who gets to go upstairs in Singapore?",
    "singapore"
  ],
  [
    "Following the creek in Arkansas",
    "bridges"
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

const body = `<article class="profile-article">
  <header class="profile-intro">
    ${figure("portrait")}
    <div class="profile-intro-copy">
      <p class="profile-series-label">RACH Profiles · ${category}</p>
      <p class="profile-deck">${deck}</p>
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 4, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
    </div>
  </header>
  <div class="profile-content-grid">
    <nav class="profile-toc" aria-label="In this profile">
      <p class="eyebrow">In this profile</p>
      ${chapters.map(chapter => `<a href="#${chapterId(chapter)}">${escape(chapter.heading)}</a>`).join("\n")}
      <a href="#reporting">Reporting and corrections</a><a href="#sources-heading">Sources</a>
    </nav>
    <div class="profile-copy">
      ${chapters.map(renderChapter).join("\n")}
      <section id="reporting" class="profile-methodology"><h2>Reporting and corrections</h2>
        <p>RACH independently selected Moshe Safdie for this profile and prepared the biography with AI assistance. RACH drew on oral histories, archival plans, accounts from residents, public institutions and independent reporting. RACH conducted no interview for this profile. Reporting through December 4, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Moshe%20Safdie%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const mosheSafdie = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "35% 34%", imageCreator: portrait.credit, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: `${portrait.credit}, ${portrait.repository}`,
  imageCreditText: `${portrait.credit}, ${portrait.repository}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-04", dateModified: "2026-12-04", reportingCutoff: "2026-12-04",
  about: {name: title, jobTitle: "Architect", sameAs: ["https://www.safdiearchitects.com/people/moshe-safdie"]},
  wordCount, body, sources
};
