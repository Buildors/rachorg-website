import { chapters } from "./brian-kernighan-text.mjs";

const slug = "brian-kernighan";
const title = "Brian Kernighan";
const headline = "Brian Kernighan and the Art of Giving Instructions";
const category = "Technology";
const deck = "At Harvard, Brian Kernighan asked a lecture hall full of students to tell him how to trim his beard. Their predicament went to the heart of a problem he had spent decades solving at Bell Labs.";
const recognitionSummary = "For helping people write useful programs, from the first greeting in a C lesson to the small language he built with colleagues to make sense of everyday data.";

const photographs = {
  "portrait": {
    "caption": "Brian Kernighan holds up John Lions’s commentary on Unix at a tribute to Dennis Ritchie at Bell Labs on September 7, 2012.",
    "alt": "Brian Kernighan at a lectern holding a copy of John Lions’s orange-covered commentary on Unix.",
    "width": 999,
    "height": 1500,
    "creator": "Ben Lowe",
    "creatorType": "Person",
    "account": "Ben Lowe",
    "source": "https://www.flickr.com/photos/blowe/7984191507/",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "changes": "Resized and re-encoded. Archive card cropped for display.",
    "repository": "Wikimedia Commons",
    "credit": "Ben Lowe",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Brian_Kernighan_in_2012_at_Bell_Labs_2.jpg&oldid=1180739461"
  },
  "murray-hill": {
    "caption": "The Murray Hill, New Jersey, home of Bell Labs in February 2020, twenty years after Kernighan joined the Princeton faculty.",
    "alt": "Nokia Bell Labs sign beside the curved drive leading to the Murray Hill buildings.",
    "width": 1500,
    "height": 1125,
    "creator": "Ckaack",
    "creatorType": "Person",
    "account": "Ckaack",
    "source": "https://commons.wikimedia.org/wiki/File:Nokia_Bell_Labs_Murray_Hill,_NJ.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized and re-encoded under CC BY-SA 4.0.",
    "repository": "Wikimedia Commons",
    "credit": "Ckaack",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Nokia_Bell_Labs_Murray_Hill,_NJ.jpg&oldid=1110246154"
  },
  "thompson": {
    "caption": "Kernighan interviews Unix co-creator Ken Thompson at Vintage Computer Festival East on May 4, 2019.",
    "alt": "Brian Kernighan, left, and Ken Thompson sit together behind a table in front of a projection screen.",
    "width": 1280,
    "height": 960,
    "creator": "A.C.Diller",
    "creatorType": "Person",
    "account": "A.C.Diller",
    "source": "https://commons.wikimedia.org/wiki/File:Brian_Kernighan_and_Ken_Thompson.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Unchanged.",
    "repository": "Wikimedia Commons",
    "credit": "A.C.Diller",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Brian_Kernighan_and_Ken_Thompson.jpg&oldid=1316246348"
  },
  "festival": {
    "caption": "Kernighan discusses his memoir of Unix at Vintage Computer Festival East on April 5, 2025.",
    "alt": "Kernighan speaks into a microphone beside a projection of the cover of his Unix memoir.",
    "width": 4624,
    "height": 3472,
    "creator": "Jw12321",
    "creatorType": "Person",
    "account": "Jw12321",
    "source": "https://commons.wikimedia.org/wiki/File:Brian_Kernighan_at_VCF_East_5.jpg",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "changes": "Unchanged.",
    "repository": "Wikimedia Commons",
    "credit": "Jw12321",
    "revision": "https://commons.wikimedia.org/w/index.php?title=File:Brian_Kernighan_at_VCF_East_5.jpg&oldid=1097384860"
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
    "Waiting for an answer",
    "murray-hill"
  ],
  [
    "How to say a fraction out loud",
    "thompson"
  ],
  [
    "What Kernighan is working on now",
    "festival"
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
    "1964",
    "Arrives at Princeton for graduate study in electrical engineering."
  ],
  [
    "1966",
    "Uses a time-sharing computer at MIT."
  ],
  [
    "1969",
    "Completes his doctorate at Princeton and joins Bell Labs."
  ],
  [
    "1977",
    "Creates AWK with Alfred Aho and Peter Weinberger."
  ],
  [
    "1978",
    "Publishes The C Programming Language with Dennis Ritchie."
  ],
  [
    "1996",
    "Teaches introductory computer science at Harvard."
  ],
  [
    "2000",
    "Joins the Princeton computer science faculty."
  ],
  [
    "2023",
    "Publishes a second edition of The AWK Programming Language with Aho and Weinberger."
  ],
  [
    "2027",
    "Lists two books for January, including Shifts."
  ]
];

const body = `<article class="profile-article">
  <header class="profile-intro">
    ${figure("portrait")}
    <div class="profile-intro-copy">
      <p class="profile-series-label">RACH Profiles · ${category}</p>
      <p class="profile-deck">${deck}</p>
      <p class="profile-byline"><span>RACH editorial · AI-assisted biography</span><span>January 2, 2027</span><span>${wordCount.toLocaleString("en-US")} words</span></p>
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
        <h2>Brian Kernighan’s timeline</h2>
        <ul>${timeline.map(([date, event]) => `<li><strong>${escape(date)}</strong> · ${escape(event)}</li>`).join("")}</ul>
      </section>
      <section id="reporting" class="profile-methodology"><h2>Reporting and corrections</h2>
        <p>RACH independently selected Brian Kernighan for this profile and prepared the biography with AI assistance. RACH used firsthand accounts, scientific papers, published interviews and independent reporting. RACH conducted no interview for this article. Kernighan and Alfred Aho recalled the Bell Labs episodes in separate oral histories. The classroom account draws on contemporary student reporting. The January book dates are advance listings. The recognition judgment is RACH’s own. Reporting through January 2, 2027.</p>
        <p>Send documented corrections to <a href="mailto:info@rachorg.org?subject=Brian%20Kernighan%20profile%20correction">info@rachorg.org</a>.</p>
      </section>
      <section class="profile-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources</h2>
        <ol>${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}">${escape(source.title)}</a></li>`).join("\n")}</ol>
      </section>
    </div>
  </div>
</article>`;

const portrait = photographs.portrait;
export const brianKernighan = {
  slug, path: `/profiles/${slug}`, type: "profile", draft: false, title,
  seoTitle: headline, heading: headline, eyebrow: `RACH Profiles · ${category}`,
  description: deck, deck, category, recognitionSummary,
  image: imagePath("portrait"), imageAlt: portrait.alt, imageWidth: portrait.width, imageHeight: portrait.height,
  imagePosition: "50% 24%", imageCreatorType: portrait.creatorType, imageCreator: portrait.creator, imageCreatorAccount: portrait.account,
  imageRepository: portrait.repository, imageSource: portrait.source, imageSourceRevision: portrait.revision, imageLicense: portrait.license,
  imageLicenseUrl: portrait.licenseUrl, imageCredit: portrait.credit,
  imageCreditText: `${portrait.credit}, ${portrait.license}. ${portrait.changes}`,
  imageCaption: portrait.caption, imageDisplayNote: portrait.changes,
  author: "RACH editorial", datePublished: "2027-01-02", dateModified: "2027-01-02", reportingCutoff: "2027-01-02",
  about: {name: title, jobTitle: "William O. Baker Professor in Computer Science at Princeton University", sameAs: ["https://www.cs.princeton.edu/people/profile/bwk"]},
  wordCount, body, sources
};
