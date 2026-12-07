import { chapters } from "./bjarne-stroustrup-text.mjs";

const slug = "bjarne-stroustrup";
const title = "Bjarne Stroustrup";
const headline = "Bjarne Stroustrup and the Making of C++";
const category = "Technology";
const deck = "Bjarne Stroustrup wrote C++ because a tool he needed did not exist. The language took shape in conversations with colleagues at Bell Labs, and its users found purposes he had never imagined.";
const recognitionSummary = "For creating C++ and helping generations of programmers build on one another’s work, from the first users at Bell Labs to the physicists who study particle collisions.";

const photographs = {
  "portrait": {
    "caption": "Bjarne Stroustrup in St. Petersburg, Russia, during the 2013 International Collegiate Programming Contest World Finals.",
    "alt": "Stroustrup, wearing glasses and a black shirt with backpack straps over his shoulders, looks to his left.",
    "width": 1200,
    "height": 798,
    "creator": "Victor Zavyalov",
    "source": "https://www.flickr.com/photos/icpcnews/26094092004/",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "changes": "JPEG re-encoded. Full frame retained. The archive card crops the image for display.",
    "credit": "Victor Zavyalov",
    "creditSuffix": "",
    "creatorType": "Person",
    "account": "ICPCNews",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Bjarne_Stroustrup_%282013%29.jpg&oldid=1157488535",
    "repository": "ICPCNews"
  },
  "bell": {
    "caption": "The entrance to Bell Labs in Murray Hill, New Jersey, photographed in 2020. Stroustrup joined the computing research center there in 1979.",
    "alt": "A glass entrance under a wide roof between two brown brick walls at the Bell Labs campus in Murray Hill.",
    "width": 1440,
    "height": 1080,
    "creator": "Ckaack",
    "source": "https://commons.wikimedia.org/wiki/File:Haupteingang_Nokia_Bell_Labs_Murray_Hill,_NJ.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "credit": "Ckaack",
    "creditSuffix": "",
    "creatorType": "Person",
    "account": "Ckaack",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Haupteingang_Nokia_Bell_Labs_Murray_Hill%2C_NJ.jpg&oldid=1294418562",
    "repository": "Wikimedia Commons"
  },
  "committee": {
    "caption": "Stroustrup stands at the left during a C++ standards committee session at the Dream Inn in Santa Cruz, California, on March 13, 1996.",
    "alt": "Stroustrup stands on the left of a meeting room where committee members sit at long tables covered with papers.",
    "width": 1017,
    "height": 789,
    "creator": "Jonathan Schilling",
    "source": "https://commons.wikimedia.org/wiki/File:C%2B%2B_Standards_Committee_meeting_-_March_1996_Santa_Cruz_-_Wednesday_general_session.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "JPEG re-encoded. Full frame retained. The photographer adjusted exposure and contrast on the original print.",
    "credit": "Jonathan Schilling",
    "creditSuffix": "",
    "creatorType": "Person",
    "account": "Jonathan Schilling",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:C%2B%2B_Standards_Committee_meeting_-_March_1996_Santa_Cruz_-_Wednesday_general_session.jpg&oldid=840616975",
    "repository": "Wikimedia Commons"
  },
  "collaborator": {
    "caption": "Alexander Stepanov at Adobe Systems in 2007. He and Meng Lee developed the Standard Template Library for C++.",
    "alt": "Alexander Stepanov wears wire-rimmed glasses and rests his chin on one hand beneath office shelving.",
    "width": 1080,
    "height": 1440,
    "creator": "Paul R. McJones",
    "source": "https://commons.wikimedia.org/wiki/File:Alexander_Stepanov.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "credit": "Paul R. McJones",
    "creditSuffix": "",
    "creatorType": "Person",
    "account": "Paul R. McJones",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Alexander_Stepanov.jpg&oldid=1064429516",
    "repository": "Wikimedia Commons"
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
    "C with Classes at Bell Labs",
    "bell"
  ],
  [
    "Who gets to define a language?",
    "committee"
  ],
  [
    "Nineteen days to write a proposal",
    "collaborator"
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
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 7, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <p>RACH independently selected Bjarne Stroustrup for this profile and prepared the biography with AI assistance. RACH drew on oral histories, contemporary technical papers, accounts by collaborators and independent reporting. RACH conducted no interview for this profile. Reporting through December 7, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Bjarne%20Stroustrup%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const bjarneStroustrup = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "50% 36%", imageCreator: portrait.creator, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: `${portrait.credit}, ${portrait.repository}`,
  imageCreditText: `${portrait.credit}, ${portrait.repository}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-07", dateModified: "2026-12-07", reportingCutoff: "2026-12-07",
  about: {name: title, jobTitle: "Computer scientist and designer of C++", sameAs: ["https://www.engineering.columbia.edu/faculty-staff/directory/bjarne-stroustrup"]},
  wordCount, body, sources
};
