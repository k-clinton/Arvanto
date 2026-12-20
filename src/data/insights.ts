export interface InsightSection {
  heading: string;
  paragraphs: string[];
  quote?: string;
  points?: string[];
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

export interface Insight {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  author: string;
  sections: InsightSection[];
}

export const INSIGHTS: Insight[] = [
  {
    id: "blog_1",
    slug: "ai-agents-in-enterprise-strategy",
    title: "Deploying Autonomous AI Agents in Enterprise Strategy",
    category: "AI & Technology",
    date: "Sep 02, 2026",
    readTime: "3 min read",
    excerpt:
      "How organisations can move beyond pilots and embed autonomous AI agents into core strategic and operational workflows.",
    image: "/images/page-hero-technology.jpg",
    author: "Arvanto Intelligence Practice",
    sections: [
      {
        heading: "From promising pilots to useful work",
        paragraphs: [
          "AI agents are attracting attention because they can do more than answer a question. Given a defined objective, the right tools and clear boundaries, an agent can plan a sequence of steps, gather information, take an action and report what happened. That makes agents potentially useful in work that currently depends on repeated hand-offs between people and software.",
          "The opportunity is not to automate every decision. It is to reduce friction in a well-understood workflow while keeping people accountable for the choices that carry material risk. Organisations that begin with a specific operational problem are better placed to establish whether an agent improves service, speed or decision quality than those that start with a technology showcase.",
        ],
        quote:
          "The most valuable first agent is not the most autonomous one. It is the one that makes a meaningful workflow more dependable.",
        image: {
          src: "/images/insights/article-content-1.jpg",
          alt: "Professional checking a smartphone outside an office building.",
          width: 1000,
          height: 513,
        },
      },
      {
        heading: "Choose the workflow before the model",
        paragraphs: [
          "A strong candidate has a clear start and finish, uses information the organisation is authorised to access, and has outcomes that can be checked. Examples include preparing a first draft of a recurring analysis, routing a complete request to the right team, or highlighting exceptions for a specialist to review.",
          "Map the current process before introducing an agent. Record where work waits, where people re-enter the same information and which decisions require expertise. This baseline helps the team target a real constraint rather than simply moving existing complexity into a new interface.",
        ],
        points: [
          "Set a measurable outcome such as shorter cycle time, fewer avoidable hand-offs or improved completeness.",
          "Define which actions an agent may suggest, prepare or execute, and which always require approval.",
          "Test against ordinary cases as well as incomplete, ambiguous and out-of-policy requests.",
        ],
        image: {
          src: "/images/insights/article-content-2.jpg",
          alt: "Laptop set out for a focused working session.",
          width: 705,
          height: 750,
        },
      },
      {
        heading: "Build governance into the workflow",
        paragraphs: [
          "Autonomy should be earned through evidence. Start with a supervised mode in which the agent prepares work and a named person approves it. Review quality, exceptions and user feedback before expanding permissions. Keep a record of the information used, actions taken and approvals so that a decision can be understood after the fact.",
          "Ownership matters as much as technical controls. Business teams should define acceptable outcomes, technology teams should manage access and reliability, and risk and legal specialists should help set boundaries. A clear owner needs the authority to pause the system when its behaviour changes or the underlying process is redesigned.",
        ],
        image: {
          src: "/images/insights/article-content-3.jpg",
          alt: "Professional taking a call while holding a cup of coffee.",
          width: 705,
          height: 750,
        },
      },
      {
        heading: "Scale by learning, not by copying",
        paragraphs: [
          "A successful pilot is evidence about one workflow, not proof that every team needs an agent. Before scaling, check the ongoing cost of model use, integration, monitoring and human review. Compare that with the value actually realised, and make sure the people who will operate the process have the training and capacity to do so.",
          "The durable advantage comes from connecting the right information, controls and expertise around a business objective. Treat agents as part of the operating model, revisit their permissions as processes change, and let measured performance—not novelty—decide what comes next.",
        ],
      },
    ],
  },
  {
    id: "blog_2",
    slug: "quantifying-value-in-operating-model-shifts",
    title: "Quantifying Value & Financial ROI in Operating Model Shifts",
    category: "Transformation",
    date: "Aug 28, 2026",
    readTime: "3 min read",
    excerpt:
      "A practical framework for measuring financial ROI when redesigning operating models and transformation programmes.",
    image: "/images/page-hero-strategy.jpg",
    author: "Arvanto Advisory Team",
    sections: [
      {
        heading: "Make the value case operational",
        paragraphs: [
          "Operating model change can involve new roles, processes, technology and decision rights. If its success is described only in terms such as agility or modernisation, leaders can struggle to tell whether the organisation is getting the intended return. A useful value case connects each proposed change to an observable business outcome and an accountable owner.",
          "Start with the problem the programme is intended to solve. For example, a slow approval process may affect customer retention, working capital or the time employees spend on rework. State the expected chain from intervention to outcome, then identify what evidence would confirm or challenge each link.",
        ],
        quote:
          "A transformation earns confidence when teams can explain not only what changed, but how that change affected performance.",
        image: {
          src: "/images/insights/article-content-1.jpg",
          alt: "Professional checking a smartphone outside an office building.",
          width: 1000,
          height: 513,
        },
      },
      {
        heading: "Build a baseline before implementation",
        paragraphs: [
          "A credible baseline makes later comparisons possible. Use a consistent period and definition for each measure, and note the conditions that may influence it, such as seasonality, demand mix or policy changes. Where perfect data is unavailable, document the limitation and agree on a practical proxy rather than presenting an estimate as a fact.",
          "Separate financial outcomes from the operational indicators that may lead to them. Cost per transaction, error rates, decision turnaround and customer effort can help teams understand whether a change is working before its effect appears in financial statements.",
        ],
        points: [
          "Name a business owner and data source for every measure.",
          "Distinguish one-time implementation costs from recurring operating costs.",
          "Record assumptions, dependencies and external factors alongside the baseline.",
        ],
        image: {
          src: "/images/insights/article-content-2.jpg",
          alt: "Laptop set out for a focused working session.",
          width: 705,
          height: 750,
        },
      },
      {
        heading: "Track value through delivery",
        paragraphs: [
          "A programme can deliver its milestones without delivering its benefits. Review value at regular points alongside delivery status, and ask whether people have adopted the new process, whether the process performs as designed and whether the expected outcome is emerging. If one link fails, the team can respond before the gap becomes difficult to recover.",
          "Use a small set of measures that support decisions rather than a dashboard full of activity. When a benefit is behind plan, assign an owner to investigate the cause and propose a corrective action. Keep forecast value distinct from realised value so that leaders can see both the opportunity and the evidence.",
        ],
        image: {
          src: "/images/insights/article-content-3.jpg",
          alt: "Professional taking a call while holding a cup of coffee.",
          width: 705,
          height: 750,
        },
      },
      {
        heading: "Protect the value after launch",
        paragraphs: [
          "Benefits can fade when teams return to familiar workarounds, ownership becomes unclear or a new process is not reflected in performance routines. Before launch, decide who will own each outcome once the programme team moves on. Give those owners access to the data, authority to resolve issues and a regular forum to review results.",
          "A practical return-on-investment view includes the full cost of change: delivery, transition, training, technology, support and the capacity required to run the new model. Compare this with benefits that have been evidenced, not just benefits that were forecast. The result is a more honest basis for continuing, adjusting or stopping an initiative.",
        ],
      },
    ],
  },
  {
    id: "blog_3",
    slug: "scenario-modelling-in-volatile-markets",
    title: "Macroeconomic Scenario Stress-Testing for East African Leaders",
    category: "Risk & Performance",
    date: "Aug 15, 2026",
    readTime: "3 min read",
    excerpt:
      "How boards and executive teams can use scenario analysis to strengthen resilience in volatile economic conditions.",
    image: "/images/page-hero-finance.jpg",
    author: "Arvanto Risk Practice",
    sections: [
      {
        heading: "Replace a single forecast with a range",
        paragraphs: [
          "A central forecast is useful for planning, but it can create a false sense of certainty when markets, input costs, financing conditions or customer demand are changing. Scenario analysis gives leadership teams a disciplined way to ask how the business would perform under several plausible conditions without pretending to predict which one will occur.",
          "The exercise is most valuable when it reflects how the organisation actually makes and funds decisions. A regional business may need to examine different combinations of currency movements, borrowing costs, supplier lead times, commodity prices and demand. The relevant variables will differ by sector, geography and balance-sheet exposure.",
        ],
        quote:
          "A scenario is not a prediction. It is a structured rehearsal for decisions the organisation may need to make.",
        image: {
          src: "/images/insights/article-content-1.jpg",
          alt: "Professional checking a smartphone outside an office building.",
          width: 1000,
          height: 513,
        },
      },
      {
        heading: "Choose scenarios that challenge the plan",
        paragraphs: [
          "Begin with a small number of plausible, decision-relevant scenarios: an expected operating environment, a more favourable case and one or more adverse combinations. Avoid changing every assumption at once. Each scenario should have a clear narrative, a time horizon and a reason it matters to the organisation.",
          "Translate the narrative into a consistent set of assumptions and trace their effects through revenue, costs, cash flow, debt service and operational capacity. This makes it easier to see where exposures interact—for instance, a change in input costs may become more consequential when customer demand softens or access to working capital tightens.",
        ],
        points: [
          "Use ranges and sensitivities where evidence does not support a precise point estimate.",
          "Test liquidity and covenant headroom as well as reported earnings.",
          "Include operational constraints such as supplier concentration or limited substitution options.",
        ],
        image: {
          src: "/images/insights/article-content-2.jpg",
          alt: "Laptop set out for a focused working session.",
          width: 705,
          height: 750,
        },
      },
      {
        heading: "Turn results into practical choices",
        paragraphs: [
          "A model alone does not improve resilience. For each scenario, identify which decisions remain sound across a range of outcomes and which would need to change if conditions deteriorate. Options may include adjusting the pace of investment, strengthening cash visibility, diversifying critical suppliers or revisiting pricing and inventory policies.",
          "Agree on observable indicators and decision triggers before pressure arrives. Triggers should prompt a review, not replace judgement: a defined movement in an exposure, a sustained shift in a leading indicator or a breach of an internal tolerance can bring the right people together to act while options are still available.",
        ],
        image: {
          src: "/images/insights/article-content-3.jpg",
          alt: "Professional taking a call while holding a cup of coffee.",
          width: 705,
          height: 750,
        },
      },
      {
        heading: "Make stress-testing part of governance",
        paragraphs: [
          "Assign owners to the assumptions, data and actions in the analysis. Refresh the work when material conditions change and use it in budget, capital allocation and risk discussions. Boards need a concise view of the exposures that matter, the choices management has prepared and the conditions that would lead the team to revisit its plan.",
          "The aim is not to eliminate uncertainty. It is to make uncertainty visible early enough to respond with intention. A repeatable scenario process can help leaders protect essential operations, preserve strategic flexibility and explain their choices to stakeholders with greater clarity.",
        ],
      },
    ],
  },
];
