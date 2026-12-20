import { chapters } from "./jimmy-wales-text.mjs";

const slug = "jimmy-wales";
const title = "Jimmy Wales";
const headline = "Jimmy Wales and the Encyclopedia Anyone Could Edit";
const category = "Technology";
const deck = "Jimmy Wales tried to write about a Nobel laureate for his first encyclopedia and stalled after a few sentences. Years later, a stranger took one sentence about a Scottish railway station and made Wikipedia history.";
const recognitionSummary = "For opening the work of building an encyclopedia to its readers and giving Wikipedia a nonprofit home.";

const photographs = {
  "portrait": {
    "caption": "Jimmy Wales in a Wikimedia Foundation board portrait, August 2019.",
    "alt": "Jimmy Wales wears dark glasses, a blue jacket and a pink shirt in front of green foliage.",
    "width": 1500,
    "height": 1000,
    "creator": "Zachary McCune",
    "creatorType": "Person",
    "account": "ZMcCune (WMF)",
    "source": "https://commons.wikimedia.org/wiki/File:Jimmy_Wales_-_August_2019.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and re-encoded. The archive card crops the image for display.",
    "repository": "Wikimedia Commons",
    "credit": "Zachary McCune / Wikimedia Foundation",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Jimmy_Wales_-_August_2019.jpg&oldid=966546559"
  },
  "frankfurt": {
    "caption": "Wales gives the keynote at Wikimania in Frankfurt on August 5, 2005.",
    "alt": "Wales looks down at a laptop at a lectern in front of a projection screen.",
    "width": 1280,
    "height": 960,
    "creator": "Thryduulf",
    "creatorType": "Person",
    "account": "Thryduulf",
    "source": "https://commons.wikimedia.org/wiki/File:Jimmy_Wales_making_keynote_speech_at_Wikimania.jpg",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "changes": "Original JPEG retained.",
    "repository": "Wikimedia Commons",
    "credit": "Thryduulf",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Jimmy_Wales_making_keynote_speech_at_Wikimania.jpg&oldid=1075087791"
  },
  "jordanhill": {
    "caption": "The railway bridge over Crow Road at Jordanhill, Glasgow, on March 2, 2006, the day after the station became the subject of English Wikipedia’s millionth article.",
    "alt": "The orange sign on the railway bridge reads Jordanhill above vehicles on Crow Road.",
    "width": 960,
    "height": 720,
    "creator": "Erath",
    "creatorType": "Person",
    "account": "Erath",
    "source": "https://commons.wikimedia.org/wiki/File:Jordanhill_station_overbridge.jpg",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "changes": "Original JPEG retained.",
    "repository": "Wikimedia Commons",
    "credit": "Erath",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Jordanhill_station_overbridge.jpg&oldid=1128130624"
  },
  "paris": {
    "caption": "Wales speaks at the opening ceremony of Wikimania in Paris on July 22, 2026.",
    "alt": "Wales stands with his hands to his chest behind a Wikimania Paris lectern against a blue curtain.",
    "width": 1350,
    "height": 1500,
    "creator": "Taty2007",
    "creatorType": "Person",
    "account": "Taty2007",
    "source": "https://commons.wikimedia.org/wiki/File:Wikimania_2026_%E2%80%93_Jimmy_Wales_Speaking_at_the_Opening_Ceremony.jpg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "changes": "Resized and re-encoded with the full frame retained.",
    "repository": "Wikimedia Commons",
    "credit": "Taty2007",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Wikimania_2026_–_Jimmy_Wales_Speaking_at_the_Opening_Ceremony.jpg&oldid=1269445873"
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
    "What Wales gave away",
    "frankfurt"
  ],
  [
    "The bridge over Crow Road",
    "jordanhill"
  ],
  [
    "A volunteer with two hours to spare",
    "paris"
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
    "1966",
    "Born in Huntsville, Alabama."
  ],
  [
    "1994",
    "Goes to Chicago to trade futures and options."
  ],
  [
    "1996",
    "Helps start the web directory Bomis."
  ],
  [
    "2000",
    "Recruits Larry Sanger to lead Nupedia."
  ],
  [
    "2001",
    "Wales and Sanger launch Wikipedia on January 15."
  ],
  [
    "2003",
    "Establishes the Wikimedia Foundation."
  ],
  [
    "2004",
    "Co-founds Wikia with Angela Beesley."
  ],
  [
    "2006",
    "English Wikipedia reaches one million articles."
  ],
  [
    "2012",
    "English Wikipedia goes dark for twenty-four hours in January."
  ],
  [
    "2025",
    "Publishes The Seven Rules of Trust with Dan Gardner."
  ],
  [
    "2026",
    "Presents the Wikimedian of the Year awards in Paris."
  ]
];

const body = `<article class="profile-article">
  <header class="profile-intro">
    ${figure("portrait")}
    <div class="profile-intro-copy">
      <p class="profile-series-label">RACH Profiles · ${category}</p>
      <p class="profile-deck">${deck}</p>
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 20, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <h2>Jimmy Wales’s timeline</h2>
        <ul>${timeline.map(([date, event]) => `<li><strong>${escape(date)}</strong> · ${escape(event)}</li>`).join("")}</ul>
      </section>
      <section id="reporting" class="profile-methodology"><h2>Reporting and corrections</h2>
        <p>RACH independently selected Jimmy Wales for this profile and prepared the biography with AI assistance. RACH used firsthand accounts, project records, published interviews and independent reporting. RACH conducted no interview for this article. Wales and Sanger give different accounts of the first proposal to use a wiki. The anniversary figures come from the Wikimedia Foundation, which also hosts the Wikimedia Commons photographs used here. The recognition judgment is RACH’s own. Reporting through December 20, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Jimmy%20Wales%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const jimmyWales = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "65% 37%", imageCreatorType: portrait.creatorType, imageCreator: portrait.creator, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: portrait.credit,
  imageCreditText: `${portrait.credit}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-20", dateModified: "2026-12-20", reportingCutoff: "2026-12-20",
  about: {name: title, jobTitle: "Trustee, Wikimedia Foundation", sameAs: ["https://wikimediafoundation.org/profile/jimmy-wales/"]},
  wordCount, body, sources
};
