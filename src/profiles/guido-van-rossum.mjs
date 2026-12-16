import { chapters } from "./guido-van-rossum-text.mjs";

const slug = "guido-van-rossum";
const title = "Guido van Rossum";
const headline = "Guido van Rossum and the People Who Changed Python";
const category = "Technology";
const deck = "Guido van Rossum built a language to make his work in Amsterdam easier. When he gave up the final say over Python, he left its developers two questions about who would shape it next.";
const recognitionSummary = "For creating Python, making programs easier to read and giving specialists a way to build tools that other people can use and extend.";

const photographs = {
  "portrait": {
    "caption": "Guido van Rossum at Dropbox headquarters.",
    "alt": "Guido van Rossum wears glasses and a red shirt against a dark wooden wall.",
    "width": 1500,
    "height": 1000,
    "creator": "Daniel Stroud",
    "creatorType": "Person",
    "account": "Danstroud20",
    "source": "https://commons.wikimedia.org/wiki/File:Guido-portrait-2014.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Original JPEG retained. The archive card crops the image for display.",
    "repository": "Wikimedia Commons",
    "credit": "Daniel Stroud",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Guido-portrait-2014.jpg&oldid=1286833277"
  },
  "google": {
    "caption": "Van Rossum speaks at the Google I/O developer conference in San Francisco on May 28, 2008.",
    "alt": "Van Rossum stands at a lectern with a laptop beside a chair bearing the Google logo.",
    "width": 967,
    "height": 1450,
    "creator": "Alessio Bragadini",
    "creatorType": "Person",
    "account": "abragad",
    "source": "https://www.flickr.com/photos/41678694@N00/2532332528",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "repository": "Flickr",
    "credit": "Alessio Bragadini",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Guido_van_Rossum_at_Google_IO_2008.jpg&oldid=1286849887"
  },
  "pycon": {
    "caption": "Van Rossum at PyCon US on May 15, 2024, six years after he stepped down as Python’s final decision maker.",
    "alt": "Van Rossum holds a cup and wears a blue Python shirt and conference badge in front of glass doors.",
    "width": 968,
    "height": 1450,
    "creator": "Kushal Das",
    "creatorType": "Person",
    "account": "Babaidas",
    "source": "https://commons.wikimedia.org/wiki/File:Guido_van_Rossum_in_PyConUS24.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "repository": "Wikimedia Commons",
    "credit": "Kushal Das",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Guido_van_Rossum_in_PyConUS24.jpg&oldid=1305843245"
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
    "A familiar pattern of colors",
    "google"
  ],
  [
    "A faster interpreter",
    "pycon"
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
    "1956",
    "Born in The Hague, the Netherlands."
  ],
  [
    "1974",
    "Begins studying mathematics at the University of Amsterdam."
  ],
  [
    "1989",
    "Starts writing Python during the Christmas break."
  ],
  [
    "1991",
    "Makes Python available on Usenet."
  ],
  [
    "1995",
    "Moves to Virginia to work at the Corporation for National Research Initiatives."
  ],
  [
    "2005",
    "Joins Google, where he develops the Mondrian code review tool."
  ],
  [
    "2008",
    "Python 3.0 changes how programs handle text."
  ],
  [
    "2013",
    "Joins Dropbox and meets Jukka Lehtosalo at PyCon."
  ],
  [
    "2018",
    "Steps down as the final authority on Python language proposals."
  ],
  [
    "2019",
    "Wins election to the first steering council and later retires from Dropbox."
  ],
  [
    "2020",
    "Joins Microsoft."
  ],
  [
    "2026",
    "Retires from Microsoft and publishes interviews with early Python developers."
  ]
];

const body = `<article class="profile-article">
  <header class="profile-intro">
    ${figure("portrait")}
    <div class="profile-intro-copy">
      <p class="profile-series-label">RACH Profiles · ${category}</p>
      <p class="profile-deck">${deck}</p>
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 16, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <h2>Guido van Rossum’s timeline</h2>
        <ul>${timeline.map(([date, event]) => `<li><strong>${escape(date)}</strong> · ${escape(event)}</li>`).join("")}</ul>
      </section>
      <section id="reporting" class="profile-methodology"><h2>Reporting and corrections</h2>
        <p>RACH independently selected Guido van Rossum for this profile and prepared the biography with AI assistance. RACH used public oral histories, project records, published interviews and independent reporting. RACH conducted no interview for this article. The migration and type-checking figures come from Dropbox engineers. The recognition judgment is RACH’s own. Reporting through December 16, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Guido%20van%20Rossum%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const guidoVanRossum = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "50% 30%", imageCreatorType: portrait.creatorType, imageCreator: portrait.creator, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: portrait.credit,
  imageCreditText: `${portrait.credit}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-16", dateModified: "2026-12-16", reportingCutoff: "2026-12-16",
  about: {name: title, jobTitle: "Creator of Python", sameAs: ["https://gvanrossum.github.io/"]},
  wordCount, body, sources
};
