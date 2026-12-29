import { chapters } from "./bob-metcalfe-text.mjs";

const slug = "bob-metcalfe";
const title = "Bob Metcalfe";
const headline = "Bob Metcalfe and the Case for Sharing a Wire";
const category = "Technology";
const deck = "A graduate student found Bob Metcalfe struggling with a cable in a Xerox basement. The two built Ethernet. Then Metcalfe had to persuade rival companies to make equipment that worked together.";
const recognitionSummary = "For building Ethernet with David Boggs and bringing competing manufacturers together around an open standard.";

const photographs = {
  "portrait": {
    "caption": "Bob Metcalfe at his home in Boston during an interview on April 20, 2004.",
    "alt": "Close portrait of Metcalfe in a black jacket and white shirt, with a lamp behind him.",
    "width": 355,
    "height": 486,
    "creator": "Andreu Veà",
    "creatorType": "Person",
    "account": "Comocreamosinternet",
    "source": "https://commons.wikimedia.org/wiki/File:With_Bob_Metcalfe_%28cropped%29.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Cropped by TDKR Chicago 101 from With Bob Metcalfe. Portrait file retained at its published size. Archive card cropped for display.",
    "repository": "Wikimedia Commons",
    "credit": "Andreu Veà, WiWiW.org",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:With_Bob_Metcalfe_(cropped).jpg&oldid=745175488"
  },
  "alto": {
    "caption": "A Xerox Alto. Its upright screen could display a page like the ones researchers wanted to send to a shared printer.",
    "alt": "A tall screen in a dark frame above an Alto keyboard, with a wired mouse on the left.",
    "width": 1500,
    "height": 1236,
    "creator": "Maksym Kozlenko",
    "creatorType": "Person",
    "account": "Maxim75",
    "source": "https://commons.wikimedia.org/wiki/File:Xerox_Alto_computer.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "Maksym Kozlenko",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Xerox_Alto_computer.jpg&oldid=1203034827"
  },
  "adapter": {
    "caption": "A 3Com Ethernet card from 1994 with connectors for three different kinds of network cabling.",
    "alt": "Three different sockets project from the metal bracket of a green 3Com network card.",
    "width": 1500,
    "height": 929,
    "creator": "Dmitry Nosachev",
    "creatorType": "Person",
    "account": "Nosachevd",
    "source": "https://commons.wikimedia.org/wiki/File:3Com_3C509BC_Ethernet_NIC.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "Dmitry Nosachev",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:3Com_3C509BC_Ethernet_NIC.jpg&oldid=973376479"
  },
  "signature": {
    "caption": "An early 3Com Ethernet connector signed by Bob Metcalfe.",
    "alt": "Metcalfe’s signature in bright green on a black metal box with coaxial connectors at either end.",
    "width": 1500,
    "height": 1049,
    "creator": "Daderot",
    "creatorType": "Person",
    "account": "Daderot",
    "source": "https://commons.wikimedia.org/wiki/File:Early_Ethernet_connector_-_signed_by_Bob_Metcalfe.jpg",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "Daderot",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Early_Ethernet_connector_-_signed_by_Bob_Metcalfe.jpg&oldid=1222076306"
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
    "The printer at the other end",
    "alto"
  ],
  [
    "A specification for the competition",
    "adapter"
  ],
  [
    "The letters on Bill Krause’s pad",
    "signature"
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
    "1946",
    "Born in Brooklyn, New York."
  ],
  [
    "1969",
    "Graduates from MIT in electrical engineering and industrial management."
  ],
  [
    "1971",
    "Reports early experiments linking MIT and Harvard computers in RFC 89."
  ],
  [
    "1972",
    "Joins Xerox in Palo Alto."
  ],
  [
    "1973",
    "Names Ethernet and works with David Boggs to build it. Earns his Harvard doctorate."
  ],
  [
    "1976",
    "Publishes the Ethernet paper with Boggs."
  ],
  [
    "1979",
    "Founds 3Com."
  ],
  [
    "1980",
    "Digital, Intel and Xerox publish a common Ethernet specification."
  ],
  [
    "1983",
    "IEEE adopts the Ethernet standard."
  ],
  [
    "1984",
    "3Com goes public."
  ],
  [
    "1990",
    "Leaves 3Com."
  ],
  [
    "2005",
    "Receives the National Medal of Technology at the White House."
  ],
  [
    "2023",
    "Named recipient of the 2022 A.M. Turing Award."
  ],
  [
    "2026",
    "Publishes research with the MIT group studying geothermal well arrays."
  ]
];

const body = `<article class="profile-article">
  <header class="profile-intro">
    ${figure("portrait")}
    <div class="profile-intro-copy">
      <p class="profile-series-label">RACH Profiles · ${category}</p>
      <p class="profile-deck">${deck}</p>
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 29, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <h2>Bob Metcalfe’s timeline</h2>
        <ul>${timeline.map(([date, event]) => `<li><strong>${escape(date)}</strong> · ${escape(event)}</li>`).join("")}</ul>
      </section>
      <section id="reporting" class="profile-methodology"><h2>Reporting and corrections</h2>
        <p>RACH independently selected Bob Metcalfe for this profile and prepared the biography with AI assistance. RACH used firsthand accounts, scientific publications, published interviews and independent reporting. RACH conducted no interview for this article. Family and boardroom episodes draw on interviews with Metcalfe. The account of the Xerox partnership also draws on reporting about David Boggs and the paper they published together. The MIT team identifies the use of a language model in its exploratory cost scenarios. The recognition judgment is RACH’s own. Reporting through December 29, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Bob%20Metcalfe%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const bobMetcalfe = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "50% 24%", imageCreatorType: portrait.creatorType, imageCreator: portrait.creator, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: portrait.credit,
  imageCreditText: `${portrait.credit}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-29", dateModified: "2026-12-29", reportingCutoff: "2026-12-29",
  about: {name: title, jobTitle: "Research Affiliate, MIT Computer Science and Artificial Intelligence Laboratory", sameAs: ["https://computerhistory.org/profile/bob-metcalfe-fellow/"]},
  wordCount, body, sources
};
