const sources = {
  ocha2025: "https://www.unocha.org/publications/report/world/2025-global-humanitarian-overview",
  ocha2026: "https://www.unocha.org/publications/report/world/global-humanitarian-overview-2026",
  aidworkers: "https://www.un.org/sustainabledevelopment/blog/2025/09/aid-workers-under-attack/",
  givereport: "https://www.givedirectly.org/2024-flood-response/",
  hla: "https://humanitarianleadershipacademy.org/resources/humanitarian-ai-survey/",
  masakhane: "https://www.masakhane.io/",
  hodi: "https://www.hodi.africa/post/the-africa-ai-infrastructure-gap",
  mpesa: "https://www.gsma.com/mobileforddevelopment/resources/accelerating-financial-inclusion-in-kenya-through-mobile-money/",
  alphafold: "https://deepmind.google/discover/blog/alphafold-2021-a-new-era-in-structural-biology/",
  singer: "https://global.oup.com/academic/product/the-life-you-can-save-9781501134058"
};

const essay = {
  title: "Suppose Someone Killed My Doctor",
  deck: "Why “decolonising AI” collapses capability, control, and provenance into a slogan—and what humanitarian technology should do instead.",
  category: "Technology & Institutions",
  date: "December 2026",
  readTime: "18 min read",
  body: `
    <p class="epigraph">“There is a tide in the affairs of men, / Which, taken at the flood, leads on to fortune…” — William Shakespeare</p>

    <p>Imagine lying on the floor of a district hospital. The generator has been rationing diesel since Tuesday. Your fever has already driven your pulse past 130. A doctor arrives with an ampoule of broad-spectrum antibiotic and a syringe.</p>

    <p>Someone steps between you and the doctor, takes the ampoule from their hand, and smashes it against the wall. “Do not let her inject that,” they say. “The patent is held in Basel. The trials were funded by a foundation in Seattle. The cold-chain logistics were designed by a consultancy in Geneva. Accepting this medicine reproduces colonial dependency.”</p>

    <p>You would not call that person a theorist. You would call them a killer, or at best someone whose abstraction has severed its connection to physical reality.</p>

    <p>Move from antibiotics to machine learning systems deployed in humanitarian response, public-health triage, agricultural forecasting, and cash-transfer targeting, and an astonishingly similar argument is treated as sophisticated moral philosophy. Across conferences in Nairobi, Geneva, London, and New York, a chorus has formed around a single imperative: we must <em>decolonise AI</em>.</p>

    <h2 id="claims">Three kinds of claims</h2>
    <p>Before assessing this argument, we should separate three categories:</p>
    <ol>
      <li><strong>Empirical measurements:</strong> budget shortfalls, data-centre megawatts, and cash-transfer outcomes.</li>
      <li><strong>Structural hypotheses:</strong> incentive gradients in donor-funded governance projects.</li>
      <li><strong>Personal cruxes:</strong> observations that would falsify the thesis and compel its revision.</li>
    </ol>
    <p>The grievances beneath “decolonise AI” are real. Asymmetries of capital, compute, training data, and regulatory power between the global North and South are stark, quantifiable, and historically rooted. Frontier models perform worse in low-resource languages. Displaced people may be subjected to biometric systems without meaningful consent or exit options. These are genuine harms.</p>

    <p>The objection here is not to the diagnosis. It is to the therapeutic label—and to the intellectual habits it induces. “Decolonising AI” collapses three distinct questions:</p>
    <div class="key-line">What does the system do? &nbsp; Who can switch it off? &nbsp; Where did it come from?</div>

    <h2 id="fever">The fever is real</h2>
    <p>Humanitarian operations are not a philosophical thought experiment. They are a crowded shoreline where lifeguards are running out of rope.</p>

    <p>The <a href="${sources.ocha2025}" target="_blank" rel="noopener">2025 Global Humanitarian Overview</a> received $12 billion—among the lowest levels in a decade. The <a href="${sources.ocha2026}" target="_blank" rel="noopener">2026 appeal</a> narrowed the target to 135 million of the most vulnerable people, a triage decision born of fiscal exhaustion. <a href="${sources.aidworkers}" target="_blank" rel="noopener">Humanitarian worker deaths also reached historic levels</a>, with more than 380 aid workers killed in a single year.</p>

    <div class="metric-grid">
      <div class="metric"><strong>$12B</strong><span>received for 2025 humanitarian appeals</span></div>
      <div class="metric"><strong>135M</strong><span>people targeted in the 2026 appeal</span></div>
      <div class="metric"><strong>380+</strong><span>humanitarian workers killed in a year</span></div>
    </div>

    <p>When budgets fall while crises compound, efficiency is not an abstract neoliberal preference. It is the difference between a clinic staying open through the rainy season and a clinic locking its doors. Every hour spent manually translating procurement forms or duplicating beneficiary records is subtracted from food, clean water, or medicine.</p>

    <h2 id="capability">Question 1: What does the machine do?</h2>
    <p>Consider an LLM mistranslating an obstetric instruction into Tiv or hallucinating a legal entitlement in a refugee camp. “Algorithmic colonialism” makes the failure morally legible, but it gives an engineer no test, diagnosis, or repair procedure.</p>

    <h3>The mechanism of low-resource language failure</h3>
    <p>Modern language models learn from the statistical distribution of their training corpora. English and other high-resource languages occupy much more of that distribution. Subword tokenizers trained there fragment Igala and Tiv words inefficiently. Technical clinical or legal terms have few reliable co-occurrences in local-language material. Standard benchmarks are overwhelmingly English-centric.</p>

    <p>That diagnosis points toward concrete remedies:</p>
    <ul>
      <li>Consentful, compensated data collection with native speakers and local linguists.</li>
      <li>Blinded human evaluation against clinical and agricultural rubrics.</li>
      <li>Open benchmarks built and maintained by African NLP researchers.</li>
      <li>Local override channels when automated translation or triage fails.</li>
    </ul>

    <p>Grassroots work by <a href="${sources.masakhane}" target="_blank" rel="noopener">Masakhane</a> demonstrates how African-led datasets and evaluation can improve translation and named-entity recognition across dozens of languages. The distinction matters: a bias with a mechanism has a testable remedy. “Coloniality” turns an engineering backlog into an insoluble metaphysical stain.</p>

    <h2 id="ibaji">A concrete case: anticipatory cash in Ibaji</h2>
    <p>GiveDirectly's 2024 program in Ibaji, Kogi State, used flood forecasting to deliver money before peak inundation. Its <a href="${sources.givereport}" target="_blank" rel="noopener">field report</a> describes more than 4,600 people receiving early transfers across 53 flooded communities. Post-flood surveys found average weekly income rising from ₦4,500 to ₦10,000 and acute food shortages falling from 97% to 7% of recipient households.</p>

    <p>Those figures describe real protection. They do not remove the system's hard operational failure modes:</p>
    <ul>
      <li>Last-mile registrants could not be reached by phone.</li>
      <li>Phones could be off, SIM cards damaged, and mobile-money agents short of cash.</li>
      <li>KYC systems froze transfers over single-letter spelling differences.</li>
      <li>False negatives left pockets of flooded households outside the trigger area.</li>
      <li>Phone ownership, literacy, formal ID, and network coverage could exclude the poorest people.</li>
    </ul>

    <p>What does “decolonise AI” add to the repair of this program? Nothing by itself. Concrete accountability does:</p>
    <ol>
      <li><strong>Offline-first enrollment:</strong> physical vouchers or offline-capable cards paired with local enumerators.</li>
      <li><strong>Local override authority:</strong> district committees can add vulnerable households without waiting for central reconciliation.</li>
      <li><strong>Rapid appeals:</strong> voice lines and helpdesks staffed in local languages.</li>
      <li><strong>Published false-negative audits:</strong> who remained inside the flood polygon and received nothing.</li>
    </ol>

    <h2 id="governance">The governance gap</h2>
    <p>A major survey of 4,268 humanitarian workers found that 75% use AI tools regularly. Fewer than one in ten said their organizations had formal, organization-wide governance. Only 3% described themselves as AI experts.</p>

    <p>The result is predictable: junior field officers paste grant proposals, situation reports, beneficiary summaries, and translation drafts into consumer systems on personal accounts because no secure alternative has been provided. Moralizing from a conference podium does not close this gap. Institutional defaults, data controls, training, and auditability do.</p>

    <h2 id="leverage">Question 2: Who can switch it off?</h2>
    <p>Power becomes concrete when we ask who holds the data, who controls the kill switch, and what happens if a vendor doubles its price or withdraws service.</p>

    <p>Changing the passport of a monopoly does not necessarily liberate the user. A closed American API, a state-backed foreign platform, and an unpatched local server can each expose people to extraction, surveillance, or catastrophic failure. Real sovereignty is not autarky. It is the operational capacity to leave.</p>

    <h3>Any critical public or humanitarian system should have:</h3>
    <ul>
      <li><strong>Strict data portability:</strong> open schemas, public ownership, and daily exports to independent storage.</li>
      <li><strong>Supplier redundancy:</strong> multiple commercial providers and open-weights alternatives behind a replaceable abstraction layer.</li>
      <li><strong>Manual fallbacks:</strong> paper, SMS, or human committees that continue operating through network or vendor failure.</li>
      <li><strong>Local technical literacy:</strong> contracts that fund hands-on maintenance and audit capability, not ceremonial workshops.</li>
    </ul>

    <p>These requirements are tedious because infrastructure is tedious. That is a feature, not a defect.</p>

    <h2 id="compute">The compute constraint</h2>
    <p>Africa is home to roughly 18% of humanity but holds about 0.6% of global data-centre capacity. Around 70% of the continent's existing capacity is concentrated in South Africa, and only a small share of African data centres is considered AI-ready. Nigeria's grid has often fluctuated around 3,000–4,000 MW for more than 220 million people.</p>

    <p>Grid generation, transmission stability, fibre backhaul, cooling, and long-term maintenance are physical prerequisites for compute. <a href="${sources.hodi}" target="_blank" rel="noopener">Infrastructure estimates</a> put standard Tier III data-centre construction at roughly $11 million per megawatt and AI-ready high-density capacity substantially higher. A pledge is not a GPU cluster.</p>

    <div class="key-line">Sovereignty should not be treated as a reason to shut down an essential system. It should be a reason to build exit options before the system becomes indispensable.</div>

    <h2 id="provenance">Question 3: Where did it come from?</h2>
    <p>Origin is not irrelevant. It is a Bayesian prior: a reason to look harder for mismatched assumptions and incentives. It is never, by itself, a valid ground for rejecting a tool.</p>

    <p><strong>M-Pesa</strong> began with UK aid funding and development by Vodafone, alongside Safafricom in Kenya. If Kenyan institutions had rejected it solely because of that provenance, millions of people might have lost access to a transformative financial system. Kenyan regulators and engineers adapted it into a public utility. <a href="${sources.mpesa}" target="_blank" rel="noopener">Its adoption and evolution</a> show the difference between provenance and outcome.</p>

    <p><strong>Modern machine learning</strong> is also not a purely Western artifact. Its mathematics and major advances span Toronto, Montreal, Kyiv, Zurich, Tokyo, Beijing, Bengaluru, Cairo, and Silicon Valley. African researchers at Masakhane, Lelapa AI, Makerere University, and AIMS now contribute directly to language, remote-sensing, and medical systems.</p>

    <p><strong>AlphaFold</strong> gave scientists worldwide access to predicted structures for nearly every catalogued protein. <a href="${sources.alphafold}" target="_blank" rel="noopener">The open database</a> has accelerated work on malaria, neglected tropical diseases, and antibiotic resistance. A laboratory using it to design a diagnostic assay is not colonizing itself. It is standing on open scientific infrastructure to save neighbours.</p>

    <h2 id="steelman">The strongest reply</h2>
    <blockquote>Efficiency and “what works” are not neutral yardsticks. A donor-funded triage system defines the objective, chooses evaluation metrics, decides which false positives are tolerable, and controls renewal. Systems optimized for cost per beneficiary naturally deprioritize remote, nomadic, disabled, or non-literate communities.</blockquote>

    <p>This is a formidable argument, and many of its premises are correct. Optimization objectives encode value judgments. Who defines success has real material consequences. Historical extraction explains much of the current scarcity of African compute and institutional capital. And people subject to a system should have a voice in its design.</p>

    <h2 id="answer">My answer</h2>
    <p>Accepting these premises does not require accepting “decolonising AI” as a veto. It requires a more exact vocabulary:</p>
    <ul>
      <li><strong>Participatory governance</strong> over objectives and exclusions.</li>
      <li><strong>Local contestability</strong> over automated decisions.</li>
      <li><strong>Independent audit</strong> of performance by protected group and geography.</li>
      <li><strong>Benefit-sharing</strong> and compensation for data contributors.</li>
      <li><strong>Worker authority</strong> to disable or override unsafe systems.</li>
    </ul>

    <p>These are not slogans. They can be written into procurement contracts, repeated in evaluations, and enforced in court or by public institutions.</p>

    <h2 id="cruxes">Personal cruxes</h2>
    <p>I am willing to revise this thesis if:</p>
    <ol>
      <li>A “decolonising AI” governance program produces measurable improvements in local safety, access, or agency that are not explainable by ordinary participatory design and audit.</li>
      <li>An example emerges in which provenance is the only variable that predicts unsafe outcomes and therefore warrants a categorical procurement veto.</li>
      <li>Evidence shows that hardware dependence can be ignored for two or more years while a critical system continues operating safely, with no plausible exit option.</li>
    </ol>

    <p>Until then, my position is simple: use imperfect foreign tools where they improve outcomes, but do not confuse origin with truth or origin with harm. Test the system in the place it will operate. Keep the kill switch and the data in a hand that can leave. Put affected communities in the room with real authority, not ceremonial consultation. And publish the failure modes.</p>

    <p>The person smashing the doctor's ampoule was not offering a safer medicine. The relevant question is not whether a system's distant creators are morally pure. It is whether the system reaches the person in need without killing, starving, excluding, or imprisoning them—and whether those it serves can change or stop it.</p>

    <div class="sources">
      <h2>Selected sources</h2>
      <ol>
        <li><a href="${sources.ocha2025}" target="_blank" rel="noopener">UN OCHA, 2025 Global Humanitarian Overview</a></li>
        <li><a href="${sources.ocha2026}" target="_blank" rel="noopener">UN OCHA, Global Humanitarian Overview 2026</a></li>
        <li><a href="${sources.aidworkers}" target="_blank" rel="noopener">United Nations, aid worker security reporting</a></li>
        <li><a href="${sources.givereport}" target="_blank" rel="noopener">GiveDirectly, anticipatory flood response reporting</a></li>
        <li><a href="${sources.hla}" target="_blank" rel="noopener">Humanitarian Leadership Academy, humanitarian AI survey</a></li>
        <li><a href="${sources.masakhane}" target="_blank" rel="noopener">Masakhane, community-led NLP for African languages</a></li>
        <li><a href="${sources.hodi}" target="_blank" rel="noopener">Hodi, analysis of Africa's AI infrastructure gap</a></li>
        <li><a href="${sources.mpesa}" target="_blank" rel="noopener">GSMA, M-Pesa and financial inclusion in Kenya</a></li>
        <li><a href="${sources.alphafold}" target="_blank" rel="noopener">Google DeepMind, AlphaFold and open protein structure data</a></li>
        <li><a href="${sources.singer}" target="_blank" rel="noopener">Peter Singer, The Life You Can Save</a></li>
      </ol>
    </div>
  `
};

function renderIndex() {
  document.querySelector(".nav-link[href='#/']").classList.add("active");
  document.querySelector(".nav-link[href='#/about']").classList.remove("active");
  document.getElementById("app").innerHTML = `
    <section class="index-page">
      <div class="index-kicker">Essays & notes</div>
      <h1 class="index-title">On technology, institutions, and the human cost of abstractions.</h1>
      <div class="essay-grid">
        <a class="essay-card" href="#/essay/suppose-someone-killed-my-doctor">
          <div>
            <div class="card-meta">
              <span class="card-category">${essay.category}</span>
              <span>${essay.date}</span>
              <span>${essay.readTime}</span>
            </div>
            <h2 class="card-title">${essay.title}</h2>
            <p class="card-deck">${essay.deck}</p>
          </div>
          <span class="card-read">Read essay <span aria-hidden="true">→</span></span>
        </a>
      </div>
    </section>
  `;
}

function renderArticle() {
  document.querySelector(".nav-link[href='#/']").classList.add("active");
  document.querySelector(".nav-link[href='#/about']").classList.remove("active");
  document.getElementById("app").innerHTML = `
    <article class="article-shell">
      <header class="article-header">
        <div class="article-category">${essay.category}</div>
        <h1 class="article-title">${essay.title}</h1>
        <p class="article-deck">${essay.deck}</p>
        <div class="article-byline">
          <span>${essay.date}</span>
          <span>·</span>
          <span>${essay.readTime}</span>
        </div>
      </header>
      <div class="article-layout">
        <aside class="article-actions">
          <a class="back-link" href="#/">← All writings</a>
        </aside>
        <div class="article-body">${essay.body}</div>
        <aside class="toc">
          <p class="toc-title">In this essay</p>
          <a href="#claims">Three kinds of claims</a>
          <a href="#fever">The fever is real</a>
          <a href="#capability">What the machine does</a>
          <a href="#ibaji">The Ibaji case</a>
          <a href="#leverage">Who can switch it off</a>
          <a href="#provenance">Where it came from</a>
          <a href="#steelman">The strongest reply</a>
          <a href="#cruxes">Personal cruxes</a>
        </aside>
      </div>
    </article>
  `;
  window.scrollTo(0, 0);
}

function renderAbout() {
  document.querySelector(".nav-link[href='#/']").classList.remove("active");
  document.querySelector(".nav-link[href='#/about']").classList.add("active");
  document.getElementById("app").innerHTML = `
    <section class="about-page">
      <div class="index-kicker">About</div>
      <h1>My Contemplations</h1>
      <p>This is a collection of long-form notes on technology, institutions, and the human consequences of ideas. It favors measurable claims, explicit uncertainty, and arguments that can be revised in public.</p>
    </section>
  `;
  window.scrollTo(0, 0);
}

function router() {
  const route = location.hash || "#/";
  if (route.startsWith("#/essay/")) renderArticle();
  else if (route === "#/about") renderAbout();
  else renderIndex();
}

window.addEventListener("hashchange", router);
router();
