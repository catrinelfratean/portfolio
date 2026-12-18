    const LINKEDIN_URL = 'https://www.linkedin.com/in/catrinelfratean/';
    const charts = {};
    let currentJDArch = 'blended';
    let currentJDSen = 'senior';
    let currentCompanyFilter = 'All';
    let selectedRoles = ['fdpm', 'fde', 'core', 'sa'];

    // TAB 1 DATA
    const KPIS = [
      { num: 729, suffix: '%', label: 'YoY spike in FDE job postings', sub: '643 (Apr 2025) to 5,330 (Apr 2026)', tint: 'bg-white', src: 'Source: Indeed data (643 postings in April 2025 to 5,330 in April 2026).' },
      { num: 95, suffix: '%', label: 'Enterprise AI pilots with no measurable impact', sub: 'MIT State of AI in Business 2025', tint: 'bg-tintamber', src: 'Source: MIT State of AI in Business 2025.' },
      { num: 5.5, prefix: '$', suffix: 'B', decimals: 1, label: 'Combined May 2026 deployment bets', sub: 'OpenAI $4B+ & Anthropic Ode JV $1.5B', tint: 'bg-tintblue', src: 'Source: OpenAI Deployment Co. ($4B+, May 2026) and Ode with Anthropic JV ($1.5B, formed May 2026, announced July 15, 2026).' },
      { num: 133, prefix: '+', suffix: '%', label: 'Palantir Q1 2026 US commercial growth', sub: '35% NY share vs 11% SF (2026 FDE)', tint: 'bg-tintgreen', src: 'Source: Palantir Q1 2026 commercial results and 2026 FDE posting geography.' },
      { num: 170, suffix: '', label: 'Live EU Forward Deployed roles', sub: '98 companies, July 2026 (The Bench)', tint: 'bg-tintplum', src: 'Source: The Bench European jobs board (new monthly postings rose from 1 in January 2026 to 62 in July 2026).' }
    ];

    // TAB 2 DATA
    const TIMELINE = [
      { period: 'Late 2000s to 2011', title: 'Palantir Origins', desc: 'Military inspired forward deployment solved intelligence problems agencies could not spec upfront. Palantir split field teams into Delta (FDE, shipping production code on messy data) and Echo (Deployment Strategist, owning domain context, politics, and adoption, ancestor of FDPM). Tom Hollands on a16z Substack (Jan 27, 2026) notes the "title arbitrage" lens and dates the shift to 2011.' },
      { period: '2016+', title: 'Platform Standardization', desc: 'Until roughly 2016, Palantir employed more FDEs than core software engineers. The launch of Foundry turned repeated field learnings into reusable platform primitives.' },
      { period: '2023 to 2024', title: 'Agentic AI Wave', desc: 'Cresta built its FDE team in 2023 and OpenAI stood up its FDE org in 2024 as agents collided with messy enterprise stacks.' },
      { period: '2025', title: 'FDPM Emerges', desc: 'Dedicated Forward Deployed Product Managers appeared alongside FDEs to decide what to automate, what counts as done, and what to refuse as a one-off.' },
      { period: '2026', title: 'Multi-Billion Push', desc: 'OpenAI launched its $4B+ Deployment Co. acquiring Tomoro (May 2026); Ode with Anthropic formed a $1.5B JV with Blackstone and Hellman & Friedman (May 2026, announced July 15, 2026); AWS committed $1B and Microsoft $2.5B (6,000 embedded engineers) in June to July 2026; Mind the Product published its landmark FDPM explainer (Oct 19, 2026).' }
    ];

    // TAB 3 DATA
    const ROLES_DATA = {
      fdpm: { name: 'FDPM (Evolved Echo)', focus: 'What, why & account value', own: 'Customer outcomes & adoption', scope: 'Strategic account(s)', out: 'Scope, prototypes, specs, ROI', tech: 'Logs, APIs, evals, prototyping', loop: 'Feeds repeatable core bets', stay: 'Yes, through steady-state', fail: 'Becoming bespoke consulting' },
      fde: { name: 'FDE (Delta)', focus: 'How to build & ship', own: 'Live code & integrations', scope: '1 customer live stack', out: 'Code, APIs, RAG, evals', tech: 'Production engineering', loop: 'Field fixes & edge cases', stay: 'Yes, through go-live', fail: 'One-off hacks never generalized' },
      core: { name: 'Core / Traditional PM', focus: 'Broad market roadmap', own: 'Multi-tenant product area', scope: 'All customers', out: 'PRDs, features, vision', tech: 'Conceptual & analytics', loop: 'Market research & telemetry', stay: 'Ongoing product lifecycle', fail: 'Building unused features' },
      sa: { name: 'Solutions Architect', focus: 'Fit existing product', own: 'Pre-sales technical design', scope: 'Per-deal architecture', out: 'Diagrams & configurations', tech: 'Deep APIs & integrations', loop: 'Ad-hoc / limited', stay: 'No, project-based', fail: 'Over-promising unbuilt features' },
      cons: { name: 'Consultant', focus: 'Advisory recommendations', own: 'Deliverable & roadmap deck', scope: 'Fixed engagement', out: 'Strategy decks & advice', tech: 'Conceptual / domain', loop: 'None after exit', stay: 'No, exits before steady-state', fail: 'Recommendations sit on a shelf' },
      aipm: { name: 'AI PM', focus: 'Market-wide AI capabilities', own: 'Model UX & eval harness', scope: 'Entire AI product line', out: 'Prompts, evals, agent flows', tech: 'RAG, agents, benchmarks', loop: 'Eval sampling & feedback', stay: 'Ongoing model iteration', fail: 'Demo magic failing live traffic' }
    };
    const ROLE_DIMS = [
      ['focus', 'Core Focus'], ['own', 'Ownership'], ['scope', 'Scope'],
      ['out', 'Primary Output'], ['tech', 'Technical Depth'], ['loop', 'Feedback Loop'],
      ['stay', 'Stay Until Value?'], ['fail', 'Typical Failure Mode']
    ];
    const FLIP_CARDS = [
      { role: 'FDPM', assume: 'Just a relabeled Customer Success Manager.', reality: 'Owns live workflow outcomes, says no to non-generalizable asks, and feeds core product bets.' },
      { role: 'FDE', assume: 'A temporary contractor who leaves after setup.', reality: 'Ships production code on messy real data and hardens platform primitives from the field.' },
      { role: 'Core PM', assume: 'Always closest to customer pain.', reality: 'Sees aggregated signals; relies on FDPM and FDE pods for deep frontline operational truth.' },
      { role: 'Solutions Architect', assume: 'Same job as an FDPM.', reality: 'Fits the existing product during deals; rarely stays accountable for post-sale behavior change.' },
      { role: 'Consultant', assume: 'Embedded identically to forward-deployed pods.', reality: 'Recommends and exits; does not feed recurring insights into a shared software platform.' },
      { role: 'AI PM', assume: 'Only needs prompt engineering.', reality: 'Owns multi-tenant eval harnesses, latency, cost per task, and reliability across edge cases.' }
    ];
    const ENG_COMPARE = [
      ['Builds products', 'Solves business problems'],
      ['Works from tickets', 'Works from ambiguity'],
      ['Internal stakeholders', 'Customer stakeholders'],
      ['Optimizes systems', 'Optimizes outcomes'],
      ['Measures uptime', 'Measures adoption'],
      ['Ships features', 'Ships transformation'],
      ['Works on platform', 'Works in live production environments'],
      ['Model focused', 'Context focused']
    ];

    // TAB 4 DATA (17 COMPANIES)
    const COMPANIES = [
      { name: 'Palantir', model: 'FDE-Led', type: 'Platform Vendor', product: 'Gotham, Foundry, AIP', tagline: 'Delta FDE + Echo Deployment Strategist model.', comp: 'Not publicly cited here', detail: 'Pioneer of the forward deployed model, pairing Delta (FDE) and Echo (Deployment Strategist). Reported +133% Q1 2026 US commercial growth YoY.' },
      { name: 'OpenAI', model: 'FDE-Led', type: 'Platform Vendor', product: 'Deployment Co. & Enterprise AI', tagline: '$4B+ May 2026, acquiring Tomoro (~150 specialists).', comp: 'Not publicly cited here', detail: 'Stood up its FDE org in 2024 and launched the OpenAI Deployment Company in May 2026 to embed teams directly inside enterprise accounts.' },
      { name: 'Anthropic', model: 'FDE-Led', type: 'Platform Vendor', product: 'Claude Enterprise & Ode JV', tagline: '$1.5B JV with Blackstone & Hellman & Friedman.', comp: 'Not publicly cited here', detail: 'Pairs Anthropic FDEs with Ode with Anthropic, a $1.5B joint venture formed May 2026 and announced July 15, 2026.' },
      { name: 'Salesforce', model: 'FDE-Led', type: 'Platform Vendor', product: 'Agentforce', tagline: 'Large FDE push; acquired Fin in Sept 2026.', comp: 'Not publicly cited here', detail: 'Scales Agentforce deployments via forward-deployed teams, expanded by acquiring Fin (formerly Intercom) in September 2026.' },
      { name: 'Databricks', model: 'FDE-Led', type: 'Platform Vendor', product: 'Data & AI Platform', tagline: '95 open FDE roles in Nov 2026 count.', comp: 'Not publicly cited here', detail: 'Embeds FDEs inside enterprise lakehouses to accelerate production AI and pipeline adoption.' },
      { name: 'Google Cloud', model: 'FDE-Led', type: 'Platform Vendor', product: 'Gemini Enterprise', tagline: 'Dedicated FDEs plus partner pods.', comp: 'Not publicly cited here', detail: 'Combines internal Gemini Enterprise FDEs with large partner deployment pods such as Accenture.' },
      { name: 'AWS', model: 'FDE-Led', type: 'Platform Vendor', product: 'Dedicated AI Unit', tagline: '$1B FDE investment reported 2026.', comp: 'Not publicly cited here', detail: 'Committed $1B in 2026 to stand up dedicated forward-deployed engineering units.' },
      { name: 'Microsoft', model: 'FDE-Led', type: 'Platform Vendor', product: 'Dedicated AI Unit', tagline: '$2.5B / 6,000 embedded engineers reported 2026.', comp: 'Not publicly cited here', detail: 'Reported $2.5B investment to embed 6,000 engineers directly inside customer organizations.' },
      { name: 'SAP', model: 'FDE-Led', type: 'Platform Vendor', product: 'Enterprise Cloud & AI', tagline: 'Forward deployed programs (Mind the Product Oct 2026).', comp: 'Not publicly cited here', detail: 'Runs forward-deployed enterprise initiatives connecting core ERP workflows with AI capabilities.' },
      { name: 'Scale AI', model: 'FDPM + FDE Pod', type: 'Platform Vendor', product: 'Enterprise & Public Sector', tagline: 'Explicitly frames FDPM as "not a roadmap PM, CSM, or SE".', comp: 'Not publicly cited here', detail: 'Pairs FDEs with FDPMs across enterprise and public sector accounts to drive live outcomes and feed lessons back to core platform teams.' },
      { name: 'Fin, formerly Intercom', model: 'FDPM + FDE Pod', type: 'Platform Vendor', product: 'Fin AI Agent', tagline: 'Rebranded May 2026; acquired by Salesforce Sept 2026.', comp: 'Not publicly cited here', detail: 'Hires both FDEs and FDPMs for strategic Fin AI Agent deployments across US and European hubs.' },
      { name: 'Cresta', model: 'FDPM + FDE Pod', type: 'Platform Vendor', product: 'AI Agent CX / Contact Center', tagline: 'FDEs since 2023 + FDPM & Associate FDPM.', comp: 'Not publicly cited here', detail: 'Deploys paired FDE and FDPM pods to tune live contact-center voice and chat agents.' },
      { name: 'Abridge', model: 'FDPM + FDE Pod', type: 'Platform Vendor', product: 'Healthcare Clinical AI', tagline: 'On-site FDPM pods with clinicians and CMIOs.', comp: 'Not publicly cited here', detail: 'Embeds FDPM pods inside hospitals alongside clinicians, CMIOs, and EHR integration teams.' },
      { name: 'Adobe', model: 'FDPM + FDE Pod', type: 'Platform Vendor', product: 'Enterprise AI', tagline: 'Advertising FDPM roles (Mind the Product Oct 2026).', comp: 'Not publicly cited here', detail: 'Hires forward-deployed product managers to drive adoption inside enterprise creative and marketing workflows.' },
      { name: 'Accenture', model: 'FDPM + FDE Pod', type: 'AI-Native Services / Consulting', product: 'Agentic Harness Delivery', tagline: 'FDPM Consultants + 1,000 Gemini Enterprise FDEs.', comp: 'Not publicly cited here', detail: 'Combines systems-integration reach with specialized FDPM Consultants building agent harnesses and prototypes.' },
      { name: 'Tribe AI', model: 'FDPM + FDE Pod', type: 'AI-Native Services / Consulting', product: 'OpenAI & Anthropic Partner Services', tagline: '80/20 client vs internal split; NY, SF, Lisbon.', comp: 'Senior FDPM: $200K to $300K TCC + equity', detail: 'SOC 2 Type II & Microsoft SSPA AI-native services firm. Live US/Remote Senior FDPM role ($200K to $300K TCC + equity). Sister roles: FD AI Architect ($270K to $340K TCC) and FD AI Engineer ($190K to $280K TCC).', url: 'https://www.tribe.ai/careers/forward-deployed-product-manager' },
      { name: 'SpruceID / Spruce Systems, Inc.', model: 'FDPM + FDE Pod', type: 'Public Sector', product: 'Digital Identity & Credentialing', tagline: 'West Region / US Remote; substantial travel.', comp: 'FDPM: $150K to $250K', detail: 'Privacy-preserving digital identity and credentialing for state governments. Requires substantial travel and government background check.', url: 'https://jobs.ashbyhq.com/spruceid/4fd92fe1-2818-46da-90a1-66e8f5ed66f4' }
    ];

    // TAB 5 DATA (AGGREGATED JD)
    const JD_ARCHS = {
      blended: {
        name: 'Blended Master Archetype',
        split: [80, 20],
        splitLabels: ['80% Embedded Client Engagement', '20% Internal Product Generalization'],
        location: 'Remote (US / EU hubs) with 25% to 50% on-site travel',
        compNote: '$150K to $300K+ TCC + equity (synthesized range)',
        overview: 'Embed directly inside strategic customer organizations to turn complex AI and data software into measurable production outcomes, while feeding repeatable field evidence back to the core product team.'
      },
      services: {
        name: 'Enterprise AI Services (Tribe AI Pattern)',
        split: [80, 20],
        splitLabels: ['80% Client Engagement (C-Suite & Delivery)', '20% Internal Product Initiatives'],
        location: 'US / Remote (NY, SF, Lisbon hubs); SOC 2 Type II & Microsoft SSPA',
        compNote: '$200K to $300K TCC + equity (live Tribe AI Senior FDPM)',
        overview: 'Partner with Fortune 1000 enterprises across the OpenAI and Anthropic ecosystems. Lead technical discovery, rapid prototyping, C-suite delivery, and ongoing value realization with a consulting and services pedigree.'
      },
      public: {
        name: 'Public Sector & Regulated (SpruceID Pattern)',
        split: [75, 25],
        splitLabels: ['75% Agency & Ecosystem Rollout', '25% Platform Feedback & Compliance'],
        location: 'US Remote (West Region); substantial travel & gov background check',
        compNote: '$150K to $250K (live SpruceID FDPM)',
        overview: 'Operate as a zero-to-one, founder-like PM with no large TPM buffer. Own privacy-preserving identity and credentialing deployments across state agencies, issuers, verifiers, and end users.'
      },
      pod: {
        name: 'AI SaaS Platform Pod (Scale / Cresta / Fin / Abridge)',
        split: [65, 35],
        splitLabels: ['65% Paired Pod Rollout (1 FDPM : 2 to 3 FDEs)', '35% Core Primitives, Evals & Guardrails'],
        location: 'Hybrid or Remote (US / UK / EU hubs)',
        compNote: 'Synthesized platform guidance ($160K to $290K+)',
        overview: 'Partner in a product trio alongside Forward Deployed Engineers and Core Platform PMs to ship reliable AI agents, define evals and guardrails, and decide strictly what stays custom versus what becomes core.'
      }
    };
    const JD_SEN = {
      mid: { label: 'Associate / Mid', yrs: '3 to 5 years (synthesized guidance)' },
      senior: { label: 'Senior', yrs: '6 to 10+ years' },
      lead: { label: 'Lead / Principal', yrs: '10+ years' }
    };
    const JD_RESP = [
      { g: 'Customer-Embedded Discovery', src: 'Mind the Product', items: ['Shadow frontline users and executives directly to map real operational workflows beyond written tickets.', 'Separate surface-level asks from core business bottlenecks.'] },
      { g: 'End-to-End Ownership & Prototyping', src: 'SpruceID', items: ['Own delivery from user experience through APIs, integrations, and rollout without relying on large TPM buffers.', 'Build rapid prototypes to validate assumptions on real data early.'] },
      { g: 'Hands-On Research & Eval Fluency', src: 'Tribe AI', items: ['Inspect conversation logs, SQL queries, latency, and evaluation metrics directly alongside engineers.', 'Define measurable success baselines, guardrails, and escalation rules.'] },
      { g: 'Ecosystem & Value Realization', src: 'SpruceID', items: ['Align multi-sided stakeholders (internal teams, issuers, verifiers, agencies, end users) to drive real adoption.', 'Stay accountable through production go-live and steady-state ROI.'] },
      { g: 'Core Product Feedback Loop', src: 'Market Pattern', items: ['Apply an explicit multi-account bar to decide what stays custom versus what becomes core platform capability.', 'Document field lessons into reusable templates, playbooks, and eval datasets.'] },
      { g: 'Judgment: Pace vs Risk', src: 'Market Pattern', items: ['Balance rapid pilot learning against non-negotiable security, privacy, and compliance constraints.', 'Hold executive trust while declining one-off feature requests that hurt platform coherence.'] }
    ];
    const JD_QUALS = [
      { id: 'q1', text: 'Track record of customer-embedded product delivery, consulting, or zero-to-one founder execution.', src: 'Tribe AI' },
      { id: 'q2', text: 'Technical fluency: able to read logs, SQL, APIs, and eval metrics alongside engineers.', src: 'Market Pattern' },
      { id: 'q3', text: 'Hands-on user research and rapid prototyping without a large support or TPM buffer.', src: 'SpruceID' },
      { id: 'q4', text: 'Executive communication credibility across C-suite buyers, agency directors, and technical leads.', src: 'Tribe AI' },
      { id: 'q5', text: 'Commercial judgment to say no to non-generalizable custom requests while keeping trust intact.', src: 'Mind the Product' },
      { id: 'q6', text: 'Comfort navigating regulated, security-reviewed, or public-sector stakeholder environments.', src: 'SpruceID' }
    ];
    const JD_NICE = [
      'Experience deploying agentic AI workflows, RAG pipelines, or LLM evaluation suites.',
      'Background in public sector, healthcare, fintech, or enterprise identity/security.',
      'Comfort with travel and on-site executive workshops.'
    ];
    const JD_QUESTIONS = [
      'How do field feature requests enter the core product backlog?',
      'How much engineering capacity is reserved for field referrals?',
      'How will my performance actually be measured?',
      'How empowered am I to build custom configs or prototypes?',
      'Can I make core product commitments that feature teams will honor?'
    ];

    // TAB 6 DATA
    const RADAR_DIMS = [
      { k: 'disc', l: 'Discovery & Domain Context' },
      { k: 'tech', l: 'Technical & Codebase Fluency' },
      { k: 'eval', l: 'AI Evals & Agent Workflows' },
      { k: 'comm', l: 'Commercial Judgment & Saying No' },
      { k: 'exec', l: 'Executive & Stakeholder Trust' },
      { k: 'gov', l: 'Governance & Data Foundations' }
    ];
    const STACK_LAYERS = [
      { n: '1. Business Layer', tint: 'bg-tintamber', t: 'Process design, stakeholder management, ROI analysis', note: 'Where FDPMs scope business value and align frontline incentives.' },
      { n: '2. Data Layer', tint: 'bg-tintblue', t: 'SQL, Snowflake, Databricks, BigQuery, data quality & lineage', note: 'Fixing messy production skew before tuning prompts or agents.' },
      { n: '3. AI Layer', tint: 'bg-tintgreen', t: 'RAG, agents, embeddings, vector databases, LLMs, evals', note: 'Defining reliability guardrails and real-world evaluation rubrics.' },
      { n: '4. Platform Layer', tint: 'bg-tintplum', t: 'AWS, Azure, GCP, Kubernetes, APIs', note: 'Hardening latency, security, and live integration reliability.' },
      { n: '5. Governance Layer', tint: 'bg-white', t: 'Metadata, lineage, security, observability, compliance', note: 'Navigating SOC 2, privacy reviews, and audit trails.' }
    ];
    const TRANSITIONS = {
      de: { label: 'Data Engineer to FDE/FDPM', have: ['SQL & data foundations', 'Pipelines & observability', 'Warehouses', 'Data quality & governance'], build: ['RAG & retrieval systems', 'Agent workflows', 'Evaluation frameworks', 'Customer-facing problem solving'] },
      ai: { label: 'AI Engineer to FDE/FDPM', have: ['Models & LLMs', 'Prompting', 'AI frameworks', 'Evaluation basics'], build: ['Business context', 'Enterprise systems & ACLs', 'Deployment ownership', 'Stakeholder alignment'] },
      cloud: { label: 'Cloud Engineer to FDE/FDPM', have: ['Cloud infrastructure', 'Security & IAM', 'Scaling', 'Observability'], build: ['AI systems', 'Retrieval pipelines', 'Evaluation rubrics', 'Customer workflows'] },
      pm: { label: 'Traditional PM to FDPM', have: ['Problem framing', 'Prioritization', 'User discovery', 'Stakeholder management'], build: ['Reading logs, APIs & evals', 'Rapid AI prototyping', 'Multi-account generalization bar', 'Security & procurement fluency'] }
    };
    const SCHEMA_PRINCIPLES = [
      { t: '1. Backward compatibility is non-negotiable', d: 'Add columns, never remove. Avoid breaking downstream live consumers.' },
      { t: '2. Test with real data, not mock schemas', d: 'Edge cases hide in production, never in clean demo fixtures.' },
      { t: '3. Document every change, every time', d: 'Future you and the next teammate entering the account will thank present you.' },
      { t: '4. Automate schema validation in CI/CD', d: 'Automate what you cannot afford to forget before code touches production.' },
      { t: '5. Monitor drift, not just failures', d: 'Silent data corruption and retrieval drift are worse than obvious breakage.' }
    ];

    // TAB 7 DATA
    const SOURCES = [
      { tag: 'Article · Oct 19, 2026', title: 'Mind the Product: "What is a Forward Deployed Product Manager, anyway?" by Caroline Clark', url: 'https://www.mindtheproduct.com/what-is-a-forward-deployed-product-manager-anyway/' },
      { tag: 'Live JD · Careers', title: 'Tribe AI: Forward Deployed Product Manager (live listing)', url: 'https://www.tribe.ai/careers/forward-deployed-product-manager' },
      { tag: 'Legacy Slug Note', title: 'Tribe AI: /careers/forward-deployed-product-manager-lead (returns "Role not found", consolidated into live slug above)', url: 'https://www.tribe.ai/careers/forward-deployed-product-manager' },
      { tag: 'Live JD · Ashby', title: 'SpruceID / Spruce Systems, Inc.: Forward Deployed Product Manager', url: 'https://jobs.ashbyhq.com/spruceid/4fd92fe1-2818-46da-90a1-66e8f5ed66f4' },
      { tag: 'Newsletter', title: 'The Pragmatic Engineer: "The Pulse: Forward deployed engineering heats up again"', url: 'https://lnkd.in/eWqBqaZa' },
      { tag: 'Press', title: 'Salesforce Newsroom: "Forward Deployed Engineers Are Proving AI Makes Tech Jobs More Human"', url: 'https://lnkd.in/euTvmCMw' },
      { tag: 'Market Data', title: 'Indeed data (643 to 5,330 postings, Apr 2025 to Apr 2026) & MIT State of AI in Business 2025 (95% pilots)', url: 'https://lnkd.in/eWqBqaZa' },
      { tag: 'EU Jobs Board', title: 'The Bench EU dataset (170 live roles, 98 companies, Jan 1 to Jul 62 new/month)', url: 'https://www.mindtheproduct.com/what-is-a-forward-deployed-product-manager-anyway/' }
    ];
    const FACT_CHECKS = [
      { t: '1. Author correction: Tom Hollands', d: 'Mind the Product attributed the "title arbitrage" essay to "Ben Hollands" on a16z Substack; the actual author of "Forward-deployed Job Titles" (Jan 27, 2026) is Tom Hollands (dating Palantir shift to 2011).' },
      { t: '2. Mind the Product inline table note', d: 'The inline Traditional PM vs FDPM table did not render in fetched text, so only its headline summary ("a traditional PM owns a product, while an FDPM owns outcomes for a customer account") is cited from that piece.' },
      { t: '3. Tribe AI -lead URL consolidated', d: 'The Tribe AI -lead URL is dead ("Role not found"); verified data comes from its active /careers/forward-deployed-product-manager listing.' },
      { t: '4. Original infographic credit', d: 'Original FDE infographic data attributed to Pooja Jain, Data Architect.' }
    ];

    // HELPERS
    function switchTab(id) {
      document.querySelectorAll('.nav-pill').forEach(b => {
        const on = b.dataset.tab === id;
        b.className = on
          ? 'nav-pill px-3.5 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-all bg-ink text-white shadow-sm'
          : 'nav-pill px-3.5 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-all text-slatebody hover:bg-white hover:text-ink';
      });
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === 'tab-' + id));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => Object.values(charts).forEach(ch => ch && ch.resize()), 60);
    }

    function showToast(msg) {
      const t = document.getElementById('toast');
      document.getElementById('toastText').textContent = msg;
      t.classList.add('show');
      setTimeout(() => t.classList.remove('show'), 2200);
    }

    function copyText(txt, msg = 'Copied to clipboard') {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => showToast(msg)).catch(() => fallbackCopy(txt, msg));
      } else fallbackCopy(txt, msg);
    }
    function fallbackCopy(txt, msg) {
      const ta = document.createElement('textarea');
      ta.value = txt; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); showToast(msg); } catch (e) {}
      document.body.removeChild(ta);
    }
    function copyLinkedInURL() { copyText(LINKEDIN_URL, 'LinkedIn URL copied'); }

    // TAB 1 RENDER
    function renderKPIs() {
      document.getElementById('kpiGrid').innerHTML = KPIS.map((k, i) => `
        <button onclick="openKPI(${i})" class="${k.tint} soft-card soft-card-hover p-6 text-left space-y-2">
          <div class="font-mono text-2xl md:text-3xl font-semibold text-ink"><span class="kpi-val" data-i="${i}">${k.prefix || ''}0${k.suffix || ''}</span></div>
          <div class="text-xs font-semibold text-ink leading-snug">${k.label}</div>
          <div class="text-[11px] text-slatebody">${k.sub}</div>
        </button>
      `).join('');
      document.querySelectorAll('.kpi-val').forEach(el => {
        const k = KPIS[Number(el.dataset.i)];
        const start = performance.now();
        function step(now) {
          const p = Math.min(1, (now - start) / 850);
          const v = k.num * (1 - Math.pow(1 - p, 3));
          el.textContent = (k.prefix || '') + (k.decimals ? v.toFixed(k.decimals) : Math.round(v)) + (k.suffix || '');
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }
    function openKPI(i) {
      document.getElementById('kpiPopoverText').textContent = KPIS[i].src;
      document.getElementById('kpiPopover').classList.remove('hidden');
    }

    function setVelocityChart(mode) {
      const us = mode === 'us';
      document.getElementById('toggleUSChart').className = us ? 'px-3 py-1 rounded-full text-xs font-semibold bg-ink text-white transition-all' : 'px-3 py-1 rounded-full text-xs font-semibold text-slatebody hover:text-ink transition-all';
      document.getElementById('toggleEUChart').className = !us ? 'px-3 py-1 rounded-full text-xs font-semibold bg-ink text-white transition-all' : 'px-3 py-1 rounded-full text-xs font-semibold text-slatebody hover:text-ink transition-all';
      if (charts.velocity) {
        charts.velocity.data.labels = us ? ['April 2025', 'April 2026'] : ['January 2026', 'July 2026'];
        charts.velocity.data.datasets[0].data = us ? [643, 5330] : [1, 62];
        charts.velocity.data.datasets[0].backgroundColor = us ? ['#94A3B8', '#0E7C7B'] : ['#94A3B8', '#1B7F5C'];
        charts.velocity.update();
      }
      document.getElementById('velocityCaption').textContent = us
        ? 'Indeed data: US FDE postings jumped from 643 in April 2025 to 5,330 in April 2026 (+729% YoY).'
        : 'The Bench (verified endpoints only): new monthly EU postings rose from 1 in January 2026 to 62 in July 2026 (170 live roles across 98 companies by end of July 2026).';
    }

    function renderPoll() {
      const vote = localStorage.getItem('fdpm_poll_2030');
      const opts = [
        { k: 'build', l: 'Building AI', pct: 28 },
        { k: 'deploy', l: 'Deploying AI successfully', pct: 72 }
      ];
      const box = document.getElementById('pollOptions');
      const reset = document.getElementById('pollReset');
      if (!vote) {
        reset.classList.add('hidden');
        box.innerHTML = opts.map(o => `<button onclick="castVote('${o.k}')" class="p-5 rounded-2xl bg-canvas hover:bg-tintblue text-left text-sm font-semibold text-ink transition-all shadow-sm">${o.l}</button>`).join('');
      } else {
        reset.classList.remove('hidden');
        box.innerHTML = opts.map(o => `
          <div class="space-y-1.5 p-4 rounded-2xl bg-canvas">
            <div class="flex justify-between text-xs font-semibold text-ink"><span>${o.l}${vote === o.k ? ' (Your vote)' : ''}</span><span class="font-mono text-tealbrand">${o.pct}%</span></div>
            <div class="w-full h-3 rounded-full bg-white overflow-hidden"><div class="h-full rounded-full ${o.k === 'deploy' ? 'bg-tealbrand' : 'bg-slate-400'} transition-all duration-500" style="width:${o.pct}%"></div></div>
          </div>
        `).join('');
      }
    }
    function castVote(k) { try { localStorage.setItem('fdpm_poll_2030', k); } catch (e) {} renderPoll(); }
    function resetPoll() { try { localStorage.removeItem('fdpm_poll_2030'); } catch (e) {} renderPoll(); }

    // TAB 2 RENDER
    function selectTimeline(i) {
      document.getElementById('timelineNodes').innerHTML = TIMELINE.map((t, idx) => `
        <button onclick="selectTimeline(${idx})" class="p-4 rounded-2xl text-left transition-all shadow-sm ${idx === i ? 'bg-ink text-white' : 'bg-white text-ink hover:bg-tintblue'}">
          <div class="font-mono text-[10px] font-semibold ${idx === i ? 'text-teal-300' : 'text-tealbrand'}">${t.period}</div>
          <div class="text-xs font-semibold mt-1">${t.title}</div>
        </button>
      `).join('');
      const item = TIMELINE[i];
      document.getElementById('timelineDetail').innerHTML = `
        <div class="font-mono text-xs font-semibold uppercase tracking-wider text-tealbrand">${item.period}</div>
        <h3 class="font-serif text-2xl md:text-3xl font-medium text-ink">${item.title}</h3>
        <p class="text-sm md:text-base text-slatebody leading-relaxed">${item.desc}</p>
      `;
    }

    function setCaseStudy(mode) {
      const trad = mode === 'trad';
      document.getElementById('csBtnTrad').className = trad ? 'px-4 py-1.5 rounded-full text-xs font-semibold bg-ink text-white transition-all' : 'px-4 py-1.5 rounded-full text-xs font-semibold text-slatebody hover:text-ink transition-all';
      document.getElementById('csBtnEmb').className = !trad ? 'px-4 py-1.5 rounded-full text-xs font-semibold bg-ink text-white transition-all' : 'px-4 py-1.5 rounded-full text-xs font-semibold text-slatebody hover:text-ink transition-all';
      document.getElementById('csSvg').innerHTML = trad
        ? `<svg viewBox="0 0 360 110" class="w-full max-w-sm">
            <rect x="10" y="34" width="94" height="42" rx="12" fill="#FFFFFF" stroke="#102A43" stroke-opacity="0.14" stroke-width="1.5"/>
            <text x="57" y="59" text-anchor="middle" font-size="11" fill="#102A43" font-family="Plus Jakarta Sans">Search</text>
            <line x1="104" y1="55" x2="133" y2="55" stroke="#94A3B8" stroke-width="2"/>
            <rect x="133" y="34" width="94" height="42" rx="12" fill="#FFFFFF" stroke="#102A43" stroke-opacity="0.14" stroke-width="1.5"/>
            <text x="180" y="59" text-anchor="middle" font-size="11" fill="#102A43" font-family="Plus Jakarta Sans">Checkout</text>
            <line x1="227" y1="55" x2="256" y2="55" stroke="#94A3B8" stroke-width="2"/>
            <rect x="256" y="34" width="94" height="42" rx="12" fill="#FDF5ED" stroke="#C97A2B" stroke-width="1.5"/>
            <text x="303" y="59" text-anchor="middle" font-size="10.5" fill="#C97A2B" font-family="Plus Jakarta Sans">Upsell (Skipped)</text>
          </svg>`
        : `<svg viewBox="0 0 360 150" class="w-full max-w-sm">
            <circle cx="105" cy="75" r="38" fill="#EDF5F1" stroke="#1B7F5C" stroke-width="2"/>
            <text x="105" y="79" text-anchor="middle" font-size="11" font-weight="600" fill="#102A43" font-family="Plus Jakarta Sans">Trip Hub</text>
            <line x1="143" y1="60" x2="210" y2="38" stroke="#1B7F5C" stroke-width="2"/>
            <line x1="143" y1="90" x2="210" y2="112" stroke="#0E7C7B" stroke-width="2"/>
            <rect x="210" y="18" width="135" height="38" rx="12" fill="#FFFFFF" stroke="#1B7F5C" stroke-width="1.5"/>
            <text x="277" y="41" text-anchor="middle" font-size="11" fill="#102A43" font-family="Plus Jakarta Sans">Non-Linear Flow</text>
            <rect x="210" y="94" width="135" height="38" rx="12" fill="#EEF3F7" stroke="#0E7C7B" stroke-width="1.5"/>
            <text x="277" y="117" text-anchor="middle" font-size="11" fill="#102A43" font-family="Plus Jakarta Sans">Post-Booking Email</text>
          </svg>`;
      document.getElementById('csCopy').innerHTML = trad
        ? `<div class="font-mono text-[11px] uppercase font-semibold text-amberbrand">What Remote Support Missed</div>
           <h4 class="font-serif text-xl font-medium text-ink">Checkout Upsells Were Skipped</h4>
           <p class="text-sm text-slatebody leading-relaxed">Remote requirements assumed advisors booked linearly from search to checkout, missing that frontline advisors worked non-linearly and skipped checkout upsells.</p>`
        : `<div class="font-mono text-[11px] uppercase font-semibold text-emeraldbrand">What Embedded FDPM Discovered</div>
           <h4 class="font-serif text-xl font-medium text-ink">Hub &amp; Spoke + Post-Booking Email</h4>
           <p class="text-sm text-slatebody leading-relaxed">Shadowing advisors directly led to a hub and spoke booking flow paired with post-booking email upsells, then generalizing that validated pattern back to core.</p>`;
    }

    // TAB 3 RENDER
    function renderRolePills() {
      document.getElementById('roleFilterPills').innerHTML = Object.keys(ROLES_DATA).map(k => {
        const on = selectedRoles.includes(k);
        return `<button onclick="toggleRole('${k}')" class="px-4 py-1.5 rounded-full text-xs font-semibold transition-all shadow-sm ${on ? 'bg-ink text-white' : 'bg-white text-slatebody hover:text-ink'}">${ROLES_DATA[k].name}</button>`;
      }).join('');
      const head = `<thead><tr class="bg-tintblue text-[11px] font-mono uppercase tracking-wider text-slatebody"><th class="p-4">Dimension</th>${selectedRoles.map(k => `<th class="p-4 text-ink">${ROLES_DATA[k].name}</th>`).join('')}</tr></thead>`;
      const body = `<tbody>${ROLE_DIMS.map(([key, label], i) => `<tr class="${i % 2 === 0 ? 'bg-white' : 'bg-canvas'}"><td class="p-4 text-sm font-semibold text-ink whitespace-nowrap">${label}</td>${selectedRoles.map(k => `<td class="p-4 text-sm text-slatebody">${ROLES_DATA[k][key]}</td>`).join('')}</tr>`).join('')}</tbody>`;
      document.getElementById('roleMatrix').innerHTML = head + body;
    }
    function toggleRole(k) {
      if (selectedRoles.includes(k)) {
        if (selectedRoles.length <= 2) { showToast('Keep at least 2 roles selected'); return; }
        selectedRoles = selectedRoles.filter(x => x !== k);
      } else selectedRoles.push(k);
      renderRolePills();
    }

    function renderFlipCards() {
      document.getElementById('flipCardsGrid').innerHTML = FLIP_CARDS.map(c => `
        <div class="flip-wrap" onclick="this.classList.toggle('flipped')">
          <div class="flip-inner">
            <div class="flip-face flip-front">
              <div class="font-mono text-[10px] uppercase tracking-wider text-tealbrand font-semibold">${c.role} · What people assume</div>
              <div class="font-serif text-lg font-medium text-ink">${c.assume}</div>
              <div class="text-xs font-semibold text-slatebody">Click to flip for reality</div>
            </div>
            <div class="flip-face flip-back">
              <div class="font-mono text-[10px] uppercase tracking-wider text-emeraldbrand font-semibold">${c.role} · Reality in the field</div>
              <div class="text-sm font-medium text-ink leading-relaxed">${c.reality}</div>
              <div class="text-xs text-slatebody">Click to flip back</div>
            </div>
          </div>
        </div>
      `).join('');
    }

    function renderEngCompare() {
      document.getElementById('engCompareGrid').innerHTML = ENG_COMPARE.map(([trad, fde]) => `
        <div class="soft-card p-5 grid grid-cols-2 gap-4 items-center">
          <div class="text-xs text-slatebody"><span class="font-mono text-[10px] uppercase block text-mutedstone">Traditional Eng.</span><strong class="text-ink">${trad}</strong></div>
          <div class="rounded-xl bg-tintgreen p-3 text-xs"><span class="font-mono text-[10px] uppercase block text-emeraldbrand">FDE</span><strong class="text-ink">${fde}</strong></div>
        </div>
      `).join('');
    }

    // TAB 4 RENDER
    const COMP_CATS = ['All (17)', 'FDE-Led (9)', 'FDPM + FDE Pod (8)', 'Platform Vendor', 'AI-Native Services / Consulting', 'Public Sector'];
    function renderCompanyFilters() {
      document.getElementById('companyFilters').innerHTML = COMP_CATS.map(c => {
        const key = c.replace(/ \(\d+\)$/, '');
        const on = key === currentCompanyFilter;
        return `<button onclick="currentCompanyFilter='${key}';renderCompanyFilters();renderCompanies();" class="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all shadow-sm ${on ? 'bg-ink text-white' : 'bg-white text-slatebody hover:text-ink'}">${c}</button>`;
      }).join('');
    }
    function renderCompanies() {
      const q = (document.getElementById('companySearch').value || '').toLowerCase();
      const list = COMPANIES.filter(c => {
        const matchFilter = currentCompanyFilter === 'All' || c.model === currentCompanyFilter || c.type === currentCompanyFilter;
        const matchQuery = !q || (c.name + ' ' + c.product + ' ' + c.tagline).toLowerCase().includes(q);
        return matchFilter && matchQuery;
      });
      document.getElementById('companyGrid').innerHTML = list.map(c => `
        <button onclick="openDrawer('${c.name.replace(/'/g, "\\'")}')" class="soft-card soft-card-hover p-6 text-left flex flex-col justify-between gap-4">
          <div class="space-y-2.5">
            <div class="flex items-start justify-between gap-2">
              <h3 class="font-serif text-xl font-medium text-ink">${c.name}</h3>
              <span class="font-mono text-[10px] font-semibold px-2.5 py-1 rounded-full ${c.model === 'FDE-Led' ? 'bg-tintblue text-tealbrand' : 'bg-tintgreen text-emeraldbrand'} shrink-0">${c.model}</span>
            </div>
            <div class="text-xs font-semibold text-tealbrand">${c.product}</div>
            <p class="text-xs text-slatebody leading-relaxed">${c.tagline}</p>
          </div>
          <div class="text-xs font-semibold text-ink">View dossier</div>
        </button>
      `).join('');
    }
    function openDrawer(name) {
      const c = COMPANIES.find(x => x.name === name);
      if (!c) return;
      document.getElementById('drawerTag').textContent = `${c.model} · ${c.type}`;
      document.getElementById('drawerContent').innerHTML = `
        <div>
          <h3 class="font-serif text-3xl font-medium text-ink">${c.name}</h3>
          <div class="text-sm font-semibold text-tealbrand mt-1">${c.product}</div>
        </div>
        <div class="rounded-2xl bg-canvas p-5 text-sm text-slatebody leading-relaxed">${c.detail}</div>
        <div class="rounded-2xl bg-tintblue p-5 space-y-1">
          <div class="font-mono text-[10px] uppercase tracking-wider text-slatebody font-semibold">Compensation / Hiring Signal</div>
          <div class="text-sm font-semibold text-ink">${c.comp}</div>
        </div>
        ${c.url ? `<a href="${c.url}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center w-full px-5 py-3 rounded-full bg-ink text-white text-xs font-semibold hover:opacity-95 transition-opacity">Open live job listing</a>` : ''}
      `;
      document.getElementById('drawerOverlay').classList.add('open');
    }
    function closeDrawer() { document.getElementById('drawerOverlay').classList.remove('open'); }
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

    // TAB 5: AGGREGATED JD
    function setJDArch(a) {
      currentJDArch = a;
      document.querySelectorAll('.arch-pill').forEach(b => {
        b.className = b.dataset.arch === a ? 'arch-pill px-4 py-1.5 rounded-full text-xs font-semibold bg-ink text-white transition-all' : 'arch-pill px-4 py-1.5 rounded-full text-xs font-semibold bg-tintblue text-slatebody hover:text-ink transition-all';
      });
      renderJD();
    }
    function setJDSen(s) {
      currentJDSen = s;
      document.querySelectorAll('.sen-pill').forEach(b => {
        b.className = b.dataset.sen === s ? 'sen-pill px-3 py-1 rounded-full text-xs font-semibold bg-white text-ink shadow-sm transition-all' : 'sen-pill px-3 py-1 rounded-full text-xs font-semibold text-slatebody transition-all';
      });
      renderJD();
    }
    function toggleSelfMatchMode(on) {
      document.getElementById('matchSidebar').classList.toggle('hidden', !on);
      renderJD();
    }
    function getJDChecks() {
      try { return JSON.parse(localStorage.getItem('fdpm_jd_checks_v2') || '{}'); } catch (e) { return {}; }
    }
    function toggleJDCheck(id, val) {
      const m = getJDChecks(); m[id] = val;
      try { localStorage.setItem('fdpm_jd_checks_v2', JSON.stringify(m)); } catch (e) {}
      updateMatchUI();
    }
    function resetJDChecks() {
      try { localStorage.removeItem('fdpm_jd_checks_v2'); } catch (e) {}
      renderJD();
    }
    function updateMatchUI() {
      const m = getJDChecks();
      const total = JD_QUALS.length;
      const done = JD_QUALS.filter(q => m[q.id]).length;
      const pct = Math.round((done / total) * 100);
      document.getElementById('matchPct').textContent = pct + '%';
      document.getElementById('matchBar').style.width = pct + '%';
      document.getElementById('matchCount').textContent = `${done} of ${total} qualifications checked`;
      document.getElementById('matchTier').textContent = pct >= 80 ? 'Strong Match' : pct >= 50 ? 'Close the Gaps' : 'Transition Track';
      document.getElementById('matchTip').textContent = pct >= 80
        ? 'You match core FDPM criteria. Focus interview prep on concrete field outcomes and a documented "no" story.'
        : pct >= 50
          ? 'Solid foundation. Build one end-to-end agent prototype with real logs and evaluation metrics to stand out.'
          : 'Start by pairing your current strength with customer shadowing, SQL/API fluency, and small live pilots.';
    }

    function renderJD() {
      const a = JD_ARCHS[currentJDArch];
      const s = JD_SEN[currentJDSen];
      const selfMatchOn = document.getElementById('toggleSelfMatch').checked;
      const checks = getJDChecks();

      document.getElementById('jdDocument').innerHTML = `
        <div class="space-y-4">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tintgreen text-emeraldbrand font-mono text-[11px] font-semibold">${a.name} · ${s.label}</div>
          <h3 class="font-serif text-3xl md:text-4xl font-medium text-ink">Forward Deployed Product Manager</h3>
          <div class="flex flex-wrap gap-2 font-mono text-[11px]">
            <span class="px-3 py-1 rounded-full bg-tintblue text-ink">${a.compNote}</span>
            <span class="px-3 py-1 rounded-full bg-tintplum text-plumbrand">${s.yrs}</span>
            <span class="px-3 py-1 rounded-full bg-canvas text-slatebody">${a.location}</span>
          </div>
          <p class="text-sm md:text-base text-slatebody leading-relaxed pt-1">${a.overview}</p>
        </div>

        <div class="space-y-3">
          <div class="text-xs font-mono uppercase tracking-wider text-slatebody font-semibold">Time Allocation</div>
          <div class="w-full h-4 rounded-full overflow-hidden flex bg-tintblue">
            <div style="width:${a.split[0]}%" class="bg-tealbrand h-full"></div>
            <div style="width:${a.split[1]}%" class="bg-ink h-full"></div>
          </div>
          <div class="flex flex-wrap gap-5 text-xs font-medium text-slatebody">
            <span><strong class="text-tealbrand">●</strong> ${a.splitLabels[0]}</span>
            <span><strong class="text-ink">●</strong> ${a.splitLabels[1]}</span>
          </div>
        </div>

        <div class="rounded-2xl bg-tintamber p-6 space-y-1.5">
          <div class="font-mono text-[11px] uppercase tracking-wider text-amberbrand font-semibold">What This Role Is Not</div>
          <p class="text-sm text-ink leading-relaxed">Not a distant roadmap PM, not a Customer Success Manager (CSM), not a pre-sales Solutions Engineer (SE), and not a drop-off Consultant.</p>
        </div>

        <div class="space-y-5">
          <h4 class="font-serif text-2xl font-medium text-ink">Core Responsibilities</h4>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${JD_RESP.map(r => `
              <div class="rounded-2xl bg-canvas p-5 space-y-2">
                <div class="flex items-start justify-between gap-2">
                  <div class="text-sm font-semibold text-ink">${r.g}</div>
                  <span class="src-pill font-mono text-[10px] px-2 py-0.5 rounded-full bg-white text-slatebody shrink-0">[${r.src}]</span>
                </div>
                <ul class="space-y-1.5 text-xs text-slatebody leading-relaxed">${r.items.map(it => `<li>${it}</li>`).join('')}</ul>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="space-y-4">
          <h4 class="font-serif text-2xl font-medium text-ink">Must-Have Qualifications</h4>
          <div class="space-y-3">
            ${JD_QUALS.map(q => `
              <label class="flex items-start gap-3 p-3.5 rounded-2xl bg-canvas ${selfMatchOn ? 'cursor-pointer hover:bg-tintblue/70' : ''} transition-all">
                ${selfMatchOn ? `<input type="checkbox" ${checks[q.id] ? 'checked' : ''} onchange="toggleJDCheck('${q.id}', this.checked)" class="w-4 h-4 mt-0.5 accent-[#0E7C7B] rounded" />` : ''}
                <span class="text-sm text-slatebody flex-1">${q.text} <span class="src-pill font-mono text-[10px] ml-1.5 px-2 py-0.5 rounded-full bg-white text-slatebody">[${q.src}]</span></span>
              </label>
            `).join('')}
          </div>
        </div>

        <div class="rounded-2xl bg-tintwarm p-6 space-y-2">
          <h4 class="font-serif text-lg font-medium text-ink">Nice-to-Have &amp; Differentiators</h4>
          <ul class="space-y-1.5 text-xs text-slatebody">${JD_NICE.map(n => `<li>${n}</li>`).join('')}</ul>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="rounded-2xl bg-tintblue p-6 space-y-2">
            <h4 class="font-serif text-lg font-medium text-ink">Interview &amp; Evaluation Loop (Tribe AI 4-Step)</h4>
            <ol class="space-y-1.5 text-xs text-slatebody list-decimal list-inside">
              <li>Recruiter intro call</li>
              <li>Builder and co-founder interviews</li>
              <li>Realistic working session or take-home</li>
              <li>Direct decision</li>
            </ol>
          </div>
          <div class="rounded-2xl bg-tintgreen p-6 space-y-2">
            <h4 class="font-serif text-lg font-medium text-ink">5 Due-Diligence Questions to Ask</h4>
            <ul class="space-y-1.5 text-xs text-slatebody">${JD_QUESTIONS.map(q => `<li>${q}</li>`).join('')}</ul>
          </div>
        </div>
      `;
      updateMatchUI();
    }

    function buildJDMarkdown() {
      const a = JD_ARCHS[currentJDArch];
      const s = JD_SEN[currentJDSen];
      const includeLinkedIn = document.getElementById('toggleExportLinkedIn').checked;
      let md = `# Forward Deployed Product Manager: ${a.name} (${s.label})\n\n` +
        `* Experience: ${s.yrs}\n* Benchmark Compensation: ${a.compNote}\n* Location & Travel: ${a.location}\n\n` +
        `## About the Role\n${a.overview}\n\n` +
        `## What This Role Is Not\nNot a distant roadmap PM, Customer Success Manager (CSM), pre-sales Solutions Engineer (SE), or drop-off Consultant.\n\n` +
        `## Core Responsibilities\n` + JD_RESP.map(r => `* ${r.g}: ${r.items.join(' ')}`).join('\n') + `\n\n` +
        `## Must-Have Qualifications\n` + JD_QUALS.map(q => `* ${q.text}`).join('\n') + `\n\n` +
        `## Nice-to-Have\n` + JD_NICE.map(n => `* ${n}`).join('\n') + `\n\n` +
        `## 5 Due-Diligence Questions\n` + JD_QUESTIONS.map(q => `* ${q}`).join('\n') + `\n`;
      if (includeLinkedIn) {
        md += `\nSource hub & reach out on LinkedIn: ${LINKEDIN_URL}\n`;
      }
      return md;
    }
    function copyJDMarkdown() { copyText(buildJDMarkdown(), 'Markdown copied'); }
    function downloadJDMarkdown() {
      const blob = new Blob([buildJDMarkdown()], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = `FDPM_${currentJDArch}_${currentJDSen}.md`; a.click(); URL.revokeObjectURL(url);
      showToast('Downloaded .md file');
    }

    // TAB 6 RENDER
    function getRadarUser() {
      try { return JSON.parse(localStorage.getItem('fdpm_radar_v4')) || { disc: 4, tech: 3, eval: 3, comm: 4, exec: 4, gov: 3 }; }
      catch (e) { return { disc: 4, tech: 3, eval: 3, comm: 4, exec: 4, gov: 3 }; }
    }
    function renderRadarSliders() {
      const s = getRadarUser();
      const total = RADAR_DIMS.reduce((acc, d) => acc + s[d.k], 0);
      document.getElementById('radarScore').textContent = Math.round((total / (RADAR_DIMS.length * 5)) * 100) + '%';
      document.getElementById('radarSliders').innerHTML = RADAR_DIMS.map(d => `
        <div class="space-y-1.5">
          <div class="flex justify-between text-xs font-semibold text-ink"><span>${d.l}</span><span class="font-mono text-tealbrand" id="rv-${d.k}">${s[d.k]} / 5</span></div>
          <input type="range" min="1" max="5" step="1" value="${s[d.k]}" oninput="updateRadar('${d.k}', Number(this.value))" class="ed-slider w-full" />
        </div>
      `).join('');
    }
    function updateRadar(k, v) {
      const s = getRadarUser(); s[k] = v;
      try { localStorage.setItem('fdpm_radar_v4', JSON.stringify(s)); } catch (e) {}
      document.getElementById('rv-' + k).textContent = `${v} / 5`;
      const total = RADAR_DIMS.reduce((acc, d) => acc + s[d.k], 0);
      document.getElementById('radarScore').textContent = Math.round((total / (RADAR_DIMS.length * 5)) * 100) + '%';
      if (charts.radar) { charts.radar.data.datasets[0].data = RADAR_DIMS.map(d => s[d.k]); charts.radar.update(); }
    }

    function renderAccordions(id, items, isStack) {
      document.getElementById(id).innerHTML = items.map((x, i) => `
        <div class="acc-item soft-card overflow-hidden ${i === 0 ? 'open' : ''}">
          <button onclick="this.parentElement.classList.toggle('open')" class="w-full p-6 text-left flex items-center justify-between gap-4 ${isStack ? x.tint : ''}">
            <span class="text-sm font-semibold text-ink">${isStack ? x.n : x.t}</span>
            <svg class="acc-chevron w-4 h-4 text-slatebody shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
          </button>
          <div class="acc-content"><div class="acc-inner px-6 pb-6 pt-3 text-sm text-slatebody space-y-1.5">
            ${isStack ? `<div><strong class="text-ink">Tools:</strong> ${x.t}</div><div><strong class="text-tealbrand">Focus:</strong> ${x.note}</div>` : `<p>${x.d}</p>`}
          </div></div>
        </div>
      `).join('');
    }

    function setTransition(k) {
      document.getElementById('transTabs').innerHTML = Object.keys(TRANSITIONS).map(id => `
        <button onclick="setTransition('${id}')" class="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all shadow-sm ${id === k ? 'bg-ink text-white' : 'bg-white text-slatebody hover:text-ink'}">${TRANSITIONS[id].label}</button>
      `).join('');
      const d = TRANSITIONS[k];
      document.getElementById('transCards').innerHTML = `
        <div class="rounded-3xl bg-tintgreen p-7 space-y-4">
          <div class="font-mono text-[11px] uppercase tracking-wider text-emeraldbrand font-semibold">Already Have</div>
          <div class="flex flex-wrap gap-2">${d.have.map(x => `<span class="px-3 py-1.5 rounded-full bg-white text-xs font-medium text-ink shadow-sm">${x}</span>`).join('')}</div>
        </div>
        <div class="rounded-3xl bg-tintblue p-7 space-y-4">
          <div class="font-mono text-[11px] uppercase tracking-wider text-tealbrand font-semibold">Build Next</div>
          <div class="flex flex-wrap gap-2">${d.build.map(x => `<span class="px-3 py-1.5 rounded-full bg-white text-xs font-medium text-ink shadow-sm">${x}</span>`).join('')}</div>
        </div>
      `;
    }

    // TAB 7 RENDER
    function renderSources() {
      document.getElementById('sourcesGrid').innerHTML = SOURCES.map(s => `
        <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="soft-card soft-card-hover p-6 flex flex-col justify-between gap-3">
          <div class="space-y-2">
            <span class="font-mono text-[10px] uppercase tracking-wider text-tealbrand font-semibold">${s.tag}</span>
            <h4 class="text-sm font-semibold text-ink leading-snug">${s.title}</h4>
          </div>
          <span class="font-mono text-[11px] text-emeraldbrand">Open link</span>
        </a>
      `).join('');
      document.getElementById('factCheckGrid').innerHTML = FACT_CHECKS.map(f => `
        <div class="rounded-3xl bg-tintamber p-6 space-y-2">
          <h4 class="text-sm font-semibold text-ink">${f.t}</h4>
          <p class="text-xs text-slatebody leading-relaxed">${f.d}</p>
        </div>
      `).join('');
    }

    // CHARTS (NO borderDash anywhere)
    function initCharts() {
      if (typeof Chart === 'undefined') return;
      Chart.defaults.font.family = '"Plus Jakarta Sans", sans-serif';

      charts.velocity = new Chart(document.getElementById('chartVelocity'), {
        type: 'bar',
        data: {
          labels: ['April 2025', 'April 2026'],
          datasets: [{ data: [643, 5330], backgroundColor: ['#94A3B8', '#0E7C7B'], borderRadius: 10, maxBarThickness: 72 }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { grid: { display: false }, border: { display: false }, ticks: { color: '#486581' } },
            y: { beginAtZero: true, border: { display: false }, grid: { color: '#EEF3F7' }, ticks: { color: '#7B8794' } }
          }
        }
      });

      const betNotes = [
        'OpenAI Deployment Co. ($4.0B+, May 2026): Tomoro acquisition (~150 specialists) focused on embedded enterprise rollouts.',
        'Microsoft embedded engineers ($2.5B, reported 2026): 6,000 engineers embedded inside enterprise accounts.',
        'Ode with Anthropic JV ($1.5B): Blackstone and Hellman & Friedman joint venture formed May 2026, announced July 15, 2026.',
        'AWS FDE Unit ($1.0B, reported 2026): Dedicated hyperscaler forward-deployed engineering organization.'
      ];
      charts.bets = new Chart(document.getElementById('chartBets'), {
        type: 'bar',
        data: {
          labels: ['OpenAI Deployment Co.', 'Microsoft (6,000 eng)', 'Ode with Anthropic JV', 'AWS FDE Unit'],
          datasets: [{ data: [4.0, 2.5, 1.5, 1.0], backgroundColor: ['#102A43', '#0E7C7B', '#6B4E9B', '#1B7F5C'], borderRadius: 8, barThickness: 24 }]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          onClick: (_, els) => { if (els.length) document.getElementById('betsCaption').textContent = betNotes[els[0].index]; },
          plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => `$${c.parsed.x}B+` } } },
          scales: {
            x: { beginAtZero: true, max: 4.5, border: { display: false }, grid: { color: '#EEF3F7' }, ticks: { callback: v => `$${v}B` } },
            y: { border: { display: false }, grid: { display: false }, ticks: { color: '#102A43', font: { size: 11, weight: 500 } } }
          }
        }
      });

      charts.compBench = new Chart(document.getElementById('chartCompBench'), {
        type: 'bar',
        data: {
          labels: ['SpruceID FDPM', 'Tribe AI FD AI Engineer', 'Tribe AI Senior FDPM (+ eq.)', 'Tribe AI FD AI Architect'],
          datasets: [{ data: [[150, 250], [190, 280], [200, 300], [270, 340]], backgroundColor: ['#0E7C7B', '#486581', '#1B7F5C', '#102A43'], borderRadius: 8, borderSkipped: false, barThickness: 22 }]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => `$${c.raw[0]}K to $${c.raw[1]}K` } } },
          scales: {
            x: { min: 100, max: 360, border: { display: false }, grid: { color: '#EEF3F7' }, ticks: { callback: v => `$${v}K` } },
            y: { border: { display: false }, grid: { display: false }, ticks: { color: '#102A43', font: { size: 11, weight: 500 } } }
          }
        }
      });

      const rs = getRadarUser();
      charts.radar = new Chart(document.getElementById('chartRadar'), {
        type: 'radar',
        data: {
          labels: RADAR_DIMS.map(d => d.l),
          datasets: [{
            label: 'Your Readiness',
            data: RADAR_DIMS.map(d => rs[d.k]),
            borderColor: '#0E7C7B',
            backgroundColor: 'rgba(14, 124, 123, 0.16)',
            borderWidth: 2,
            pointBackgroundColor: '#0E7C7B'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: { r: { min: 0, max: 5, grid: { color: '#E2E8F0', circular: true }, angleLines: { color: '#E2E8F0' }, ticks: { stepSize: 1, display: false } } },
          plugins: { legend: { display: false } }
        }
      });
    }

    window.addEventListener('DOMContentLoaded', () => {
      renderKPIs();
      renderPoll();
      selectTimeline(0);
      setCaseStudy('trad');
      renderRolePills();
      renderFlipCards();
      renderEngCompare();
      renderCompanyFilters();
      renderCompanies();
      renderJD();
      renderRadarSliders();
      renderAccordions('stackAccordion', STACK_LAYERS, true);
      setTransition('de');
      renderAccordions('schemaAccordion', SCHEMA_PRINCIPLES, false);
      renderSources();
      initCharts();
    });
