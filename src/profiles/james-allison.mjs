import { chapters } from "./james-allison-text.mjs";

const slug = "james-allison";
const title = "James Allison";
const headline = "James Allison and the Patients Behind a Melanoma Breakthrough";
const category = "Longevity and Biotechnology";
const deck = "James Allison wanted to understand how a T cell knows when to stop. The answer led him from a lab in Berkeley to a clinic in New York, where a young woman with melanoma wanted to meet the scientist behind her treatment.";
const recognitionSummary = "For showing how releasing a brake on the immune system could treat cancer and helping bring that discovery to patients with advanced melanoma.";

const photographs = {
  "portrait": {
    "caption": "James Allison at Goethe University’s Westend campus in Frankfurt, Germany, on March 14, 2015.",
    "alt": "Allison, wearing wire-rimmed glasses, a gray jacket and patterned tie, looks to the side.",
    "width": 981,
    "height": 1440,
    "creator": "Gerbil",
    "source": "https://commons.wikimedia.org/wiki/File:James_P._Allison_(2015).JPG",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained. The archive card crops the picture for display.",
    "credit": "Gerbil",
    "creators": [
      "Gerbil"
    ],
    "creatorType": "Person",
    "account": "Gerbil",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:James_P._Allison_%282015%29.JPG&oldid=1265812968",
    "repository": "Wikimedia Commons"
  },
  "cells": {
    "caption": "Three killer T cells surround a cancer cell in the center of this superresolution microscope image published by the National Institutes of Health.",
    "alt": "Three green cells with bright red specks surround a round cell with a blue center against a black background.",
    "width": 601,
    "height": 401,
    "creator": "Alex Ritter",
    "source": "https://www.flickr.com/photos/nihgov/20673870162/",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "changes": "Converted from PNG to JPEG. Full frame retained.",
    "credit": "Alex Ritter, Jennifer Lippincott-Schwartz and Gillian Griffiths",
    "creators": [
      "Alex Ritter",
      "Jennifer Lippincott-Schwartz",
      "Gillian Griffiths"
    ],
    "creatorType": "Person",
    "account": "NIH Image Gallery",
    "revision": "https://www.flickr.com/photos/nihgov/20673870162/",
    "repository": "National Institutes of Health"
  },
  "collaborator": {
    "caption": "James Allison and Padmanee Sharma, the oncologist who became his research partner and wife, in Stockholm during Nobel Week in December 2018.",
    "alt": "Allison looks down while Sharma, wearing a dark jacket, looks up to one side.",
    "width": 1237,
    "height": 928,
    "creator": "Bengt Nyman",
    "source": "https://web.archive.org/web/20200517171757/https://flickr.com/photos/97469566@N00/46207782291",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "changes": "JPEG re-encoded. Full frame retained.",
    "credit": "Bengt Nyman",
    "creators": [
      "Bengt Nyman"
    ],
    "creatorType": "Person",
    "account": "Bengt Nyman",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:James_P._Allison_EM1B5477_%2846207782291%29.jpg&oldid=1098793384",
    "repository": "Flickr"
  },
  "nobel": {
    "caption": "Tasuku Honjo, left, and James Allison at the Nobel press conference in Stockholm on December 6, 2018. They shared that year’s Nobel Prize in Physiology or Medicine.",
    "alt": "Honjo and Allison sit at a long table with a microphone between them and water glasses in front of them.",
    "width": 1440,
    "height": 720,
    "creator": "Bengt Nyman",
    "source": "https://web.archive.org/web/20200707164123/https://www.flickr.com/photos/97469566@N00/46207773701",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "credit": "Bengt Nyman",
    "creators": [
      "Bengt Nyman"
    ],
    "creatorType": "Person",
    "account": "Bengt Nyman",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Tasuku_Honjo_%26_James_P._Allison_EM1B5540_%2846207773701%29.jpg&oldid=1240933926",
    "repository": "Flickr"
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
    "A second signal at Berkeley",
    "cells"
  ],
  [
    "What Padmanee Sharma could see before surgery",
    "collaborator"
  ],
  [
    "The harmonica player and the other laureate",
    "nobel"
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
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 9, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <p>RACH independently selected James Allison for this profile and prepared the biography with AI assistance. RACH drew on oral histories, patient accounts, original clinical trial reports, regulatory records and independent reporting. RACH conducted no interview for this profile. Medarex and Bristol-Myers Squibb funded the 2010 melanoma trial. Bristol Myers Squibb funded CheckMate 067. In 2018 Allison disclosed receiving royalties from Bristol Myers Squibb and Merck. Reporting through December 9, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=James%20Allison%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const jamesAllison = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "50% 35%", imageCreatorType: portrait.creatorType, imageCreator: portrait.creator, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: `${portrait.credit}, ${portrait.repository}`,
  imageCreditText: `${portrait.credit}, ${portrait.repository}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-09", dateModified: "2026-12-09", reportingCutoff: "2026-12-09",
  about: {name: title, jobTitle: "Immunologist", sameAs: ["https://faculty.mdanderson.org/profiles/james_allison.html"]},
  wordCount, body, sources
};
