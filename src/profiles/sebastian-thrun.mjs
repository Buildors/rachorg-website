import { chapters } from "./sebastian-thrun-text.mjs";

const slug = "sebastian-thrun";
const title = "Sebastian Thrun";
const headline = "Sebastian Thrun and the Road to a Driverless Car";
const category = "Artificial Intelligence";
const deck = "At the Smithsonian, Sebastian Thrun’s robot could sound a horn when visitors blocked its path. Seven years later, his students watched a Volkswagen disappear into the desert without a driver.";
const recognitionSummary = "For teaching machines to navigate uncertain surroundings and bringing autonomous driving from a desert competition to public roads.";

const photographs = {
  "portrait": {
    "caption": "Sebastian Thrun at the IAA motor show on September 12, 2019.",
    "alt": "Thrun wears a jacket and headset microphone and holds a presentation remote with his arms outstretched.",
    "width": 1255,
    "height": 1500,
    "creator": "Alexander Migl",
    "creatorType": "Person",
    "account": "Alexander-93",
    "source": "https://commons.wikimedia.org/wiki/File:Sebastian_Thrun_at_IAA_2019_IMG_0893.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and re-encoded. The archive card crops the portrait for display.",
    "repository": "Wikimedia Commons",
    "credit": "Alexander Migl",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Sebastian_Thrun_at_IAA_2019_IMG_0893.jpg&oldid=1171341598"
  },
  "stanley": {
    "caption": "Stanley on May 4, 2005, five months before the Grand Challenge.",
    "alt": "People gather beside a gray Volkswagen with a rack of sensors on the roof and lettering across its rear window.",
    "width": 1500,
    "height": 1125,
    "creator": "Steve Jurvetson",
    "creatorType": "Person",
    "account": "jurvetson",
    "source": "https://www.flickr.com/photos/jurvetson/12397250/",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "Steve Jurvetson",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:R2D2_goes_4WD_(12397250).jpg&oldid=1119044726"
  },
  "education": {
    "caption": "Thrun, at right, joins Joel Klein and Sal Khan onstage at TechCrunch Disrupt in San Francisco on September 10, 2012.",
    "alt": "Four panelists sit in armchairs on a green stage. Thrun wears a purple shirt on the right.",
    "width": 1500,
    "height": 1000,
    "creator": "TechCrunch",
    "creatorType": "Organization",
    "account": "TechCrunch",
    "source": "https://www.flickr.com/photos/techcrunch/7974171380/",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "TechCrunch",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Joel_Klein,_Salman_Khan,_Sebastian_Thrun_(7974171380).jpg&oldid=1275742594"
  },
  "kittyhawk": {
    "caption": "Thrun at Kittyhawk on July 26, 2021.",
    "alt": "Thrun stands with folded arms in a dark vest in front of a whiteboard.",
    "width": 1500,
    "height": 1194,
    "creator": "Christopher Michel",
    "creatorType": "Person",
    "account": "Cmichel67",
    "source": "https://commons.wikimedia.org/wiki/File:Sebastian_Thrun_by_Christopher_Michel_-_1.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "Christopher Michel",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Sebastian_Thrun_by_Christopher_Michel_-_1.jpg&oldid=1028570963"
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
    "A class with two Volkswagens",
    "stanley"
  ],
  [
    "What happens after the first lesson",
    "education"
  ],
  [
    "A short flight over water",
    "kittyhawk"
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
    "1967",
    "Born in Solingen, West Germany."
  ],
  [
    "1995",
    "Joins Carnegie Mellon University."
  ],
  [
    "1998",
    "Minerva guides Smithsonian visitors in Washington."
  ],
  [
    "2003",
    "Moves to Stanford University."
  ],
  [
    "2005",
    "Stanley wins the DARPA Grand Challenge."
  ],
  [
    "2009",
    "Begins work on Google’s self-driving car project."
  ],
  [
    "2011",
    "Opens a Stanford artificial intelligence class to the public with Peter Norvig."
  ],
  [
    "2012",
    "Launches Udacity with his co-founders."
  ],
  [
    "2022",
    "Kittyhawk announces it is winding down."
  ],
  [
    "2026",
    "Discusses his new robotics company, DULO Technologies."
  ]
];

const body = `<article class="profile-article">
  <header class="profile-intro">
    ${figure("portrait")}
    <div class="profile-intro-copy">
      <p class="profile-series-label">RACH Profiles · ${category}</p>
      <p class="profile-deck">${deck}</p>
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 23, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <h2>Sebastian Thrun’s timeline</h2>
        <ul>${timeline.map(([date, event]) => `<li><strong>${escape(date)}</strong> · ${escape(event)}</li>`).join("")}</ul>
      </section>
      <section id="reporting" class="profile-methodology"><h2>Reporting and corrections</h2>
        <p>RACH independently selected Sebastian Thrun for this profile and prepared the biography with AI assistance. RACH used firsthand accounts, scientific publications, published interviews and independent reporting. RACH conducted no interview for this article. The accounts of his education and conversations with Larry Page come from Thrun’s recollections. Waymo and Kittyhawk supplied their own figures for service and flight activity. Financing is attributed to reporting by The Information. The recognition judgment is RACH’s own. Reporting through December 23, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Sebastian%20Thrun%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const sebastianThrun = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "50% 36%", imageCreatorType: portrait.creatorType, imageCreator: portrait.creator, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: portrait.credit,
  imageCreditText: `${portrait.credit}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-23", dateModified: "2026-12-23", reportingCutoff: "2026-12-23",
  about: {name: title, jobTitle: "CEO of DULO Technologies and adjunct professor at Stanford University", sameAs: ["https://robots.stanford.edu/"]},
  wordCount, body, sources
};
