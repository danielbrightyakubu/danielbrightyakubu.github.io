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
  deck: "A distinction between what a system does, who controls it, and where it came from.",
  category: "Technology",
  date: "January 2027",
  readTime: "22 min read",
  body: `
    <blockquote class="epigraph">“There is a tide in the affairs of men, which, taken at the flood, leads on to fortune.”<br><span>— William Shakespeare, <em>Julius Caesar</em>, Act IV</span></blockquote>

    <p>Imagine that you are lying on a clinic floor in a district hospital. The generator has been rationing diesel since Tuesday. Your fever has driven your pulse past 130. A doctor arrives with a vial of antibiotic and a syringe.</p>

    <p>Someone steps between you and the doctor, takes the vial, and smashes it against the wall.</p>

    <p>“Do not let her inject that,” they say. “The patent is held in Basel. The trials were funded by a foundation in Seattle. The cold-chain logistics were designed by a consultancy in Geneva. Accepting this medicine reproduces colonial dependency.”</p>

    <p>You would not call that person a theorist. You would call them a killer, or at least someone whose abstraction has lost contact with the human body on the floor.</p>

    <p>Move the argument from antibiotics to machine-learning systems in humanitarian response, public-health triage, agricultural forecasting, and cash-transfer targeting, and an astonishingly similar argument is treated as sophisticated moral philosophy. At conferences in Nairobi, Geneva, London, and New York, “decolonise AI” has become a common answer to many different questions.</p>

    <p>That is the problem. It is not that the people using the slogan have no point. The point is real: capital, compute, training data, and regulatory power are distributed very unevenly. Some models perform badly in languages spoken by millions. Some displaced people are subjected to biometric systems with little consent or no meaningful opportunity to refuse. Those are genuine harms.</p>

    <p>My objection is to the label and to the intellectual habits it encourages. “Decolonising AI” often collapses three separate questions into one moral reaction:</p>

    <ol>
      <li><strong>What does the system do?</strong> Its object-level capability, accuracy, failure modes, and effects in a particular deployment.</li>
      <li><strong>Who can switch it off?</strong> Data portability, supplier dependence, exit costs, and control of infrastructure.</li>
      <li><strong>Where did it come from?</strong> Provenance, funding history, and institutional origin.</li>
    </ol>

    <p>Once these questions are fused, you lose the ability to answer the first with engineering, the second with contracts and infrastructure, and the third with a calibrated Bayesian prior. It becomes much easier to criticize the people doing difficult work and much harder to specify what anyone should do differently on Monday morning.</p>

    <h2 id="method">How to separate the claims</h2>

    <p>There are three kinds of claims at work here, and they should not be conflated.</p>

    <p>First are <strong>empirical measurements</strong>: funding shortfalls, computing infrastructure, model errors, payment failures, and recovery outcomes. These can be checked against data.</p>

    <p>Second are <strong>structural hypotheses</strong>: claims about donor incentives, institutional lock-in, and who captures the gains from a system. These are causal claims, even when expressed as moral criticism. They require mechanisms and evidence.</p>

    <p>Third are <strong>personal cruxes</strong>: observations that would falsify the thesis or compel me to revise it. These should be stated in advance, rather than quietly invented after the argument has failed.</p>

    <p>This distinction matters because a weak answer to one question can easily masquerade as a strong answer to another. A system can be locally useful and still extractive. It can be locally owned and still poorly designed. It can have a European patent and save an African life. It can be an African institution and abuse its citizens.</p>

    <h2 id="fever">The room is actually on fire</h2>

    <p>Humanitarian work is not a thought experiment. Peter Singer's shallow-pond thought experiment asks us to imagine a child drowning and a pair of shoes we might ruin by entering the water. Humanitarian operations are a less tidy version of that moral scene: an overcrowded shoreline, water rising, and not enough lifeguards.</p>

    <p>The <a href="${sources.ocha2025}" target="_blank" rel="noopener">2025 Global Humanitarian Overview</a> received about $12 billion, described at the time as the lowest level in a decade. The <a href="${sources.ocha2026}" target="_blank" rel="noopener">2026 appeal</a> was narrowed to the 135 million people judged most vulnerable. That is not a preference for efficiency over compassion. It is the result of fiscal exhaustion. <a href="${sources.aidworkers}" target="_blank" rel="noopener">Aid workers also faced historically high risks</a>, with more than 380 killed in a year.</p>

    <p>When budgets fall while crises compound, the value of efficiency rises. It stops being an abstraction about organizational productivity and becomes the difference between keeping a clinic open and locking its doors. A field officer translating procurement forms by hand, rebuilding a beneficiary list, or waiting weeks for verification is doing work that could be feeding someone, vaccinating someone, or treating malaria.</p>

    <p>None of this means efficiency overrides every other consideration. It means a system must be judged against a real counterfactual: what happens if we use it, what happens if we do not, and what happens if we use it badly?</p>

    <h2 id="capability">Question one: what does the machine do?</h2>

    <p>Suppose a model mistranslates an obstetric instruction into a low-resource language, or invents a legal entitlement in a refugee camp. “Algorithmic colonialism” sounds morally vivid, but it tells an engineer almost nothing.</p>

    <p>It does not tell us whether the failure came from tokenizer fragmentation, insufficient local data, inadequate evaluation, a bad prompt, a missing human check, or a workflow that assigned the model more authority than it deserved.</p>

    <h3>The mechanism of low-resource language failure</h3>

    <p>Modern language models learn from statistical distributions in their training data. English, Mandarin, Spanish, and French occupy much more of many public corpora than Igala or Tiv. The result is not mysterious.</p>

    <p>A subword tokenizer trained mainly on high-resource languages may split a low-resource word into unusually small pieces. Technical terms may have sparse, unreliable contexts. Clinical and legal content may exist in only a few documents, or not at all. Standard benchmarks may test English competence while remaining blind to a model's behavior in Makurdi or a rural health post.</p>

    <p>These are ordinary machine-learning problems. Their remedies can also be ordinary:</p>

    <ul>
      <li>Consentful, compensated data collection with native speakers, linguists, and local institutions.</li>
      <li>Human evaluation using blinded clinical and agricultural rubrics.</li>
      <li>Open benchmarks maintained by African researchers rather than one-off English back-translations.</li>
      <li>Clear authority limits: the model proposes, and qualified local staff approve or reject.</li>
      <li>Fallback protocols when translation, network access, or model confidence fails.</li>
    </ul>

    <p><a href="${sources.masakhane}" target="_blank" rel="noopener">Masakhane</a> is an example of the kind of institution that can make these remedies concrete. Its work on African-language datasets and evaluation has helped show that the problem is not simply that Africa is absent. The problem is that institutions lack the infrastructure to ensure African languages are represented and tested.</p>

    <p>Calling this “epistemic violence” may be useful for naming a historical pattern. It is much less useful for deciding whether the next system needs a different tokenizer, more evaluation data, or a human-in-the-loop review. Those interventions are empirical. They can be tested, measured, and improved.</p>

    <h2 id="ibaji">A case with two kinds of truth</h2>

    <p>GiveDirectly's 2024 anticipatory flood-transfer programme in Ibaji, Kogi State, is useful because it contains genuine success and genuine failure modes. The <a href="${sources.givereport}" target="_blank" rel="noopener">published field report</a> describes 105 early cash transfers reaching more than 4,600 people across 53 flooded communities. It also describes pre-enrolling tens of thousands of people and attempting to verify thousands of records when the trigger arrived.</p>

    <p>The post-flood survey reported average weekly income rising from ₦4,500 to ₦10,000 and the proportion reporting acute food shortages falling from 97 percent to 7 percent among recipients. These results are not the whole story. They are also a reason not to dismiss the programme simply because it used foreign technology or donor money.</p>

    <p>The operational difficulties were still serious:</p>

    <ul>
      <li>A pre-enrolled person could be unreachable by phone when an urgent verification was needed.</li>
      <li>A handset could be off or damaged, a SIM card could be inactive, and a mobile-money agent might not have enough cash.</li>
      <li>A one-letter mismatch between a name on an ID card and a mobile-wallet record could freeze a transfer.</li>
      <li>A hydrological model could miss a flooded micro-location or issue a trigger for a place that remained dry.</li>
      <li>Phone ownership, literacy, formal ID, and network coverage are correlated with poverty and exclusion.</li>
    </ul>

    <p>A serious repair would look like this:</p>

    <ol>
      <li><strong>Offline-first enrollment:</strong> physical vouchers or offline-capable devices paired with local enumerators.</li>
      <li><strong>Local override authority:</strong> district committees can enroll visibly vulnerable households without waiting for central reconciliation.</li>
      <li><strong>Rapid appeals:</strong> toll-free voice lines and physical helpdesks staffed in local languages.</li>
      <li><strong>False-negative audits:</strong> independent spatial audits of who was in the flood area but received nothing.</li>
      <li><strong>Published exclusion breakdowns:</strong> outcomes disaggregated by age, disability, gender, phone ownership, and location.</li>
    </ol>

    <p>None of these is a slogan. They are specifications that a programme can be audited against.</p>

    <h2 id="governance">The shadow use problem</h2>

    <p>There is a gap between the AI systems a conference discusses and the AI systems that actually enter a humanitarian office.</p>

    <p>A <a href="${sources.hla}" target="_blank" rel="noopener">survey of 4,268 humanitarian workers</a> found regular individual use of AI at 75 percent, while fewer than one in ten reported organization-wide formal integration and only 3 percent considered themselves AI experts. Those numbers do not prove that all individual use is harmful. They do show that governance is far behind adoption.</p>

    <p>Junior staff may paste situation reports, beneficiary summaries, grant proposals, or translation drafts into consumer interfaces because no approved alternative exists. The organization is not using a secure institutional system. It is running an informal shadow-IT system on personal accounts.</p>

    <p>This is a more concrete problem than deciding whether a model is sufficiently “decolonised.” The answer is controlled tools, training, approved data handling, logging, incident response, and an easy route to a human supervisor.</p>

    <h2 id="leverage">Question two: who can switch it off?</h2>

    <p>This is where much of the decolonial critique becomes strongest, provided it is translated into infrastructure and leverage rather than literary theory.</p>

    <p>If a ministry or aid agency relies on an opaque API hosted abroad, it may lose access through sanctions, export controls, diplomatic disputes, billing problems, or a sudden change in the vendor's terms. If it has spent years building workflows around a proprietary model, switching becomes expensive. If public data was used to train a model, the institution may then have to buy back access to value created from that data.</p>

    <p>Changing the nationality of the server does not automatically solve the problem. A Chinese or American hyperscaler, a state-backed foreign platform, and an unpatched local server can each create different but serious forms of dependency or abuse. A domestic state monopoly is not automatically liberation. It may simply place the same data inside a different political control system.</p>

    <p>Real sovereignty is the ability to leave. A public institution should require at least:</p>

    <ul>
      <li><strong>Data portability:</strong> beneficiary, clinical, and geospatial data stored in open schemas, owned by the institution, and exported automatically to independent storage.</li>
      <li><strong>Supplier redundancy:</strong> critical workflows written behind replaceable interfaces, with at least one viable alternate provider or open-weights deployment.</li>
      <li><strong>Manual fallbacks:</strong> paper, SMS, or human committees that keep life-critical operations running through network and vendor failure.</li>
      <li><strong>Local technical capacity:</strong> contract terms that fund local engineers to test, maintain, and audit systems, not merely administrators who attend ceremonial workshops.</li>
      <li><strong>Termination rights:</strong> a documented process for data return, model decommissioning, security revocation, and continuity.</li>
    </ul>

    <p>These requirements are boring because infrastructure is boring. That is exactly why they matter. Sovereignty should not mean refusing useful tools until an entire domestic stack exists. It should mean making sure no tool becomes indispensable before the institution has an exit.</p>

    <h2 id="compute">The physical limit on autonomy</h2>

    <p>Africa is home to roughly 18 percent of humanity while holding only a small share of global data-centre capacity. Existing capacity is concentrated heavily in a few countries, especially South Africa, and only a minority of African data centres are considered suitable for modern AI workloads.</p>

    <p><a href="${sources.hodi}" target="_blank" rel="noopener">Infrastructure estimates</a> put the cost of standard Tier III data-centre capacity in Africa at around $11 million per megawatt, with AI-ready high-density facilities costing considerably more. This is before buying GPUs, building cooling systems, securing reliable fibre, or training an operations team.</p>

    <p>In Nigeria, for example, a national grid that fluctuates around a few thousand megawatts must support more than 220 million people. It is possible to declare that sovereignty requires domestic AI, but declarations do not provide transformers, substations, backup power, or fibre backhaul.</p>

    <p>The physically honest position is neither “use foreign infrastructure forever” nor “build a sovereign compute stack next year.” It is:</p>

    <ol>
      <li>Use foreign infrastructure where doing so is the least harmful and least costly way to meet urgent needs.</li>
      <li>Do not surrender data, auditability, or exit rights merely because the need is urgent.</li>
      <li>Invest where local capacity produces durable strategic value, rather than where it produces impressive press releases.</li>
      <li>Measure sovereignty in working alternatives, not in flags on servers or speeches at conferences.</li>
    </ol>

    <h2 id="provenance">Question three: where did it come from?</h2>

    <p>Origin is not irrelevant. Provenance is a Bayesian prior. It tells us where to look for institutional incentives, misaligned objectives, and hidden assumptions.</p>

    <p>A tool funded by a military contractor deserves harder scrutiny than a tool funded by a university for a public-interest task. A model trained mainly on English internet text deserves harder testing in Igala or Tiv. A vendor that already controls a national registry deserves stronger portability and termination terms.</p>

    <p>But provenance is a reason to look harder, not a reason to stop looking.</p>

    <h3>M-Pesa</h3>

    <p>M-Pesa began with UK aid funding and development by Vodafone, working with Safaricom in Kenya. If Kenyan institutions had rejected it only because its seed capital came from Whitehall and its first engineers were in Britain, it would not have become the financial infrastructure it is today.</p>

    <p><a href="${sources.mpesa}" target="_blank" rel="noopener">Kenyan adoption and subsequent adaptation</a> turned a foreign-supported experiment into a national financial system. The origin of the project was historically relevant. It was not a sufficient description of its future value.</p>

    <h3>Modern machine learning</h3>

    <p>Modern AI is not a purely Western artifact. Foundational work has emerged across Toronto, Montreal, Kyiv, Zurich, Tokyo, Beijing, Bengaluru, Cairo, and Silicon Valley. African institutions and researchers, including Masakhane, Lelapa AI, Makerere University, and AIMS, contribute directly to multilingual NLP, remote sensing, and medical systems.</p>

    <p>Calling machine learning inherently colonial erases these contributions and makes no distinction between participating in a scientific tradition and submitting to a foreign institution.</p>

    <h3>AlphaFold</h3>

    <p>Google DeepMind's <a href="${sources.alphafold}" target="_blank" rel="noopener">AlphaFold database</a> made predicted structures for nearly every catalogued protein widely available. Researchers can use that infrastructure to study malaria, neglected tropical diseases, antibiotic resistance, and many other problems.</p>

    <p>An African laboratory using AlphaFold is not reproducing colonialism by using an open scientific resource. It is deciding that the resource is useful and applying it to a problem its researchers value.</p>

    <h2 id="steelman">The strongest counterargument</h2>

    <p>The strongest counterargument is that efficiency and “what works” are not neutral yardsticks.</p>

    <p>A donor-funded triage system has an objective. Someone chooses the metric. Someone decides which false positives are tolerable, whose labour is counted, and what result is enough to renew a grant. An algorithm optimized for “cost per beneficiary reached” may deprioritize remote, nomadic, disabled, or non-literate communities because reaching them is expensive per person.</p>

    <p>A clinical chatbot evaluated only on diagnostic accuracy in standardized textbooks may miss local idioms of distress and legitimate care pathways outside the textbook model. A flood forecast optimized for aggregate precision may still leave pockets of people outside the warning area. A cash-transfer system may become a political tool if registration data is controlled by an incumbent government.</p>

    <p>These are not hypothetical consequences. They follow from how institutional objectives are translated into software.</p>

    <p>There is also a historical argument underneath the technical one. Africa's shortage of domestic compute and model-development capacity is not a natural fact. It is shaped by resource extraction, unequal trade rules, structural adjustment, and long-standing patterns of external funding. The people receiving a system may therefore be the least able to set its objective, while those setting the objective are the most insulated from its harms.</p>

    <p>This argument is not asking us to smash a doctor's ampoule. It is asking: who owns the hospital, who sets the protocol, and who has the right to say no?</p>

    <h2 id="answer">My answer to the strongest objection</h2>

    <p>I agree with almost all of this diagnosis. Optimization objectives encode value judgments. Success has to be defined in contested rather than merely technical terms. Historical scarcity matters. Participation is not a decorative phase at the end of a technical project.</p>

    <p>But “decolonise AI” is not the conclusion of that argument. It is a slogan that compresses a set of institutional reforms into a question of identity and origin.</p>

    <p>Those reforms should have clearer names:</p>

    <ul>
      <li><strong>Participatory governance:</strong> affected communities help set objectives and evaluate trade-offs before deployment.</li>
      <li><strong>Local contestability:</strong> beneficiaries can appeal automated decisions and have decisions reversed by human authorities.</li>
      <li><strong>Independent audit:</strong> performance is measured across location, disability, gender, age, language, and wealth—not hidden inside a national average.</li>
      <li><strong>Benefit sharing:</strong> data contributors receive compensation and control as appropriate.</li>
      <li><strong>Worker authority:</strong> field staff can disable or override a system when it is visibly wrong.</li>
      <li><strong>Procurement accountability:</strong> contracts specify data ownership, audit rights, portability, termination, and breach response.</li>
    </ul>

    <p>These requirements can be written into documents and enforced. They can be tested. They can be funded. They can be made conditions of continued use.</p>

    <p>“Decolonise the mindset” cannot be written into an API specification. It is not falsifiable, and it does not tell an engineer whether a model is safe to deploy tomorrow.</p>

    <h2 id="cruxes">What would change my mind?</h2>

    <p>The thesis is not that provenance never matters. It is that provenance is a prior that should change the direction of scrutiny, not settle the outcome in advance.</p>

    <p>I would revise it if I found the following:</p>

    <ol>
      <li>A specific programme that achieved large, reproducible improvements in safety or agency mainly through decolonial governance rather than ordinary participatory design, audit, and institutional accountability.</li>
      <li>A case in which provenance was the only stable predictor of unsafe outcomes and in which categorical abstention was more effective than containment, testing, and redundancy.</li>
      <li>Evidence that a donor-dependent system remained safe and locally controllable over many years without a realistic exit plan or meaningful local technical capacity.</li>
    </ol>

    <p>A note on the third point: “capacity” should not mean that every African institution must train a frontier model. It could mean being able to understand the system, move the data, maintain the workflow, audit it, or stop using it.</p>

    <h2 id="conclusion">The narrow conclusion</h2>

    <p>Use imperfect tools if they improve outcomes. Test the tool where it will operate. Refuse to let origin count as proof of value or origin count as proof of harm. Preserve exit, data ownership, human override, and appeal. Put affected people in genuine decision-making roles. Publish the failure modes.</p>

    <p>The person smashing the doctor's ampoule is not offering a substitute. The relevant question is not whether a system's distant creators are morally pure. It is whether the system reaches the person in need without starving, excluding, imprisoning, or killing them, and whether those affected by it retain the ability to change or stop it.</p>

    <div class="sources">
      <h2>Sources</h2>
      <ol>
        <li><a href="${sources.ocha2025}" target="_blank" rel="noopener">UN OCHA, 2025 Global Humanitarian Overview</a></li>
        <li><a href="${sources.ocha2026}" target="_blank" rel="noopener">UN OCHA, Global Humanitarian Overview 2026</a></li>
        <li><a href="${sources.aidworkers}" target="_blank" rel="noopener">United Nations, aid worker security reporting</a></li>
        <li><a href="${sources.givereport}" target="_blank" rel="noopener">GiveDirectly, anticipatory flood response reporting</a></li>
        <li><a href="${sources.hla}" target="_blank" rel="noopener">Humanitarian Leadership Academy, humanitarian AI survey</a></li>
        <li><a href="${sources.masakhane}" target="_blank" rel="noopener">Masakhane</a></li>
        <li><a href="${sources.hodi}" target="_blank" rel="noopener">Hodi, Africa's AI infrastructure gap</a></li>
        <li><a href="${sources.mpesa}" target="_blank" rel="noopener">GSMA, M-Pesa and financial inclusion in Kenya</a></li>
        <li><a href="${sources.alphafold}" target="_blank" rel="noopener">Google DeepMind, AlphaFold</a></li>
        <li><a href="${sources.singer}" target="_blank" rel="noopener">Peter Singer, <em>The Life You Can Save</em></a></li>
      </ol>
    </div>
  `
};

function renderIndex() {
  document.querySelector(".nav-link[href='#/']").classList.add("active");
  document.querySelector(".nav-link[href='#/about']").classList.remove("active");
  document.getElementById("app").innerHTML = `
    <section class="index-page">
      <div class="index-kicker">Essays</div>
      <h1 class="index-title">On technology, institutions, and human consequences.</h1>
      <div class="essay-list">
        <a class="essay-row" href="#/essay/suppose-someone-killed-my-doctor">
          <div class="essay-row-meta">${essay.category} · ${essay.date} · ${essay.readTime}</div>
          <h2>${essay.title}</h2>
          <p>${essay.deck}</p>
          <span>Read essay →</span>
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
        <aside class="article-actions"><a class="back-link" href="#/">← All writings</a></aside>
        <div class="article-body">${essay.body}</div>
        <aside class="toc">
          <p class="toc-title">Contents</p>
          <a href="#method">Separate the claims</a>
          <a href="#fever">The room is on fire</a>
          <a href="#capability">What the machine does</a>
          <a href="#ibaji">The Ibaji case</a>
          <a href="#governance">The shadow use problem</a>
          <a href="#leverage">Who can switch it off</a>
          <a href="#compute">The physical limit</a>
          <a href="#provenance">Where it came from</a>
          <a href="#steelman">The strongest reply</a>
          <a href="#cruxes">What would change my mind</a>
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
