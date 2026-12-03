import { chapters } from "./eben-upton-text.mjs";

const slug = "eben-upton";
const title = "Eben Upton";
const headline = "Eben Upton and the $35 Computer";
const category = "Technology";
const deck = "At his Cambridge college, Eben Upton counted seven or eight applications for three computer science places. He wanted more children to have a computer they could program, and helped build one that sold for $35.";
const recognitionSummary = "For helping create the Raspberry Pi, a low-cost computer students, hobbyists and engineers could program for purposes of their own.";

const photographs = {
  "portrait": {
    "caption": "Eben Upton speaks at the Edinburgh Turing Festival in August 2012, the year the Raspberry Pi went on sale.",
    "alt": "Eben Upton gestures with both hands in front of a blackboard, wearing a checked shirt and a microphone.",
    "width": 1440,
    "height": 956,
    "creator": "Jim Killock",
    "source": "https://www.flickr.com/photos/jimkillock/7862804896/",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained. The archive card crops the image for display.",
    "credit": "Jim Killock",
    "account": "Jim Killock",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Eben_Upton_%287862804896%29.jpg&oldid=1140041591",
    "repository": "Flickr"
  },
  "micro": {
    "caption": "Upton bought a secondhand BBC Micro at about ten. This example shows the black keyboard and row of red function keys he would have known.",
    "alt": "A beige BBC Micro computer with black letter keys, red function keys and a reference strip for the game Elite.",
    "width": 1440,
    "height": 1080,
    "creator": "Robert-brook",
    "source": "https://commons.wikimedia.org/wiki/File:A_BBC_microcomputer.jpg",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "credit": "Robert-brook",
    "account": "Robert-brook",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:A_BBC_microcomputer.jpg&oldid=1127312714",
    "repository": "Wikimedia Commons"
  },
  "board": {
    "caption": "Chris Tyler holds a pre-release Raspberry Pi at the Fedora conference in Blacksburg, Virginia, on January 14, 2012.",
    "alt": "A bare Raspberry Pi circuit board rests across a hand, with a Fedora sticker on one metal connector.",
    "width": 1440,
    "height": 955,
    "creator": "Jared Smith",
    "source": "https://www.flickr.com/photos/websmith/6701327189/",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "credit": "Jared Smith",
    "account": "Jared Smith",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Pre-release_Raspberry_Pi.jpg&oldid=1198004188",
    "repository": "Flickr"
  },
  "space": {
    "caption": "An Astro Pi computer mounted against a hatch window aboard the International Space Station in February 2016. Student programs used its infrared camera to observe Earth.",
    "alt": "A small silver Astro Pi computer marked IR sits in the center of a circular hatch window, with a cable running off to one side.",
    "width": 1440,
    "height": 958,
    "creator": "ESA/NASA",
    "source": "https://education.esa.int/european_astro_pi_challenge_mission_space_lab_codes_selected_for_the_iss/",
    "license": "CC BY-SA 3.0 IGO",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/igo/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "credit": "ESA/NASA",
    "account": "European Space Agency",
    "revision": "https://www.esa.int/ESA_Multimedia/Images/2017/09/Astro_Pi_on_ISS",
    "repository": "European Space Agency"
  }
};

function imagePath(key) {
  return `/assets/profiles/${slug}-${key}.jpg`;
}

function figure(key) {
  const photo = photographs[key];
  const lead = key === "portrait";
  return `<figure class="profile-portrait${lead ? "" : " profile-archive-photo"}">
    <img src="${imagePath(key)}" width="${photo.width}" height="${photo.height}" alt="${escape(photo.alt)}" style="height:auto;aspect-ratio:auto;filter:none"${lead ? "" : ' loading="lazy"'}>
    <figcaption>${escape(photo.caption)} ${escape(photo.credit)}, <a href="${escape(photo.source)}">${escape(photo.repository)}</a>.
    <a rel="license" href="${escape(photo.licenseUrl)}">${escape(photo.license)}</a>. ${escape(photo.changes)}</figcaption>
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
    "A BBC Micro in Ilkley",
    "micro"
  ],
  [
    "The morning the order books opened",
    "board"
  ],
  [
    "Who is aboard the space station?",
    "space"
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
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 3, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <p>RACH independently selected Eben Upton for this profile and prepared the biography with AI assistance. RACH drew on published interviews, contemporary accounts by engineers and educators, public company filings, research and independent reporting. RACH conducted no interview for this profile. Reporting through December 3, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Eben%20Upton%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const ebenUpton = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "69% 26%", imageCreator: portrait.credit, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: `${portrait.credit}, ${portrait.repository}`,
  imageCreditText: `${portrait.credit}, ${portrait.repository}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-03", dateModified: "2026-12-03", reportingCutoff: "2026-12-03",
  about: {name: title, jobTitle: "Computer engineer", sameAs: ["https://investors.raspberrypi.com/leadership"]},
  wordCount, body, sources
};
