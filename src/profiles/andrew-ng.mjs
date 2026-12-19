import { chapters } from "./andrew-ng-text.mjs";

const slug = "andrew-ng";
const title = "Andrew Ng";
const headline = "Andrew Ng and the Art of Learning from Examples";
const category = "Artificial Intelligence";
const deck = "At Stanford, Andrew Ng studied how a helicopter could learn from a pilot’s mistakes. Then a hundred thousand people signed up to learn from him.";
const recognitionSummary = "For showing how machines can learn from imperfect examples and opening the study of artificial intelligence to students far beyond Stanford.";

const photographs = {
  "portrait": {
    "caption": "Andrew Ng at TechCrunch Disrupt in San Francisco on September 20, 2017.",
    "alt": "Andrew Ng in a pale blue shirt gestures with both hands during a seated discussion.",
    "width": 1222,
    "height": 1500,
    "creator": "Steve Jennings",
    "creatorType": "Person",
    "account": "techcrunch",
    "source": "https://www.flickr.com/photos/techcrunch/37167013946/",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "changes": "Resized and re-encoded. The archive card crops the portrait for display.",
    "repository": "Flickr",
    "credit": "Steve Jennings/Getty Images for TechCrunch",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Andrew_Ng_at_TechCrunch_Disrupt_SF_2017.jpg&oldid=1261117274"
  },
  "abbeel": {
    "caption": "Pieter Abbeel at Covariant in November 2017. As a doctoral student he worked with Ng on autonomous helicopters.",
    "alt": "Pieter Abbeel sits behind a laptop beside a robotic arm and a headset.",
    "width": 1500,
    "height": 1107,
    "creator": "Pieterabbeel",
    "creatorType": "Person",
    "account": "Pieterabbeel",
    "source": "https://commons.wikimedia.org/wiki/File:Pieter_Abbeel_pictured_at_CovariantHQ_in_November_2017.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and re-encoded with the full frame retained.",
    "repository": "Wikimedia Commons",
    "credit": "Pieterabbeel",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Pieter_Abbeel_pictured_at_CovariantHQ_in_November_2017.jpg&oldid=810731849"
  },
  "koller": {
    "caption": "Daphne Koller at Collision in Toronto on May 22, 2019. Koller and Ng started Coursera in 2012.",
    "alt": "Daphne Koller speaks into a headset microphone, wearing a patterned scarf on a blue stage.",
    "width": 1062,
    "height": 1500,
    "creator": "Vaughn Ridley",
    "creatorType": "Person",
    "account": "collision.conf",
    "source": "https://www.flickr.com/photos/collisionconf/47121514834/",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "changes": "Resized and re-encoded with the full frame retained.",
    "repository": "Flickr",
    "credit": "Vaughn Ridley/Collision via Sportsfile",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Daphne_Koller_2019.jpg&oldid=1260554454"
  },
  "wsj": {
    "caption": "Ng, at left, discusses artificial intelligence at a Wall Street Journal CIO event on February 27, 2017, during his time at Baidu.",
    "alt": "Ng gestures toward two other speakers seated in armchairs on a stage with Wall Street Journal signs.",
    "width": 1500,
    "height": 1196,
    "creator": "Steve Jurvetson",
    "creatorType": "Person",
    "account": "jurvetson",
    "source": "https://www.flickr.com/photos/jurvetson/32795342200/",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "changes": "Resized and re-encoded with the full frame retained.",
    "repository": "Flickr",
    "credit": "Steve Jurvetson",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Andrew_Ng_WSJ.jpg&oldid=1121952402"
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
    "A pilot’s imperfect example",
    "abbeel"
  ],
  [
    "Who owned the classroom?",
    "koller"
  ],
  [
    "A test used too often",
    "wsj"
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
    "1976",
    "Born in London."
  ],
  [
    "1984",
    "Moves with his family to Singapore."
  ],
  [
    "2002",
    "Completes his doctorate at Berkeley and joins Stanford."
  ],
  [
    "2008",
    "Coates, Abbeel and Ng present autonomous helicopter flights."
  ],
  [
    "2011",
    "Offers a free machine learning course online with Stanford colleagues."
  ],
  [
    "2012",
    "Co-founds Coursera with Daphne Koller. Google researchers publish their work on learning from unlabeled images."
  ],
  [
    "2014",
    "Joins Baidu as chief scientist."
  ],
  [
    "2017",
    "Leaves Baidu and starts DeepLearning.AI."
  ],
  [
    "2026",
    "Introduces a programming exercise with a separate AI guide for students."
  ]
];

const body = `<article class="profile-article">
  <header class="profile-intro">
    ${figure("portrait")}
    <div class="profile-intro-copy">
      <p class="profile-series-label">RACH Profiles · ${category}</p>
      <p class="profile-deck">${deck}</p>
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 19, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <h2>Andrew Ng’s timeline</h2>
        <ul>${timeline.map(([date, event]) => `<li><strong>${escape(date)}</strong> · ${escape(event)}</li>`).join("")}</ul>
      </section>
      <section id="reporting" class="profile-methodology"><h2>Reporting and corrections</h2>
        <p>RACH independently selected Andrew Ng for this profile and prepared the biography with AI assistance. RACH used research papers, university records, published interviews and independent reporting. RACH conducted no interview for this article. Ng co-founded Coursera and leads AI Fund. The description of Practice Build comes from his own announcement. RACH has not evaluated the product. The recognition judgment is RACH’s own. Reporting through December 19, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Andrew%20Ng%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const andrewNg = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "50% 15%", imageCreatorType: portrait.creatorType, imageCreator: portrait.creator, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: portrait.credit,
  imageCreditText: `${portrait.credit}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-19", dateModified: "2026-12-19", reportingCutoff: "2026-12-19",
  about: {name: title, jobTitle: "Founder of DeepLearning.AI and adjunct professor at Stanford University", sameAs: ["https://www.andrewng.org/"]},
  wordCount, body, sources
};
