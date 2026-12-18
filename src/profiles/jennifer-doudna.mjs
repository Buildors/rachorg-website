import { chapters } from "./jennifer-doudna-text.mjs";

const slug = "jennifer-doudna";
const title = "Jennifer Doudna";
const headline = "Jennifer Doudna and the Distance Between a Discovery and a Medicine";
const category = "Longevity and Biotechnology";
const deck = "A question about how bacteria remember a virus brought Jennifer Doudna and Emmanuelle Charpentier together. Thirteen years after their discovery, a woman who had lived with sickle cell disease handed Doudna an award.";
const recognitionSummary = "For helping turn a bacterial defense into a way to edit DNA and pursuing the difficult work of bringing the benefits of that discovery to patients.";

const photographs = {
  "portrait": {
    "caption": "Jennifer Doudna on July 12, 2023.",
    "alt": "Jennifer Doudna in a black jacket and silver necklace stands with her arms crossed against a dark background.",
    "width": 1040,
    "height": 1500,
    "creator": "Christopher Michel",
    "creatorType": "Person",
    "account": "Cmichel67",
    "source": "https://commons.wikimedia.org/wiki/File:Jennifer_Doudna_by_Christopher_Michel_in_2023_01.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Photographer’s color-corrected version. RACH resized and re-encoded the full frame. The archive card crops it for display.",
    "repository": "Wikimedia Commons",
    "credit": "Christopher Michel",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Jennifer_Doudna_by_Christopher_Michel_in_2023_01.jpg&oldid=1294107320"
  },
  "charpentier": {
    "caption": "Emmanuelle Charpentier, photographed on August 10, 2015. She proposed the collaboration with Doudna in Puerto Rico in 2011.",
    "alt": "Emmanuelle Charpentier turns toward the camera in a gray jacket against a dark background.",
    "width": 1250,
    "height": 1184,
    "creator": "Bianca Fioretti",
    "creatorType": "Person",
    "account": "EM Diehl (UmU)",
    "source": "https://commons.wikimedia.org/wiki/File:Emmanuelle_Charpentier.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Original Commons JPEG retained.",
    "repository": "Wikimedia Commons",
    "credit": "Bianca Fioretti, Hallbauer & Fioretti, © Emmanuelle Charpentier",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Emmanuelle_Charpentier.jpg&oldid=1228828319"
  },
  "speaking": {
    "caption": "Doudna speaking on May 23, 2015, the year she helped convene a discussion of heritable changes to human DNA.",
    "alt": "Doudna wears glasses and a purple scarf and holds a presentation remote in both hands.",
    "width": 1076,
    "height": 1500,
    "creator": "Kenneth C. Zirkel",
    "creatorType": "Person",
    "account": "Kzirkel",
    "source": "https://commons.wikimedia.org/wiki/File:Dr._Jennifer_A._Doudna_2015.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Photographer’s recropped version. RACH resized and re-encoded the full frame.",
    "repository": "Wikimedia Commons",
    "credit": "© Kenneth C. Zirkel",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Dr._Jennifer_A._Doudna_2015.jpg&oldid=1212153345"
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
    "Six names on a paper",
    "charpentier"
  ],
  [
    "An invitation to Berkeley",
    "speaking"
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
    "1964",
    "Born in Washington, D.C."
  ],
  [
    "1971",
    "Moves with her family to Hilo, Hawaii."
  ],
  [
    "1985",
    "Graduates from Pomona College and begins graduate work at Harvard."
  ],
  [
    "1989",
    "Earns her doctorate."
  ],
  [
    "1994",
    "Joins the Yale faculty."
  ],
  [
    "2002",
    "Moves to UC Berkeley."
  ],
  [
    "2011",
    "Meets Emmanuelle Charpentier in Puerto Rico."
  ],
  [
    "2012",
    "The six researchers publish their work on CRISPR-Cas9."
  ],
  [
    "2014",
    "Founds the Innovative Genomics Institute with Jonathan Weissman."
  ],
  [
    "2020",
    "Shares the Nobel Prize in Chemistry with Charpentier."
  ],
  [
    "2023",
    "The FDA approves Casgevy for sickle cell disease."
  ],
  [
    "2025",
    "Victoria Gray presents Doudna with the Liberty Science Center’s Genius Award."
  ],
  [
    "2026",
    "Discusses efforts to make treatment more affordable and new research with UC San Diego."
  ]
];

const body = `<article class="profile-article">
  <header class="profile-intro">
    ${figure("portrait")}
    <div class="profile-intro-copy">
      <p class="profile-series-label">RACH Profiles · ${category}</p>
      <p class="profile-deck">${deck}</p>
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 18, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <h2>Jennifer Doudna’s timeline</h2>
        <ul>${timeline.map(([date, event]) => `<li><strong>${escape(date)}</strong> · ${escape(event)}</li>`).join("")}</ul>
      </section>
      <section id="reporting" class="profile-methodology"><h2>Reporting and corrections</h2>
        <p>RACH independently selected Jennifer Doudna for this profile and prepared the biography with AI assistance. RACH used autobiographical essays, regulatory records, published interviews and independent reporting. RACH conducted no interview for this article. The clinical figures reflect the FDA’s December 2023 announcement. The accounts of treatment come from patients interviewed by Berkeley News and Harvard Magazine. Doudna has co-founded biotechnology companies. The recognition judgment is RACH’s own. Reporting through December 18, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Jennifer%20Doudna%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const jenniferDoudna = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "50% 15%", imageCreatorType: portrait.creatorType, imageCreator: portrait.creator, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: portrait.credit,
  imageCreditText: `${portrait.credit}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-18", dateModified: "2026-12-18", reportingCutoff: "2026-12-18",
  about: {name: title, jobTitle: "Professor of Chemistry, University of California, Berkeley", sameAs: ["https://chemistry.berkeley.edu/faculty/chem/doudna"]},
  wordCount, body, sources
};
