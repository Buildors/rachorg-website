import { chapters } from "./linda-fried-text.mjs";

const slug = "linda-fried";
const title = "Linda P. Fried";
const headline = "Linda Fried and the Work of Growing Older";
const category = "Longevity and Biotechnology";
const deck = "A geriatrician learned from older patients how to recognize frailty. In Baltimore, she helped build a program that asked what older people could do for a school, and what going to school might do for them.";
const recognitionSummary = "For helping make physical frailty measurable and using Baltimore’s Experience Corps to study how sustained work in schools affected older volunteers and children.";

const photographs = {
  "portrait": {
    "caption": "Linda P. Fried outside the Allan Rosenfield Building at Columbia University’s Mailman School of Public Health in New York.",
    "alt": "Fried, wearing a dark jacket and a square green pin, stands in front of the school’s arched stone entrance.",
    "width": 710,
    "height": 704,
    "source": "https://www.jci.org/articles/view/162514/figure/12",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "changes": "Cropped from the publisher’s landscape image and JPEG re-encoded.",
    "repository": "Journal of Clinical Investigation",
    "credit": "Figure 12, © 2022 Anne B. Newman, Journal of Clinical Investigation",
    "creator": null,
    "creatorType": null,
    "copyrightHolder": "Anne B. Newman",
    "account": "Journal of Clinical Investigation",
    "revision": "https://www.jci.org/articles/view/162514/figure/12"
  },
  "aikido": {
    "caption": "Linda P. Fried practicing aikido. She had earned a black belt by the time she decided to pursue medicine.",
    "alt": "In a black-and-white photograph, Fried faces a training partner on the mat. Both wear white uniforms.",
    "width": 764,
    "height": 1108,
    "source": "https://www.jci.org/articles/view/162514/figure/4",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "changes": "Full frame retained and JPEG re-encoded.",
    "repository": "Journal of Clinical Investigation",
    "credit": "Figure 4, © 2022 Anne B. Newman, Journal of Clinical Investigation",
    "creator": null,
    "creatorType": null,
    "copyrightHolder": "Anne B. Newman",
    "account": "Journal of Clinical Investigation",
    "revision": "https://www.jci.org/articles/view/162514/figure/4"
  },
  "clinic": {
    "caption": "Linda P. Fried practicing geriatric medicine. Her clinical work with older patients shaped her questions about frailty.",
    "alt": "Fried, in glasses and a white coat with a stethoscope around her neck, faces another person in a clinical setting.",
    "width": 1303,
    "height": 867,
    "source": "https://www.jci.org/articles/view/162514/figure/6",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "changes": "Full frame retained and JPEG re-encoded.",
    "repository": "Journal of Clinical Investigation",
    "credit": "Figure 6, © 2022 Anne B. Newman, Journal of Clinical Investigation",
    "creator": null,
    "creatorType": null,
    "copyrightHolder": "Anne B. Newman",
    "account": "Journal of Clinical Investigation",
    "revision": "https://www.jci.org/articles/view/162514/figure/6"
  },
  "hopkins": {
    "caption": "The Johns Hopkins Bloomberg School of Public Health on North Wolfe Street in Baltimore, photographed in 2019. Fried earned her master’s degree in public health at Johns Hopkins in 1984.",
    "alt": "A long, multistory building with rows of windows and a central stone entrance rises above trees and parked cars on a Baltimore street.",
    "width": 1024,
    "height": 768,
    "source": "https://www.flickr.com/photos/baltimoreheritage/49713122078/",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "changes": "Full frame retained from the publicly served 1,024 × 768 source JPEG and re-encoded.",
    "repository": "Baltimore Heritage on Flickr",
    "credit": "Eli Pousson / Baltimore Heritage",
    "creator": "Eli Pousson",
    "creatorType": "Person",
    "copyrightHolder": null,
    "account": "Baltimore Heritage",
    "revision": "https://www.flickr.com/photos/baltimoreheritage/49713122078/"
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
    "Two graduations",
    "aikido"
  ],
  [
    "An invitation in Baltimore",
    "hopkins"
  ],
  [
    "A walk of fifteen feet",
    "clinic"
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
    "1979",
    "Graduates from Rush Medical College in Chicago."
  ],
  [
    "1984",
    "Earns a master’s in public health at Johns Hopkins."
  ],
  [
    "1994",
    "Begins designing Experience Corps with Marc Freedman."
  ],
  [
    "2001",
    "Publishes the frailty study with the Cardiovascular Health Study team."
  ],
  [
    "2008–2025",
    "Serves as dean of Columbia’s Mailman School of Public Health."
  ],
  [
    "2022",
    "Co-chairs the National Academy of Medicine commission on healthy longevity."
  ],
  [
    "2026",
    "Addresses the American Public Health Association in San Antonio."
  ]
];

const body = `<article class="profile-article">
  <header class="profile-intro">
    ${figure("portrait")}
    <div class="profile-intro-copy">
      <p class="profile-series-label">RACH Profiles · ${category}</p>
      <p class="profile-deck">${deck}</p>
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 14, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <h2>Linda Fried’s timeline</h2>
        <ul>${timeline.map(([date, event]) => `<li><strong>${escape(date)}</strong> · ${escape(event)}</li>`).join("")}</ul>
      </section>
      <section id="reporting" class="profile-methodology"><h2>Reporting and corrections</h2>
        <p>RACH independently selected Linda P. Fried for this profile and prepared the biography with AI assistance. RACH drew on published interviews, original research, historical records and independent reporting. RACH conducted no interview for this profile. Reporting through December 14, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Linda%20Fried%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const lindaFried = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "50% 35%", imageCreatorType: portrait.creatorType, imageCreator: portrait.creator, imageCreatorAccount: portrait.account,
  imageCopyrightHolder: portrait.copyrightHolder, imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: portrait.credit,
  imageCreditText: `${portrait.credit}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-14", dateModified: "2026-12-14", reportingCutoff: "2026-12-14",
  about: {name: title, jobTitle: "Geriatrician and epidemiologist", sameAs: ["https://www.rpbw.com/people/linda-fried"]},
  wordCount, body, sources
};
