import { chapters } from "./renzo-piano-text.mjs";

const slug = "renzo-piano";
const title = "Renzo Piano";
const headline = "Renzo Piano and the Space Before the Door";
const category = "Construction and the Built Environment";
const deck = "As a boy in Genoa, Renzo Piano watched his father’s crews turn stacks of materials into buildings. From a square in Paris to a church forecourt in Naples, he has kept asking what a building can give the people who pass its door.";
const recognitionSummary = "For designing museums and civic buildings around the people who use them, and for supporting younger architects who turn overlooked pieces of their cities into public space.";

const photographs = {
  "portrait": {
    "caption": "Renzo Piano at the Festival della Scienza in Genoa, Italy, in October 2012.",
    "alt": "Piano wears glasses, a checked jacket and a dark green tie, with his face turned slightly to one side.",
    "width": 1134,
    "height": 1440,
    "creator": "Cirone-Musi",
    "creatorType": "Organization",
    "account": "Festival della Scienza",
    "source": "https://web.archive.org/web/20190125064424/https://www.flickr.com/photos/festivaldellascienza/8177065658/",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "changes": "Cropped from the festival’s full portrait, resized and JPEG re-encoded. The archive card also crops the image for display.",
    "repository": "Festival della Scienza on Flickr (archived)",
    "credit": "Cirone-Musi / Festival della Scienza",
    "creators": [
      "Cirone-Musi"
    ],
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Renzo_Piano%2C_portrait.jpg&oldid=1006122411"
  },
  "menil": {
    "caption": "The shaded entrance to the Menil Collection in Houston, photographed in 2013. Piano’s main museum building opened in 1987.",
    "alt": "A person stands on a path between the lawn and glass entrance. White supports carry the museum’s broad overhanging roof.",
    "width": 1440,
    "height": 964,
    "creator": "Jacklee",
    "creatorType": "Person",
    "account": "Jacklee",
    "source": "https://commons.wikimedia.org/wiki/File:Menil_Collection,_Houston,_Texas_-_20130915-01.JPG",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "repository": "Wikimedia Commons",
    "credit": "Jacklee",
    "creators": [
      "Jacklee"
    ],
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Menil_Collection%2C_Houston%2C_Texas_-_20130915-01.JPG&oldid=1172013371"
  },
  "shard": {
    "caption": "A crane and exposed floors of the Shard in London on April 19, 2011. The glass façade was already rising up the lower part of the tower.",
    "alt": "A tower crane stands beside the Shard’s unfinished upper floors, with blue netting above and a band of installed glass below.",
    "width": 1440,
    "height": 1190,
    "creator": "Donnchadh H",
    "creatorType": "Person",
    "account": "duncanh1",
    "source": "https://www.flickr.com/photos/duncanh1/5725732497/",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "repository": "Flickr",
    "credit": "Donnchadh H",
    "creators": [
      "Donnchadh H"
    ],
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Close-up_of_work_on_the_Shard_London_Bridge_-_April_2011.jpg&oldid=1158503436"
  },
  "whitney": {
    "caption": "The Whitney Museum of American Art beside the southern end of the High Line in Manhattan, photographed in January 2016. Piano’s building opened the previous May.",
    "alt": "The museum’s pale façade extends over the sidewalk beside the dark steel supports of the elevated High Line. Terraces and stairs rise above.",
    "width": 1440,
    "height": 1345,
    "creator": "Beyond My Ken",
    "creatorType": "Person",
    "account": "Beyond My Ken",
    "source": "https://commons.wikimedia.org/wiki/File:Whitney_Museum_and_end_of_High_Line.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "repository": "Wikimedia Commons",
    "credit": "Beyond My Ken",
    "creators": [
      "Beyond My Ken"
    ],
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Whitney_Museum_and_end_of_High_Line.jpg&oldid=1160835156"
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
    "Daylight for Dominique de Menil",
    "menil"
  ],
  [
    "Who gets the view in London",
    "shard"
  ],
  [
    "A museum with two horizons",
    "whitney"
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
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 12, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <p>RACH independently selected Renzo Piano for this profile and prepared the biography with AI assistance. RACH drew on published interviews, design archives, project records, community accounts and independent reporting. RACH conducted no interview for this profile. Piano’s workshop and foundation supplied public records about their own projects. The article identifies collaborators, clients and independent critics. Reporting through December 12, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Renzo%20Piano%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const renzoPiano = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "50% 34%", imageCreatorType: portrait.creatorType, imageCreator: portrait.creator, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: `${portrait.credit}, ${portrait.repository}`,
  imageCreditText: `${portrait.credit}, ${portrait.repository}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-12", dateModified: "2026-12-12", reportingCutoff: "2026-12-12",
  about: {name: title, jobTitle: "Architect and founding partner", sameAs: ["https://www.rpbw.com/people/renzo-piano"]},
  wordCount, body, sources
};
