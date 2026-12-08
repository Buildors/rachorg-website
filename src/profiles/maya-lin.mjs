import { chapters } from "./maya-lin-text.mjs";

const slug = "maya-lin";
const title = "Maya Lin";
const headline = "Maya Lin and the Shape of Remembrance";
const category = "Construction and the Built Environment";
const deck = "Maya Lin was a college student when she designed a wall where families could find the name of someone they had lost. The questions she asked about that patch of ground in Washington have followed her into libraries, river parks and city streets.";
const recognitionSummary = "For designing memorials and public landscapes that give people a place to find a name, touch a record of the past or listen to the history of a river.";

const photographs = {
  "portrait": {
    "caption": "Maya Lin discusses What Is Missing? at the David Brower Center in Berkeley, California, on September 29, 2014.",
    "alt": "Maya Lin, wearing glasses and a dark cardigan, smiles at a lectern with two microphones.",
    "width": 1116,
    "height": 1440,
    "creator": "Berkeley Center for New Media",
    "source": "https://www.flickr.com/photos/calnewmedia/15216032380/",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "changes": "Cropped from a horizontal photograph, resized and JPEG re-encoded. The archive card also crops the image for display.",
    "credit": "Berkeley Center for New Media",
    "creditSuffix": "",
    "creatorType": "Organization",
    "account": "calnewmedia",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Maya_Lin_%2815216032380%29.jpg&oldid=1210766327",
    "repository": "Flickr"
  },
  "dedication": {
    "caption": "At the Vietnam Veterans Memorial dedication-day parade in Washington on November 13, 1982, World War I veteran Joseph Ambrose holds the flag that draped the casket of his son, who died in the Korean War.",
    "alt": "An elderly veteran wears a steel helmet and holds a folded American flag against his chest.",
    "width": 931,
    "height": 1440,
    "creator": "Mickey Sanborn",
    "source": "https://catalog.archives.gov/id/6375707",
    "license": "U.S. public domain",
    "licenseUrl": "https://www.govinfo.gov/content/pkg/USCODE-2024-title17/html/USCODE-2024-title17-chap1-sec105.htm",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "credit": "Mickey Sanborn",
    "creditSuffix": "",
    "creatorType": "Person",
    "account": "U.S. Department of Defense",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Joseph_Ambrose%2C_an_86-year-old_World_War_I_veteran%2C_watches_the_dedication_day_parade_for_the_Vietnam_Veterans_Memorial._He_is_holding_the_flag_that_covered_the_casket_of_his_son%2C_w_-_DPLA_-_b811f9c790182254eeab392852175fc5.jpeg&oldid=1278148467",
    "repository": "U.S. National Archives"
  },
  "glass": {
    "caption": "Maya Lin at the Museum of Glass in Tacoma, Washington, in March 2007, when she and her team were making glass water drops for an exhibition.",
    "alt": "Lin sits with her arms folded in a glass workshop, wearing a sleeveless top and a clip-on microphone.",
    "width": 1197,
    "height": 1440,
    "creator": "Sharon Styer",
    "source": "https://commons.wikimedia.org/wiki/File:Maya_Lin_1.JPG",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "The source photograph was cropped before its Commons release. Resized and JPEG re-encoded from that version, retaining its full frame.",
    "credit": "Sharon Styer",
    "creditSuffix": "",
    "creatorType": "Person",
    "account": "Sharon Styer",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Maya_Lin_1.JPG&oldid=1112140404",
    "repository": "Wikimedia Commons"
  },
  "library": {
    "caption": "Neilson Library at Smith College in Northampton, Massachusetts, in June 2025. Maya Lin Studio worked with Shepley Bulfinch on the renovation, which opened in 2021.",
    "alt": "A curved wing of pale stone and glass rises beside the older red-brick library, beyond a lawn and walkway.",
    "width": 1440,
    "height": 1080,
    "creator": "Pi.1415926535",
    "source": "https://commons.wikimedia.org/wiki/File:Nielson_Library_at_Smith_College,_June_2025.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "credit": "Pi.1415926535",
    "creditSuffix": "",
    "creatorType": "Person",
    "account": "Pi.1415926535",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Nielson_Library_at_Smith_College%2C_June_2025.jpg&oldid=1121366244",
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
    "What visitors left behind",
    "dedication"
  ],
  [
    "A listening circle on the Snake River",
    "glass"
  ],
  [
    "A library built around its readers",
    "library"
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
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 8, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <p>RACH independently selected Maya Lin for this profile and prepared the biography with AI assistance. RACH drew on oral histories, design drawings, agency records, accounts by collaborators and independent reporting. RACH conducted no interview for this profile. Reporting through December 8, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Maya%20Lin%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const mayaLin = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "50% 35%", imageCreatorType: portrait.creatorType, imageCreator: portrait.creator, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: `${portrait.credit}, ${portrait.repository}`,
  imageCreditText: `${portrait.credit}, ${portrait.repository}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-08", dateModified: "2026-12-08", reportingCutoff: "2026-12-08",
  about: {name: title, jobTitle: "Artist and architectural designer", sameAs: ["https://www.mayalinstudio.com/"]},
  wordCount, body, sources
};
