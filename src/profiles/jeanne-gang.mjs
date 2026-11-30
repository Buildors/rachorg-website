import { chapters } from "./jeanne-gang-text.mjs";

const slug = "jeanne-gang";
const title = "Jeanne Gang";
const headline = "Jeanne Gang Builds on What’s Already There";
const category = "Construction and the Built Environment";
const deck = "In Illinois, Jeanne Gang helped open a theater to the night sky. In Wisconsin, her team threaded a running track through a former power station. Her designs often start with something a place already has.";
const recognitionSummary = "For finding new uses for existing buildings and landscapes, and working with builders and communities to turn those uses into places people can share.";

const photographs = {
  "portrait": {
    "caption": "Jeanne Gang at Columbia University’s Wood Auditorium on October 12, 2015, where she presented the work of her Chicago practice.",
    "alt": "Jeanne Gang, seated at a microphone, gestures with both hands during a discussion at Columbia University.",
    "width": 1440,
    "height": 960,
    "creator": "Ronald Yeung",
    "source": "https://web.archive.org/web/20200517234008/https://flickr.com/photos/38426037@N04/22176149258",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "changes": "RACH resized and re-encoded the full photograph. The series card crops it for display.",
    "credit": "Ronald Yeung",
    "account": "Columbia GSAPP",
    "revision": "https://commons.wikimedia.org/wiki/File:Jeanne_Gang_(22176149258).jpg",
    "repository": "Columbia GSAPP on Flickr (archived)"
  },
  "aqua": {
    "caption": "Aqua Tower in Chicago, photographed in October 2009. Each floor’s balcony extends a different distance from the glass facade.",
    "alt": "Seen from below, bands of curving balconies flank a vertical strip of reflective glass on Aqua Tower.",
    "width": 1440,
    "height": 960,
    "creator": "Ballparx",
    "source": "https://commons.wikimedia.org/wiki/File:Gang,_Jeanne_-_Aqua_Tower.JPG",
    "license": "Public domain",
    "licenseUrl": "https://commons.wikimedia.org/wiki/File:Gang,_Jeanne_-_Aqua_Tower.JPG#Licensing",
    "changes": "Resized and JPEG-encoded. Full frame retained.",
    "credit": "Ballparx",
    "account": "Ballparx",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Gang%2C_Jeanne_-_Aqua_Tower.JPG&oldid=1299004600",
    "repository": "Wikimedia Commons"
  },
  "nature": {
    "caption": "Morning light reaches the outdoor classroom pavilion at the Nature Boardwalk at Lincoln Park Zoo in Chicago, August 2011.",
    "alt": "Sunlight shines through the pavilion’s translucent pods above pale curved supports and a wooden boardwalk.",
    "width": 958,
    "height": 1440,
    "creator": "Wil Taubert",
    "source": "https://commons.wikimedia.org/wiki/File:110811_127_WikiC.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Resized and JPEG-encoded. Full frame retained.",
    "credit": "Wil Taubert",
    "account": "Wil Taubert",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:110811_127_WikiC.jpg&oldid=740905282",
    "repository": "Wikimedia Commons"
  },
  "gilder": {
    "caption": "The Richard Gilder Center for Science, Education, and Innovation at the American Museum of Natural History in New York, August 2023.",
    "alt": "Tree branches frame the Gilder Center’s pale stone exterior, rounded windows and tall glass entrance.",
    "width": 1440,
    "height": 960,
    "creator": "Zeete",
    "source": "https://commons.wikimedia.org/wiki/File:Richard_Gilder_Center_for_Science,_Education,_and_Innovation_-_looking_east.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and JPEG-encoded. Full frame retained.",
    "credit": "Zeete",
    "account": "Zeete",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Richard_Gilder_Center_for_Science%2C_Education%2C_and_Innovation_-_looking_east.jpg&oldid=967287504",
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
  return chapter.heading.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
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
    "How the crew formed Aqua’s balconies",
    "aqua"
  ],
  [
    "A different kind of pond",
    "nature"
  ],
  [
    "Finding a path through the museum",
    "gilder"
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
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>November 30, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <p>RACH independently selected Jeanne Gang for this profile and prepared the biography with AI assistance. RACH drew on published interviews, construction records, project teams’ and clients’ accounts, public records and independent reporting. RACH conducted no interview for this profile. Reporting through November 30, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Jeanne%20Gang%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const jeanneGang = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "50% 32%", imageCreator: portrait.credit, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: `${portrait.credit}, ${portrait.repository}`,
  imageCreditText: `${portrait.credit}, ${portrait.repository}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-11-30", dateModified: "2026-11-30", reportingCutoff: "2026-11-30",
  about: {name: title, jobTitle: "Architect", sameAs: ["https://www.gsd.harvard.edu/person/jeanne-gang/"]},
  wordCount, body, sources
};
