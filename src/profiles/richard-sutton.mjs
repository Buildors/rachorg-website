import { chapters } from "./richard-sutton-text.mjs";

const slug = "richard-sutton";
const title = "Richard S. Sutton";
const headline = "Richard Sutton and the Science of Trial and Error";
const category = "Artificial Intelligence";
const deck = "A simulated pole, a backgammon board and a robot with a joystick trace a question Richard Sutton has pursued for decades. How can machines learn from what happens to them as they act?";
const recognitionSummary = "For developing foundational reinforcement-learning methods with Andrew Barto and showing how machines can use changes in prediction to learn from experience.";

const photographs = {
  "portrait": {
    "caption": "Richard S. Sutton speaking in San Diego on December 3, 2025.",
    "alt": "Sutton, wearing glasses and a dark shirt patterned with bright flowers, gestures against a black backdrop.",
    "width": 1500,
    "height": 844,
    "creator": "Xuthoria",
    "creatorType": "Person",
    "account": "Xuthoria",
    "source": "https://commons.wikimedia.org/wiki/File:SD_2025_-_Richard_Sutton_02.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and JPEG re-encoded. The archive card crops the image for display.",
    "repository": "Wikimedia Commons",
    "credit": "Xuthoria",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:SD_2025_-_Richard_Sutton_02.jpg&oldid=1147404082"
  },
  "amherst": {
    "caption": "The Old Chapel at the University of Massachusetts Amherst, photographed in 2019. Sutton earned his doctorate at Amherst in 1984.",
    "alt": "A stone chapel with a slate roof and a tall clock tower stands beside a paved campus walkway.",
    "width": 1024,
    "height": 1010,
    "creator": "Carol M. Highsmith",
    "creatorType": "Person",
    "account": "Carol M. Highsmith",
    "source": "https://www.loc.gov/item/2019690082/",
    "license": "Public domain",
    "licenseUrl": "https://wwws.loc.gov/rr/print/res/482_high.html",
    "changes": "Library of Congress access JPEG reproduced as supplied.",
    "repository": "Library of Congress",
    "credit": "Carol M. Highsmith",
    "revision": "https://lccn.loc.gov/2019690082"
  },
  "alphago": {
    "caption": "Sutton at left during an October 2017 discussion of reinforcement learning and the recently reported AlphaGo Zero results.",
    "alt": "Sutton holds a microphone while seated on a high chair beside another speaker. Canadian flags line the stage behind them.",
    "width": 1250,
    "height": 1195,
    "creator": "Steve Jurvetson",
    "creatorType": "Person",
    "account": "jurvetson",
    "source": "https://www.flickr.com/photos/jurvetson/25047577618/",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "repository": "Flickr",
    "credit": "Steve Jurvetson",
    "revision": "https://commons.wikimedia.org/wiki/File:Rich_Sutton_on_Reinforcement_Learning-_Alpha_Go_Zero_to_60.jpg"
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
    "From psychology to a lab in Amherst",
    "amherst"
  ],
  [
    "A first class in Edmonton",
    "alphago"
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
    "1978",
    "Graduates from Stanford in psychology and begins work with Andrew Barto in Amherst."
  ],
  [
    "1983",
    "Publishes a cart-and-pole learning experiment with Barto and Charles Anderson."
  ],
  [
    "1988",
    "Publishes his general treatment of prediction by temporal differences."
  ],
  [
    "1998",
    "Publishes Reinforcement Learning: An Introduction with Barto."
  ],
  [
    "2003",
    "Joins the University of Alberta in Edmonton."
  ],
  [
    "2017",
    "Helps establish DeepMind’s first lab outside Britain."
  ],
  [
    "2025",
    "Shares the 2024 A.M. Turing Award with Barto."
  ],
  [
    "2026",
    "Launches Oak Lab with Khurram Javed."
  ]
];

const body = `<article class="profile-article">
  <header class="profile-intro">
    ${figure("portrait")}
    <div class="profile-intro-copy">
      <p class="profile-series-label">RACH Profiles · ${category}</p>
      <p class="profile-deck">${deck}</p>
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 15, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <h2>Richard Sutton’s timeline</h2>
        <ul>${timeline.map(([date, event]) => `<li><strong>${escape(date)}</strong> · ${escape(event)}</li>`).join("")}</ul>
      </section>
      <section id="reporting" class="profile-methodology"><h2>Reporting and corrections</h2>
        <p>RACH independently selected Richard S. Sutton for this profile and prepared the biography with AI assistance. RACH drew on published interviews, original research, historical records and independent reporting. RACH relied on public interviews with Sutton and Barto. Oak Lab’s account describes its research aims. Reporting through December 15, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Richard%20Sutton%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const richardSutton = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "50% 30%", imageCreatorType: portrait.creatorType, imageCreator: portrait.creator, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: portrait.credit,
  imageCreditText: `${portrait.credit}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-15", dateModified: "2026-12-15", reportingCutoff: "2026-12-15",
  about: {name: title, jobTitle: "Computer scientist and professor", sameAs: ["https://apps.ualberta.ca/directory/person/rsutton"]},
  wordCount, body, sources
};
