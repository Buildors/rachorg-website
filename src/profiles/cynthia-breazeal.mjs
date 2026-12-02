import { chapters } from "./cynthia-breazeal-text.mjs";

const slug = "cynthia-breazeal";
const title = "Cynthia Breazeal";
const headline = "Cynthia Breazeal and the Robot That Looked Back";
const category = "Artificial Intelligence";
const deck = "At MIT, Cynthia Breazeal built a robot that drew back when a visitor came too close. With Kismet, Jibo and a generation of students, she explored what people do when a machine seems to notice them.";
const recognitionSummary = "For pioneering social robotics and giving students the tools to investigate how artificial intelligence works and whom it serves.";

const photographs = {
  "portrait": {
    "caption": "Cynthia Breazeal, founder of the Personal Robots group at the MIT Media Lab.",
    "alt": "Cynthia Breazeal smiles at the camera, wearing a blue scarf against a white background.",
    "width": 800,
    "height": 800,
    "creator": "MIT Media Lab",
    "source": "https://commons.wikimedia.org/wiki/File:Cynthia_Breazeal.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Full frame retained and JPEG re-encoded. The archive card crops the image for display.",
    "credit": "MIT Media Lab",
    "account": "MIT Media Lab",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Cynthia_Breazeal.jpg&oldid=1156872148",
    "repository": "Wikimedia Commons"
  },
  "kismet": {
    "caption": "Kismet’s movable eyebrows, ears and lips are visible in this 2013 photograph from the MIT Museum in Cambridge, Massachusetts.",
    "alt": "Kismet faces the camera with large mechanical eyes, yellow eyebrows, flared ears and orange lips.",
    "width": 1440,
    "height": 960,
    "creator": "Daderot",
    "source": "https://commons.wikimedia.org/wiki/File:Kismet,_1993-2000,_view_2_-_MIT_Museum_-_DSC03711.JPG",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "credit": "Daderot",
    "account": "Daderot",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Kismet%2C_1993-2000%2C_view_2_-_MIT_Museum_-_DSC03711.JPG&oldid=1307780259",
    "repository": "Wikimedia Commons"
  },
  "leonardo": {
    "caption": "Leonardo at the MIT Media Lab in 2008. Breazeal’s group worked with the artists at Stan Winston Studio to build the expressive robot.",
    "alt": "Leonardo’s furry face and large ears sit above an exposed bank of mechanisms in the lab.",
    "width": 500,
    "height": 700,
    "creator": "Bill Cramer",
    "source": "https://commons.wikimedia.org/wiki/File:Leonardo-by-bill-cramer.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Full frame retained and JPEG re-encoded.",
    "credit": "Bill Cramer / Wonderful Machine",
    "account": "BillCramer",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Leonardo-by-bill-cramer.jpg&oldid=1273508425",
    "repository": "Wikimedia Commons"
  },
  "summit": {
    "caption": "Cynthia Breazeal, then Jibo’s founder and chief scientist, speaks on the Machine Stage at Web Summit in Dublin on November 4, 2015.",
    "alt": "Breazeal gestures with both hands onstage in front of a blue Web Summit backdrop.",
    "width": 1440,
    "height": 958,
    "creator": "Diarmuid Greene",
    "source": "https://www.flickr.com/photos/websummit/22766936932/",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "credit": "Diarmuid Greene / SPORTSFILE / Web Summit",
    "account": "Web Summit",
    "revision": "https://www.flickr.com/photos/websummit/22766936932/",
    "repository": "Web Summit on Flickr"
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
    "Face to face with Kismet",
    "kismet"
  ],
  [
    "Leonardo takes a turn",
    "leonardo"
  ],
  [
    "Jibo comes off the workbench",
    "summit"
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
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 2, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <p>RACH independently selected Cynthia Breazeal for this profile and prepared the biography with AI assistance. RACH drew on research papers, interviews published by others, university and public records, and independent reporting on Jibo and its owners. RACH conducted no interview for this profile. Reporting through December 2, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Cynthia%20Breazeal%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const cynthiaBreazeal = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "55% 34%", imageCreator: portrait.credit, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: `${portrait.credit}, ${portrait.repository}`,
  imageCreditText: `${portrait.credit}, ${portrait.repository}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-02", dateModified: "2026-12-02", reportingCutoff: "2026-12-02",
  about: {name: title, jobTitle: "Roboticist", sameAs: ["https://www.media.mit.edu/people/cynthiab/overview/"]},
  wordCount, body, sources
};
