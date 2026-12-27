import { chapters } from "./elizabeth-blackburn-text.mjs";

const slug = "elizabeth-blackburn";
const title = "Elizabeth Blackburn";
const headline = "Elizabeth Blackburn and the Limits of a Biological Clock";
const category = "Longevity and Biotechnology";
const deck = "Elizabeth Blackburn found a pattern at the ends of chromosomes. A graduate student, a yeast geneticist and fifty-eight mothers helped her explore what it meant for the life of a cell and the life of a person.";
const recognitionSummary = "For discovering the repeating structure of chromosome ends and helping explain how cells protect and replenish them.";

const photographs = {
  "portrait": {
    "caption": "Elizabeth Blackburn on July 11, 2024.",
    "alt": "Blackburn in glasses, her hands clasped beneath her chin in a black-and-white portrait.",
    "width": 1000,
    "height": 1500,
    "creator": "Christopher Michel",
    "creatorType": "Person",
    "account": "Cmichel67",
    "source": "https://commons.wikimedia.org/wiki/File:Elizabeth_Blackburn_in_2024.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and re-encoded. Cropped for display on the archive card.",
    "repository": "Wikimedia Commons",
    "credit": "Christopher Michel",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Elizabeth_Blackburn_in_2024.jpg&oldid=1028391173"
  },
  "greider": {
    "caption": "Carol Greider, left, and Elizabeth Blackburn on March 13, 2009, nearly twenty-five years after Greider joined the Berkeley laboratory.",
    "alt": "Greider smiles and looks up while Blackburn looks down at the table beside her.",
    "width": 1500,
    "height": 1107,
    "creator": "Gerbil",
    "creatorType": "Person",
    "account": "Gerbil",
    "source": "https://commons.wikimedia.org/wiki/File:Carol_Greider_and_Elizabeth_Blackburn_2009-02.JPG",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "Gerbil",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Carol_Greider_and_Elizabeth_Blackburn_2009-02.JPG&oldid=956345725"
  },
  "stockholm": {
    "caption": "Greider, Blackburn and Jack Szostak at the Stockholm press conference for the 2009 Nobel Prize in Physiology or Medicine.",
    "alt": "Greider reaches toward Blackburn as the three laureates laugh behind the microphones.",
    "width": 1500,
    "height": 984,
    "creator": "Prolineserver",
    "creatorType": "Person",
    "account": "Prolineserver",
    "source": "https://commons.wikimedia.org/wiki/File:Nobel_Prize_2009-Press_Conference_Physiology_or_Medicine-02.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Edited by Prolineserver. Resized and re-encoded by RACH.",
    "repository": "Wikimedia Commons",
    "credit": "© Prolineserver 2010 / Wikipedia/Wikimedia Commons / CC BY-SA 3.0",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Nobel_Prize_2009-Press_Conference_Physiology_or_Medicine-02.jpg&oldid=1118331166"
  },
  "dialogue": {
    "caption": "Linda Partridge, Tom Kirkwood and Elizabeth Blackburn at the Nobel Week Dialogue on December 9, 2014.",
    "alt": "Partridge gestures as Kirkwood and Blackburn, in an orange jacket, sit beside her on stage.",
    "width": 1500,
    "height": 835,
    "creator": "Bengt Oberger",
    "creatorType": "Person",
    "account": "Boberger",
    "source": "https://commons.wikimedia.org/wiki/File:Linda_Partidge,Tom_Kirkwood,_Elizabeth_Blackburn_01.JPG",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "Bengt Oberger",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Linda_Partidge,Tom_Kirkwood,_Elizabeth_Blackburn_01.JPG&oldid=1165009928"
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
    "What Carol Greider saw on Christmas Day",
    "greider"
  ],
  [
    "A toast to pond life",
    "stockholm"
  ],
  [
    "A reporter of three different ages",
    "dialogue"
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
    "1948",
    "Born in Hobart, Tasmania."
  ],
  [
    "1975",
    "Receives her Cambridge doctorate and joins Joseph Gall at Yale."
  ],
  [
    "1978",
    "Joins the faculty at Berkeley."
  ],
  [
    "1982",
    "Publishes the yeast findings with Jack Szostak."
  ],
  [
    "1985",
    "Publishes the discovery of telomerase with Carol Greider."
  ],
  [
    "1990",
    "Moves her laboratory to UCSF."
  ],
  [
    "2004",
    "Reports a link between perceived stress and telomere length with Elissa Epel and colleagues."
  ],
  [
    "2009",
    "Shares the Nobel Prize in Physiology or Medicine with Greider and Szostak."
  ],
  [
    "2016",
    "Becomes president of the Salk Institute."
  ],
  [
    "2017",
    "Publishes The Telomere Effect with Epel."
  ],
  [
    "2018",
    "Leaves the Salk presidency."
  ],
  [
    "2026",
    "Discusses aging research in Kyoto with John Sedat."
  ]
];

const body = `<article class="profile-article">
  <header class="profile-intro">
    ${figure("portrait")}
    <div class="profile-intro-copy">
      <p class="profile-series-label">RACH Profiles · ${category}</p>
      <p class="profile-deck">${deck}</p>
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 27, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <h2>Elizabeth Blackburn’s timeline</h2>
        <ul>${timeline.map(([date, event]) => `<li><strong>${escape(date)}</strong> · ${escape(event)}</li>`).join("")}</ul>
      </section>
      <section id="reporting" class="profile-methodology"><h2>Reporting and corrections</h2>
        <p>RACH independently selected Elizabeth Blackburn for this profile and prepared the biography with AI assistance. RACH used firsthand accounts, scientific publications, published interviews and independent reporting. RACH conducted no interview for this article. The accounts of early laboratory life draw on the published recollections of all three laureates. The account of Telome Health distinguishes its launch announcement from the later disclosure by Epel and Blackburn. The Salk section draws on reported correspondence, responses and settlement coverage. The recognition judgment is RACH’s own. Reporting through December 27, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Elizabeth%20Blackburn%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const elizabethBlackburn = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "50% 24%", imageCreatorType: portrait.creatorType, imageCreator: portrait.creator, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: portrait.credit,
  imageCreditText: `${portrait.credit}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-27", dateModified: "2026-12-27", reportingCutoff: "2026-12-27",
  about: {name: title, jobTitle: "Recall Professor of Biochemistry and Biophysics at UCSF", sameAs: ["https://profiles.ucsf.edu/elizabeth.blackburn"]},
  wordCount, body, sources
};
