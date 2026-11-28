import { chapters } from "./linus-torvalds-text.mjs";

const slug = "linus-torvalds";
const title = "Linus Torvalds";
const headline = "Linus Torvalds and the Work of Keeping Linux Together";
const category = "Technology";
const deck = "A Helsinki student wanted a better way to use his own computer. As other people began sending improvements, Linus Torvalds took on the job he still holds today, deciding which changes belong in the shared Linux kernel.";
const recognitionSummary = "For creating the Linux kernel and Git, and for helping programmers who work independently bring their changes together in software that others can use and adapt.";

const photographs = {
  "portrait": {
    "caption": "Linus Torvalds at LinuxCon Europe in Düsseldorf, Germany, in October 2014.",
    "alt": "Linus Torvalds smiles while sitting cross-legged on a white couch on the LinuxCon stage.",
    "width": 960,
    "height": 1440,
    "creator": "Krd",
    "source": "https://commons.wikimedia.org/wiki/File:LinuxCon_Europe_Linus_Torvalds_03.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and JPEG-encoded. Full frame retained. The archive card displays a crop.",
    "credit": "Krd",
    "account": "Krd",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:LinuxCon_Europe_Linus_Torvalds_03.jpg&oldid=1226079335",
    "repository": "Wikimedia Commons"
  },
  "computer": {
    "caption": "A working example of the Sinclair QL, the model Torvalds used to write his own programs as a teenager in Finland.",
    "alt": "A black Sinclair QL with an integrated keyboard and two cartridge drives sits in front of a monitor.",
    "width": 1440,
    "height": 1080,
    "creator": "Telecarlos",
    "source": "https://commons.wikimedia.org/wiki/File:Working-Sinclair-QL.jpg",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
    "changes": "Resized and JPEG-encoded. Full frame retained.",
    "credit": "Telecarlos",
    "account": "Telecarlos",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Working-Sinclair-QL.jpg&oldid=1183411767",
    "repository": "Wikimedia Commons"
  },
  "award": {
    "caption": "Linus Torvalds, center, receives the IEEE Masaru Ibuka Consumer Electronics Award in Las Vegas in 2018. Conference chair Saraju Mohanty stands at left and IEEE president James A. Jefferies at right.",
    "alt": "Saraju Mohanty, Linus Torvalds and James A. Jefferies stand onstage holding the award certificate.",
    "width": 1440,
    "height": 902,
    "creator": "Notsoimp2012",
    "source": "https://commons.wikimedia.org/wiki/File:Linus-Torvalds_IEEE_Ibuka_Award_2018.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and JPEG-encoded. Full frame retained.",
    "credit": "Notsoimp2012",
    "account": "Notsoimp2012",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Linus-Torvalds_IEEE_Ibuka_Award_2018.jpg&oldid=1060055648",
    "repository": "Wikimedia Commons"
  },
  "flight": {
    "caption": "Ingenuity hovers over Mars on April 19, 2021. The small dark shape just right of center is the helicopter, photographed from 64 meters away by the Perseverance rover.",
    "alt": "Ingenuity appears as a small dark shape above the rocky Martian surface, just right of center, with hills in the distance.",
    "width": 1280,
    "height": 960,
    "creator": "NASA/JPL-Caltech",
    "source": "https://www.jpl.nasa.gov/images/pia24586-perseverances-navcam-view-of-ingenuitys-first-flight/",
    "license": "JPL Image Use Policy",
    "licenseUrl": "https://www.jpl.nasa.gov/jpl-image-use-policy/",
    "changes": "Original NASA JPEG. Full frame retained.",
    "credit": "Courtesy NASA/JPL-Caltech",
    "account": "NASA/JPL-Caltech",
    "revision": "https://science.nasa.gov/resource/perseverances-navcam-view-of-ingenuitys-first-flight/",
    "repository": "NASA Jet Propulsion Laboratory"
  }
};

function imagePath(key) {
  return `/assets/profiles/${slug}-${key}.jpg`;
}

function figure(key) {
  const photo = photographs[key];
  const lead = key === "portrait";
  return `<figure class="profile-portrait${lead ? "" : " profile-archive-photo"}">
    <img src="${imagePath(key)}" width="${photo.width}" height="${photo.height}" alt="${photo.alt}" style="height:auto;aspect-ratio:auto;filter:none"${lead ? "" : ' loading="lazy"'}>
    <figcaption>${photo.caption} ${escape(photo.credit)}, <a href="${escape(photo.source)}">${escape(photo.repository)}</a>.
    <a rel="license" href="${photo.licenseUrl}">${photo.license}</a>. ${photo.changes}</figcaption>
  </figure>`;
}

function escape(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function chapterId(chapter) {
  return chapter.heading.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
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
    "What the Sinclair QL taught him",
    "computer"
  ],
  [
    "The people between a programmer and a release",
    "award"
  ],
  [
    "Thirty-nine seconds on Mars",
    "flight"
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
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>November 28, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <p>RACH independently selected Linus Torvalds for this profile and prepared the biography with AI assistance. RACH drew on original release announcements, oral histories, contributors’ accounts, project records and independent reporting. RACH conducted no interview for this profile. Reporting through November 28, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Linus%20Torvalds%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const linusTorvalds = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "50% 32%", imageCreator: portrait.credit, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: `${portrait.credit}, ${portrait.repository}`,
  imageCreditText: `${portrait.credit}, ${portrait.repository}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-11-28", dateModified: "2026-11-28", reportingCutoff: "2026-11-28",
  about: {name: title, jobTitle: "Software developer and Linux kernel maintainer", sameAs: ["https://www.linuxfoundation.org/about/leadership"]},
  wordCount, body, sources
};
