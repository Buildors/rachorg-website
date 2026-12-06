import { chapters } from "./joy-buolamwini-text.mjs";

const slug = "joy-buolamwini";
const title = "Joy Buolamwini";
const headline = "Joy Buolamwini and the Faces the Software Missed";
const category = "Artificial Intelligence";
const deck = "Joy Buolamwini built a mirror that could follow a face. When it picked up a white mask more readily than her own face, she set out to learn whose faces commercial software was missing.";
const recognitionSummary = "For showing whose faces commercial software misclassified and giving the people it evaluates a voice in deciding how it is used.";

const photographs = {
  "portrait": {
    "caption": "Joy Buolamwini at Wikimania in Cape Town, South Africa, in July 2018.",
    "alt": "Joy Buolamwini faces the camera in red glasses, a white jacket and a coral top.",
    "width": 1027,
    "height": 1440,
    "creator": "Niccolò Caranti",
    "source": "https://commons.wikimedia.org/wiki/File:Joy_Buolamwini_-_Wikimania_2018_01.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained. The archive card crops the image for display.",
    "credit": "Niccolò Caranti",
    "creditSuffix": "",
    "creatorType": "Person",
    "account": "Niccolò Caranti",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Joy_Buolamwini_-_Wikimania_2018_01.jpg&oldid=1161955509",
    "repository": "Wikimedia Commons"
  },
  "collaborator": {
    "caption": "Timnit Gebru, Buolamwini’s coauthor on the 2018 Gender Shades study, speaks at the Web Conference in San Francisco in May 2019.",
    "alt": "Timnit Gebru gestures at a lectern with a microphone and an open laptop.",
    "width": 1440,
    "height": 960,
    "creator": "Victor Grigas",
    "source": "https://commons.wikimedia.org/wiki/File:The_Web_Conference_2019_May_17,_9_03_55_AM.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "credit": "Victor Grigas",
    "creditSuffix": "",
    "creatorType": "Person",
    "account": "Victor Grigas",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:The_Web_Conference_2019_May_17%2C_9_03_55_AM.jpg&oldid=730506818",
    "repository": "Wikimedia Commons"
  },
  "meeting": {
    "caption": "Buolamwini, in red beside California Governor Gavin Newsom, joined President Joe Biden for a discussion of artificial intelligence in San Francisco on June 20, 2023.",
    "alt": "Buolamwini sits beside Gavin Newsom at a conference table with President Biden and other participants. A large blue screen reads “Meeting on Artificial Intelligence.”",
    "width": 1440,
    "height": 960,
    "creator": "Adam Schultz",
    "source": "https://www.flickr.com/photos/whitehouse46/53235001058/",
    "license": "U.S. public domain",
    "licenseUrl": "https://www.govinfo.gov/content/pkg/USCODE-2024-title17/html/USCODE-2024-title17-chap1-sec105.htm",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "credit": "Adam Schultz / The White House",
    "creditSuffix": " / The White House",
    "creatorType": "Person",
    "account": "The White House",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:P20230620AS-0143_%2853235001058%29.jpg&oldid=1245535985",
    "repository": "The White House"
  },
  "book": {
    "caption": "Buolamwini, center, discusses her book Unmasking AI with moderator Regina G. Barber and author Kyle Chayka at the 2024 National Book Festival in Washington, D.C.",
    "alt": "Regina G. Barber faces Buolamwini, who gestures while speaking. Kyle Chayka sits to their right.",
    "width": 1440,
    "height": 961,
    "creator": "Shawn Miller",
    "source": "https://www.flickr.com/photos/162991176@N03/53956259726/",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "credit": "Shawn Miller / Library of Congress",
    "creditSuffix": " / Library of Congress",
    "creatorType": "Person",
    "account": "Library of Congress",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:2024_Library_of_Congress_National_Book_Festival_on_August_24%2C_2024_-_60.jpg&oldid=1090453555",
    "repository": "Library of Congress"
  }
};

function imagePath(key) {
  return `/assets/profiles/${slug}-${key}.jpg`;
}

function figure(key) {
  const photo = photographs[key];
  const lead = key === "portrait";
  return `<figure itemscope itemtype="https://schema.org/ImageObject" class="profile-portrait${lead ? "" : " profile-archive-photo"}">
    <img itemprop="contentUrl" src="${imagePath(key)}" width="${photo.width}" height="${photo.height}" alt="${escape(photo.alt)}" style="height:auto;aspect-ratio:auto;filter:none"${lead ? "" : ' loading="lazy"'}>
    <figcaption>${escape(photo.caption)} <span itemprop="creator" itemscope itemtype="https://schema.org/${photo.creatorType}"><span itemprop="name">${escape(photo.creator)}</span></span>${escape(photo.creditSuffix)}, <a itemprop="acquireLicensePage" href="${escape(photo.source)}">${escape(photo.repository)}</a>.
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
    "A question for two researchers",
    "collaborator"
  ],
  [
    "A seat at the table in San Francisco",
    "meeting"
  ],
  [
    "Writing for the person on the other side of the camera",
    "book"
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
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 6, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <p>RACH independently selected Joy Buolamwini for this profile and prepared the biography with AI assistance. RACH drew on published interviews, original research, congressional testimony, court records and independent reporting. RACH conducted no interview for this profile. Reporting through December 6, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Joy%20Buolamwini%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const joyBuolamwini = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "57% 34%", imageCreator: portrait.credit, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: `${portrait.credit}, ${portrait.repository}`,
  imageCreditText: `${portrait.credit}, ${portrait.repository}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-06", dateModified: "2026-12-06", reportingCutoff: "2026-12-06",
  about: {name: title, jobTitle: "Computer scientist and founder of the Algorithmic Justice League", sameAs: ["https://www.ajl.org/about"]},
  wordCount, body, sources
};
