import { chapters } from "./venki-ramakrishnan-text.mjs";

const slug = "venki-ramakrishnan";
const title = "Venki Ramakrishnan";
const headline = "Venki Ramakrishnan and the Race to Read the Ribosome";
const category = "Longevity and Biotechnology";
const deck = "Venki Ramakrishnan sent out about fifty applications for faculty jobs without getting an interview. The question he kept pursuing would take him from a small lab at Yale to the Nobel stage in Stockholm.";
const recognitionSummary = "For showing how the ribosome reads genetic instructions and bringing the same care with evidence to public debates about aging.";

const photographs = {
  "portrait": {
    "caption": "Venki Ramakrishnan on November 24, 2015, a week before he became president of the Royal Society.",
    "alt": "Venki Ramakrishnan smiles at the camera, wearing round glasses and a dark shirt with a stand collar.",
    "width": 1500,
    "height": 1500,
    "creator": "The Royal Society",
    "creatorType": "Organization",
    "account": "Royal Society uploader",
    "source": "https://commons.wikimedia.org/wiki/File:Venki_Ramakrishnan.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Resized and re-encoded. Cropped for display on the archive card.",
    "repository": "Wikimedia Commons",
    "credit": "The Royal Society",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Venki_Ramakrishnan.jpg&oldid=1314902782"
  },
  "stockholm": {
    "caption": "Ramakrishnan at the Nobel press conference at the Royal Swedish Academy of Sciences in Stockholm, December 7, 2009.",
    "alt": "Ramakrishnan wears a red checkered tie and smiles at a microphone in front of a patterned backdrop.",
    "width": 1014,
    "height": 1500,
    "creator": "Prolineserver",
    "creatorType": "Person",
    "account": "Prolineserver",
    "source": "https://commons.wikimedia.org/wiki/File:Nobel_Prize_2009-Press_Conference_KVA-04.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Edited by Prolineserver. WikiPedant adjusted levels and color and reduced reflections. RACH resized and re-encoded the image.",
    "repository": "Wikimedia Commons",
    "credit": "© Prolineserver 2010 / Wikipedia/Wikimedia Commons / CC BY-SA 3.0",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Nobel_Prize_2009-Press_Conference_KVA-04.jpg&oldid=769956087"
  },
  "techfest": {
    "caption": "Ramakrishnan with a student at IIT Bombay’s Techfest in January 2012.",
    "alt": "A student and Ramakrishnan look down at an object in their hands beside a laptop and a bouquet.",
    "width": 1500,
    "height": 1112,
    "creator": "Techfest.2013",
    "creatorType": "Person",
    "account": "Techfest.2013",
    "source": "https://commons.wikimedia.org/wiki/File:Nobel_Laureate_Venkatraman_Ramakrishnan_interacting_with_students..jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "Techfest.2013",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Nobel_Laureate_Venkatraman_Ramakrishnan_interacting_with_students..jpg&oldid=1240253762"
  },
  "jaipur": {
    "caption": "Ramakrishnan speaks at the 2025 Jaipur Literature Festival in India.",
    "alt": "Ramakrishnan speaks into a microphone at a lectern with trees behind him.",
    "width": 1500,
    "height": 1017,
    "creator": "Sriya Sarkar",
    "creatorType": "Person",
    "account": "Jalapenopopperz4lyfe",
    "source": "https://commons.wikimedia.org/wiki/File:Venki_Ramakrishnan_at_the_2025_Jaipur_Literature_Festival.jpg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "Sriya Sarkar",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Venki_Ramakrishnan_at_the_2025_Jaipur_Literature_Festival.jpg&oldid=1159261383"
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
    "Three seats in Stockholm",
    "stockholm"
  ],
  [
    "What a president could ask for",
    "techfest"
  ],
  [
    "A second career he had imagined as a boy",
    "jaipur"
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
    "1952",
    "Born in Chidambaram, Tamil Nadu."
  ],
  [
    "1975",
    "Marries artist Vera Rosenberry."
  ],
  [
    "1976",
    "Completes a doctorate in physics at Ohio University and starts over in biology in San Diego."
  ],
  [
    "1978",
    "Joins Peter Moore’s group at Yale."
  ],
  [
    "1991",
    "Takes a sabbatical at the Laboratory of Molecular Biology in Cambridge."
  ],
  [
    "1999",
    "Moves his laboratory from Utah to Cambridge."
  ],
  [
    "2000",
    "Publishes the structure of the small ribosomal subunit with seven colleagues."
  ],
  [
    "2009",
    "Shares the Nobel Prize in Chemistry with Thomas Steitz and Ada Yonath."
  ],
  [
    "2015–2020",
    "Serves as president of the Royal Society."
  ],
  [
    "2018",
    "Publishes Gene Machine."
  ],
  [
    "2024",
    "Publishes Why We Die."
  ],
  [
    "2026",
    "Discusses aging in California and Mumbai. The Laboratory of Molecular Biology lists him as emeritus."
  ]
];

const body = `<article class="profile-article">
  <header class="profile-intro">
    ${figure("portrait")}
    <div class="profile-intro-copy">
      <p class="profile-series-label">RACH Profiles · ${category}</p>
      <p class="profile-deck">${deck}</p>
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 22, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <h2>Venki Ramakrishnan’s timeline</h2>
        <ul>${timeline.map(([date, event]) => `<li><strong>${escape(date)}</strong> · ${escape(event)}</li>`).join("")}</ul>
      </section>
      <section id="reporting" class="profile-methodology"><h2>Reporting and corrections</h2>
        <p>RACH independently selected Venki Ramakrishnan for this profile and prepared the biography with AI assistance. RACH used firsthand accounts, scientific publications, published interviews and independent reporting. RACH conducted no interview for this article. The accounts of family decisions, laboratory conversations and the Nobel call draw on Ramakrishnan’s recollections. The Royal Society, which he led from 2015 to 2020, supplied the lead portrait through Wikimedia Commons. The recognition judgment is RACH’s own. Reporting through December 22, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Venki%20Ramakrishnan%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const venkiRamakrishnan = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "50% 36%", imageCreatorType: portrait.creatorType, imageCreator: portrait.creator, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: portrait.credit,
  imageCreditText: `${portrait.credit}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-22", dateModified: "2026-12-22", reportingCutoff: "2026-12-22",
  about: {name: title, jobTitle: "Emeritus scientist, MRC Laboratory of Molecular Biology", sameAs: ["https://mrclmb.ac.uk/research-leaders/venki-ramakrishnan/"]},
  wordCount, body, sources
};
