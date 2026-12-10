import { chapters } from "./rodney-brooks-text.mjs";

const slug = "rodney-brooks";
const title = "Rodney Brooks";
const headline = "Rodney Brooks and the Test of a Working Robot";
const category = "Artificial Intelligence";
const deck = "Rodney Brooks built robots that had to find their footing, clean a floor or earn their keep on a factory line. Each put a different part of his thinking about intelligence to the test.";
const recognitionSummary = "For showing how a robot could find its way by responding to the world around it and for giving students, workers and households a chance to put that idea to the test.";

const photographs = {
  "portrait": {
    "caption": "Rodney Brooks, photographed by Christopher Michel in September 2021.",
    "alt": "In a black-and-white portrait, Brooks sits in a chair wearing a light, open-collar shirt.",
    "width": 1121,
    "height": 1440,
    "creator": "Christopher Michel",
    "source": "https://commons.wikimedia.org/wiki/File:Rodney_Brooks_in_2021.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Cropped from a seated portrait, resized and JPEG re-encoded. The archive card also crops the image for display.",
    "credit": "Christopher Michel",
    "creators": [
      "Christopher Michel"
    ],
    "creatorType": "Person",
    "account": "Cmichel67",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Rodney_Brooks_in_2021.jpg&oldid=1028389979",
    "repository": "Wikimedia Commons"
  },
  "cog": {
    "caption": "Cog on display at the MIT Museum in Cambridge, Massachusetts, in 2013. Brooks and his colleagues built the humanoid robot to study how sensing and movement work together.",
    "alt": "Two camera eyes look out above a metal torso with exposed wiring and a bent mechanical arm.",
    "width": 1440,
    "height": 960,
    "creator": "Daderot",
    "source": "https://commons.wikimedia.org/wiki/File:Cog,_1993-2004,_view_2_-_MIT_Museum_-_DSC03737.JPG",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "credit": "Daderot",
    "creators": [
      "Daderot"
    ],
    "creatorType": "Person",
    "account": "Daderot",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Cog%2C_1993-2004%2C_view_2_-_MIT_Museum_-_DSC03737.JPG&oldid=1045188804",
    "repository": "Wikimedia Commons"
  },
  "roomba": {
    "caption": "A first-generation Roomba, photographed in 2006. iRobot introduced the vacuum in 2002.",
    "alt": "The round silver vacuum has a black bumper and three buttons labeled S, M and L for room size.",
    "width": 800,
    "height": 737,
    "creator": "Larry D. Moore",
    "source": "https://commons.wikimedia.org/wiki/File:Roomba_original.jpg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "changes": "JPEG re-encoded. Full frame retained. © 2006 Larry D. Moore.",
    "credit": "Larry D. Moore",
    "creators": [
      "Larry D. Moore"
    ],
    "creatorType": "Person",
    "account": "Nv8200pa",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Roomba_original.jpg&oldid=1187500346",
    "repository": "Wikimedia Commons"
  },
  "baxter": {
    "caption": "Brooks watches Baxter work at a table in 2012. Steve Jurvetson photographed the demonstration after trying the robot’s hand-guided controls.",
    "alt": "Brooks stands at the left of a workbench while Baxter extends its two red arms over pieces on the tabletop.",
    "width": 1440,
    "height": 1046,
    "creator": "Steve Jurvetson",
    "source": "https://www.flickr.com/photos/jurvetson/8000143255/",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "credit": "Steve Jurvetson",
    "creators": [
      "Steve Jurvetson"
    ],
    "creatorType": "Person",
    "account": "jurvetson",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Rethink_Robotics_%E2%80%94_Brooks_and_Baxter_%288000143255%29.jpg&oldid=980346691",
    "repository": "Flickr"
  }
};

function imagePath(key) {
  return `/assets/profiles/${slug}-${key}.jpg`;
}

function creditMarkup(photo) {
  let credit = escape(photo.credit);
  for (const name of photo.creators) {
    const label = escape(name);
    credit = credit.replace(label, () => `<span itemprop="creator" itemscope itemtype="https://schema.org/${photo.creatorType}"><span itemprop="name">${label}</span></span>`);
  }
  return credit;
}

function figure(key) {
  const photo = photographs[key];
  const lead = key === "portrait";
  return `<figure itemscope itemtype="https://schema.org/ImageObject" class="profile-portrait${lead ? "" : " profile-archive-photo"}">
    <img itemprop="contentUrl" src="${imagePath(key)}" width="${photo.width}" height="${photo.height}" alt="${escape(photo.alt)}" style="height:auto;aspect-ratio:auto;filter:none"${lead ? "" : ' loading="lazy"'}>
    <figcaption>${escape(photo.caption)} ${creditMarkup(photo)}, <a itemprop="acquireLicensePage" href="${escape(photo.source)}">${escape(photo.repository)}</a>.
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
    "Giving Cog a body",
    "cog"
  ],
  [
    "The vacuum that began as a sweeper",
    "roomba"
  ],
  [
    "Teaching Baxter a shift’s work",
    "baxter"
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
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 10, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <p>RACH independently selected Rodney Brooks for this profile and prepared the biography with AI assistance. RACH drew on oral histories, original research papers, accounts by collaborators and customers, public filings and independent reporting. RACH conducted no interview for this profile. Brooks co-founded the three robotics companies discussed here. The article identifies commercial deployment claims by their source. Reporting through December 10, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Rodney%20Brooks%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const rodneyBrooks = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "50% 35%", imageCreatorType: portrait.creatorType, imageCreator: portrait.creator, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: `${portrait.credit}, ${portrait.repository}`,
  imageCreditText: `${portrait.credit}, ${portrait.repository}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-10", dateModified: "2026-12-10", reportingCutoff: "2026-12-10",
  about: {name: title, jobTitle: "Roboticist", sameAs: ["https://people.csail.mit.edu/brooks/"]},
  wordCount, body, sources
};
