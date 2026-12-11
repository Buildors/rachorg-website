import { chapters } from "./donald-knuth-text.mjs";

const slug = "donald-knuth";
const title = "Donald Knuth";
const headline = "Donald Knuth and the Making of The Art of Computer Programming";
const category = "Technology";
const deck = "A dictionary, an early computer in Cleveland and a set of badly printed proofs each gave Donald Knuth a different reason to sit down and work something out.";
const recognitionSummary = "For teaching programmers how to measure the work an algorithm does and giving authors the tools to put complex mathematics into print.";

const photographs = {
  "portrait": {
    "caption": "Donald Knuth in March 2005.",
    "alt": "Donald Knuth smiles in glasses and a multicolored sweater against a wooden wall.",
    "width": 884,
    "height": 980,
    "creator": "David Monniaux",
    "creatorType": "Person",
    "account": "David.Monniaux",
    "source": "https://commons.wikimedia.org/wiki/File:Donald_Knuth_DSC00624.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Full photograph JPEG re-encoded. The archive card crops the image for display. © 2005 David Monniaux.",
    "repository": "Wikimedia Commons",
    "credit": "David Monniaux",
    "creators": [
      "David Monniaux"
    ],
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Donald_Knuth_DSC00624.jpg&oldid=1298690374"
  },
  "computer": {
    "caption": "Knuth learned to program on an IBM 650 at Case Institute of Technology. This 650 belongs to the Museo Nacional de Ciencia y Tecnología in A Coruña, Spain.",
    "alt": "Two rows of rotary switches and small indicator lights on a blue-and-silver IBM 650 control panel.",
    "width": 1440,
    "height": 960,
    "creator": "Fernando Losada Rodríguez",
    "creatorType": "Person",
    "account": "Drow_male",
    "source": "https://commons.wikimedia.org/wiki/File:IBM_650.002_-_MUNCYT.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and JPEG re-encoded from the photographer’s full frame.",
    "repository": "Wikimedia Commons",
    "credit": "Fernando Losada Rodríguez",
    "creators": [
      "Fernando Losada Rodríguez"
    ],
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:IBM_650.002_-_MUNCYT.jpg&oldid=1303860396"
  },
  "lecture": {
    "caption": "Knuth gives his talk “The Joy of Technical Illustration” at the Oxford University Computing Laboratory on May 13, 2003.",
    "alt": "Knuth stands in front of a whiteboard, gesturing with one hand across his patterned jacket.",
    "width": 768,
    "height": 1024,
    "creator": "Paul Sladen",
    "creatorType": "Person",
    "account": "Sladen",
    "source": "https://commons.wikimedia.org/wiki/File:2003-05-13-don-knuth-joy-of-techincal-illustration-oxford-speaking-2.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Full photograph JPEG re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "Paul Sladen",
    "creators": [
      "Paul Sladen"
    ],
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:2003-05-13-don-knuth-joy-of-techincal-illustration-oxford-speaking-2.jpg&oldid=748826567"
  },
  "organ": {
    "caption": "The Ruffatti organ at San Francisco’s Cathedral of St. Mary of the Assumption, photographed in 2024. Jin Kyung Lim played Knuth’s Fantasia Apocalyptica on this organ in December 2021.",
    "alt": "Rows of silver organ pipes rise in a fan above a balcony against the cathedral’s wood-paneled wall.",
    "width": 1440,
    "height": 769,
    "creator": "Daderot",
    "creatorType": "Person",
    "account": "Daderot",
    "source": "https://commons.wikimedia.org/wiki/File:Saint_Mary_of_the_Assumption_-_San_Francisco,_CA_-_13.jpg",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "repository": "Wikimedia Commons",
    "credit": "Daderot",
    "creators": [
      "Daderot"
    ],
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Saint_Mary_of_the_Assumption_-_San_Francisco%2C_CA_-_13.jpg&oldid=1308799946"
  }
};

function imagePath(key) {
  return `/assets/profiles/${slug}-${key}.jpg`;
}

function creditMarkup(photo) {
  let credit = escape(photo.credit);
  for (const name of photo.creators) {
    const label = escape(name);
    credit = credit.replace(label, () => `<span itemprop="creator" itemscope itemtype="https://schema.org/${photo.creatorType}"><span itemprop="name">${label}</span></span>`);
  }
  return credit;
}

function figure(key) {
  const photo = photographs[key];
  const lead = key === "portrait";
  return `<figure itemscope itemtype="https://schema.org/ImageObject" class="profile-portrait${lead ? "" : " profile-archive-photo"}">
    <img itemprop="contentUrl" src="${imagePath(key)}" width="${photo.width}" height="${photo.height}" alt="${escape(photo.alt)}" style="height:auto;aspect-ratio:auto;filter:none"${lead ? "" : ' loading="lazy"'}>
    <figcaption>${escape(photo.caption)} ${creditMarkup(photo)}, <a itemprop="acquireLicensePage" href="${escape(photo.source)}">${escape(photo.repository)}</a>.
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
    "A number on the console",
    "computer"
  ],
  [
    "The book that needed new type",
    "lecture"
  ],
  [
    "An organist in the family",
    "organ"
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
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 11, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <p>RACH independently selected Donald Knuth for this profile and prepared the biography with AI assistance. RACH drew on oral histories, original papers and reviews, book editions, concert records and independent reporting. RACH conducted no interview for this profile. Knuth is the author of the books discussed here. His published recollections and the work of his collaborators are identified in the text. Reporting through December 11, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Donald%20Knuth%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const donaldKnuth = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "50% 34%", imageCreatorType: portrait.creatorType, imageCreator: portrait.creator, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: `${portrait.credit}, ${portrait.repository}`,
  imageCreditText: `${portrait.credit}, ${portrait.repository}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-11", dateModified: "2026-12-11", reportingCutoff: "2026-12-11",
  about: {name: title, jobTitle: "Professor Emeritus of the Art of Computer Programming", sameAs: ["https://profiles.stanford.edu/donald-knuth"]},
  wordCount, body, sources
};
