const sources = {
  ocha2025: "https://www.unocha.org/publications/report/world/2025-global-humanitarian-overview",
  ocha2026: "https://www.unocha.org/publications/report/world/global-humanitarian-overview-2026",
  aidworkers: "https://www.un.org/sustainabledevelopment/blog/2025/09/aid-workers-under-attack/",
  givereport: "https://www.givedirectly.org/2024-flood-response/",
  hla: "https://humanitarianleadershipacademy.org/resources/humanitarian-ai-survey/",
  masakhane: "https://www.masakhane.io/",
  hodi: "https://www.hodi.africa/post/the-africa-ai-infrastructure-gap",
  mpesa: "https://www.gsma.com/mobilefordevelopment/resources/accelerating-financial-inclusion-in-kenya-through-mobile-money/",
  alphafold: "https://deepmind.google/discover/blog/alphafold-2021-a-new-era-in-structural-biology/",
  singer: "https://global.oup.com/academic/product/the-life-you-can-save-9781501134058"
};

const essay = {
  title: "Suppose Someone Killed My Doctor",
  deck: "On humanitarian AI, the difference between useful tools and legitimate institutions, and why provenance should prompt scrutiny rather than settle the verdict.",
  category: "Technology",
  date: "December 18, 2026",
  readTime: "28 min read",
  body: `
    <blockquote class="epigraph">“There is a tide in the affairs of men, which, taken at the flood, leads on to fortune.”<br><span>— William Shakespeare, <em>Julius Caesar</em>, Act IV, Scene 3</span></blockquote>

    <p>Imagine you are lying on the floor of a district hospital. The generator has been rationing diesel since Tuesday, the fever has driven your pulse past 130, and the doctor who has finally reached you is holding a vial of antibiotic and a syringe. Before she can use them, another person steps between you, takes the medicine from her hand, and smashes it against the concrete wall.</p>

    <p>“Do not let her inject that,” the person says. “The patent is held in Basel. The clinical trials were paid for by a foundation in Seattle. The cold-chain logistics were designed by a consultancy in Geneva. Accepting this medicine reproduces colonial dependency.”</p>

    <p>The objection is not unintelligible. The medicine may have been developed through a system that gives its inventors and financiers more power than the people who need it. Its patent may make it unaffordable. Its supply chain may be fragile, and its distribution may depend on decisions made far from the clinic. Those facts matter. But they do not, by themselves, tell us whether this patient should receive the medicine now. We need to know whether it is medically appropriate, what happens if it is withheld, whether the patient can refuse, and what alternatives exist.</p>

    <p>That is why the person smashing the vial seems not merely mistaken but morally dangerous: they have treated a fact about the history of a tool as if it settled the question of what the tool does in this situation.</p>

    <p>Now change the subject from antibiotics to machine-learning systems used for humanitarian response, public-health triage, agricultural forecasting, translation, or cash-transfer targeting. We encounter a related argument: because the systems were developed with foreign money, on foreign infrastructure, and with data or assumptions that may not represent local people, their use is itself an extension of colonial power. We should therefore “decolonise AI.”</p>

    <p>There is a real argument inside that sentence. There may also be several different arguments, which is why I want to take it apart rather than simply accept or reject the slogan. My analogy with the medicine is meant to expose one particular mistake: refusing a tool solely because of its origin can harm the people the refusal is supposed to protect. It is not meant to show that AI is just like medicine. An antibiotic is a treatment with a comparatively legible physical effect; a prediction system is part of a larger social process, and it may alter who gets recognized, who receives help, and who can challenge a decision. Those differences make governance more important, not less.</p>

    <p>The question, then, is not “Should we use foreign AI?” as though there were one technology and one answer. We need to ask three questions whose answers can come apart:</p>

    <ol>
      <li><strong>What does this system do here?</strong> Does it improve a specific task, for which people, under which conditions, and with what kinds of error?</li>
      <li><strong>Who has power over it?</strong> Who owns or can export the data, change the objective, override a decision, switch providers, or stop the service?</li>
      <li><strong>What does its origin tell us?</strong> What risks should its funding, ownership, training data, and institutional history lead us to investigate?</li>
    </ol>

    <p>These questions are connected, but they are not interchangeable. A system can work well while concentrating too much power in a vendor. It can be locally owned and still make bad predictions. A tool's foreign origin can be evidence that deserves scrutiny without being proof that the tool is harmful. Once we keep those possibilities separate, we can ask more specific questions and be more demanding about the answers.</p>

    <h2 id="method">Three kinds of claims, three kinds of evidence</h2>

    <p>There are also three kinds of claims in this essay, and I want to make their different evidential status explicit. This is not a formality. Arguments about technology often slide from a measurable claim to a moral conclusion without marking the step between them.</p>

    <p><strong>Empirical claims</strong> concern things we can count or observe: humanitarian funding, data-centre capacity, prediction errors, the number of people receiving a transfer, or the frequency with which staff use AI. These claims need sources, definitions, and care about what the measurement actually captures. A figure about people reached does not tell us by itself who was missed, how much better off recipients became, or what would have happened without the programme.</p>

    <p><strong>Structural hypotheses</strong> explain why institutions tend to produce certain outcomes. For example, a donor may prefer a project whose success can be reported as “beneficiaries reached per dollar,” because that metric is easy to communicate and compare. A programme optimized around that measure may avoid costly, remote cases. This is a plausible mechanism, but plausibility is not proof that every donor-funded programme behaves this way. We should look for evidence in budgets, incentives, procurement rules, and observed exclusions.</p>

    <p><strong>Personal cruxes</strong> are observations that would make me change my mind. If I cannot say what evidence would cause me to revise a view, then “I am open-minded” is just a flattering description of my current certainty. I will state my cruxes near the end, after laying out the argument they are meant to test.</p>

    <p>Keeping these categories separate also prevents a common mistake in discussion. When someone points out that AI systems are trained on unequal data, that is a claim about a real technical and historical condition. It does not immediately imply that every use of every system should be rejected. To reach that conclusion, we still need to establish what the system does in the proposed setting, what realistic alternatives exist, and whether refusal improves or worsens the position of the people affected.</p>

    <h2 id="fever">The humanitarian counterfactual</h2>

    <p>It is easy to discuss technology as though the alternative to a flawed system were a well-funded, locally designed, fully accountable system. Often it is not. The alternative may be a spreadsheet assembled by hand, a warning delivered late, a paper process that loses names, or no service at all. Comparing an imperfect AI tool with an imaginary ideal is not a fair evaluation; neither is comparing it with the status quo while refusing to ask whether the status quo is already harming people.</p>

    <p>Peter Singer's shallow-pond thought experiment asks us to imagine a child drowning in a pond and an expensive pair of shoes we would ruin by wading in. The point is that a small personal cost can be outweighed by the prevention of a much larger harm. Humanitarian operations are not the same thought experiment, but the moral pressure is recognizable: urgent needs keep arriving while the resources available to meet them remain limited.</p>

    <p>The <a href="${sources.ocha2025}" target="_blank" rel="noopener">2025 Global Humanitarian Overview</a> reported roughly $12 billion in funding, a sharp fall from earlier years. In launching the <a href="${sources.ocha2026}" target="_blank" rel="noopener">2026 appeal</a>, the UN narrowed its target to 135 million people judged most vulnerable. That figure does not mean the others in need stopped needing help. It means institutions had to choose what they could realistically fund. Meanwhile, <a href="${sources.aidworkers}" target="_blank" rel="noopener">aid workers faced exceptionally high risks</a>, with more than 380 killed in a single year.</p>

    <p>These numbers do not prove that an AI system will save money or lives. They establish the setting in which the opportunity cost matters. If a coordinator spends several days translating forms, reconciling duplicate registries, or drawing a flood boundary from satellite images, that time is not free. It could have been spent checking on households, arranging supplies, or correcting a list that is about to determine who receives assistance. An automated tool that reliably reduces some of that workload may have substantial value, even if it is neither locally built nor perfect.</p>

    <p>But a large need does not make every proposed efficiency worthwhile. A faster process that excludes people without phones is not necessarily more efficient in the morally relevant sense; it may simply move the cost from an agency's spreadsheet onto households least able to bear it. And a model that makes many decisions cheaply can scale an error just as readily as it can scale a good decision.</p>

    <p>So the relevant comparison is not “technology versus compassion.” It is between realistic courses of action. What happens if we deploy the tool with safeguards? What happens if we do not deploy it? What happens if we direct the same resources toward staff, transport, or another system? Which people benefit under each option, which people bear the risks, and how confident are we in those estimates? Efficiency matters because resources are scarce; it does not tell us which outcomes to value or which people may be sacrificed to achieve them.</p>

    <h2 id="capability">Question one: what does the machine do?</h2>

    <p>Suppose a language model mistranslates an obstetric instruction into Tiv, or invents a legal entitlement when a displaced person asks what help they can receive. “Algorithmic colonialism” might express something important about whose language and knowledge were left out. But it is not yet a diagnosis of the particular failure, and without a diagnosis we cannot know which intervention would help.</p>

    <p>There are several possible mechanisms. The model may have seen very little reliable text in the language. Its tokenizer may divide the words inefficiently. The training data may contain inconsistent translations. The instruction may be ambiguous. The model may be generally unreliable at medical content, regardless of language. The organization may have deployed it without an interpreter or review step. These explanations imply different repairs: collect and validate data, change the model, improve the prompt, restrict the use, or redesign the workflow.</p>

    <p>For example, subword tokenizers often represent a word as a sequence of smaller units learned from common patterns in training data. If a language is poorly represented, its words may be split into more pieces than equivalent English words. That can use more context space and may make it harder for the model to preserve long-range relationships. But tokenization is not a complete explanation for poor performance, and it should not be invoked as a magic phrase. We would need to compare tokenization, training exposure, and task performance for the language and model in question.</p>

    <p>Likewise, a model can produce fluent text without knowing whether the text is true. If a clinical term barely appears in its training material, the model may generate a plausible-sounding phrase by leaning on patterns from a better represented language. That is especially dangerous because fluency can make a bad translation seem authoritative to someone who cannot independently check it. A translation system should therefore be tested by fluent speakers and qualified practitioners, not judged by whether its output sounds grammatical to an English-speaking evaluator.</p>

    <p>Benchmark design matters for the same reason. A model can score well on English tests and still fail at local clinical, agricultural, or legal questions. The benchmark may be measuring the wrong population, the wrong domain, or the wrong kind of success. If the task is a maternal-health instruction, the useful measure is not merely whether a back-translation resembles the source sentence. We need to know whether a speaker of the target language interprets the instruction correctly, whether the medical meaning survived, and what happens when the model is uncertain.</p>

    <p>Once we describe these failures as mechanisms rather than as a metaphysical property of the technology, some remedies become visible. Data collection should be consentful and compensated, because people should not be treated as a free resource simply because their language is underrepresented. Native speakers, local linguists, and relevant professionals should help decide which examples are accurate and safe to use. Evaluations should be built around realistic tasks and reviewed by people who understand the language and the stakes. The system should be limited to tasks where it performs adequately, and it should have a human fallback when it does not.</p>

    <p>Organizations such as <a href="${sources.masakhane}" target="_blank" rel="noopener">Masakhane</a> are important not because a community-built benchmark magically solves language exclusion, but because they help change who gets to define and measure the problem. A benchmark created by researchers who know the languages and local research environment can reveal failures that a distant, English-centric evaluation would never notice. That work also builds local expertise, so the people affected by the model are not merely supplying examples to someone else's project.</p>

    <p>In this sense, the choice is not between “engineering” and “politics.” Who is paid to create a dataset, who decides what counts as a correct translation, and who is authorized to approve a medical instruction are institutional and political questions. The point is that describing them precisely makes them more actionable. If “coloniality” means that a language community had no control over how its words were collected and used, then say that, specify the decision rights the community should have, and identify how we would know if those rights were honored.</p>

    <h2 id="ibaji">Ibaji: an intervention is a chain, not a model</h2>

    <p>Consider anticipatory cash assistance in Ibaji, a flood-prone local government area in Kogi State along the Niger River. Traditional disaster aid often arrives after the water has done its damage, because agencies first need to confirm what happened, identify affected households, secure funding, and deliver it. In the meantime, families may sell productive assets, reduce meals, or pull children from school. A forecast that is accurate enough to trigger assistance before the flood could let a household move belongings, buy food, or protect its livelihood before roads become impassable.</p>

    <p>GiveDirectly's <a href="${sources.givereport}" target="_blank" rel="noopener">report on its 2024 flood response</a> describes using forecasts and advance enrollment to make early cash transfers. The report says that $105 transfers reached more than 4,600 people across 53 communities before peak inundation. It also reports post-flood survey measures among recipients: average weekly income rose from ₦4,500 to ₦10,000, while the share of households reporting acute food shortages fell from 97 percent to 7 percent.</p>

    <p>Those are encouraging numbers, but an honest reading has to ask exactly what they establish. They describe reported outcomes among recipients. By themselves, they do not show how much of the change was caused by the transfer rather than other differences between households or changes over time. We would want to know how the survey was sampled, how many households answered, whether there was a comparison group, when the measurements were taken, and how income and food shortage were defined. We would also want to know about people who were eligible but did not receive money. These questions do not make the results useless; they distinguish a promising programme result from a causal estimate that can be carried confidently into another setting.</p>

    <p>There is another important distinction: this intervention is not “an AI model” in isolation. A forecast may estimate a flood, but the service that a household experiences includes the enrollment database, phone connectivity, identity checks, mobile-money infrastructure, local cash availability, staff decisions, and a way to appeal. A strong forecast cannot compensate for a payment that never arrives. Conversely, an imperfect forecast may still be worthwhile if early, relatively small transfers provide enough benefit to justify some false alarms.</p>

    <p>The programme reportedly pre-enrolled tens of thousands of people, then had to verify many registrants and locate people who could not be reached by phone. That is the sort of operational detail that tells us where the system's real boundary lies. A phone number is not the same thing as a reachable person. A successful digital payment depends on a charged handset, an active SIM, network availability, a functioning account, and an agent with enough cash. If any link fails, the transfer may exist in the system while the household has no usable aid.</p>

    <p>Name and identity checks create a related problem. A national ID or wallet may spell a person's name differently from a local registration record because of transliteration, inconsistent documents, or naming conventions that do not fit the form. A strict automated match treats the mismatch as proof that the person is not eligible; a human reviewer may recognize that it is an ordinary clerical discrepancy. Yet removing all verification can invite fraud or duplicate payments. The right design is not “automate every check” or “trust every entry,” but a fast, low-friction route for a person to contest and correct a mismatch before the assistance becomes useless.</p>

    <p>Forecasting itself involves a decision under uncertainty. If agencies wait for near certainty that a particular village will flood, the warning may arrive too late for people to act. If they trigger transfers at a lower probability, some households may receive cash despite not being flooded, while other households in unpredicted pockets may be missed. There is no threshold that eliminates this trade-off. The threshold should depend on the cost of a false alarm, the cost of a missed flood, the size and timing of the transfer, and whether early cash has value even when the forecasted event does not occur.</p>

    <p>This is why “accuracy” alone is an incomplete measure. Imagine two forecast systems that are both 90 percent accurate. One makes its errors mostly in wealthy, connected areas; the other disproportionately misses remote settlements. Their headline accuracy is the same, but their distribution of harm is not. The programme should publish not only the number of recipients, but also an independent account of people who were inside the affected area and did not receive aid, with results broken down by relevant characteristics when it can be done safely.</p>

    <p>The same reasoning leads to practical safeguards. Enrollment and disbursement should have an offline route, such as paper vouchers or a locally managed process, so losing a phone does not mean losing eligibility. Local committees should have authority to add people who are visibly vulnerable but absent from the registry, with that override recorded and audited rather than forbidden. Appeals should be available in local languages by voice as well as through written forms. And after the flood, evaluators should inspect the missed households, not just interview recipients.</p>

    <p>What does the phrase “decolonise AI” add to these repairs? On its own, very little. However, if the phrase is being used to demand that local people have control over enrollment rules, that they can challenge exclusions, or that data not be extracted without consent, those are real requirements. We should name those requirements directly. Doing so does not weaken the critique; it makes it possible to tell whether a programme has met it.</p>

    <h2 id="governance">The AI people use is not always the AI their organization approved</h2>

    <p>The same insistence on looking at the actual workflow applies to humanitarian staff. A <a href="${sources.hla}" target="_blank" rel="noopener">Humanitarian Leadership Academy survey of 4,268 respondents</a> reported that 75 percent used AI tools regularly, while fewer than one in ten worked in an organization where AI was widely integrated into formal workflows and governance; 3 percent considered themselves AI experts.</p>

    <p>These statistics do not tell us exactly what people entered into a chatbot, which tools they used, or how often sensitive information was exposed. They should not be stretched into a claim that three-quarters of all humanitarian workers are leaking beneficiary data. But the gap between widespread individual use and limited organizational governance does raise a straightforward risk: staff may adopt general-purpose tools before their institutions have decided what data can safely be shared, what tasks are appropriate, or who is responsible for checking outputs.</p>

    <p>A junior officer may use a public chatbot to translate a report because the task is urgent and the approved translation service is slow or unavailable. A field worker may paste notes into a tool because it is the only one they know. Telling these workers that AI is colonial does not provide them with a safer workflow. Nor should organizations treat the behavior as merely an individual failure if they have not provided alternatives, clear rules, or training.</p>

    <p>A useful response would begin by asking what information is sensitive, which providers retain prompts, who can see the outputs, and how errors are caught. It would offer tools with approved data protections, make safe defaults easy to follow, and train staff using realistic examples. It would also preserve a way to report mistakes without punishing workers for raising them. The point is not to normalize uploading sensitive data; it is to recognize that policy that ignores actual work tends to be bypassed by actual work.</p>

    <h2 id="leverage">Question two: who can switch it off?</h2>

    <p>The case for worrying about dependency is strongest when it is described in terms of control rather than origin. Suppose a health ministry runs disease surveillance through a proprietary service hosted abroad. The model might perform well today, and the current vendor might be responsible. Yet the ministry may still face a serious problem if access can be withdrawn during a diplomatic dispute, if prices rise after the ministry has built dependent workflows, or if the data cannot be exported in a usable format.</p>

    <p>These are not abstract concerns about national pride. A system that cannot be replaced can give its supplier leverage over future prices, contract terms, and permitted uses. A registry that cannot be moved can trap the institution and the people represented in it. A vendor's ability to change access rules may become a form of power even when no one intended to abuse it at the start.</p>

    <p>It is also important not to assume that a foreign company is the only possible source of such power. A state-owned database in the national capital can be used to reward supporters, exclude opposition districts, or surveil people the government considers threatening. A local data centre with no security staff, no reliable power, and no tested backups may be more fragile than a well-run foreign service. Domestic ownership can improve accountability, but only if institutions are accountable to the people whose data and welfare are at stake.</p>

    <p>This is why I find “the ability to leave” a more useful description of sovereignty than “the ability to do everything ourselves.” A country need not train a frontier model to have meaningful control over a public service. It does need the ability to export its data, choose another provider, understand the system's role, keep essential functions running during an outage, and end a contract without losing the institution's memory.</p>

    <p>For a critical public system, that means specifying data portability in the contract and testing the export before there is a crisis. It means using open formats and interfaces where possible, so an application can be moved without rebuilding every workflow. It means having a second supplier or a workable lower-capability fallback, and being honest about what functions will be lost during a transition. It also means deciding in advance how service continues if the network is unavailable for a week or if a vendor terminates an account.</p>

    <p>Open-weight models can be part of that redundancy, but the phrase “open weights” should not be treated as a synonym for “sovereign.” Running a model locally still requires hardware, electricity, security, maintenance, skilled staff, and a licensing arrangement that permits the intended use. A model that can technically be downloaded but cannot be operated reliably is not a practical exit option. Likewise, a vendor abstraction layer only helps if the alternative systems can perform the task well enough and the application does not depend on provider-specific behavior.</p>

    <p>Local technical capacity should therefore mean practical power, not a ceremonial workshop or a vague claim of ownership. Can local engineers inspect the logs? Can a ministry's staff identify when outputs change after a model update? Can they restore a backup, move records, and make a procurement decision without relying entirely on the vendor's account of its own system? Does the contract pay for this transfer of knowledge, or does it simply promise “capacity-building” while keeping the expertise elsewhere?</p>

    <p>These questions are less dramatic than a call for technological independence, but they describe independence in a form that can be implemented. They also admit degrees. A ministry may not be able to replace a large model this year, but it can keep its data exportable, make the workflow portable, and preserve human procedures that do not require the model. That is a real improvement in bargaining power.</p>

    <h2 id="compute">Autonomy has a physical budget</h2>

    <p>Local alternatives ultimately depend on physical infrastructure. A data centre needs reliable electricity, cooling, transformers, network connectivity, hardware, trained operators, and capital for replacement when equipment fails. These conditions are easy to omit when “sovereignty” is discussed as if it were mainly a matter of declaring who should own the server.</p>

    <p>Africa is home to roughly 18 percent of the world's population while holding a much smaller share of global data-centre capacity. Existing capacity is concentrated in a limited number of countries, especially South Africa. Estimates from <a href="${sources.hodi}" target="_blank" rel="noopener">Hodi's discussion of the African infrastructure gap</a> put standard Tier III data-centre construction at around $11 million per megawatt, with AI-ready high-density facilities costing more. Such figures should be checked against their definitions and date, but the basic constraints do not depend on a single estimate: a GPU cluster is not useful if the power, cooling, network, and maintenance around it are unreliable.</p>

    <p>Nigeria makes the point particularly plainly. A national grid that produces only a few thousand megawatts for a population of more than 220 million leaves businesses and public institutions relying heavily on generators and other expensive backup. Asking a humanitarian agency to reject every foreign cloud service before those constraints are addressed could amount to asking it to stop operating a useful tool without a viable replacement.</p>

    <p>That conclusion should not be used to excuse permanent dependence. A reasonable strategy can have two time horizons. In the short term, institutions may use foreign infrastructure when it is the safest workable option, while limiting sensitive data exposure and retaining contractual exit rights. Over the longer term, governments and regional institutions can invest in power, connectivity, local data facilities, and the people needed to run them. The long-term investment should be judged by whether it creates actual alternatives, rather than by the size of a pledge or the number of announcements.</p>

    <p>Nor does “local compute” automatically mean that every service should be hosted inside the country. Regional infrastructure may be more efficient and resilient than duplicating expensive facilities in every jurisdiction. The relevant goals are availability, contestability, privacy, continuity, and the ability of local institutions to shape how the infrastructure is used. Geography matters, but it is one part of control, not a substitute for it.</p>

    <h2 id="provenance">Question three: what does origin tell us?</h2>

    <p>Origin is neither irrelevant nor decisive. It is evidence, and the weight of that evidence depends on what exactly we know about the origin and how it connects to the proposed use.</p>

    <p>If a model was trained mainly on English-language text, that fact raises a reason to test its performance in Igala or Tiv. If a vendor has a financial interest in increasing surveillance, that raises a reason to inspect its data practices and contractual incentives. If a project is funded by an institution with a record of imposing conditions on public policy, its governance deserves attention. In Bayesian language, provenance changes our prior beliefs about where problems may be found.</p>

    <p>But a prior is not a verdict. It should guide the search for evidence, and then be updated by the evidence. If we discover that a particular model performs accurately and safely on a specific local task, that should matter. If we discover that the data cannot be deleted, the contract prohibits an independent audit, or people cannot contest a decision, those facts should matter more than a reassuring description of the system's origin.</p>

    <p>There are cases where origin itself is directly relevant, not merely a clue. If a community's data was collected without consent, the history of collection is part of the present rights violation. If a government or vendor has legal authority to compel access to a dataset, jurisdiction can determine who is able to use it. If the funder has a contractual right to set the intervention's objective, its identity is part of the institution's control structure. In such cases, provenance is not a genetic fallacy because it is connected to a present mechanism of harm.</p>

    <p>The genetic fallacy is the narrower mistake of accepting or rejecting a claim solely because of where it came from, instead of considering whether it is true or useful. Saying “this model was developed in the United States, therefore it is harmful” commits that error if no further argument connects its origin to a relevant risk. Saying “this dataset was collected without consent, so the current use violates the participants' rights” does not. The first treats origin as a substitute for evidence; the second identifies a causal and moral relationship between past conduct and present use.</p>

    <h3>M-Pesa is an example, not a proof</h3>

    <p>M-Pesa is often cited as a financial-inclusion success story. It began with UK aid funding and was developed by Vodafone in partnership with Safaricom in Kenya. Kenyan users, regulators, businesses, and engineers then shaped the service and the surrounding ecosystem. Accounts of its development, including the <a href="${sources.mpesa}" target="_blank" rel="noopener">GSMA's discussion of mobile money in Kenya</a>, illustrate that foreign funding and corporate origin do not prevent a technology from being adapted into something locally valuable.</p>

    <p>But this example does not prove that foreign-built technologies are generally good, or that M-Pesa has no distributional downsides. It shows something narrower: provenance alone would have been a poor reason to reject the experiment in advance. The right question is what the institution became, who benefited, what market power it acquired, and what Kenyan people and institutions could do when they disagreed with its terms.</p>

    <h3>Scientific tools can cross borders without erasing agency</h3>

    <p>Modern machine learning has never been the intellectual property of a single civilization. Its history includes researchers and institutions across North America, Europe, Asia, and elsewhere, while African research groups contribute to areas such as multilingual language technology, remote sensing, and health applications. Organizations such as Masakhane, Lelapa AI, Makerere University, and the African Institute for Mathematical Sciences are not simply recipients of a foreign technology; they are producers of research and technical knowledge.</p>

    <p>That does not make power asymmetries disappear. A scientist may contribute to a field while lacking access to the compute, grants, journals, or procurement authority needed to shape its direction. But treating all machine learning as an alien artifact makes that agency harder to see. It turns participation into contamination, which is not the same as arguing for a fairer distribution of authorship and control.</p>

    <p>AlphaFold offers a more concrete instance of useful scientific infrastructure. Google DeepMind made predicted protein structures broadly accessible through an <a href="${sources.alphafold}" target="_blank" rel="noopener">open database</a>. A laboratory in Africa can use those predictions as a starting point for research on malaria or other diseases without thereby giving up its own research agenda. The resource does not perform the whole scientific task, and predicted structures are not equivalent to experimental confirmation. Still, its origin does not negate the value a local researcher may get from it.</p>

    <h2 id="steelman">The strongest version of the objection</h2>

    <p>The most serious challenge to my argument is not “foreign things are bad.” It is that the standards I have been using—efficiency, accuracy, and measurable outcomes—are themselves selected by someone, and that the selection often reflects unequal power.</p>

    <p>Imagine a donor asks an agency to maximize the number of beneficiaries reached per dollar. That sounds like a neutral efficiency measure, but it rewards reaching people cheaply. A remote settlement may require a long journey, translation, and staff time, while a larger town may be served by one digital transfer. If the programme reports only the aggregate cost per recipient, the remote settlement looks inefficient, and the people living there may disappear from the next budget.</p>

    <p>Or imagine a medical chatbot evaluated on whether it matches textbook diagnoses. The benchmark may never ask whether a patient uses local words for pain, whether a symptom is described through a culturally specific idiom, or whether the recommended next step is feasible in a clinic with no electricity. The system can pass its evaluation and still fail in practice. The problem is not simply bad data; it is that the evaluation defined success too narrowly.</p>

    <p>There is a further power difference: the donor may choose the objective, the vendor may choose the model, the consultant may write the evaluation, and the affected community may be invited only after the important decisions have already been made. Even if each individual decision is defensible, the overall arrangement leaves the people subject to the system with little power to challenge it. Consultation without the ability to change the plan can be a way of collecting local approval rather than sharing authority.</p>

    <p>The historical explanation matters here. Today's gaps in compute and institutional capital did not appear randomly. They are connected to colonial extraction, unequal trade, debt, policy conditions, and patterns of development funding. If institutions in one region lack the resources to define their own systems, while institutions elsewhere profit from data and sell the resulting services back to them, it is reasonable to ask who captures the value and who gets to decide what the technology is for.</p>

    <p>This is a formidable objection because it reveals a weakness in any argument that says only “let us measure what works.” A metric is not an impartial judge if powerful actors selected the metric and can ignore what it leaves out. Nor is a deployment legitimate merely because its average outcome is positive. People may have rights to privacy, refusal, explanation, or appeal that are not reducible to a cost-benefit calculation.</p>

    <p>The strongest version of the decolonial argument is therefore not a demand to smash the doctor's vial. It is a demand to ask who owns the hospital, who sets the clinical protocol, who is accountable when the treatment harms someone, and whether the patient has a meaningful way to refuse. That argument is right to insist that the patient is not merely a beneficiary whose welfare can be optimized by someone else.</p>

    <h2 id="answer">Why I still resist the umbrella slogan</h2>

    <p>I agree with nearly all of those premises. Objectives encode values; local participation cannot be reduced to a focus group; and the people who bear a system's errors should have more than a ceremonial voice in its design. The disagreement is about whether “decolonise AI” is a sufficiently useful conclusion.</p>

    <p>My worry is not that the word is always meaningless. It can identify a historical pattern and help people see that a seemingly technical decision sits inside a structure of power. My worry is that it is often used as though identifying that structure were itself a remedy. Once a project has been called colonial, the word can function like an answer even when no one has said which rights were violated, who made which decision, or what change would prevent the harm.</p>

    <p>There is also a risk of selective moral attention. If we scrutinize the nationality of a cloud provider but do not ask whether local officials can use the same database to punish political opponents, then we have mistaken the location of power for the existence of power. If we criticize foreign consultants but ignore incentives inside domestic ministries, we are not applying an analysis of power; we are applying a map of presumed virtue.</p>

    <p>A stronger programme of reform would make the slogan operational. Communities affected by a system should help determine the objective before deployment, and the organization should document what trade-offs were chosen. People who are excluded should have a route to appeal that can actually reverse a decision. Independent auditors should examine errors across language, geography, disability, gender, age, and income, while protecting the people whose data they use. Data contributors should have meaningful rights, compensation where appropriate, and clarity about future use. Field workers should be allowed to override a system when the facts on the ground contradict it. Procurement contracts should include data ownership, audit rights, export formats, incident response, termination, and continuity plans.</p>

    <p>Those practices do not exhaust the meaning of decolonisation. Nor can a procurement checklist repair every historical injustice. But when the issue is whether a specific AI deployment should proceed, these practices give the critique observable consequences. They allow us to ask whether authority actually shifted, whether the system became more contestable, and whether local people gained options rather than simply being described as empowered.</p>

    <p>There is a subtle philosophical point here. Participation is not valuable only because it improves model accuracy. It can be valuable because people have a right to take part in decisions that govern them, even when their participation does not make the system more efficient. If we defend participation only as a way to produce better predictions, we risk withdrawing it when it becomes inconvenient. The argument for agency is partly instrumental and partly a matter of respect.</p>

    <p>At the same time, respect for agency does not require abandoning people to a preventable harm while waiting for a perfectly just institution to appear. It asks us to provide useful help in ways that preserve voice and remedy, to the extent possible, and to keep working on the unequal institutions around that help. Immediate assistance and long-run political reform are not mutually exclusive obligations.</p>

    <h2 id="cruxes">What would change my mind?</h2>

    <p>My thesis is not that foreign provenance is unimportant, or that good average outcomes justify any method. It is that origin should usually alter the questions we ask and the safeguards we demand, rather than determine the answer before we inspect the system.</p>

    <p>I would revise that position if evidence showed that programmes explicitly organized around decolonial governance produced substantially better safety, agency, or access than otherwise comparable programmes using participatory design, independent audit, and enforceable rights. That would suggest the language is doing useful work that my more operational vocabulary misses.</p>

    <p>I would also revise my view if a specific form of provenance—such as a funder's control over the data or a vendor's legal authority to repurpose it—reliably predicted harms that ordinary performance testing and contracts could not catch. In that case, refusing a system on the basis of its origin might be a justified precaution, not a genetic fallacy, because the origin itself would identify an ongoing mechanism of control.</p>

    <p>Finally, I would revise my emphasis on exit if evidence showed that institutions can remain genuinely accountable and resilient without the ability to move their data, switch providers, or operate a fallback. I currently find that unlikely for a system on which essential services depend, but it is a claim about institutional design, not a law of nature.</p>

    <p>These cruxes are deliberately not “I would change my mind if the evidence changed.” They specify what kind of evidence would matter: comparative outcomes, identifiable mechanisms, and observed institutional resilience. They also leave room for the possibility that a slogan has political value even when it is a poor engineering specification.</p>

    <h2 id="conclusion">The conclusion is narrower than the slogan</h2>

    <p>When a system is proposed, begin with the task and the people who will live with its errors. Measure performance where the system will actually be used, rather than assuming an English benchmark or a global average tells the whole story. Compare it with realistic alternatives, including the existing process, and count the costs borne by people who are excluded. Give local institutions and affected communities power to challenge the objective, not merely comment on it after the contract is signed.</p>

    <p>Then ask who controls the data, the infrastructure, and the ability to stop. Make exports, fallback procedures, human overrides, appeals, and termination rights part of the design before a crisis makes them impossible to negotiate. Finally, treat provenance as evidence: follow it to the actual funding terms, legal authority, data practices, ownership, and incentives. If those facts reveal a mechanism of harm, address that mechanism directly. If they do not, do not let the passport of a tool stand in for an evaluation of what it does.</p>

    <p>This is less dramatic than declaring a technology emancipatory or colonial. It is also more demanding. It asks engineers to test a system, funders to expose their incentives, agencies to publish their exclusions, vendors to permit exit, and local institutions to build the capacity to disagree. No single model can solve those institutional problems, but rejecting a model does not solve them either.</p>

    <p>The person who smashes the doctor's vial has not supplied a safer medicine or changed who owns the hospital. They have only removed one possible treatment from the patient. A better response is to ask whether the medicine is appropriate, ensure the patient can understand and refuse it, make its price and supply accountable, and build a health system that does not depend on one distant supplier. With AI, the corresponding task is not blind adoption or blanket abstention. It is to use tools when the evidence supports them while making sure that the people affected retain the power to inspect, contest, replace, and stop them.</p>

    <div class="sources">
      <h2>Sources and further reading</h2>
      <ol>
        <li><a href="${sources.ocha2025}" target="_blank" rel="noopener">UN OCHA, 2025 Global Humanitarian Overview</a></li>
        <li><a href="${sources.ocha2026}" target="_blank" rel="noopener">UN OCHA, Global Humanitarian Overview 2026</a></li>
        <li><a href="${sources.aidworkers}" target="_blank" rel="noopener">United Nations, reporting on aid worker security</a></li>
        <li><a href="${sources.givereport}" target="_blank" rel="noopener">GiveDirectly, anticipatory flood response reporting</a></li>
        <li><a href="${sources.hla}" target="_blank" rel="noopener">Humanitarian Leadership Academy, humanitarian AI survey</a></li>
        <li><a href="${sources.masakhane}" target="_blank" rel="noopener">Masakhane, community-led African NLP</a></li>
        <li><a href="${sources.hodi}" target="_blank" rel="noopener">Hodi, analysis of Africa's AI infrastructure gap</a></li>
        <li><a href="${sources.mpesa}" target="_blank" rel="noopener">GSMA, M-Pesa and financial inclusion in Kenya</a></li>
        <li><a href="${sources.alphafold}" target="_blank" rel="noopener">Google DeepMind, AlphaFold and protein structure prediction</a></li>
        <li><a href="${sources.singer}" target="_blank" rel="noopener">Peter Singer, <em>The Life You Can Save</em></a></li>
      </ol>
    </div>
  `
};

function renderIndex() {
  document.title = "My Contemplations";
  document.querySelector(".nav-link[href='#/']").classList.add("active");
  document.querySelector(".nav-link[href='#/about']").classList.remove("active");
  document.getElementById("app").innerHTML = `
    <section class="index-page">
      <div class="index-kicker">Essays</div>
      <h1 class="index-title">On technology, institutions, and human consequences.</h1>
      <div class="essay-list">
        <a class="essay-row" href="#/essay/almsware-why-i-defend-the-foreign-bridge">
          <div class="essay-row-meta">${window.almswareEssay.category} · ${window.almswareEssay.date} · ${window.almswareEssay.readTime}</div>
          <h2>${window.almswareEssay.title}</h2>
          <p>${window.almswareEssay.deck}</p>
          <span>Read essay →</span>
        </a>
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
  const isAlmsware = location.hash === "#/essay/almsware-why-i-defend-the-foreign-bridge";
  const activeEssay = isAlmsware ? window.almswareEssay : essay;
  document.title = activeEssay.title;
  const contents = isAlmsware ? `
          <a href="#almsware">Almsware</a>
          <a href="#map">The map and territory</a>
          <a href="#givewell">The GiveWell standard</a>
          <a href="#identity">My own path</a>
          <a href="#eden">Eden, grace, and agency</a>
          <a href="#safety">AI safety</a>
          <a href="#africa">African work underway</a>
          <a href="#almsware-philosopher">The philosophical test</a>
          <a href="#safety-room">Entering the safety room</a>
          <a href="#sovereignty">Sovereignty and exit</a>
          <a href="#objection">The strongest objection</a>
          <a href="#money">Follow the money</a>
          <a href="#build">What to build next</a>
          <a href="#closing">Cross the bridge</a>
  ` : `
          <a href="#method">The claim types</a>
          <a href="#fever">The humanitarian counterfactual</a>
          <a href="#capability">What the machine does</a>
          <a href="#ibaji">The Ibaji case</a>
          <a href="#governance">Actual staff use</a>
          <a href="#leverage">Who can switch it off</a>
          <a href="#compute">Physical autonomy</a>
          <a href="#provenance">What origin tells us</a>
          <a href="#steelman">The strongest objection</a>
          <a href="#cruxes">What would change my mind?</a>
  `;
  document.getElementById("app").innerHTML = `
    <article class="article-shell">
      <header class="article-header">
        <div class="article-category">${activeEssay.category}</div>
        <h1 class="article-title">${activeEssay.title}</h1>
        <p class="article-deck">${activeEssay.deck}</p>
        <div class="article-byline">
          <span>${activeEssay.date}</span>
          <span>·</span>
          <span>${activeEssay.readTime}</span>
        </div>
      </header>
      <div class="article-layout">
        <aside class="article-actions"><a class="back-link" href="#/">← All writings</a></aside>
        <div class="article-body">${activeEssay.body}</div>
        <aside class="toc">
          <p class="toc-title">Contents</p>
          ${contents}
        </aside>
      </div>
    </article>
  `;
  window.scrollTo(0, 0);
}

function renderAbout() {
  document.title = "My Contemplations";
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
