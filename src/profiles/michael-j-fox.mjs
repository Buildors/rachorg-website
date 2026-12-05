import { chapters } from "./michael-j-fox-text.mjs";

const slug = "michael-j-fox";
const title = "Michael J. Fox";
const headline = "Michael J. Fox and the Patients Who Changed Parkinson’s Research";
const category = "Longevity and Biotechnology";
const deck = "Michael J. Fox spent seven years keeping his Parkinson’s diagnosis private. When he spoke up, he found people ready to do more than donate. They would give scientists years of their time and help decide how the research was done.";
const recognitionSummary = "For making people with Parkinson’s partners in research and helping build a long-term study that changed how scientists can recognize the disease.";

const photographs = {
  "portrait": {
    "caption": "Michael J. Fox at the TV Land Awards in New York in April 2011, where he appeared with his Family Ties castmates.",
    "alt": "Michael J. Fox in a dark suit and tie in front of the TV Land Awards backdrop.",
    "width": 683,
    "height": 1024,
    "creator": "Thomas Attila Lewis",
    "source": "https://www.flickr.com/photos/tomdog/5654679028/",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "changes": "Full frame retained. JPEG re-encoded. The archive card crops the image for display.",
    "credit": "Thomas Attila Lewis",
    "creatorType": "Person",
    "account": "djtomdog",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Michael_J._Fox_2011.jpg&oldid=1133033775",
    "repository": "Flickr"
  },
  "family": {
    "caption": "Tracy Pollan and Michael J. Fox at the 1988 Emmy Awards in Pasadena, photographed a few weeks after their wedding.",
    "alt": "Tracy Pollan and Michael J. Fox smile as they stand together outside the Emmy Awards, she in a black dress and he in a tuxedo.",
    "width": 1440,
    "height": 954,
    "creator": "Alan Light",
    "source": "https://www.flickr.com/photos/alan-light/2091665721/",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "credit": "Alan Light",
    "creatorType": "Person",
    "account": "Alan Light",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Tracy_Pollan%2C_Michael_J._Fox_%282091665721%29.jpg&oldid=882966384",
    "repository": "Flickr"
  },
  "advocacy": {
    "caption": "Michael J. Fox stands beside Muhammad Ali on Capitol Hill on May 22, 2002. Both men went before a Senate subcommittee that day to press for funding for Parkinson’s research.",
    "alt": "Michael J. Fox stands to the right of Muhammad Ali with senators, as photographers gather around them.",
    "width": 800,
    "height": 600,
    "creator": "Office of U.S. Senator Debbie Stabenow",
    "source": "https://web.archive.org/web/20030121024406/http://stabenow.senate.gov:80/photos/index7.htm",
    "license": "U.S. public domain",
    "licenseUrl": "https://www.govinfo.gov/content/pkg/USCODE-2024-title17/html/USCODE-2024-title17-chap1-sec105.htm",
    "changes": "Full frame retained. JPEG re-encoded.",
    "credit": "Office of U.S. Senator Debbie Stabenow",
    "creatorType": "Organization",
    "account": "Office of U.S. Senator Debbie Stabenow",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:0522_ma_big.jpg&oldid=1140626437",
    "repository": "U.S. Senate"
  },
  "medal": {
    "caption": "President Joe Biden rests a hand on Michael J. Fox’s shoulder after presenting him with the Presidential Medal of Freedom at the White House on January 4, 2025. Still from the official ceremony video.",
    "alt": "President Joe Biden leans toward Michael J. Fox, who wears the medal on a blue ribbon as attendees applaud behind them.",
    "width": 1326,
    "height": 741,
    "creator": "The White House",
    "source": "https://www.youtube.com/watch?v=8Ox_h0l56aE&t=811s",
    "license": "U.S. public domain",
    "licenseUrl": "https://www.govinfo.gov/content/pkg/USCODE-2024-title17/html/USCODE-2024-title17-chap1-sec105.htm",
    "changes": "Video frame at 13:31. Cropped to the ceremony camera view and JPEG encoded.",
    "credit": "The White House",
    "creatorType": "Organization",
    "account": "The Biden White House",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:President_Joe_Biden_Delivers_Remarks_at_a_Medal_of_Freedom_Ceremony.webm&oldid=1287696287",
    "repository": "White House video archive"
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
    <figcaption>${escape(photo.caption)} <span itemprop="creator" itemscope itemtype="https://schema.org/${photo.creatorType}"><span itemprop="name">${escape(photo.credit)}</span></span>, <a itemprop="acquireLicensePage" href="${escape(photo.source)}">${escape(photo.repository)}</a>.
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
    "Michael and Tracy",
    "family"
  ],
  [
    "The first grants",
    "advocacy"
  ],
  [
    "A medal and a waiting room",
    "medal"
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
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 5, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <p>RACH independently selected Michael J. Fox for this profile and prepared the biography with AI assistance. RACH drew on published interviews, congressional records, accounts from study volunteers, original research and independent reporting. RACH conducted no interview for this profile. Reporting through December 5, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Michael%20J.%20Fox%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const michaelJFox = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "59% 34%", imageCreator: portrait.credit, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: `${portrait.credit}, ${portrait.repository}`,
  imageCreditText: `${portrait.credit}, ${portrait.repository}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-05", dateModified: "2026-12-05", reportingCutoff: "2026-12-05",
  about: {name: title, jobTitle: "Actor and Parkinson’s research advocate", sameAs: ["https://www.michaeljfox.org/bio/michael-j-fox"]},
  wordCount, body, sources
};
