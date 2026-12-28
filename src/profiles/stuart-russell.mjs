import { chapters } from "./stuart-russell-text.mjs";

const slug = "stuart-russell";
const title = "Stuart Russell";
const headline = "Stuart Russell and the Three Seconds Left for Chess";
const category = "Artificial Intelligence";
const deck = "As a schoolboy, Stuart Russell waited in line for a computer to make a single chess move. At Berkeley he began asking when a machine should leave the next move to a person.";
const recognitionSummary = "For teaching students how intelligent machines make decisions and showing why a machine might benefit from letting a person intervene.";

const photographs = {
  "portrait": {
    "caption": "Stuart Russell at Teatro B32 in São Paulo, Brazil, on May 2, 2024.",
    "alt": "Russell sits against a blue backdrop with a handheld microphone, looking up to one side.",
    "width": 1000,
    "height": 1500,
    "creator": "Greg Salibian",
    "creatorType": "Person",
    "account": "fronteirasweb",
    "source": "https://commons.wikimedia.org/wiki/File:2024-05-02_Stuart_Russell_no_Fronteiras_do_Pensamento_2024_em_S%C3%A3o_Paulo,_020.jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "changes": "Resized and re-encoded. Cropped for display on the archive card.",
    "repository": "Wikimedia Commons",
    "credit": "Fronteiras do Pensamento/Greg Salibian",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:2024-05-02_Stuart_Russell_no_Fronteiras_do_Pensamento_2024_em_São_Paulo,_020.jpg&oldid=1167640158"
  },
  "norvig": {
    "caption": "Peter Norvig, Russell’s coauthor on four editions of Artificial Intelligence: A Modern Approach, at The Interval in 2019.",
    "alt": "A black-and-white portrait of Peter Norvig in a patterned shirt.",
    "width": 1500,
    "height": 1125,
    "creator": "Christopher Michel",
    "creatorType": "Person",
    "account": "Cmichel67",
    "source": "https://commons.wikimedia.org/wiki/File:Peter_Norvig_in_2019.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "Christopher Michel",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Peter_Norvig_in_2019.jpg&oldid=1278653504"
  },
  "geneva": {
    "caption": "Russell discusses AI and misinformation at the AI for Good Global Summit in Geneva in June 2017.",
    "alt": "Russell stands at a lectern in front of a projected headline about bots and fake news.",
    "width": 1500,
    "height": 1000,
    "creator": "R.Farrell",
    "creatorType": "Person",
    "account": "ITU Pictures",
    "source": "https://commons.wikimedia.org/wiki/File:2017_AI_for_Good_Global_Summit_%2834772392090%29.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "© ITU/R.Farrell",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:2017_AI_for_Good_Global_Summit_(34772392090).jpg&oldid=1260568977"
  },
  "train": {
    "caption": "Stuart Russell on a train in a photograph shared in April 2019.",
    "alt": "Russell smiles beside a small white dog, with a laptop and a cup on the table in front of them.",
    "width": 1500,
    "height": 1125,
    "creator": "Elizabeth1500",
    "creatorType": "Person",
    "account": "Elizabeth1500",
    "source": "https://commons.wikimedia.org/wiki/File:Stuart_Russell2.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "The contributor removed the photographer’s reflection. RACH resized and re-encoded the image.",
    "repository": "Wikimedia Commons",
    "credit": "Elizabeth1500",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Stuart_Russell2.jpg&oldid=858209539"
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
    "The book nobody had started",
    "norvig"
  ],
  [
    "An audience in a picture gallery",
    "geneva"
  ],
  [
    "A disagreement about power",
    "train"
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
    "1962",
    "Born in Portsmouth, England."
  ],
  [
    "1982",
    "Graduates in physics at Oxford."
  ],
  [
    "1986",
    "Finishes a Stanford doctorate and joins the Berkeley faculty."
  ],
  [
    "1995",
    "First edition of Artificial Intelligence: A Modern Approach with Peter Norvig."
  ],
  [
    "2000",
    "Publishes work on inverse reinforcement learning with Andrew Ng."
  ],
  [
    "2009",
    "Begins work on interpreting seismic data with probabilistic models."
  ],
  [
    "2013",
    "Discusses the consequences of advanced AI at Dulwich Picture Gallery."
  ],
  [
    "2016",
    "Leads the new Center for Human-Compatible Artificial Intelligence."
  ],
  [
    "2018",
    "NET-VISA results enter routine use alongside existing automatic bulletins in Vienna."
  ],
  [
    "2019",
    "Publishes Human Compatible."
  ],
  [
    "2023",
    "Testifies before the US Senate on AI regulation."
  ],
  [
    "2026",
    "Publishes research on how learners can ask mentors for help."
  ]
];

const body = `<article class="profile-article">
  <header class="profile-intro">
    ${figure("portrait")}
    <div class="profile-intro-copy">
      <p class="profile-series-label">RACH Profiles · ${category}</p>
      <p class="profile-deck">${deck}</p>
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 28, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <h2>Stuart Russell’s timeline</h2>
        <ul>${timeline.map(([date, event]) => `<li><strong>${escape(date)}</strong> · ${escape(event)}</li>`).join("")}</ul>
      </section>
      <section id="reporting" class="profile-methodology"><h2>Reporting and corrections</h2>
        <p>RACH independently selected Stuart Russell for this profile and prepared the biography with AI assistance. RACH used firsthand accounts, scientific publications, published interviews and independent reporting. RACH conducted no interview for this article. School and writing episodes draw on published recollections by Russell and Norvig. Adoption figures come from the textbook website. The monitoring results come from the Preparatory Commission. The driving and family photograph examples are hypothetical. The recognition judgment is RACH’s own. Reporting through December 28, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Stuart%20Russell%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const stuartRussell = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "50% 24%", imageCreatorType: portrait.creatorType, imageCreator: portrait.creator, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: portrait.credit,
  imageCreditText: `${portrait.credit}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-28", dateModified: "2026-12-28", reportingCutoff: "2026-12-28",
  about: {name: title, jobTitle: "Professor Emeritus and Professor in the Graduate School, UC Berkeley", sameAs: ["https://www2.eecs.berkeley.edu/Faculty/Homepages/russell.html"]},
  wordCount, body, sources
};
