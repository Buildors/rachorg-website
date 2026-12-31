import { chapters } from "./carolyn-bertozzi-text.mjs";

const slug = "carolyn-bertozzi";
const title = "Carolyn Bertozzi";
const headline = "Carolyn Bertozzi and the Life of a Label";
const category = "Longevity and Biotechnology";
const deck = "A chemist who once had trouble finding a place in a Harvard laboratory gave students at Berkeley a difficult assignment. Could they follow a sugar through a living cell without getting in its way?";
const recognitionSummary = "For developing a way to follow molecules in living systems and giving young scientists the freedom to test its limits.";

const photographs = {
  "portrait": {
    "caption": "Carolyn Bertozzi on November 21, 2022, the year she shared the Nobel Prize in Chemistry.",
    "alt": "Carolyn Bertozzi in a dark jacket, resting her chin on her hand at a wooden table.",
    "width": 1167,
    "height": 1500,
    "creator": "Christopher Michel",
    "creatorType": "Person",
    "account": "Cmichel67",
    "source": "https://commons.wikimedia.org/wiki/File:Carolyn_Bertozzi_by_Christopher_Michel_in_2022_4.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and re-encoded. Archive card cropped for display.",
    "repository": "Wikimedia Commons",
    "credit": "Christopher Michel",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Carolyn_Bertozzi_by_Christopher_Michel_in_2022_4.jpg&oldid=1254397290"
  },
  "berkeley": {
    "caption": "The College of Chemistry at UC Berkeley seen from Sather Tower in March 2015. Bertozzi earned her doctorate here in 1993 and returned to teach in 1996.",
    "alt": "Low red roofs and taller campus buildings below a wooded hillside in Berkeley.",
    "width": 1500,
    "height": 845,
    "creator": "Firstcultural",
    "creatorType": "Person",
    "account": "Firstcultural",
    "source": "https://commons.wikimedia.org/wiki/File:UC-Berkeley-018-college-of-chemistry.jpg",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "Firstcultural",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:UC-Berkeley-018-college-of-chemistry.jpg&oldid=1311584010"
  },
  "lecture": {
    "caption": "Bertozzi at the Emanuel Merck Lectureship at the Technical University of Darmstadt, Germany, on November 14, 2011.",
    "alt": "Bertozzi looks to one side wearing a headset microphone, with orange flowers behind her.",
    "width": 1500,
    "height": 1500,
    "creator": "Armin Kübelbeck",
    "creatorType": "Person",
    "account": "Kuebi",
    "source": "https://commons.wikimedia.org/wiki/File:Carolyn_Bertozzi_IMG_9381.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "Armin Kübelbeck (Kuebi)",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Carolyn_Bertozzi_IMG_9381.jpg&oldid=1138670407"
  },
  "stanford": {
    "caption": "Stanford’s ChEM-H building in June 2025. Bertozzi directs the institute, which brings chemists, engineers and physicians together.",
    "alt": "A broad overhanging roof above tall windows and trees at the Stanford ChEM-H building.",
    "width": 1500,
    "height": 996,
    "creator": "Frank Schulenburg",
    "creatorType": "Person",
    "account": "Frank Schulenburg",
    "source": "https://commons.wikimedia.org/wiki/File:Stanford_ChEM-H_Building_%282025%29-L1007363.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "Frank Schulenburg",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Stanford_ChEM-H_Building_(2025)-L1007363.jpg&oldid=1305074974"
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
    "The drive to Palo Alto",
    "berkeley"
  ],
  [
    "Reading the whole paragraph aloud",
    "lecture"
  ],
  [
    "How long a protein lasts in an aging brain",
    "stanford"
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
    "Born in Boston and raised in Lexington, Massachusetts."
  ],
  [
    "1988",
    "Graduates from Harvard in chemistry."
  ],
  [
    "1993",
    "Earns her doctorate at UC Berkeley. Goes to UCSF to work with Steven Rosen."
  ],
  [
    "1996",
    "Joins the chemistry faculty at UC Berkeley."
  ],
  [
    "1997",
    "Publishes a study of cell surfaces with Lara Mahal and Kevin Yarema."
  ],
  [
    "2000",
    "Publishes the Staudinger ligation with Eliana Saxon."
  ],
  [
    "2004",
    "The Berkeley group reports chemistry in living mice and a separate advance in copper-free labeling."
  ],
  [
    "2008",
    "The team publishes images of glycans in developing zebrafish."
  ],
  [
    "2015",
    "Moves to Stanford University."
  ],
  [
    "2020",
    "Publishes research with Steven Banik and colleagues on the breakdown of extracellular proteins."
  ],
  [
    "2022",
    "Shares the Nobel Prize in Chemistry with Morten Meldal and K. Barry Sharpless."
  ],
  [
    "2026",
    "Collaborates on a study of protein turnover in the aging mouse brain."
  ]
];

const body = `<article class="profile-article">
  <header class="profile-intro">
    ${figure("portrait")}
    <div class="profile-intro-copy">
      <p class="profile-series-label">RACH Profiles · ${category}</p>
      <p class="profile-deck">${deck}</p>
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 31, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <h2>Carolyn Bertozzi’s timeline</h2>
        <ul>${timeline.map(([date, event]) => `<li><strong>${escape(date)}</strong> · ${escape(event)}</li>`).join("")}</ul>
      </section>
      <section id="reporting" class="profile-methodology"><h2>Reporting and corrections</h2>
        <p>RACH independently selected Carolyn Bertozzi for this profile and prepared the biography with AI assistance. RACH used firsthand accounts, scientific papers, published interviews and independent reporting. RACH conducted no interview for this article. School and family episodes draw on Bertozzi’s recollections. The 2020 Nature paper disclosed her roles at Lycia. The 2026 aging study involved mice. The mentorship estimates come from The Stanford Daily. The recognition judgment is RACH’s own. Reporting through December 31, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Carolyn%20Bertozzi%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const carolynBertozzi = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "50% 24%", imageCreatorType: portrait.creatorType, imageCreator: portrait.creator, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: portrait.credit,
  imageCreditText: `${portrait.credit}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-31", dateModified: "2026-12-31", reportingCutoff: "2026-12-31",
  about: {name: title, jobTitle: "Professor of chemistry and director of Sarafan ChEM-H, Stanford University", sameAs: ["https://chemistry.stanford.edu/people/carolyn-bertozzi"]},
  wordCount, body, sources
};
