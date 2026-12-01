import { chapters } from "./svante-paabo-text.mjs";

const slug = "svante-paabo";
const title = "Svante Pääbo";
const headline = "Svante Pääbo and the Ancestors We Still Carry";
const category = "Longevity and Biotechnology";
const deck = "As a boy near Stockholm, Svante Pääbo searched for potsherds in the roots of fallen trees. Decades later, a child’s finger bone from Siberia helped his team identify a previously unknown human relative.";
const recognitionSummary = "For helping uncover how Neanderthals, Denisovans and modern humans were related, and making ancient genomes available for others to study.";

const photographs = {
  "portrait": {
    "caption": "Svante Pääbo on the Royal Society’s Admission Day in July 2016, the year he was elected a Foreign Member.",
    "alt": "Svante Pääbo smiles at the camera in a blue suit and red tie.",
    "width": 960,
    "height": 1440,
    "creator": "Debbie Rowe",
    "source": "https://commons.wikimedia.org/wiki/File:Professor_Svante_Paabo_ForMemRS.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Full frame retained and JPEG re-encoded. The archive card crops the image for display.",
    "credit": "Debbie Rowe / The Royal Society",
    "account": "The Royal Society",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Professor_Svante_Paabo_ForMemRS.jpg&oldid=784326721",
    "repository": "Wikimedia Commons"
  },
  "specimen": {
    "caption": "A cast of the Neanderthal skullcap found in Germany’s Neander Valley in 1856, photographed at the Gothenburg Natural History Museum in Sweden in 2019.",
    "alt": "A tan cast shows the rounded skullcap and projecting brow in profile.",
    "width": 1440,
    "height": 919,
    "creator": "Gunnar Creutz",
    "source": "https://commons.wikimedia.org/wiki/File:Homo_neanderthalensis_(cast_of_Neanderthal_1_skullcap)_at_G%C3%B6teborgs_Naturhistoriska_Museum_8790.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "credit": "Gunnar Creutz",
    "account": "Achird",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Homo_neanderthalensis_%28cast_of_Neanderthal_1_skullcap%29_at_G%C3%B6teborgs_Naturhistoriska_Museum_8790.jpg&oldid=1301794870",
    "repository": "Wikimedia Commons"
  },
  "cave": {
    "caption": "The entrance to Denisova Cave in the Altai region of Siberia, photographed from the Anui River valley in August 2008.",
    "alt": "A path and wooden railings climb toward a dark opening in a rocky cliff surrounded by trees.",
    "width": 1440,
    "height": 1080,
    "creator": "Демин Алексей Барнаул",
    "source": "https://commons.wikimedia.org/wiki/File:%D0%98%D0%B7%D0%B2%D0%B5%D1%81%D1%82%D0%BD%D0%B0%D1%8F_%D0%BD%D0%B0_%D0%B2%D0%B5%D1%81%D1%8C_%D0%9C%D0%B8%D1%80_%D0%94%D0%B5%D0%BD%D0%B8%D1%81%D0%BE%D0%B2%D0%B0_%D0%BF%D0%B5%D1%89%D0%B5%D1%80%D0%B0._01.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "credit": "Демин Алексей Барнаул",
    "account": "Deminalex",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:%D0%98%D0%B7%D0%B2%D0%B5%D1%81%D1%82%D0%BD%D0%B0%D1%8F_%D0%BD%D0%B0_%D0%B2%D0%B5%D1%81%D1%8C_%D0%9C%D0%B8%D1%80_%D0%94%D0%B5%D0%BD%D0%B8%D1%81%D0%BE%D0%B2%D0%B0_%D0%BF%D0%B5%D1%89%D0%B5%D1%80%D0%B0._01.jpg&oldid=1140766544",
    "repository": "Wikimedia Commons"
  },
  "tokyo": {
    "caption": "Svante Pääbo presents his book to Japanese Prime Minister Fumio Kishida in Tokyo on February 1, 2023.",
    "alt": "Pääbo, at left, and Kishida hold up the book together in front of a gold-colored wall.",
    "width": 1440,
    "height": 958,
    "creator": "Tomomi Okubo",
    "source": "https://www.flickr.com/photos/oistedu/52663999119/",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "credit": "OIST / Tomomi Okubo",
    "account": "Okinawa Institute of Science and Technology",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Svante_Paabo_and_Fumio_Kishida_20230201_5.jpg&oldid=1239638586",
    "repository": "Okinawa Institute of Science and Technology on Flickr"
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
    "The arm bone in Bonn",
    "specimen"
  ],
  [
    "A finger bone from Denisova Cave",
    "cave"
  ],
  [
    "What he took to Stockholm",
    "tokyo"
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
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 1, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <p>RACH independently selected Svante Pääbo for this profile and prepared the biography with AI assistance. RACH drew on original research papers, published interviews with the researchers, museum and university records, and independent reporting. RACH conducted no interview for this profile. Reporting through December 1, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Svante%20P%C3%A4%C3%A4bo%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const svantePaabo = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "50% 32%", imageCreator: portrait.credit, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: `${portrait.credit}, ${portrait.repository}`,
  imageCreditText: `${portrait.credit}, ${portrait.repository}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-01", dateModified: "2026-12-01", reportingCutoff: "2026-12-01",
  about: {name: title, jobTitle: "Evolutionary geneticist", sameAs: ["https://www.eva.mpg.de/genetics/staff/paabo/"]},
  wordCount, body, sources
};
