import { useState, useCallback, useMemo, useRef, useEffect } from "react";

// ─── DATA ──────────────────────────────────────────────────────────────
const nodes = [
  { id:"N01", name:"AI Capability Frontier", type:"Technology", seci:"C", seci2:"E", form:"Explicit", ba:"Cyber", rationale:"The accelerating codification of cognitive tasks into machine-executable routines. A Combination engine that merges, reconfigures, and synthesizes existing explicit knowledge at unprecedented scale.", x:50, y:18 },
  { id:"N02", name:"Agentic Coding Tools", type:"Technology", seci:"E", seci2:"C", form:"Explicit", ba:"Cyber", rationale:"Claude Code, Codex, and similar tools externalize developer tacit problem-solving into replicable code artefacts, compressing the E→C transition from months to days.", x:30, y:10 },
  { id:"N03", name:"White-Collar Workforce", type:"Actor", seci:"S", seci2:"I", form:"Tacit", ba:"Originating", rationale:"Primary repository of tacit professional knowledge — routines, judgement, relational capital. Socialization among colleagues sustains communities of practice.", x:18, y:30 },
  { id:"N04", name:"Blue-Collar / Gig Workforce", type:"Actor", seci:"I", seci2:"S", form:"Tacit", ba:"Exercising", rationale:"Workers whose knowledge is predominantly embodied and procedural. Their Ba is Exercising — learning by doing.", x:8, y:55 },
  { id:"N05", name:"Corporate Boards & Management", type:"Actor", seci:"E", seci2:"C", form:"Hybrid", ba:"Interacting", rationale:"Decision-makers who externalize strategic intent into restructuring plans and AI adoption roadmaps. Interacting Ba where tacit judgement meets explicit business cases.", x:40, y:32 },
  { id:"N06", name:"AI Lab Innovators", type:"Actor", seci:"S", seci2:"E", form:"Tacit", ba:"Originating", rationale:"Frontier researchers whose Socialization (shared lab culture, tacit research intuition) drives breakthroughs then Externalized as models, papers, and APIs.", x:68, y:8 },
  { id:"N07", name:"Consumer AI Agents", type:"Technology", seci:"C", seci2:null, form:"Explicit", ba:"Cyber", rationale:"Autonomous agents that Combine price data, user preferences, and market signals. Operate entirely in Cyber Ba — no physical or relational context required.", x:72, y:30 },
  { id:"N08", name:"Enterprise SaaS Platforms", type:"Technology", seci:"C", seci2:"I", form:"Explicit", ba:"Cyber", rationale:"Systems of record codifying organisational workflows. Value rested on users Internalizing codified processes into daily routines — a linkage now breaking.", x:28, y:48 },
  { id:"N09", name:"Tacit Professional Knowledge", type:"Knowledge Asset", seci:"S", seci2:null, form:"Tacit", ba:"Originating", rationale:"Accumulated judgement, heuristics, relational skills, and contextual reasoning of experienced professionals. Destroyed when workforce is thinned.", x:10, y:18 },
  { id:"N10", name:"Codified Organisational Routines", type:"Knowledge Asset", seci:"E", seci2:"C", form:"Explicit", ba:"Cyber", rationale:"SOPs, playbooks, workflow automations. AI accelerates their Externalization from human practice into machine-executable code, risking brittle codification.", x:42, y:12 },
  { id:"N11", name:"AI Training Data & Models", type:"Knowledge Asset", seci:"C", seci2:null, form:"Explicit", ba:"Cyber", rationale:"Accumulated explicit knowledge substrate upon which AI agents operate. Purely Combination — synthesising patterns from vast corpora.", x:60, y:14 },
  { id:"N12", name:"Relational / Client Knowledge", type:"Knowledge Asset", seci:"S", seci2:null, form:"Tacit", ba:"Originating", rationale:"Trust-based, context-dependent knowledge built through face-to-face interaction. Eroded systematically by agent disintermediation.", x:82, y:45 },
  { id:"N13", name:"Firm AI Adoption Process", type:"Knowledge Process", seci:"E", seci2:"I", form:"Hybrid", ba:"Interacting", rationale:"Translating strategic intent into operational AI deployment. Requires Externalization (which tasks to automate) and Internalization (workers adapting to AI-augmented roles).", x:35, y:22 },
  { id:"N14", name:"Workforce Displacement / Layoffs", type:"Process", seci:null, seci2:null, form:null, ba:"None", rationale:"Structural process that destroys Ba by removing human participants who sustain Socialization and Internalization. Not itself a knowledge process, but profoundly shapes knowledge dynamics.", x:22, y:42 },
  { id:"N15", name:"Wage Compression & Downshifting", type:"Outcome", seci:null, seci2:null, form:null, ba:"None", rationale:"Displaced high-skill workers flood lower-skill labour markets, compressing wages economy-wide. Indirectly destroys Exercising Ba by overcrowding and deskilling.", x:12, y:60 },
  { id:"N16", name:"Consumer Spending Decline", type:"Market", seci:null, seci2:null, form:null, ba:"None", rationale:"Aggregate demand contraction. Not a knowledge construct per se, but triggers the incentive cascade that accelerates knowledge destruction.", x:30, y:62 },
  { id:"N17", name:"Corporate Margin Pressure", type:"Incentive", seci:null, seci2:null, form:null, ba:"None", rationale:"Declining revenue creates the incentive to substitute labour (tacit knowledge) with AI (explicit codification). Drives E→C acceleration at firm level.", x:44, y:45 },
  { id:"N18", name:"SaaS Revenue Erosion", type:"Outcome", seci:"C", seci2:null, form:"Explicit", ba:"Cyber", rationale:"Seat-based licensing collapses when headcount falls. The explicit knowledge in SaaS platforms loses its user base for Internalization.", x:20, y:52 },
  { id:"N19", name:"Private Credit / PE Software Debt", type:"Market", seci:null, seci2:null, form:null, ba:"None", rationale:"Financial instruments whose valuation models assumed perpetual ARR. The Combination 'knowledge' in these models proved brittle under structural change.", x:38, y:68 },
  { id:"N20", name:"Intermediation Layer", type:"Actor", seci:"S", seci2:"C", form:"Hybrid", ba:"Interacting", rationale:"Businesses monetising friction (travel agents, brokers, DoorDash). Knowledge partly tacit (relationships, nudges) and partly codified (platform algorithms).", x:78, y:38 },
  { id:"N21", name:"Habitual Consumer Behaviour", type:"Knowledge Asset", seci:"I", seci2:null, form:"Tacit", ba:"Exercising", rationale:"Internalised routines — loyalty to apps, tolerance of fees, brand familiarity. Exercising Ba outcomes: knowledge embodied in habitual action. AI agents bypass this entirely.", x:85, y:28 },
  { id:"N22", name:"Payment Networks (Visa/MA)", type:"Institution", seci:"C", seci2:null, form:"Explicit", ba:"Cyber", rationale:"Combination systems routing transactions. Moat was infrastructural lock-in, now challenged by agent-routed stablecoin payments.", x:88, y:52 },
  { id:"N23", name:"Mortgage Market / Housing", type:"Market", seci:null, seci2:null, form:null, ba:"None", rationale:"$13T market underwritten on assumptions about stable white-collar income. Major systemic amplifier when income assumptions are structurally impaired.", x:50, y:78 },
  { id:"N24", name:"Insurance / Alt Asset Managers", type:"Institution", seci:"C", seci2:null, form:"Explicit", ba:"Cyber", rationale:"Apollo-Athene type structures: Combination of annuity liabilities with private credit assets. 'Permanent capital' narrative proved a fragile codified artefact.", x:52, y:68 },
  { id:"N25", name:"Government / Policy Institutions", type:"Institution", seci:"E", seci2:"S", form:"Hybrid", ba:"Interacting", rationale:"Policymakers must Externalize understanding of a novel crisis into legislative proposals. Their Socialization (bipartisan dialogue) is collapsing under polarisation.", x:62, y:82 },
  { id:"N26", name:"Federal Tax Revenue", type:"Institution", seci:null, seci2:null, form:null, ba:"None", rationale:"Revenue base built on taxing human labour. Structural decline as labour share of GDP falls from 56% to 46%. Constrains institutional capacity to intervene.", x:48, y:88 },
  { id:"N27", name:"Ghost GDP / Productivity Paradox", type:"Outcome", seci:"C", seci2:null, form:"Explicit", ba:"Cyber", rationale:"Output in national accounts that never circulates through the human economy. Combination-only outcome with no Internalization pathway back to households.", x:58, y:42 },
  { id:"N28", name:"India IT Services Sector", type:"Actor", seci:"I", seci2:"E", form:"Hybrid", ba:"Exercising", rationale:"India's IT outsourcing was an Internalization engine: developers absorbed Western codified processes and executed at lower cost. AI collapses this arbitrage.", x:90, y:68 },
  { id:"N29", name:"Social Unrest / Occupy SV", type:"Outcome", seci:"S", seci2:null, form:"Tacit", ba:"Originating", rationale:"Collective tacit frustration Socialised into political movement. A dark Originating Ba: shared displacement experience creating new (destructive) shared meaning.", x:72, y:88 },
  { id:"N30", name:"Autonomous Vehicles / Robotics", type:"Technology", seci:"I", seci2:"C", form:"Hybrid", ba:"Exercising", rationale:"Physical-world AI that Internalises navigational and operational knowledge. Threatens the Exercising Ba of gig workers who absorbed the first displacement wave.", x:5, y:72 },
];

const edges = [
  // Block A: AI Capability and Firm Adoption
  { id:"E01", from:"N01", to:"N02", mech:"advances produce more capable coding tools", pol:"+", lag:"Short", seciImpl:"Accelerates Externalization: tacit developer skill captured in ever-more-capable agentic tools", evidence:"\"Agentic coding tools took a step function jump in capability\"", block:"A" },
  { id:"E02", from:"N02", to:"N13", mech:"capable tools trigger firm AI adoption decisions", pol:"+", lag:"Short", seciImpl:"Creates Interacting Ba: CIOs and procurement teams externalize cost-benefit analyses of build vs. buy", evidence:"\"The CIO reviewing a $500k annual renewal started asking 'what if we just built this ourselves?'\"", block:"A" },
  { id:"E03", from:"N13", to:"N14", mech:"AI adoption decisions lead to headcount reductions", pol:"+", lag:"Short–Med", seciImpl:"Destroys Originating Ba: layoffs remove people who carry tacit knowledge and sustain Socialization", evidence:"\"Margins expanded, earnings beat, stocks rallied\" via layoffs", block:"A" },
  { id:"E04", from:"N14", to:"N09", mech:"layoffs destroy tacit professional knowledge stocks", pol:"–", lag:"Medium", seciImpl:"Collapses Socialization: fewer practitioners means fewer opportunities for tacit-to-tacit transfer", evidence:"\"Displaced coders cannot simply move to 'AI management' because AI is already capable of that\"", block:"A" },
  { id:"E05", from:"N14", to:"N15", mech:"displaced workers downshift to lower-paying roles", pol:"+", lag:"Medium", seciImpl:"Erodes Exercising Ba in receiving sectors through overcrowding", evidence:"\"She started driving for Uber. Her earnings dropped to $45,000\"", block:"A" },
  { id:"E06", from:"N05", to:"N13", mech:"boards mandate AI adoption under margin pressure", pol:"+", lag:"Short", seciImpl:"Interacting Ba becomes coercive: Externalization driven by survival, not exploration", evidence:"\"Cut headcount, redeploy the savings into AI tools\"", block:"A" },
  { id:"E07", from:"N17", to:"N05", mech:"margin pressure forces management to act", pol:"+", lag:"Short", seciImpl:"Creates urgency (fluctuation/creative chaos), but without redundancy produces brittle responses", evidence:"\"With stocks down 40–60% and boards demanding answers\"", block:"A" },
  { id:"E08", from:"N13", to:"N10", mech:"AI adoption codifies organisational routines", pol:"+", lag:"Short", seciImpl:"Accelerates E→C: tacit workflows become explicit machine-executable processes, risking over-codification", evidence:"\"AI agents handled customer service autonomously…resolved issues without generating a ticket\"", block:"A" },
  { id:"E09", from:"N10", to:"N01", mech:"codified routines become training data for improved AI", pol:"+", lag:"Medium", seciImpl:"Pure Combination feedback: explicit knowledge feeds back into the AI capability frontier", evidence:"AI \"got better and cheaper\" as more routines were codified", block:"A" },
  { id:"E10", from:"N09", to:"N10", mech:"tacit knowledge is raw material for codification", pol:"+", lag:"Long", seciImpl:"Externalization depends on having tacit knowledge to articulate. As N09 depletes, quality of N10 degrades", evidence:"The spiral depends on extracting human knowledge before eliminating the humans who hold it", block:"A" },
  { id:"E11", from:"N14", to:"N08", mech:"headcount cuts reduce SaaS seat licences", pol:"–", lag:"Short", seciImpl:"Breaks Internalization: fewer users means fewer people embedding codified platform knowledge into practice", evidence:"\"When Fortune 500 clients cut 15% of their workforce, they cancelled 15% of their licences\"", block:"A" },
  { id:"E12", from:"N06", to:"N01", mech:"lab researchers push the capability frontier", pol:"+", lag:"Short–Med", seciImpl:"Originating Ba in labs produces tacit insights Externalized into models and benchmarks", evidence:"Implicit in the exponential AI improvement narrative", block:"A" },
  // Block B: Consumer and Intermediation
  { id:"E13", from:"N01", to:"N07", mech:"advanced AI enables autonomous consumer agents", pol:"+", lag:"Short", seciImpl:"Cyber Ba expansion: agents Combine price, preference, availability data without human Socialization", evidence:"\"Distilled models meant these agents could run on phones and laptops\"", block:"B" },
  { id:"E14", from:"N07", to:"N21", mech:"consumer agents bypass habitual purchasing behaviour", pol:"–", lag:"Short", seciImpl:"Destroys Exercising Ba outcomes: internalised brand loyalty and app habits become irrelevant", evidence:"\"An agent doesn't have a home screen\"", block:"B" },
  { id:"E15", from:"N07", to:"N20", mech:"agents disintermediate friction-based business models", pol:"–", lag:"Short–Med", seciImpl:"Collapses Interacting Ba of intermediaries: human relationship component vanishes", evidence:"\"Trillions of dollars of enterprise value depended on those constraints\"", block:"B" },
  { id:"E16", from:"N20", to:"N14", mech:"intermediary disruption causes further layoffs", pol:"+", lag:"Medium", seciImpl:"Extends destruction of Originating Ba to a new sector of workers", evidence:"\"Real estate…crumbled once AI agents could replicate the knowledge base\"", block:"B" },
  { id:"E17", from:"N07", to:"N22", mech:"agents route transactions around card networks", pol:"–", lag:"Medium", seciImpl:"Disrupts Combination infrastructure of payment systems; agents find more efficient Cyber Ba (stablecoins)", evidence:"\"Agents went looking for faster and cheaper options than cards\"", block:"B" },
  { id:"E18", from:"N14", to:"N16", mech:"workforce displacement reduces consumer spending", pol:"+", lag:"Medium", seciImpl:"Triggers the incentive cascade that accelerates knowledge destruction", evidence:"\"White-collar workers saw their earnings power structurally impaired\"", block:"B" },
  { id:"E19", from:"N15", to:"N16", mech:"wage compression further depresses spending", pol:"+", lag:"Medium", seciImpl:"Amplifies demand contraction: Exercising Ba of service-sector consumption weakens", evidence:"\"Overqualified labour flooding the service and gig economy pushed down wages\"", block:"B" },
  { id:"E20", from:"N16", to:"N17", mech:"spending decline creates corporate margin pressure", pol:"+", lag:"Short", seciImpl:"Closes the loop back to AI adoption incentives", evidence:"\"Companies that sell things to consumers sold fewer of them, weakened\"", block:"B" },
  { id:"E21", from:"N07", to:"N12", mech:"agents erode relational/client knowledge value", pol:"–", lag:"Medium", seciImpl:"Destroys Originating Ba: shared context of trust from face-to-face interaction becomes economically worthless", evidence:"\"We had overestimated the value of 'human relationships'\"", block:"B" },
  { id:"E22", from:"N12", to:"N20", mech:"relational knowledge loss accelerates intermediary decline", pol:"+", lag:"Medium", seciImpl:"Without Socialization-based differentiation, intermediaries have no moat against Combination-driven competitors", evidence:"\"A lot of what people called relationships was simply friction with a friendly face\"", block:"B" },
  { id:"E23", from:"N30", to:"N04", mech:"autonomous vehicles displace gig/blue-collar workers", pol:"–", lag:"Long", seciImpl:"Threatens the last Exercising Ba available to displaced workers", evidence:"\"Autonomous vehicles proliferated\" as the final displacement wave", block:"B" },
  { id:"E24", from:"N21", to:"N16", mech:"erosion of habitual spending patterns reduces consumption", pol:"+", lag:"Medium", seciImpl:"As Internalised consumption routines dissolve, behavioural floor under aggregate demand weakens", evidence:"\"Commerce stopped being a series of discrete human decisions\"", block:"B" },
  // Block C: Financial System
  { id:"E25", from:"N18", to:"N19", mech:"SaaS revenue erosion triggers private credit defaults", pol:"+", lag:"Medium", seciImpl:"Combination-layer knowledge in ARR-based financial models proves brittle — codified assumptions fail", evidence:"\"PE-backed software deals assumed ARR would remain recurring\"", block:"C" },
  { id:"E26", from:"N02", to:"N18", mech:"agentic coding tools enable SaaS replacement", pol:"–", lag:"Short", seciImpl:"Externalization of developer knowledge into coding agents directly undermines SaaS value propositions", evidence:"\"A competent developer could replicate core SaaS functionality in weeks\"", block:"C" },
  { id:"E27", from:"N19", to:"N24", mech:"software defaults stress insurance-linked alt managers", pol:"+", lag:"Medium", seciImpl:"Combination failure cascades: codified risk models connecting PE, insurers, and offshore SPVs unravel", evidence:"\"The 'permanent capital' was the savings of American households structured as annuities\"", block:"C" },
  { id:"E28", from:"N24", to:"N23", mech:"financial stress tightens credit, pressures housing", pol:"+", lag:"Med–Long", seciImpl:"Amplifies the systemic spiral beyond knowledge-system boundaries", evidence:"\"The Intelligence Displacement Spiral now has two financial accelerants\"", block:"C" },
  { id:"E29", from:"N14", to:"N23", mech:"workforce displacement impairs mortgage borrower income", pol:"+", lag:"Medium", seciImpl:"Destroys income assumptions (codified in underwriting models) upon which $13T in mortgages rest", evidence:"\"The loans were good on day one. The world just…changed\"", block:"C" },
  { id:"E30", from:"N23", to:"N16", mech:"housing wealth decline reduces consumption (wealth effect)", pol:"+", lag:"Medium", seciImpl:"Amplifies the demand-side spiral", evidence:"\"Falling home prices are manageable when the marginal buyer is healthy\"", block:"C" },
  { id:"E31", from:"N16", to:"N18", mech:"reduced spending further erodes SaaS enterprise demand", pol:"+", lag:"Medium", seciImpl:"Consumer-facing firms cut budgets including software licences — Combination layer shrinks", evidence:"Enterprise demand downstream of corporate revenue, downstream of consumer spending", block:"C" },
  { id:"E32", from:"N22", to:"N17", mech:"payment network disruption squeezes financial firm margins", pol:"+", lag:"Medium", seciImpl:"Accelerates incentives for further AI adoption in financial services", evidence:"\"Agent-led price optimization and pressure in discretionary categories\"", block:"C" },
  { id:"E33", from:"N19", to:"N29", mech:"financial losses amplify social frustration", pol:"+", lag:"Long", seciImpl:"Socialises economic pain into collective political action — dark Originating Ba", evidence:"\"The social fabric is fraying faster than the legislative process can move\"", block:"C" },
  { id:"E34", from:"N08", to:"N18", mech:"SaaS commoditisation erodes pricing power", pol:"+", lag:"Medium", seciImpl:"Combination competition: AI makes feature development cheap, collapsing differentiation", evidence:"\"AI had made it easier to develop and ship new features, so differentiation collapsed\"", block:"C" },
  { id:"E35", from:"N14", to:"N26", mech:"layoffs reduce federal payroll and income tax receipts", pol:"–", lag:"Medium", seciImpl:"Constrains institutional capacity to intervene in the knowledge system", evidence:"\"Federal receipts were running 12% below CBO baseline projections\"", block:"C" },
  { id:"E36", from:"N15", to:"N26", mech:"wage compression further erodes tax base", pol:"–", lag:"Medium", seciImpl:"Amplifies fiscal constraint on government's ability to fund knowledge-preservation programmes", evidence:"\"Labour's share of GDP…dropped to 46%\"", block:"C" },
  // Block D: Policy, International, Social
  { id:"E37", from:"N26", to:"N25", mech:"fiscal stress limits government policy options", pol:"–", lag:"Medium", seciImpl:"Weakens Interacting Ba of policy formation: less fiscal space means more contested Externalization of solutions", evidence:"\"The government needs to transfer more money at precisely the moment it is collecting less\"", block:"D" },
  { id:"E38", from:"N27", to:"N26", mech:"Ghost GDP inflates output metrics while tax base shrinks", pol:"–", lag:"Short", seciImpl:"Combination-produced output bypasses Internalization by households; false signal in accounts", evidence:"\"Output that shows up in the national accounts but never circulates through the real economy\"", block:"D" },
  { id:"E39", from:"N01", to:"N28", mech:"AI capability destroys India's labour-cost arbitrage", pol:"–", lag:"Medium", seciImpl:"Collapses the Internalization model: Indian IT workers' value derived from absorbing Western codified processes cheaply", evidence:"\"The marginal cost of an AI coding agent had collapsed to the cost of electricity\"", block:"D" },
  { id:"E40", from:"N28", to:"N16", mech:"India IT decline reduces global demand linkages", pol:"+", lag:"Long", seciImpl:"International transmission of the knowledge-displacement spiral", evidence:"\"The rupee fell 18% against the dollar in four months\"", block:"D" },
  { id:"E41", from:"N29", to:"N25", mech:"social unrest pressures government to act", pol:"+", lag:"Short", seciImpl:"Dark Socialization forces Externalization: policymakers must articulate responses under duress", evidence:"\"Demonstrators blockaded entrances to Anthropic and OpenAI's San Francisco offices\"", block:"D" },
  { id:"E42", from:"N25", to:"N14", mech:"policy paralysis fails to brake displacement", pol:"+", lag:"Long", seciImpl:"Failed Externalization: inability to codify coherent policy allows reinforcing loops to continue", evidence:"\"Policy response has always lagged economic reality\"", block:"D" },
  { id:"E43", from:"N25", to:"N01", mech:"proposed compute taxes could slow AI adoption", pol:"–", lag:"Long", seciImpl:"Potential Combination brake: taxing the explicit-knowledge engine to fund knowledge-preservation interventions", evidence:"\"Proposed tax on AI inference compute\"", block:"D" },
  { id:"E44", from:"N29", to:"N06", mech:"social backlash could constrain lab innovation", pol:"–", lag:"Medium", seciImpl:"Threatens Originating Ba of AI labs: political pressure may restrict research freedom", evidence:"\"The AI labs are making a run at it [being hated more than bankers]\"", block:"D" },
  { id:"E45", from:"N14", to:"N03", mech:"layoffs thin white-collar workforce", pol:"–", lag:"Short", seciImpl:"Direct destruction of the primary tacit knowledge repository", evidence:"\"The pool of remaining human-centric jobs had another correction ahead\"", block:"D" },
  { id:"E46", from:"N03", to:"N09", mech:"workforce thinning depletes tacit knowledge stocks", pol:"–", lag:"Medium", seciImpl:"Socialization requires density; as practitioners leave, communities of practice dissolve", evidence:"Fewer people means less tacit transfer", block:"D" },
  { id:"E47", from:"N09", to:"N13", mech:"depleted tacit knowledge degrades AI adoption quality", pol:"–", lag:"Long", seciImpl:"Without deep tacit understanding, firms Externalize superficially — producing brittle automations", evidence:"'Garbage in, garbage out' in codification without tacit grounding", block:"D" },
  { id:"E48", from:"N15", to:"N04", mech:"wage compression overwhelms blue-collar labour markets", pol:"–", lag:"Medium", seciImpl:"Overcrowding in Exercising Ba degrades learning-by-doing opportunities", evidence:"\"Overqualified labour flooding the service and gig economy\"", block:"D" },
  { id:"E49", from:"N17", to:"N13", mech:"margin pressure directly accelerates AI adoption", pol:"+", lag:"Short", seciImpl:"Financial stress compresses time horizon for Externalization, favouring speed over depth", evidence:"\"AI investment increased by multiples as a reduction in total operating costs\"", block:"D" },
  { id:"E50", from:"N11", to:"N01", mech:"training data improvements advance the frontier", pol:"+", lag:"Short", seciImpl:"Combination feedback: explicit knowledge begets more explicit knowledge", evidence:"Implicit in the exponential improvement narrative", block:"D" },
  { id:"E51", from:"N10", to:"N11", mech:"codified routines become AI training material", pol:"+", lag:"Short", seciImpl:"E→C pipeline: Externalized organisational knowledge feeds Combination engines", evidence:"AI models learn from patterns codified in enterprise systems", block:"D" },
  { id:"E52", from:"N03", to:"N12", mech:"white-collar workers are bearers of relational knowledge", pol:"+", lag:"—", seciImpl:"Structural dependency: relational knowledge exists in Originating Ba of professional relationships", evidence:"\"5-6% commissions for decades because of information asymmetry\"", block:"D" },
  { id:"E53", from:"N23", to:"N17", mech:"housing downturn creates additional margin pressure", pol:"+", lag:"Long", seciImpl:"Wealth effect feedback: employees and consumers cut spending further", evidence:"\"Zillow Home Value Index fell 11% YoY in San Francisco\"", block:"D" },
  { id:"E54", from:"N16", to:"N14", mech:"demand contraction triggers further layoff rounds", pol:"+", lag:"Medium", seciImpl:"Self-reinforcing: less spending → less revenue → more displacement", evidence:"\"Companies that sell things to consumers…invested more in AI to protect margins\"", block:"D" },
  { id:"E55", from:"N25", to:"N26", mech:"policy interventions (transfers) increase fiscal burden", pol:"–", lag:"Medium", seciImpl:"Government spending rises as receipts fall, constraining future capacity for knowledge infrastructure investment", evidence:"\"Automatic stabilizers were built for temporary job losses, not structural displacement\"", block:"D" },
];

const loops = [
  { id:"R1", type:"reinforcing", name:"Intelligence Displacement Spiral", color:"#E74C3C",
    path:["N01","N02","N13","N14","N16","N17","N13"],
    altPath:["N10","N01"],
    plain:"AI capability improves → better tools → firms adopt & lay off workers → spending falls → margin pressure → more AI adoption → codified routines feed AI improvement. A feedback loop with no natural brake.",
    seci:"A runaway E→C spiral with no Internalization brake. Tacit knowledge (S) is extracted (E) and codified (C) at accelerating speed, but the humans who would Internalise (I) the resulting explicit knowledge are being removed. Originating Ba and Exercising Ba are destroyed. Cyber Ba expands unchecked. Redundancy collapses as headcount shrinks. The knowledge spiral becomes a knowledge drain.",
    assets:"Created: codified routines, AI training data. Lost: tacit professional knowledge, communities of practice, organisational memory."
  },
  { id:"R2", type:"reinforcing", name:"Intermediation Death Spiral", color:"#E67E22",
    path:["N01","N07","N20","N14","N16","N17","N13","N10","N01"],
    plain:"AI enables consumer agents → agents disintermediate friction-based businesses → those businesses lay off workers → consumption declines → margin pressure → more AI adoption → more codification feeds AI improvement.",
    seci:"Intermediaries held a distinctive Interacting Ba between service provider and client. Consumer agents replace this with pure Combination (price optimization). The Socialization dimension of market transactions is rendered economically irrelevant. Brand loyalty (Internalized habitual knowledge, N21) is bypassed entirely. Erodes the 'human knowledge premium' in commercial exchange.",
    assets:"Created: agentic commerce knowledge, price-optimisation algorithms. Lost: relational/client knowledge, habitual consumer knowledge, intermediary expertise."
  },
  { id:"R3", type:"reinforcing", name:"Financial Contagion Spiral", color:"#9B59B6",
    path:["N14","N18","N19","N24","N23","N16","N17","N13","N14"],
    plain:"Layoffs reduce SaaS revenue → software-backed private credit defaults → losses cascade through insurance-linked alt managers → housing stress → wealth effect → consumption falls → more margin pressure → more AI adoption → more layoffs.",
    seci:"Reveals fragility of Combination-only knowledge systems. ARR-based loans, risk models, capital structures were pure Combination products — explicit knowledge synthesised without Internalization or Socialization grounding. Underwriting models codified assumptions never stress-tested against knowledge-displacement. The 'permanent capital' narrative was a Combination artefact that lacked experiential knowledge from comparable crises.",
    assets:"Created: restructuring expertise. Lost: financial model credibility, risk-assessment tacit knowledge, policyholder trust."
  },
  { id:"R4", type:"reinforcing", name:"Fiscal Constraint Spiral", color:"#C0392B",
    path:["N14","N26","N25","N14"],
    plain:"Layoffs reduce tax revenue → fiscal stress constrains government response → policy paralysis fails to brake displacement → more layoffs.",
    seci:"Government institutions need functioning Interacting Ba to Externalize solutions — bipartisan dialogue, expert consultation, deliberative process. Political polarisation collapses this Ba. The enabling condition of intention (shared strategic purpose) fragments. Failed Externalization: the tacit understanding that 'this is structural, not cyclical' cannot be articulated into legislation fast enough.",
    assets:"Created: protest movements, political narratives. Lost: bipartisan policy-making capacity, public trust in institutions."
  },
  { id:"B1", type:"balancing", name:"Tacit Knowledge Depletion Brake", color:"#2ECC71",
    path:["N14","N09","N10","N01"],
    plain:"Layoffs destroy tacit knowledge → quality of Externalization degrades → poorly codified routines produce lower-quality training data → AI improvement eventually slows because the tacit pipeline is exhausted.",
    seci:"The fundamental tension Nonaka warned about: Externalization depends on rich tacit knowledge to articulate. Destroying Originating Ba before capturing tacit knowledge produces brittle, shallow codification. The Combination layer may continue through self-referential learning, but qualitative richness from human insight degrades. Very long lag — effects may not manifest for years, by which time tacit knowledge is irrecoverable.",
    assets:"Preserved (partially): whatever tacit knowledge was captured before workforce thinning. Degraded: quality of all downstream Combination products."
  },
  { id:"B2", type:"balancing", name:"Social & Political Backlash Brake", color:"#27AE60",
    path:["N14","N29","N25","N01"],
    plain:"Displacement generates social unrest → unrest pressures governments → policy interventions (compute taxes, regulation) slow AI capability growth.",
    seci:"Social unrest is dark Socialization — shared tacit suffering producing new collective meaning. This Socialization produces Externalization pressure on political institutions to articulate policy responses. If successful, responses constrain the Combination engine (AI development). Effectiveness depends on speed of political Externalization relative to speed of technological Combination — and the article suggests the latter is faster.",
    assets:"Created: political solidarity, new social movements. Preserved (potentially): regulatory frameworks, human employment floors."
  },
];

// ─── COLOUR SCHEMES ────────────────────────────────────────────────────
const typeColors = {
  "Actor":"#4A90D9","Knowledge Asset":"#D4A024","Knowledge Process":"#7B68EE",
  "Technology":"#2ECC71","Incentive":"#E74C3C","Market":"#E67E22",
  "Institution":"#8E44AD","Process":"#95A5A6","Outcome":"#34495E"
};
const seciColors = { S:"#E74C3C", E:"#3498DB", C:"#2ECC71", I:"#F39C12" };
const seciNames = { S:"Socialization", E:"Externalization", C:"Combination", I:"Internalization" };
const baColors = { Originating:"#E74C3C", Interacting:"#3498DB", Cyber:"#2ECC71", Exercising:"#F39C12", None:"#7F8C8D", "None/External":"#7F8C8D" };

// ─── COMPONENT ─────────────────────────────────────────────────────────
export default function SECISystemMap() {
  const [view, setView] = useState("graph"); // graph | nodes | edges | loops
  const [selectedNode, setSelectedNode] = useState(null);
  const [selectedEdge, setSelectedEdge] = useState(null);
  const [selectedLoop, setSelectedLoop] = useState(null);
  const [filterSECI, setFilterSECI] = useState(null);
  const [filterType, setFilterType] = useState(null);
  const [filterBlock, setFilterBlock] = useState(null);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [hoveredEdge, setHoveredEdge] = useState(null);
  const svgRef = useRef(null);
  const [svgSize, setSvgSize] = useState({ w: 900, h: 600 });

  useEffect(() => {
    const el = svgRef.current?.parentElement;
    if (el) {
      const r = el.getBoundingClientRect();
      setSvgSize({ w: Math.max(r.width - 2, 600), h: Math.max(500, Math.min(r.height, 650)) });
    }
  }, [view]);

  const scale = useCallback((x, y) => {
    const pad = 50;
    return [pad + (x / 100) * (svgSize.w - pad * 2), pad + (y / 100) * (svgSize.h - pad * 2)];
  }, [svgSize]);

  const nodeMap = useMemo(() => {
    const m = {};
    nodes.forEach(n => { m[n.id] = n; });
    return m;
  }, []);

  const filteredNodes = useMemo(() => {
    return nodes.filter(n => {
      if (filterSECI && n.seci !== filterSECI && n.seci2 !== filterSECI) return false;
      if (filterType && n.type !== filterType) return false;
      return true;
    });
  }, [filterSECI, filterType]);

  const filteredEdges = useMemo(() => {
    const nIds = new Set(filteredNodes.map(n => n.id));
    return edges.filter(e => {
      if (filterBlock && e.block !== filterBlock) return false;
      if (filterSECI || filterType) return nIds.has(e.from) && nIds.has(e.to);
      return true;
    });
  }, [filteredNodes, filterBlock, filterSECI, filterType]);

  const loopEdgeIds = useMemo(() => {
    if (!selectedLoop) return new Set();
    const ids = new Set();
    const lp = loops.find(l => l.id === selectedLoop);
    if (!lp) return ids;
    for (let i = 0; i < lp.path.length - 1; i++) {
      edges.forEach(e => {
        if (e.from === lp.path[i] && e.to === lp.path[i+1]) ids.add(e.id);
      });
    }
    return ids;
  }, [selectedLoop]);

  const loopNodeIds = useMemo(() => {
    if (!selectedLoop) return new Set();
    const lp = loops.find(l => l.id === selectedLoop);
    return lp ? new Set(lp.path) : new Set();
  }, [selectedLoop]);

  const connectedEdges = useMemo(() => {
    if (!hoveredNode) return new Set();
    return new Set(edges.filter(e => e.from === hoveredNode || e.to === hoveredNode).map(e => e.id));
  }, [hoveredNode]);

  const connectedNodes = useMemo(() => {
    if (!hoveredNode) return new Set();
    const s = new Set([hoveredNode]);
    edges.forEach(e => { if (e.from === hoveredNode) s.add(e.to); if (e.to === hoveredNode) s.add(e.from); });
    return s;
  }, [hoveredNode]);

  function getEdgePath(e) {
    const s = nodeMap[e.from], t = nodeMap[e.to];
    if (!s || !t) return "";
    const [x1, y1] = scale(s.x, s.y);
    const [x2, y2] = scale(t.x, t.y);
    const dx = x2 - x1, dy = y2 - y1;
    const dist = Math.sqrt(dx*dx + dy*dy);
    const mx = (x1+x2)/2, my = (y1+y2)/2;
    const nx = -dy/dist, ny = dx/dist;
    const curve = Math.min(dist * 0.15, 40);
    const cx = mx + nx * curve, cy = my + ny * curve;
    return `M${x1},${y1} Q${cx},${cy} ${x2},${y2}`;
  }

  // ─── VIEWS ─────────────────────────────────────────────
  const renderGraph = () => (
    <div style={{ position:"relative", width:"100%", flex:1, minHeight:500 }}>
      <svg ref={svgRef} width={svgSize.w} height={svgSize.h} style={{ display:"block" }}>
        <defs>
          <marker id="arr" viewBox="0 0 10 8" refX="9" refY="4" markerWidth="8" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L10,4 L0,8 z" fill="#64748b" />
          </marker>
          <marker id="arr-hl" viewBox="0 0 10 8" refX="9" refY="4" markerWidth="8" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L10,4 L0,8 z" fill="#f59e0b" />
          </marker>
          {loops.map(l => (
            <marker key={l.id} id={`arr-${l.id}`} viewBox="0 0 10 8" refX="9" refY="4" markerWidth="8" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,0 L10,4 L0,8 z" fill={l.color} />
            </marker>
          ))}
        </defs>
        {/* Edges */}
        {filteredEdges.map(e => {
          const isLoop = selectedLoop && loopEdgeIds.has(e.id);
          const isConn = hoveredNode && connectedEdges.has(e.id);
          const isHov = hoveredEdge === e.id;
          const dimmed = (selectedLoop && !isLoop) || (hoveredNode && !isConn);
          const lp = isLoop ? loops.find(l => l.id === selectedLoop) : null;
          return (
            <path key={e.id} d={getEdgePath(e)}
              fill="none"
              stroke={isLoop ? lp.color : isHov ? "#f59e0b" : isConn ? "#f59e0b" : "#475569"}
              strokeWidth={isLoop ? 2.5 : isHov ? 2 : 1.2}
              strokeDasharray={e.pol === "–" ? "5,3" : "none"}
              opacity={dimmed ? 0.08 : isLoop || isConn || isHov ? 1 : 0.35}
              markerEnd={isLoop ? `url(#arr-${selectedLoop})` : isHov || isConn ? "url(#arr-hl)" : "url(#arr)"}
              style={{ cursor:"pointer", transition:"opacity 0.2s" }}
              onMouseEnter={() => setHoveredEdge(e.id)}
              onMouseLeave={() => setHoveredEdge(null)}
              onClick={() => { setSelectedEdge(e); setSelectedNode(null); setSelectedLoop(null); }}
            />
          );
        })}
        {/* Nodes */}
        {filteredNodes.map(n => {
          const [cx, cy] = scale(n.x, n.y);
          const isSel = selectedNode?.id === n.id;
          const isLoop = selectedLoop && loopNodeIds.has(n.id);
          const isConn = hoveredNode && connectedNodes.has(n.id);
          const dimmed = (selectedLoop && !isLoop) || (hoveredNode && !isConn && hoveredNode !== n.id);
          const r = isSel ? 14 : 10;
          const color = typeColors[n.type] || "#666";
          return (
            <g key={n.id}
              style={{ cursor:"pointer", transition:"opacity 0.2s" }}
              opacity={dimmed ? 0.12 : 1}
              onMouseEnter={() => setHoveredNode(n.id)}
              onMouseLeave={() => setHoveredNode(null)}
              onClick={() => { setSelectedNode(n); setSelectedEdge(null); setSelectedLoop(null); }}
            >
              <circle cx={cx} cy={cy} r={r+3} fill="none" stroke={isLoop ? loops.find(l=>l.id===selectedLoop)?.color : "transparent"} strokeWidth={2.5} />
              <circle cx={cx} cy={cy} r={r} fill={color} stroke={isSel ? "#fff" : "#1e293b"} strokeWidth={isSel ? 2.5 : 1} />
              {n.seci && <text x={cx} y={cy+1} textAnchor="middle" dominantBaseline="central" fill="#fff" fontSize={9} fontWeight="700" style={{pointerEvents:"none"}}>{n.seci}</text>}
              <text x={cx} y={cy - r - 5} textAnchor="middle" fill="#cbd5e1" fontSize={8} fontWeight="500" style={{pointerEvents:"none"}}>
                {n.id}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );

  const DetailPanel = () => {
    if (selectedNode) {
      const n = selectedNode;
      return (
        <div style={{ background:"#1e293b", borderRadius:8, padding:16, marginTop:8, borderLeft:`4px solid ${typeColors[n.type]}` }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
            <span style={{ fontFamily:"'JetBrains Mono',monospace", color:"#94a3b8", fontSize:12 }}>{n.id}</span>
            <button onClick={() => setSelectedNode(null)} style={{ background:"none", border:"none", color:"#64748b", cursor:"pointer", fontSize:16 }}>✕</button>
          </div>
          <h3 style={{ color:"#f8fafc", margin:"0 0 8px", fontSize:16, fontWeight:700 }}>{n.name}</h3>
          <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:10 }}>
            <span style={{ background:typeColors[n.type]+"30", color:typeColors[n.type], padding:"2px 8px", borderRadius:4, fontSize:11, fontWeight:600 }}>{n.type}</span>
            {n.seci && <span style={{ background:seciColors[n.seci]+"30", color:seciColors[n.seci], padding:"2px 8px", borderRadius:4, fontSize:11, fontWeight:600 }}>SECI: {n.seci}{n.seci2 ? ` (${n.seci2})` : ""}</span>}
            {n.form && <span style={{ background:"#475569", color:"#e2e8f0", padding:"2px 8px", borderRadius:4, fontSize:11 }}>{n.form}</span>}
            {n.ba && <span style={{ background:baColors[n.ba]+"30", color:baColors[n.ba] || "#94a3b8", padding:"2px 8px", borderRadius:4, fontSize:11, fontWeight:600 }}>Ba: {n.ba}</span>}
          </div>
          <p style={{ color:"#94a3b8", fontSize:13, lineHeight:1.5, margin:0 }}>{n.rationale}</p>
          <div style={{ marginTop:10, borderTop:"1px solid #334155", paddingTop:8 }}>
            <span style={{ color:"#64748b", fontSize:11 }}>Connected edges: </span>
            <span style={{ color:"#cbd5e1", fontSize:11 }}>
              {edges.filter(e => e.from === n.id || e.to === n.id).map(e => e.id).join(", ")}
            </span>
          </div>
        </div>
      );
    }
    if (selectedEdge) {
      const e = selectedEdge;
      return (
        <div style={{ background:"#1e293b", borderRadius:8, padding:16, marginTop:8, borderLeft:"4px solid #f59e0b" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
            <span style={{ fontFamily:"'JetBrains Mono',monospace", color:"#94a3b8", fontSize:12 }}>{e.id}</span>
            <button onClick={() => setSelectedEdge(null)} style={{ background:"none", border:"none", color:"#64748b", cursor:"pointer", fontSize:16 }}>✕</button>
          </div>
          <h3 style={{ color:"#f8fafc", margin:"0 0 4px", fontSize:14, fontWeight:700 }}>
            {nodeMap[e.from]?.name} → {nodeMap[e.to]?.name}
          </h3>
          <p style={{ color:"#e2e8f0", fontSize:13, margin:"4px 0", fontStyle:"italic" }}>{e.mech}</p>
          <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:10 }}>
            <span style={{ background: e.pol === "+" ? "#2ECC7130" : "#E74C3C30", color: e.pol === "+" ? "#2ECC71" : "#E74C3C", padding:"2px 8px", borderRadius:4, fontSize:11, fontWeight:600 }}>Polarity: {e.pol}</span>
            <span style={{ background:"#475569", color:"#e2e8f0", padding:"2px 8px", borderRadius:4, fontSize:11 }}>Lag: {e.lag}</span>
            <span style={{ background:"#3498DB30", color:"#3498DB", padding:"2px 8px", borderRadius:4, fontSize:11, fontWeight:600 }}>Block {e.block}</span>
          </div>
          <div style={{ background:"#0f172a", borderRadius:6, padding:10, marginBottom:8 }}>
            <span style={{ color:"#f59e0b", fontSize:11, fontWeight:600 }}>SECI IMPLICATION</span>
            <p style={{ color:"#cbd5e1", fontSize:12, lineHeight:1.5, margin:"4px 0 0" }}>{e.seciImpl}</p>
          </div>
          <div style={{ background:"#0f172a", borderRadius:6, padding:10 }}>
            <span style={{ color:"#8b5cf6", fontSize:11, fontWeight:600 }}>EVIDENCE</span>
            <p style={{ color:"#94a3b8", fontSize:12, lineHeight:1.5, margin:"4px 0 0", fontStyle:"italic" }}>{e.evidence}</p>
            <p style={{ color:"#64748b", fontSize:10, margin:"4px 0 0" }}>(Citrini Research, "2028 GIC")</p>
          </div>
        </div>
      );
    }
    return null;
  };

  const renderNodeTable = () => (
    <div style={{ overflowX:"auto", maxHeight:"calc(100vh - 220px)", overflowY:"auto" }}>
      <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12 }}>
        <thead>
          <tr style={{ position:"sticky", top:0, background:"#0f172a", zIndex:2 }}>
            {["#","Node Name","Type","SECI","Form","Ba","KM Rationale"].map(h => (
              <th key={h} style={{ padding:"8px 6px", textAlign:"left", color:"#94a3b8", borderBottom:"2px solid #334155", fontWeight:600, fontSize:11, whiteSpace:"nowrap" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filteredNodes.map((n, i) => (
            <tr key={n.id} style={{ background: i%2===0 ? "#1e293b" : "#0f172a", cursor:"pointer" }}
              onClick={() => { setSelectedNode(n); setView("graph"); }}>
              <td style={{ padding:"6px", color:"#64748b", fontFamily:"monospace", fontSize:11 }}>{n.id}</td>
              <td style={{ padding:"6px", color:"#f8fafc", fontWeight:600, fontSize:12 }}>{n.name}</td>
              <td style={{ padding:"6px" }}><span style={{ background:typeColors[n.type]+"25", color:typeColors[n.type], padding:"1px 6px", borderRadius:3, fontSize:10 }}>{n.type}</span></td>
              <td style={{ padding:"6px" }}>
                {n.seci && <span style={{ background:seciColors[n.seci]+"25", color:seciColors[n.seci], padding:"1px 6px", borderRadius:3, fontSize:10, fontWeight:700 }}>{n.seci}{n.seci2 ? ` (${n.seci2})` : ""}</span>}
              </td>
              <td style={{ padding:"6px", color:"#94a3b8", fontSize:11 }}>{n.form || "—"}</td>
              <td style={{ padding:"6px" }}>
                {n.ba && n.ba !== "None" ? <span style={{ background:baColors[n.ba]+"25", color:baColors[n.ba], padding:"1px 6px", borderRadius:3, fontSize:10 }}>{n.ba}</span> : <span style={{color:"#475569",fontSize:11}}>—</span>}
              </td>
              <td style={{ padding:"6px", color:"#94a3b8", fontSize:11, maxWidth:350 }}>{n.rationale}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderEdgeTable = () => (
    <div style={{ overflowX:"auto", maxHeight:"calc(100vh - 220px)", overflowY:"auto" }}>
      <table style={{ width:"100%", borderCollapse:"collapse", fontSize:11 }}>
        <thead>
          <tr style={{ position:"sticky", top:0, background:"#0f172a", zIndex:2 }}>
            {["#","Source → Target","Mechanism","+/–","Lag","SECI Implication","Evidence"].map(h => (
              <th key={h} style={{ padding:"6px 4px", textAlign:"left", color:"#94a3b8", borderBottom:"2px solid #334155", fontWeight:600, fontSize:10, whiteSpace:"nowrap" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filteredEdges.map((e, i) => (
            <tr key={e.id} style={{ background: i%2===0 ? "#1e293b" : "#0f172a", cursor:"pointer" }}
              onClick={() => { setSelectedEdge(e); setView("graph"); }}>
              <td style={{ padding:"5px 4px", color:"#64748b", fontFamily:"monospace", fontSize:10 }}>{e.id}</td>
              <td style={{ padding:"5px 4px", color:"#e2e8f0", fontSize:11, whiteSpace:"nowrap" }}>
                <span style={{color:typeColors[nodeMap[e.from]?.type]||"#fff"}}>{e.from}</span>
                <span style={{color:"#475569"}}> → </span>
                <span style={{color:typeColors[nodeMap[e.to]?.type]||"#fff"}}>{e.to}</span>
              </td>
              <td style={{ padding:"5px 4px", color:"#cbd5e1", fontSize:11, maxWidth:180 }}>{e.mech}</td>
              <td style={{ padding:"5px 4px", textAlign:"center" }}>
                <span style={{ color: e.pol==="+" ? "#2ECC71" : "#E74C3C", fontWeight:700, fontSize:13 }}>{e.pol}</span>
              </td>
              <td style={{ padding:"5px 4px", color:"#94a3b8", fontSize:10 }}>{e.lag}</td>
              <td style={{ padding:"5px 4px", color:"#f59e0b", fontSize:10, maxWidth:220 }}>{e.seciImpl}</td>
              <td style={{ padding:"5px 4px", color:"#8b5cf6", fontSize:10, fontStyle:"italic", maxWidth:200 }}>{e.evidence}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderLoops = () => (
    <div style={{ display:"flex", flexDirection:"column", gap:12, maxHeight:"calc(100vh - 220px)", overflowY:"auto", padding:"0 4px" }}>
      {loops.map(l => (
        <div key={l.id} 
          style={{ 
            background: selectedLoop === l.id ? "#1e293b" : "#0f172a", 
            borderRadius:8, padding:14, 
            borderLeft:`4px solid ${l.color}`,
            cursor:"pointer",
            transition:"background 0.2s"
          }}
          onClick={() => { setSelectedLoop(selectedLoop === l.id ? null : l.id); setView("graph"); setSelectedNode(null); setSelectedEdge(null); }}
        >
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
            <span style={{ background:l.color+"30", color:l.color, padding:"2px 8px", borderRadius:4, fontSize:12, fontWeight:800 }}>{l.id}</span>
            <span style={{ background: l.type==="reinforcing" ? "#E74C3C20" : "#2ECC7120", color: l.type==="reinforcing" ? "#E74C3C" : "#2ECC71", padding:"2px 6px", borderRadius:3, fontSize:10, fontWeight:600, textTransform:"uppercase" }}>{l.type}</span>
            <span style={{ color:"#f8fafc", fontWeight:700, fontSize:14 }}>{l.name}</span>
          </div>
          <div style={{ background:"#1e293b", borderRadius:6, padding:8, marginBottom:8, fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:l.color, letterSpacing:0.3 }}>
            {l.path.join(" → ")}{l.altPath ? ` (via ${l.altPath.join(" → ")})` : ""}
          </div>
          <div style={{ marginBottom:8 }}>
            <span style={{ color:"#64748b", fontSize:10, fontWeight:600, textTransform:"uppercase", letterSpacing:0.5 }}>Plain language</span>
            <p style={{ color:"#cbd5e1", fontSize:12, lineHeight:1.5, margin:"4px 0 0" }}>{l.plain}</p>
          </div>
          <div style={{ marginBottom:8 }}>
            <span style={{ color:"#f59e0b", fontSize:10, fontWeight:600, textTransform:"uppercase", letterSpacing:0.5 }}>SECI Reading</span>
            <p style={{ color:"#94a3b8", fontSize:12, lineHeight:1.5, margin:"4px 0 0" }}>{l.seci}</p>
          </div>
          <div>
            <span style={{ color:"#8b5cf6", fontSize:10, fontWeight:600, textTransform:"uppercase", letterSpacing:0.5 }}>Knowledge Assets</span>
            <p style={{ color:"#94a3b8", fontSize:12, lineHeight:1.5, margin:"4px 0 0" }}>{l.assets}</p>
          </div>
        </div>
      ))}
    </div>
  );

  const types = [...new Set(nodes.map(n => n.type))];
  const seciPhases = ["S","E","C","I"];
  const blockNames = { A:"AI & Firms", B:"Consumer & Intermediation", C:"Financial System", D:"Policy & Social" };

  return (
    <div style={{ 
      fontFamily:"'Söhne','Inter',system-ui,sans-serif", 
      background:"#0f172a", color:"#e2e8f0", 
      minHeight:"100vh", display:"flex", flexDirection:"column",
      overflow:"hidden"
    }}>
      {/* Header */}
      <div style={{ padding:"16px 20px 0", flexShrink:0 }}>
        <div style={{ display:"flex", alignItems:"baseline", gap:10, marginBottom:2 }}>
          <h1 style={{ margin:0, fontSize:20, fontWeight:800, color:"#f8fafc", letterSpacing:"-0.02em" }}>
            SECI System Map
          </h1>
          <span style={{ color:"#64748b", fontSize:12 }}>2028 Global Intelligence Crisis</span>
        </div>
        <p style={{ color:"#64748b", fontSize:11, margin:"2px 0 10px" }}>
          Directed causal graph · {nodes.length} nodes · {edges.length} edges · {loops.length} feedback loops · Nonaka & Takeuchi SECI Framework
        </p>

        {/* Navigation */}
        <div style={{ display:"flex", gap:0, marginBottom:10, borderBottom:"1px solid #1e293b" }}>
          {[["graph","Graph"],["nodes","Nodes ("+filteredNodes.length+")"],["edges","Edges ("+filteredEdges.length+")"],["loops","Loops ("+loops.length+")"]].map(([k,label]) => (
            <button key={k} onClick={() => { setView(k); if(k!=="graph") { setSelectedNode(null); setSelectedEdge(null); }}}
              style={{ 
                background:"none", border:"none", padding:"8px 14px", cursor:"pointer",
                color: view===k ? "#f8fafc" : "#64748b", fontWeight: view===k ? 700 : 400, fontSize:12,
                borderBottom: view===k ? "2px solid #3b82f6" : "2px solid transparent",
                transition:"all 0.15s"
              }}>{label}</button>
          ))}
        </div>

        {/* Filters */}
        <div style={{ display:"flex", gap:12, flexWrap:"wrap", marginBottom:8, alignItems:"center" }}>
          <span style={{ color:"#475569", fontSize:10, fontWeight:600, textTransform:"uppercase", letterSpacing:1 }}>Filter:</span>
          {/* SECI */}
          <div style={{ display:"flex", gap:3 }}>
            {seciPhases.map(s => (
              <button key={s} onClick={() => setFilterSECI(filterSECI===s ? null : s)}
                style={{
                  background: filterSECI===s ? seciColors[s]+"30" : "transparent",
                  color: filterSECI===s ? seciColors[s] : "#64748b",
                  border:`1px solid ${filterSECI===s ? seciColors[s] : "#334155"}`,
                  borderRadius:4, padding:"3px 8px", fontSize:10, fontWeight:700, cursor:"pointer"
                }}>{s}</button>
            ))}
          </div>
          {/* Type */}
          <select value={filterType||""} onChange={e => setFilterType(e.target.value||null)}
            style={{ background:"#1e293b", color:"#e2e8f0", border:"1px solid #334155", borderRadius:4, padding:"3px 6px", fontSize:10, cursor:"pointer" }}>
            <option value="">All Types</option>
            {types.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          {/* Block (edges only) */}
          {(view==="edges" || view==="graph") && (
            <select value={filterBlock||""} onChange={e => setFilterBlock(e.target.value||null)}
              style={{ background:"#1e293b", color:"#e2e8f0", border:"1px solid #334155", borderRadius:4, padding:"3px 6px", fontSize:10, cursor:"pointer" }}>
              <option value="">All Blocks</option>
              {Object.entries(blockNames).map(([k,v]) => <option key={k} value={k}>{k}: {v}</option>)}
            </select>
          )}
          {/* Loop highlight */}
          {view==="graph" && (
            <select value={selectedLoop||""} onChange={e => { setSelectedLoop(e.target.value||null); setSelectedNode(null); setSelectedEdge(null); }}
              style={{ background:"#1e293b", color:"#e2e8f0", border:"1px solid #334155", borderRadius:4, padding:"3px 6px", fontSize:10, cursor:"pointer" }}>
              <option value="">Highlight Loop…</option>
              {loops.map(l => <option key={l.id} value={l.id}>{l.id}: {l.name}</option>)}
            </select>
          )}
          {(filterSECI || filterType || filterBlock || selectedLoop) && (
            <button onClick={() => { setFilterSECI(null); setFilterType(null); setFilterBlock(null); setSelectedLoop(null); }}
              style={{ background:"#334155", color:"#94a3b8", border:"none", borderRadius:4, padding:"3px 8px", fontSize:10, cursor:"pointer" }}>Clear</button>
          )}
        </div>

        {/* Legend */}
        {view === "graph" && (
          <div style={{ display:"flex", gap:16, flexWrap:"wrap", marginBottom:6 }}>
            <div style={{ display:"flex", gap:6, alignItems:"center", flexWrap:"wrap" }}>
              <span style={{ color:"#475569", fontSize:9, fontWeight:600, textTransform:"uppercase" }}>Node type:</span>
              {Object.entries(typeColors).map(([t,c]) => (
                <span key={t} style={{ display:"flex", alignItems:"center", gap:3 }}>
                  <span style={{ width:8, height:8, borderRadius:4, background:c, display:"inline-block" }}/>
                  <span style={{ color:"#94a3b8", fontSize:9 }}>{t}</span>
                </span>
              ))}
            </div>
            <div style={{ display:"flex", gap:6, alignItems:"center" }}>
              <span style={{ color:"#475569", fontSize:9, fontWeight:600, textTransform:"uppercase" }}>Edge:</span>
              <span style={{ color:"#94a3b8", fontSize:9 }}>— solid = (+)</span>
              <span style={{ color:"#94a3b8", fontSize:9 }}>┈ dashed = (–)</span>
            </div>
          </div>
        )}
      </div>

      {/* Main content */}
      <div style={{ flex:1, overflow:"hidden", display:"flex", flexDirection:"column", padding:"0 20px 16px" }}>
        {view === "graph" && (
          <div style={{ display:"flex", gap:12, flex:1, minHeight:0 }}>
            <div style={{ flex:1, minWidth:0, overflow:"hidden", background:"#0f172a", borderRadius:8, border:"1px solid #1e293b" }}>
              {renderGraph()}
            </div>
            {(selectedNode || selectedEdge) && (
              <div style={{ width:320, flexShrink:0, overflowY:"auto" }}>
                <DetailPanel />
              </div>
            )}
          </div>
        )}
        {view === "nodes" && renderNodeTable()}
        {view === "edges" && renderEdgeTable()}
        {view === "loops" && renderLoops()}
      </div>
    </div>
  );
}
