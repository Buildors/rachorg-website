import { chapters } from "./norman-foster-text.mjs";

const slug = "norman-foster";
const title = "Norman Foster";
const headline = "Norman Foster and the People Who Use His Buildings";
const category = "Construction and the Built Environment";
const deck = "One of Norman Foster’s early jobs was checking builders’ bills in Manchester. A factory entrance, a bank in Hong Kong and a bridge across the Thames reveal how much of his work comes down to who gets to use a space.";
const recognitionSummary = "For bringing engineers and designers together to give workers, visitors and the public a larger place in the buildings they use.";

const photographs = {
  "portrait": {
    "caption": "Norman Foster at 798 in Beijing on August 8, 2008.",
    "alt": "Norman Foster in a light jacket and patterned shirt turns toward the left against a blue backdrop.",
    "width": 768,
    "height": 1024,
    "creator": "Andy Miah",
    "creatorType": "Person",
    "account": "andymiah",
    "source": "https://www.flickr.com/photos/andymiah/2802800200",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "changes": "Flickr JPEG retained. The archive card crops the image for display.",
    "repository": "Flickr",
    "credit": "Andy Miah",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Norman_Foster_2008.jpg&oldid=895400218"
  },
  "bridge": {
    "caption": "The Millennium Bridge from the south bank of the Thames, looking toward St Paul’s Cathedral in November 2010.",
    "alt": "Steel cables run close to the bridge deck, with the dome of St Paul’s beyond the piers.",
    "width": 1500,
    "height": 1000,
    "creator": "Mike Peel",
    "creatorType": "Person",
    "account": "Mike Peel",
    "source": "https://commons.wikimedia.org/wiki/File:Millennium_Bridge,_London_2010.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "repository": "Wikimedia Commons",
    "credit": "Photograph by Mike Peel (www.mikepeel.net)",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Millennium_Bridge,_London_2010.jpg&oldid=1309646717"
  },
  "ipswich": {
    "caption": "The Willis Building in Ipswich, photographed in March 2018. The glass wall follows the curve of the street.",
    "alt": "Dark reflective glass rounds a corner at a street crossing below a railing and rooftop planting.",
    "width": 1500,
    "height": 868,
    "creator": "Sumit Surai",
    "creatorType": "Person",
    "account": "Sumitsurai",
    "source": "https://commons.wikimedia.org/wiki/File:Willis_Building_Ipswich.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and JPEG re-encoded. Full frame retained.",
    "repository": "Wikimedia Commons",
    "credit": "Sumit Surai",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Willis_Building_Ipswich.jpg&oldid=783643574"
  },
  "dresden": {
    "caption": "Foster at the inauguration of Dresden’s renovated central railway station on November 10, 2006.",
    "alt": "Foster speaks into a microphone at a transparent lectern, wearing a dark suit and light green tie.",
    "width": 1000,
    "height": 1261,
    "creator": "bigbug21",
    "creatorType": "Person",
    "account": "Bigbug21",
    "source": "https://commons.wikimedia.org/wiki/File:Norman_Foster_dresden_061110.jpg",
    "license": "CC BY-SA 2.5",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5/",
    "changes": "Elya adjusted the color, sharpened and reduced the photograph. RACH retained that Commons version.",
    "repository": "Wikimedia Commons",
    "credit": "bigbug21",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Norman_Foster_dresden_061110.jpg&oldid=1112662705"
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
    "The second crossing",
    "bridge"
  ],
  [
    "The edge of an insurance office",
    "ipswich"
  ],
  [
    "What the walkers were doing",
    "dresden"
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
    "1935",
    "Born in Reddish, near Manchester."
  ],
  [
    "1961",
    "Leaves Manchester for Yale on a Henry Fellowship."
  ],
  [
    "1963",
    "Helps establish Team 4."
  ],
  [
    "1967",
    "Founds Foster Associates with Wendy Foster."
  ],
  [
    "1975",
    "Completes the Willis Faber & Dumas headquarters in Ipswich."
  ],
  [
    "1978",
    "The Sainsbury Centre opens in Norwich."
  ],
  [
    "1986",
    "HSBC formally opens its new Hong Kong headquarters."
  ],
  [
    "1999",
    "The Bundestag moves into the reconstructed Reichstag. Foster receives the Pritzker Architecture Prize."
  ],
  [
    "2002",
    "London’s Millennium Bridge reopens after repairs."
  ],
  [
    "2026",
    "The Bilbao Fine Arts Museum reopens with an extension by Foster + Partners and Luis María Uriarte."
  ]
];

const body = `<article class="profile-article">
  <header class="profile-intro">
    ${figure("portrait")}
    <div class="profile-intro-copy">
      <p class="profile-series-label">RACH Profiles · ${category}</p>
      <p class="profile-deck">${deck}</p>
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>December 17, 2026</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <h2>Norman Foster’s timeline</h2>
        <ul>${timeline.map(([date, event]) => `<li><strong>${escape(date)}</strong> · ${escape(event)}</li>`).join("")}</ul>
      </section>
      <section id="reporting" class="profile-methodology"><h2>Reporting and corrections</h2>
        <p>RACH independently selected Norman Foster for this profile and prepared the biography with AI assistance. RACH used public oral histories, project records, published interviews and independent reporting. RACH conducted no interview for this article. Construction figures for the Hong Kong headquarters come from HSBC’s published archives. The account of the Bilbao reopening draws on the design practice’s announcement. The recognition judgment is RACH’s own. Reporting through December 17, 2026.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Norman%20Foster%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const normanFoster = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "62% 28%", imageCreatorType: portrait.creatorType, imageCreator: portrait.creator, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: portrait.credit,
  imageCreditText: `${portrait.credit}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2026-12-17", dateModified: "2026-12-17", reportingCutoff: "2026-12-17",
  about: {name: title, jobTitle: "Founder and Executive Chairman, Foster + Partners", sameAs: ["https://www.pritzkerprize.com/laureates/1999"]},
  wordCount, body, sources
};
