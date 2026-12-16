export interface MethodologyStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  keyOutputs: string[];
}

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    step: "01",
    title: "Discover",
    subtitle: "Understand the Business & Context",
    description: "We immerse ourselves in the organisation’s realities, structures, data landscape, and competitive environment to establish a clear baseline.",
    keyOutputs: [
      "Diagnostic Mapping & Stakeholder Interviews",
      "Data Ecosystem & Infrastructure Audit",
      "Competitive Landscape Benchmark"
    ]
  },
  {
    step: "02",
    title: "Diagnose",
    subtitle: "Identify Problems & Growth Levers",
    description: "We analyse performance gaps, structural constraints, and untapped opportunities with precision. Our goal is to identify the most impactful levers for growth and efficiency.",
    keyOutputs: [
      "Root Cause Failure Analysis",
      "Opportunity & Risk Inventory",
      "Strategic Gap Assessment"
    ]
  },
  {
    step: "03",
    title: "Quantify",
    subtitle: "Determine Economic & Financial Impact",
    description: "We apply rigorous quantitative, financial, and actuarial models to simulate scenarios and project net financial impact before capital commitment.",
    keyOutputs: [
      "Financial & Economic Valuation Model",
      "Scenario Stress-Testing Matrix",
      "Prioritized Value Roadmap"
    ]
  },
  {
    step: "04",
    title: "Transform",
    subtitle: "Implement Solutions & AI Engines",
    description: "We deploy multidisciplinary transformation pods to integrate AI agents, overhaul operating processes, and execute change management.",
    keyOutputs: [
      "Transformation Management Office (TMO)",
      "Custom AI & Data System Deployment",
      "Target Operating Model Implementation"
    ]
  },
  {
    step: "05",
    title: "Scale",
    subtitle: "Monitor, Optimize & Expand",
    description: "We embed continuous feedback loops, real time KPI dashboards, and governance frameworks to guarantee permanent value retention and scale.",
    keyOutputs: [
      "Real time Executive Dashboard",
      "Post Implementation Performance Audit",
      "Continuous Optimization Playbook"
    ]
  }
];
