import { chapters } from "./daphne-koller-text.mjs";

const slug = "daphne-koller";
const title = "Daphne Koller";
const headline = "Daphne Koller and the Question at Lunch";
const category = "Artificial Intelligence";
const deck = "At Berkeley a mentor asked Daphne Koller what three students could build with her research. The question would follow her from a Stanford classroom to the search for new medicines.";
const recognitionSummary = "For teaching computers to reason from incomplete, interconnected information and helping open university courses to students around the world.";

const photographs = {
  "portrait": {
    "caption": "Daphne Koller speaks at Collision in Toronto on May 22, 2019, a year after founding insitro.",
    "alt": "Daphne Koller gestures as she speaks into a headset microphone, a patterned scarf around her neck.",
    "width": 1062,
    "height": 1500,
    "creator": "Vaughn Ridley",
    "creatorType": "Person",
    "account": "Collision Conf",
    "source": "https://www.flickr.com/photos/collisionconf/47121514834/",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "changes": "Resized and re-encoded. Archive card cropped for display.",
    "repository": "Wikimedia Commons",
    "credit": "Vaughn Ridley/Collision via Sportsfile",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Daphne_Koller_2019.jpg&oldid=1260554454"
  },
  "jerusalem": {
    "caption": "The Hebrew University of Jerusalem’s Givat Ram campus in December 2007, more than two decades after Koller earned her degrees there.",
    "alt": "Buildings facing the entrance square on the Givat Ram campus of the Hebrew University of Jerusalem.",
    "width": 1500,
    "height": 1125,
    "creator": "Footballkickit",
    "creatorType": "Person",
    "account": "Footballkickit",
    "source": "https://commons.wikimedia.org/wiki/File:Hebrew_University_of_Jerusalem.jpg",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "Footballkickit at English Wikipedia",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Hebrew_University_of_Jerusalem.jpg&oldid=1249372273"
  },
  "flowers": {
    "caption": "Koller at Stanford on February 11, 2009. Her book with Nir Friedman appeared that summer.",
    "alt": "Daphne Koller with flowers by a Stanford lectern.",
    "width": 1024,
    "height": 768,
    "creator": "Clive B",
    "creatorType": "Person",
    "account": "clibou",
    "source": "https://www.flickr.com/photos/8684631@N08/3275989960/",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "changes": "Unchanged.",
    "repository": "Wikimedia Commons",
    "credit": "Clive B (clibou)",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Daphne_Koller_(3275989960).jpg&oldid=951897097"
  },
  "ng": {
    "caption": "Andrew Ng, who founded Coursera with Koller, at TechCrunch Disrupt in San Francisco on September 20, 2017.",
    "alt": "Andrew Ng seated onstage in a gray shirt and wearing a headset microphone.",
    "width": 1222,
    "height": 1500,
    "creator": "Steve Jennings",
    "creatorType": "Person",
    "account": "TechCrunch",
    "source": "https://www.flickr.com/photos/techcrunch/37167013946/",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "Steve Jennings/Getty Images for TechCrunch",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Andrew_Ng_at_TechCrunch_Disrupt_SF_2017.jpg&oldid=1261117274"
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
    "Permission to go to college",
    "jerusalem"
  ],
  [
    "What gets lost in a row of numbers",
    "flowers"
  ],
  [
    "The cost of another year",
    "ng"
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
    "1985",
    "Earns a bachelor’s degree at the Hebrew University of Jerusalem."
  ],
  [
    "1993",
    "Completes a doctorate at Stanford and heads to Berkeley."
  ],
  [
    "1995",
    "Joins the Stanford computer science faculty."
  ],
  [
    "2004",
    "Receives a MacArthur Fellowship."
  ],
  [
    "2009",
    "Publishes Probabilistic Graphical Models with Nir Friedman."
  ],
  [
    "2012",
    "Launches Coursera with Andrew Ng."
  ],
  [
    "2016",
    "Joins Calico as chief computing officer."
  ],
  [
    "2018",
    "Founds insitro in South San Francisco."
  ],
  [
    "2026",
    "Reports preclinical findings from insitro’s liver disease program."
  ]
];

const body = `<article class="profile-article">
  <header class="profile-intro">
    ${figure("portrait")}
    <div class="profile-intro-copy">
      <p class="profile-series-label">RACH Profiles · ${category}</p>
      <p class="profile-deck">${deck}</p>
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>January 1, 2027</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <h2>Daphne Koller’s timeline</h2>
        <ul>${timeline.map(([date, event]) => `<li><strong>${escape(date)}</strong> · ${escape(event)}</li>`).join("")}</ul>
      </section>
      <section id="reporting" class="profile-methodology"><h2>Reporting and corrections</h2>
        <p>RACH independently selected Daphne Koller for this profile and prepared the biography with AI assistance. RACH used firsthand accounts, scientific papers, published interviews and independent reporting. RACH conducted no interview for this article. Childhood and career conversations draw on Koller’s recollections. Coursera reported its own enrollment figures. The liver research is preclinical and the timetable is Koller’s forecast. The recognition judgment is RACH’s own. Reporting through January 1, 2027.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Daphne%20Koller%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const daphneKoller = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "50% 24%", imageCreatorType: portrait.creatorType, imageCreator: portrait.creator, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: portrait.credit,
  imageCreditText: `${portrait.credit}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2027-01-01", dateModified: "2027-01-01", reportingCutoff: "2027-01-01",
  about: {name: title, jobTitle: "Founder and CEO of insitro", sameAs: ["https://www.insitro.com/leadership/daphne-koller/"]},
  wordCount, body, sources
};
