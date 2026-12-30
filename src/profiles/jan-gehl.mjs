import { chapters } from "./jan-gehl-text.mjs";

const slug = "jan-gehl";
const title = "Jan Gehl";
const headline = "Jan Gehl and the People Who Stay";
const category = "Construction and the Built Environment";
const deck = "A housing client wanted to know what he would see if he came back in old age. Jan and Ingrid Gehl took the question into the streets. Decades later, Melbourne was still counting where people could sit.";
const recognitionSummary = "For giving cities a way to measure how people use streets and squares, then test whether new designs serve them.";

const photographs = {
  "portrait": {
    "caption": "Jan Gehl at the Eurogel conference in Copenhagen on September 1, 2006.",
    "alt": "Jan Gehl in a dark shirt and glasses raises both hands in front of a projection about bicycles.",
    "width": 1500,
    "height": 1015,
    "creator": "Gene Driskell",
    "creatorType": "Person",
    "account": "gene driskell",
    "source": "https://commons.wikimedia.org/wiki/File:Jan_Gehl_2006.jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "changes": "Cropped on the right and bottom by Elekhh. Resized and re-encoded by RACH. Archive card cropped for display.",
    "repository": "Wikimedia Commons",
    "credit": "Gene Driskell",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Jan_Gehl_2006.jpg&oldid=1304341321"
  },
  "stroget": {
    "caption": "Strøget in Copenhagen in July 2005. Gehl spent Tuesdays here studying pedestrians in 1968.",
    "alt": "People walking in both directions past shopfronts on a paved Copenhagen street.",
    "width": 1500,
    "height": 1125,
    "creator": "Henrik Sendelbach",
    "creatorType": "Person",
    "account": "Sendelbach",
    "source": "https://commons.wikimedia.org/wiki/File:K%C3%B8benhavn_Str%C3%B8get.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "Henrik Sendelbach",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:København_Strøget.jpg&oldid=1273899751"
  },
  "melbourne": {
    "caption": "Morning rush hour in Centre Place, Melbourne, on December 4, 2012. The city counted café seats and public seats separately.",
    "alt": "Customers sit at narrow tables against one wall of a Melbourne lane as people walk past.",
    "width": 1500,
    "height": 1125,
    "creator": "Nick-D",
    "creatorType": "Person",
    "account": "Nick-D",
    "source": "https://commons.wikimedia.org/wiki/File:Centre_Place_Dec_2012.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "Nick-D",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Centre_Place_Dec_2012.jpg&oldid=1285491465"
  },
  "broadway": {
    "caption": "Broadway looking north from 43rd Street on June 2, 2009, nine days after the street trial began.",
    "alt": "People sit in green folding chairs in the roadway beneath Times Square billboards.",
    "width": 1500,
    "height": 1360,
    "creator": "Jim.henderson",
    "creatorType": "Person",
    "account": "Jim.henderson",
    "source": "https://commons.wikimedia.org/wiki/File:Tsq_green_chairs_jeh.jpg",
    "license": "Public domain",
    "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-self",
    "changes": "Resized and re-encoded.",
    "repository": "Wikimedia Commons",
    "credit": "Jim.henderson",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Tsq_green_chairs_jeh.jpg&oldid=1114138149"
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
    "Tuesdays on Strøget",
    "stroget"
  ],
  [
    "Melbourne keeps two columns for seats",
    "melbourne"
  ],
  [
    "A diagonal through Manhattan",
    "broadway"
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
    "1936",
    "Born in Rønne, Denmark."
  ],
  [
    "1960",
    "Graduates from the Royal Danish Academy of Fine Arts."
  ],
  [
    "Mid-1960s",
    "Studies life in Italian squares with Ingrid Gehl."
  ],
  [
    "1968",
    "Studies Copenhagen’s city center with students and colleagues."
  ],
  [
    "1971",
    "Publishes Life Between Buildings in Danish. Ingrid publishes Bo-miljø."
  ],
  [
    "1987",
    "Life Between Buildings appears in English."
  ],
  [
    "1994",
    "Melbourne publishes the first Places for People study."
  ],
  [
    "2000",
    "Founds Gehl Architects with Helle Søholt."
  ],
  [
    "2004",
    "Returns to Melbourne for the second study. The London report appears."
  ],
  [
    "2007–2009",
    "Advises New York City on streets and public space with the Gehl team."
  ],
  [
    "2010",
    "Publishes Cities for People and steps down as co-owner of the firm."
  ],
  [
    "2013",
    "Publishes How to Study Public Life with Birgitte Svarre."
  ],
  [
    "2026",
    "Collaborates on the Cities for People exhibition in Copenhagen."
  ]
];

const body = `<article class="profile-article">
  <header class="profile-intro">
    ${figure("portrait")}
    <div class="profile-intro-copy">
      <p class="profile-series-label">RACH Profiles · ${category}</p>
      <p class="profile-deck">${deck}</p>
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 30, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <h2>Jan Gehl’s timeline</h2>
        <ul>${timeline.map(([date, event]) => `<li><strong>${escape(date)}</strong> · ${escape(event)}</li>`).join("")}</ul>
      </section>
      <section id="reporting" class="profile-methodology"><h2>Reporting and corrections</h2>
        <p>RACH independently selected Jan Gehl for this profile and prepared the biography with AI assistance. RACH used firsthand accounts, city reports, published interviews and independent reporting. RACH conducted no interview for this article. The housing commission and school years draw on Gehl’s recollections. The practice describes its own consulting work. Melbourne and New York supplied the survey results. The New York injury figures were preliminary. The recognition judgment is RACH’s own. Reporting through December 30, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Jan%20Gehl%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const janGehl = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "50% 24%", imageCreatorType: portrait.creatorType, imageCreator: portrait.creator, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: portrait.credit,
  imageCreditText: `${portrait.credit}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-30", dateModified: "2026-12-30", reportingCutoff: "2026-12-30",
  about: {name: title, jobTitle: "Architect, founding partner and adviser at Gehl", sameAs: ["https://www.gehlpeople.com/people/jan-gehl/"]},
  wordCount, body, sources
};
