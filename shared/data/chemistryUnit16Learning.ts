// Grade 11 Chemistry Unit 16: Fundamentals of Applied Chemistry Learning Content
// Master CDC Curriculum & 2024 Textbook Alignment (Printed pp. 664–684)

export type ChemistryUnit16Module = 'notes' | 'numericals' | 'exercises' | 'important';

export interface ChemistryUnit16Section {
  id: string;
  title: string;
  lectureNumber: number;
  learningOutcomes: string[];
  visual?: string;
  content: string;
}

export interface ChemistryUnit16WorkedExample {
  id: string;
  title: string;
  problem: string;
  steps: string[];
  result: string;
  explanation: string;
  note?: string;
}

export interface ChemistryUnit16Mcq {
  id: string;
  sourceId: string;
  question: string;
  choices: string[];
  correct: number;
  explanation: string;
}

export interface ChemistryUnit16QuestionSubpart {
  label: string;
  prompt: string;
  answer: string;
}

export interface ChemistryUnit16Question {
  id?: string;
  sourceId: string;
  question: string;
  answer?: string;
  subparts?: ChemistryUnit16QuestionSubpart[];
  important?: boolean;
}

export interface ChemistryUnit16Activity {
  id: string;
  title: string;
  type: string;
  aim: string;
  procedure: string[];
  observations: string;
  chemicalReaction?: string;
  safetyNote?: string;
}

export const CHEMISTRY_UNIT16_METADATA = {
  unitNumber: 16,
  chapterId: 'g11-chem-c14',
  title: 'Fundamentals of Applied Chemistry',
  nepaliTitle: 'व्यावहारिक रसायनशास्त्रका आधारभूत सिद्धान्तहरू',
  curriculumArea: 'applied' as const,
  totalSections: 9,
  textbookPages: 'pp. 664–684',
  summary:
    'Pure vs applied chemistry, economic significance of chemical industries, 8 stages of new product development, economics of production (productivity, fixed/variable factors), cash flow lifecycle dynamics, running and designing chemical plants, batch vs continuous processing, and industrial environmental mitigation via green chemistry.'
};

export const CHEMISTRY_UNIT16_NOTES: ChemistryUnit16Section[] = [
  {
    id: 'u16-sec-1',
    title: 'Fundamentals of Applied Chemistry: Pure vs. Applied Chemistry',
    lectureNumber: 1,
    learningOutcomes: [
      'Define pure chemistry and applied chemistry with clear scientific boundaries.',
      'Differentiate theoretical research from real-world industrial chemical applications.',
      'Explain how applied chemistry integrates economics, engineering, and environmental stewardship.'
    ],
    visual: 'applied_intro',
    content: `
### 1. Definition and Scope of Applied Chemistry

Chemistry is broadly divided into two interrelated disciplines:

1. **Pure Chemistry (Theoretical Chemistry):**
   - The branch of chemistry that deals primarily with the discovery of fundamental principles, theories, reaction mechanisms, and the intrinsic properties of matter without immediate regard for practical commercial applications.
   - *Primary Objective:* Expanding human knowledge and understanding why chemical phenomena occur at the atomic and subatomic levels (e.g., studying the molecular orbitals of benzene, deriving quantum mechanical wave equations).

2. **Applied Chemistry (Industrial Chemistry):**
   - The application of chemical principles, theories, and laboratory discoveries to solve real-world problems by converting raw materials into economically viable, safe, efficient, and eco-friendly consumer and industrial products.
   - *Primary Objective:* Commercial scale-up, cost reduction, process optimization, material synthesis, and sustainable manufacturing (e.g., synthesizing fertilizers, refining petroleum fractions, formulating pharmaceuticals, manufacturing biodegradable polymers).

| Parameter | Pure Chemistry | Applied Chemistry |
| :--- | :--- | :--- |
| **Primary Goal** | Knowledge expansion & theoretical discovery | Real-world problem solving & commercial utility |
| **Scale of Operation** | Micro-scale to laboratory scale (grams/milligrams) | Pilot plant to bulk industrial scale (tons/megatons) |
| **Economic Driving Force** | Curiosity-driven / academic research | Profitability, market demand, cost efficiency |
| **Key Constraints** | Scientific rigor and reproducibility | Economics, safety, thermodynamics, waste control, regulations |
| **Output** | Research papers, formulas, reaction mechanisms | Finished commercial products, industrial processes, patents |

### 2. Interdisciplinary Nature of Applied Chemistry

Applied chemistry bridges chemical science with:
- **Chemical Engineering:** Designing reactors, distillation towers, heat exchangers, and fluid transport pipelines.
- **Economics & Commerce:** Evaluating capital investment, operational expenditure, profitability, and market pricing.
- **Environmental Science:** Minimizing toxic emissions, treating industrial wastewater, recycling catalysts, and adhering to Green Chemistry principles.
`
  },
  {
    id: 'u16-sec-2',
    title: 'Chemical Industry and Its National Economic Importance',
    lectureNumber: 2,
    learningOutcomes: [
      'Understand the definition of a chemical industry as a primary conversion engine.',
      'Detail the socio-economic roles of chemical industries in GDP, employment, and public welfare.',
      'Survey representative chemical manufacturing industries in Nepal.'
    ],
    visual: 'industry_importance',
    content: `
### 1. What is a Chemical Industry?

A **chemical industry** is an organized commercial enterprise that utilizes chemical transformations, physical separations, and engineering operations to convert raw materials (mineral ores, petroleum, biomass, water, atmospheric gases) into value-added chemical substances, intermediate compounds, or finished consumer goods.

### 2. Socio-Economic Importance of Chemical Industries

Chemical manufacturing forms the backbone of modern civilization:

1. **Economic Growth and Gross Domestic Product (GDP):**
   - Chemical industries provide essential inputs to nearly all manufacturing sectors—agriculture, textiles, construction, metallurgy, automotive, and electronics—driving industrialization and foreign currency exchange.
2. **Agriculture and Food Security:**
   - Production of synthetic nitrogenous, phosphatic, and potassic fertilizers (urea, diammonium phosphate), micronutrients, pesticides, herbicides, and food preservatives enables high-yield crop cultivation to sustain growing global populations.
3. **Public Health and Pharmaceuticals:**
   - Synthesis of life-saving active pharmaceutical ingredients (APIs), antibiotics, analgesics, vaccines, antiseptics, intravenous fluids, and surgical polymers has drastically reduced mortality rates and extended life expectancy.
4. **Infrastructure and Construction:**
   - Manufacture of Portland cement, paints, polymers, structural adhesives, glass, ceramics, and corrosion inhibitors underpins modern architecture and urban infrastructure.
5. **Employment Generation:**
   - Directly employs chemical engineers, research chemists, quality control technicians, safety officers, and plant operators, while creating vast downstream supply chains in logistics, packaging, and retail.

### 3. Representative Chemical Industries in Nepal

Although Nepal relies heavily on imported bulk chemicals, key domestic chemical-processing industries include:

- **Cement Manufacturing:** *Hetauda Cement Industries*, *Udayapur Cement*, *Shivam Cement*, *Hongshi-Shivam Cement* (utilizing domestic limestone and clay for clinker production).
- **Pharmaceuticals:** *Asian Pharmaceuticals*, *Deurali-Janta Pharmaceuticals (DJPL)*, *Nepal Pharmaceuticals Laboratory (NPL)* (producing formulations, tablets, syrups, and injectables).
- **Paints and Coatings:** *Surya Nepal Paints*, *Asian Paints Nepal*, *Berger Paints Nepal*, *Pashupati Paints* (manufacturing emulsion paints, distempers, and synthetic enamels).
- **Soaps and Detergents:** *Unilever Nepal Ltd.*, *Mahashakti Soap & Chemical Industries* (saponification of vegetable oils and formulation of synthetic alkylbenzene sulphonates).
- **Pulp and Paper:** *Everest Paper Mills*, *Bhrikuti Pulp & Paper* (chemical pulping of agricultural residues and wood fibers).
- **Rubber and Polymer Processing:** *Gorakhkali Rubber Udyog* (historic automotive tyre production using natural and synthetic elastomers), modern plastic extrusion and PVC pipe manufacturing units.
`
  },
  {
    id: 'u16-sec-3',
    title: 'Stages in Producing a New Product (Product Development Lifecycle)',
    lectureNumber: 3,
    learningOutcomes: [
      'Master the 8 sequential stages of industrial new product development (NPD).',
      'Distinguish idea generation from idea screening and concept testing.',
      'Explain pilot plant trials, test marketing, and full commercial launch.'
    ],
    visual: 'product_lifecycle',
    content: `
### Transforming a Laboratory Curiosity into a Marketable Chemical Product

Transforming a laboratory curiosity into a marketable chemical product requires systematic progression through eight rigorous, chronological stages:

1. **Stage 1: Idea Generation**
   - Systematic search for new product ideas originating from internal sources (R&D research scientists, sales team feedback, patent literature databases) or external sources (customer demands, competitor gaps, new government safety regulations, and bans on older chemicals).

2. **Stage 2: Idea Screening**
   - Filtering and evaluating all generated ideas to eliminate unfeasible, unprofitable, excessively toxic, or hazardous concepts at the earliest opportunity. Ideas are systematically appraised against technical synthesis feasibility, feedstock availability, corporate core competencies, and statutory environmental regulations.

3. **Stage 3: Concept Development and Testing**
   - Translating the surviving idea into an explicit, detailed product concept expressed in consumer-meaningful terminology. Prospective commercial customers and user panels evaluate the formulation proposal to determine whether the chemical offers genuine utility and value over existing alternatives.

4. **Stage 4: Marketing Strategy Development**
   - Formulating an initial commercialization roadmap outlining the target market profile, value proposition, planned product positioning, sales forecasts, target market share, pricing model, distribution channels, and marketing budget.

5. **Stage 5: Business Analysis**
   - Conducting a comprehensive financial and economic evaluation of expected sales revenues, capital expenditures (CAPEX), operating expenses (OPEX), gross profit margins, break-even timeline, and projected return on investment (ROI). Only concepts exceeding hurdle rates proceed to physical engineering.

6. **Stage 6: Product Development & Pilot Plant Scale-up**
   - Transforming the validated paper concept into tangible chemical samples and testing them in a small-scale pilot plant. Chemical engineers optimize reaction stoichiometry, heat-exchange kinetics, mass-transfer parameters, catalyst longevity, and process safety envelopes prior to commercial scaling.

7. **Stage 7: Test Marketing**
   - Introducing the finished product into a controlled, representative geographical test market. This validates customer demand, packaging integrity under transport, shelf stability under varying climatic conditions, and distributor handling before committing to full commercialization.

8. **Stage 8: Commercialization (Full-Scale Launch)**
   - Full-scale industrial manufacturing rollout, including long-term raw material contracts, 24/7 continuous plant operations, nationwide distribution network activation, sales pipeline management, and public launch marketing.
`
  },
  {
    id: 'u16-sec-4',
    title: 'Economics of Production: Productivity, Factors, and Industry Classes',
    lectureNumber: 4,
    learningOutcomes: [
      'State and compute industrial productivity ratios.',
      'Differentiate fixed factors of production from variable factors.',
      'Classify industrial economic activities into primary, secondary, and tertiary sectors.',
      'Compare labor-intensive and capital-intensive manufacturing models.'
    ],
    visual: 'production_economics',
    content: `
### 1. Economic Definition of Productivity

**Productivity** measures the efficiency with which economic inputs (raw materials, labor, capital, energy) are converted into economic output (goods and services):

$$\\text{Productivity} = \\frac{\\text{Total Output (Volume or Monetary Value)}}{\\text{Total Input (Resources Employed)}}$$

- **High Productivity:** Producing more high-purity chemical output with less energy, fewer labor hours, and minimal raw material waste.
- **Single-Factor Productivity:** Output divided by a single input (e.g., Labor Productivity = $\\text{kg of Urea produced} / \\text{labor hour}$).
- **Multifactor Productivity (Total Factor Productivity):** Output divided by the combined sum of labor, material, energy, and capital costs.

### 2. Fixed Factors vs. Variable Factors of Production

In industrial manufacturing economics, costs and productive inputs are divided into two categories:

| Factor Type | Definition | Industrial Examples | Response to Output Changes |
| :--- | :--- | :--- | :--- |
| **Fixed Factors (Fixed Costs)** | Inputs that cannot be rapidly altered in the short term regardless of production volume. | Land, plant building, reactors, distillation columns, administrative salaries, depreciation, insurance. | Remains constant whether factory operates at 0% or 100% capacity. |
| **Variable Factors (Variable Costs)** | Inputs that change directly and proportionally with changes in production volume. | Chemical feedstocks (e.g., $N_2, H_2$, sulphur), process electricity, catalyst replacements, packaging containers, hourly plant labor. | Increases directly as output increases; drops to zero when production ceases. |

### 3. Classification of Industrial Economic Sectors

1. **Primary Industry:** Extraction and harvesting of natural resources directly from the earth, oceans, or atmosphere (e.g., limestone quarrying, crude petroleum extraction, sulphur mining, atmospheric nitrogen capture).
2. **Secondary Industry (Manufacturing):** Processing raw materials into finished consumer goods or intermediate industrial chemicals (e.g., cement manufacturing, contact process sulphuric acid plants, pharmaceutical formulation).
3. **Tertiary Industry (Services):** Providing commercial, financial, distribution, and logistical support to primary and secondary industries (e.g., chemical transportation, warehousing, hazard safety consulting, analytical testing laboratories).

### 4. Labor-Intensive vs. Capital-Intensive Production

- **Labor-Intensive Production:** Industries relying primarily on manual human labor rather than sophisticated machinery (e.g., artisanal soap making, herbal harvesting, manual packaging).
- **Capital-Intensive Production:** Industries requiring massive initial investments in heavy automated machinery, computerized control systems, and pressure vessels relative to the number of workers (e.g., petroleum refineries, Haber ammonia plants, petrochemical complexes).
`
  },
  {
    id: 'u16-sec-5',
    title: 'Cash Flow in the Industrial Production Cycle',
    lectureNumber: 5,
    learningOutcomes: [
      'Define cash flow, cash inflow, and cash outflow in chemical manufacturing.',
      'Analyze the cash conversion cycle across product lifecycle stages.',
      'Explain the relationship between sales volume and net cash flow curves.'
    ],
    visual: 'cash_flow_cycle',
    content: `
### 1. Definition of Cash Flow

**Cash Flow** is the continuous movement of money into and out of an enterprise over a specified operating accounting period:
- **Cash Inflow:** Revenue generated by product sales, government subsidies, accounts receivable collections, or investment interest.
- **Cash Outflow:** Expenditures incurred for feedstock purchases, power/utility bills, worker payroll, equipment maintenance, taxes, and debt servicing.

$$\\text{Net Cash Flow} = \\text{Total Cash Inflow} - \\text{Total Cash Outflow}$$

### 2. Cash Flow Dynamics Across the 5 Lifecycle Stages

The relationship between sales revenue and net cash flow changes dramatically across the five sequential product lifecycle stages:

1. **Stage 1: Development Stage (R&D)**
   - **Sales Revenue:** Zero ($0) as the product has not yet been commercialized.
   - **Cash Flow:** Deeply **negative** due to heavy initial capital expenditure on laboratory research, chemical reagents, pilot testing, regulatory clearances, patent filings, and engineering fabrication.
   - **Financial Characteristics:** Heavy cash burn with no incoming commercial receipts.

2. **Stage 2: Introduction (Launch) Stage**
   - **Sales Revenue:** Low but **positive** and gradually rising as early adopters place initial orders.
   - **Cash Flow:** Remains **negative**. Substantial expenditures on nationwide promotional campaigns, distributor trade discounts, working capital build-up, and initial batch production heavily exceed initial sales income.
   - **Financial Characteristics:** Critical lifecycle paradox where sales are positive but net cash flow remains negative.

3. **Stage 3: Growth Stage**
   - **Sales Revenue:** Rapid exponential expansion driven by market acceptance and repeat orders.
   - **Cash Flow:** Crosses the break-even zero line into **positive territory** and increases sharply.
   - **Financial Characteristics:** Plant capacity utilization nears optimal levels, fixed costs are amortized over larger volumes, and economies of scale drive strong net cash generation.

4. **Stage 4: Maturity Stage**
   - **Sales Revenue:** Reaches its absolute peak and plateaus.
   - **Cash Flow:** Achieves its **maximum positive peak**.
   - **Financial Characteristics:** Initial capital investments are fully depreciated, unit manufacturing costs are minimized through operational efficiency, and the product operates as a primary cash-generating asset ("cash cow").

5. **Stage 5: Decline Stage**
   - **Sales Revenue:** Steadily contracts as newer technologies, superior chemical substitutes, or regulatory phase-outs diminish demand.
   - **Cash Flow:** **Decreases markedly**, though it may remain marginally positive initially.
   - **Financial Characteristics:** Price discounting compresses profit margins, reduced production scales elevate per-unit fixed overhead, and unsold inventory write-downs deplete cash margins.
`
  },
  {
    id: 'u16-sec-6',
    title: 'Running a Chemical Plant: Operations, Automation, and Safety',
    lectureNumber: 6,
    learningOutcomes: [
      'Identify major categories of chemical plants and operational workflows.',
      'Explain Distributed Control Systems (DCS) and industrial automation.',
      'Detail safety protocols, HAZOP analysis, PPE, and preventive maintenance.'
    ],
    visual: 'plant_operation',
    content: `
### 1. Major Categories of Chemical Plants

- **Petrochemical Plants:** Fractional distillation and catalytic cracking of hydrocarbons into ethylene, propylene, and aromatic building blocks.
- **Fertilizer Plants:** High-pressure synthesis of ammonia, nitric acid, and urea.
- **Chlor-Alkali Plants:** Brine electrolysis generating chlorine gas, caustic soda ($NaOH$), and hydrogen.
- **Pharmaceutical Plants:** Multi-step batch synthesis of active pharmaceutical ingredients (APIs) under strict cGMP (current Good Manufacturing Practice) conditions.
- **Paints and Polymer Plants:** Polymerization, pigment dispersion, and resin formulation.

### 2. Plant Automation and Instrumentation

Modern chemical plants operate under continuous feedback loops using:
- **DCS (Distributed Control System) & SCADA:** Central computerized control rooms that monitor temperature, pressure, flow rate, liquid level, and pH sensors across miles of piping in real time.
- **Pneumatic and Electronic Control Valves:** Automatically adjust reactant flow rates to maintain setpoints and prevent thermal runaway reactions.
- **Emergency Shutdown Systems (ESD):** Automated safety interlocks that depressurize vessels and dump contents into quenching tanks if critical safety thresholds are breached.

### 3. Industrial Safety Protocols and Risk Prevention

Chemical manufacturing involves toxic, flammable, and corrosive materials under extreme temperatures and pressures. Critical safety measures include:

1. **HAZOP (Hazard and Operability Study):** Systematic multi-disciplinary review of every pipe, valve, and vessel to identify potential deviation scenarios (e.g., "no flow", "excess pressure", "reverse flow") before commissioning.
2. **Personal Protective Equipment (PPE):** Mandating flame-resistant coveralls, chemical-resistant nitrile/viton gloves, full-face respirators, safety goggles, and steel-toe boots.
3. **Pressure Relief Valves (PRVs) & Rupture Discs:** Calibrated mechanical safety vents that automatically discharge excess pressure to flare stacks before vessels can explode.
4. **Preventive Maintenance & Non-Destructive Testing (NDT):** Ultrasonic wall-thickness testing to detect corrosion, infrared thermography for electrical hotspots, and regular mechanical seal replacements.
5. **Work Permit Systems:** Strict "Hot Work" (welding/cutting) and "Confined Space Entry" authorization protocols to eliminate explosive vapor ignition and asphyxiation hazards.
`
  },
  {
    id: 'u16-sec-7',
    title: 'Designing a Chemical Plant: The 8 Engineering Stages & Core Challenges',
    lectureNumber: 7,
    learningOutcomes: [
      'Detail the 8 sequential stages of chemical plant design.',
      'Evaluate critical plant site selection criteria.',
      'Analyze the 5 fundamental engineering challenges encountered during plant design.'
    ],
    visual: 'plant_design',
    content: `
### 1. The 8 Sequential Stages of Chemical Plant Design

Designing a chemical plant is an intensive chemical engineering undertaking:

1. **Inception & Design Objectives:** Establish targeted annual production capacity, purity specifications, and process chemistry route selection.
2. **Plant Site Selection:** Evaluate strategic geographical locations based on raw material proximity, abundant water, reliable electrical power, transport logistics, labor availability, and environmental zoning.
3. **Process Flow Diagram (PFD) & Material/Energy Balances:** Calculate stoichiometric mass balances and thermal energy balances across every reactor, condenser, and heat exchanger.
4. **Equipment Sizing & Metallurgy Selection:** Calculate dimensions, wall thicknesses, and materials of construction (stainless steel, titanium, hastelloy, glass lining) to resist corrosion and pressure.
5. **Piping and Instrumentation Diagram (P&ID):** Map out every individual pipe, control valve, sensor, bypass line, and safety interlock.
6. **Plant Layout & Civil Engineering:** Arrange equipment blocks to ensure safe separation distances, fire lanes, gravity flow, and maintenance access.
7. **Economic Feasibility & Cost Estimation:** Calculate Total Capital Expenditure (CAPEX) and Operational Expenditure (OPEX), payback period, and internal rate of return (IRR).
8. **Environmental Impact Assessment (EIA) & Permitting:** Design effluent treatment plants (ETP), waste gas scrubbers, and obtain statutory environmental clearances.

### 2. Critical Site Selection Criteria

| Criterion | Strategic Engineering Significance |
| :--- | :--- |
| **Raw Material Availability** | Minimizes bulk freight and transportation costs (e.g., locating cement plants near limestone quarries). |
| **Water Supply** | High-volume availability for cooling towers, process steam boilers, and chemical washing. |
| **Energy & Power** | Reliable, high-voltage industrial electricity grids and access to natural gas or fuel oil. |
| **Transport Logistics** | Highway, railway, or deep-water seaport connectivity for receiving feedstocks and shipping bulk goods. |
| **Waste Disposal & Zoning** | Proximity to approved industrial waste treatment facilities away from dense human settlements. |

### 3. Five Major Engineering Design Challenges

1. **Scale-up Hazards:** Reactions behave differently in a $10{,}000\\ \\text{L}$ industrial reactor than in a $500\\ \\text{mL}$ glass flask. Surface-area-to-volume ratio drops by orders of magnitude, making heat removal exponentially harder.
2. **Corrosion and Metallurgy Failures:** Hot acids, chlorine, and caustic solutions rapidly degrade standard carbon steel, requiring costly corrosion-resistant alloys.
3. **Thermal Runaway Reactions:** Highly exothermic chemical processes can generate heat faster than cooling jackets can dissipate, causing catastrophic vessel rupture without fail-safe quenching.
4. **Mass and Heat Transfer Limitations:** Incomplete reactant mixing or localized hot spots lead to side reactions, decreased selectivity, and toxic byproduct accumulation.
5. **Dynamic Process Control:** Time lags in sensor feedback and control valve responses can cause cyclical instability in high-pressure systems.
`
  },
  {
    id: 'u16-sec-8',
    title: 'Continuous vs. Batch Processing: Operational & Economic Comparison',
    lectureNumber: 8,
    learningOutcomes: [
      'Define batch processing and continuous processing with industrial examples.',
      'Compare batch and continuous operations across 8 technical dimensions.',
      'Explain when an industry chooses batch over continuous processing.'
    ],
    visual: 'batch_vs_continuous',
    content: `
### 1. Definitions

- **Batch Processing:** A production mode where a fixed quantity of reactants is loaded into an enclosed vessel, undergoes physical and chemical transformations over a set time cycle, and is completely discharged before the vessel is cleaned and prepped for the next batch.
- **Continuous Processing:** A production mode where raw materials continuously flow into one end of a dedicated reactor train while finished products are continuously withdrawn from the other end without interruption 24 hours a day for months or years.

### 2. Comprehensive Comparison: Batch vs. Continuous Processing

| Parameter | Batch Processing (e.g., Plant A) | Continuous Processing (e.g., Plant B) |
| :--- | :--- | :--- |
| **Production Volume** | Low to medium volume; highly customized. | Massive, high-volume bulk production. |
| **Initial Capital Cost (CAPEX)** | Lower capital investment; uses multipurpose reactors. | Very high initial capital investment for specialized piping and dedicated automation. |
| **Product Flexibility** | High flexibility; can switch products daily by changing recipe and cleaning vessel. | Inflexible; designed exclusively for a single specific chemical formulation. |
| **Operating Labor Cost** | High labor cost; requires manual loading, discharging, cleaning, and testing per batch. | Low labor cost; highly automated DCS control requiring minimal supervisory personnel. |
| **Product Uniformity** | Batch-to-batch variability due to slight shifts in cycle time, manual addition, and cooling. | Highly uniform, consistent product quality maintained by steady-state operating conditions. |
| **Downtime & Cleaning** | High downtime; frequent shutdowns for charging, discharging, and cleaning. | Extremely low downtime; operates continuously with scheduled maintenance once a year. |
| **Contamination Risk** | Higher risk of cross-contamination between consecutive batches. | Minimal contamination risk due to completely closed continuous loop flow. |
| **Typical Chemical Industries** | Pharmaceuticals, specialty dyes, perfumes, fine chemicals, bakeries, craft breweries. | Petroleum refining, Haber ammonia, Ostwald nitric acid, Contact sulphuric acid, cement clinker. |

### 3. Industrial Selection Criteria

An industry chooses **Batch Processing** when:
- Product demand is seasonal or limited in volume.
- Multiple related products or grades are manufactured using identical equipment (e.g., chocolate bars with different flavorings, pharmaceutical tablets with different dosages).
- The chemical reaction requires lengthy incubation or fermentation times.
`
  },
  {
    id: 'u16-sec-9',
    title: 'Environmental Impact of Chemical Industry and Green Chemistry',
    lectureNumber: 9,
    learningOutcomes: [
      'Detail the primary environmental pollutants emitted by chemical plants.',
      'Master the 12 Principles of Green Chemistry as preventive engineering strategies.',
      'Identify international environmental treaties regulating chemical manufacturing.'
    ],
    visual: 'environmental_impact',
    content: `
### 1. Environmental Footprint of Chemical Manufacturing

While chemical industries are economically indispensable, unmanaged operations impose severe ecological footprints:

1. **Air Pollution & Toxic Emissions:**
   - Emission of sulphur dioxide ($\\mathrm{SO_2}$) and nitrogen oxides ($\\mathrm{NO_x}$) causes catastrophic acid rain.
   - Volatile organic compounds (VOCs) drive ground-level photochemical smog and tropospheric ozone.
   - Carbon dioxide ($\\mathrm{CO_2}$) emissions accelerate global anthropogenic climate change.
2. **Water Pollution & Effluent Discharge:**
   - Unneutralized acidic or alkaline washings, toxic heavy metals ($\\mathrm{Hg, Cd, Pb, Cr}$), and persistent organic pollutants discharged into rivers poison aquatic biodiversity.
   - Phosphatic and nitrogenous fertilizer effluents drive massive **eutrophication**, leading to dissolved oxygen depletion and aquatic dead zones.
3. **Hazardous Solid Wastes & Soil Contamination:**
   - Toxic heavy metal sludges and refractory chemical residues contaminate groundwater aquifers for generations.

### 2. Preventive Solutions: The 12 Principles of Green Chemistry

Formulated by Paul Anastas and John Warner, Green Chemistry redesigns chemical products and processes to eliminate hazardous substances at source:

1. **Waste Prevention:** It is better to prevent waste than to treat or clean up waste after it is formed.
2. **Atom Economy:** Synthetic methods should maximize the incorporation of all raw materials into the final desired product.
3. **Less Hazardous Chemical Syntheses:** Design synthetic methods to use and generate substances with little or no toxicity to human health or the environment.
4. **Designing Safer Chemicals:** Chemical products should preserve efficacy while minimizing toxicity.
5. **Safer Solvents and Auxiliaries:** Avoid auxiliary substances (solvents, separation agents); replace volatile toxic solvents with water, supercritical $\\mathrm{CO_2}$, or ionic liquids.
6. **Design for Energy Efficiency:** Energy requirements should be minimized; conduct reactions at ambient temperature and pressure whenever possible.
7. **Use of Renewable Feedstocks:** Raw materials should be renewable agricultural biomass rather than depleting petrochemicals.
8. **Reduce Derivatives:** Avoid unnecessary derivatization (blocking groups, protection/deprotection) which generates excess waste.
9. **Catalysis:** Catalytic reagents (highly selective) are far superior to stoichiometric reagents.
10. **Design for Degradation:** Chemical products should break down into innocuous environmental degradation products.
11. **Real-time Analysis for Pollution Prevention:** Develop analytical methodologies for in-line, real-time monitoring prior to toxic byproduct formation.
12. **Inherently Safer Chemistry for Accident Prevention:** Choose substances and chemical forms that minimize the potential for chemical accidents, fires, and explosions.

### 3. International Conventions on Chemical Safety

- **Basel Convention:** Controls transboundary movements of hazardous wastes and their disposal.
- **Montreal Protocol:** Phased out chlorofluorocarbons (CFCs) and ozone-depleting substances.
- **Stockholm Convention:** Restricts persistent organic pollutants (POPs) such as DDT and dioxins.
- **Minamata Convention:** Protects human health and the environment from anthropogenic emissions of mercury.
`
  }
];

export const CHEMISTRY_UNIT16_WORKED: ChemistryUnit16WorkedExample[] = [
  {
    id: 'u16-work-1',
    title: 'Worked Example 1: Industrial Labor and Multifactor Productivity Calculations',
    problem:
      'A chemical plant produces 120 metric tons of sodium carbonate per 24-hour day using an automated process. The plant employs 20 technicians working 8-hour shifts each day. Total daily production costs include Rs. 160,000 for raw material feedstocks, Rs. 96,000 for labor, and Rs. 64,000 for electrical utilities and maintenance. Calculate: (a) The single-factor labor productivity in metric tons per labor hour. (b) The total multifactor productivity if the manufactured sodium carbonate is sold commercially at Rs. 4,000 per metric ton.',
    steps: [
      '**Step 1: Compute total labor hours deployed per day:**',
      '$$\\text{Total Labor Hours} = 20\\ \\text{technicians} \\times 8\\ \\text{hours/day} = 160\\ \\text{labor hours/day}$$',
      '**Step 2: Calculate single-factor labor productivity:**',
      '$$\\text{Labor Productivity} = \\frac{\\text{Total Output (tons)}}{\\text{Total Labor Hours}} = \\frac{120\\ \\text{tons}}{160\\ \\text{hours}} = 0.75\\ \\text{tons per labor hour}$$',
      '**Step 3: Calculate total financial output value:**',
      '$$\\text{Total Output Value} = 120\\ \\text{tons} \\times \\text{Rs. } 4{,}000/\\text{ton} = \\text{Rs. } 480{,}000$$',
      '**Step 4: Calculate total multifactor input costs:**',
      '$$\\text{Total Input Costs} = \\text{Feedstock (160,000)} + \\text{Labor (96,000)} + \\text{Utilities (64,000)} = \\text{Rs. } 320{,}000$$',
      '**Step 5: Compute multifactor productivity ratio:**',
      '$$\\text{Multifactor Productivity} = \\frac{\\text{Total Output Value}}{\\text{Total Input Cost}} = \\frac{480{,}000}{320{,}000} = 1.50$$'
    ],
    result:
      'Labor productivity is 0.75 metric tons per labor hour; Multifactor productivity ratio is 1.50 (generating Rs. 1.50 of revenue for every Rs. 1.00 of total input expenditure).',
    explanation:
      'Productivity indexes greater than 1.0 indicate an economically efficient and profitable chemical plant operation.'
  },
  {
    id: 'u16-work-2',
    title: 'Worked Example 2: Fixed vs. Variable Cost Allocation & Break-Even Analysis',
    problem:
      'A chemical manufacturing company produces specialty paint. The fixed annual operating costs (facility lease, depreciation, plant insurance, managerial salaries) equal Rs. 6,000,000. The variable production cost per 20-liter drum of paint (pigments, resins, solvent, packaging container, direct labor) is Rs. 1,500. The company sells each drum at a wholesale market price of Rs. 2,500. Calculate: (a) The Break-Even Point (BEP) in number of drums. (b) The total annual profit if the plant produces and sells 10,000 drums.',
    steps: [
      '**Step 1: Calculate the unit contribution margin:**',
      '$$\\text{Contribution Margin per unit} = \\text{Selling Price} - \\text{Variable Cost} = 2{,}500 - 1{,}500 = \\text{Rs. } 1{,}000/\\text{drum}$$',
      '**Step 2: Calculate the Break-Even Point (BEP) in units:**',
      '$$\\text{BEP (units)} = \\frac{\\text{Total Fixed Costs}}{\\text{Unit Contribution Margin}} = \\frac{6{,}000{,}000}{1{,}000} = 6{,}000\\ \\text{drums}$$',
      '**Step 3: Calculate operating profit at 10,000 drums output:**',
      '$$\\text{Total Revenue} = 10{,}000 \\times 2{,}500 = \\text{Rs. } 25{,}000{,}000$$',
      '$$\\text{Total Variable Cost} = 10{,}000 \\times 1{,}500 = \\text{Rs. } 15{,}000{,}000$$',
      '$$\\text{Total Operating Cost} = \\text{Fixed Cost} + \\text{Variable Cost} = 6{,}000{,}000 + 15{,}000{,}000 = \\text{Rs. } 21{,}000{,}000$$',
      '$$\\text{Net Profit} = \\text{Total Revenue} - \\text{Total Operating Cost} = 25{,}000{,}000 - 21{,}000{,}000 = \\text{Rs. } 4{,}000{,}000$$'
    ],
    result:
      'The plant breaks even at exactly 6,000 drums per year; producing 10,000 drums generates an annual operating net profit of Rs. 4,000,000.',
    explanation:
      'Below 6,000 drums, the chemical plant operates at an accounting loss because revenue fails to cover fixed overhead. Above 6,000 drums, every additional drum contributes Rs. 1,000 purely to pre-tax net profit.'
  },
  {
    id: 'u16-work-3',
    title: 'Worked Example 3: Cash Conversion Cycle and Lifecycle Cash Flow Analysis',
    problem:
      'A specialty agrochemical manufacturer experiences the following operating metrics: Raw material inventory holding period = 45 days; Finished goods conversion and sales period = 25 days; Accounts receivable collection period from distributors = 50 days; Accounts payable credit period extended by chemical feedstock suppliers = 40 days. (a) Calculate the Operating Cycle and Cash Conversion Cycle (CCC). (b) Explain why cash flow remains negative during the initial introduction phase even though sales revenue has commenced.',
    steps: [
      '**Step 1: Compute total Operating Cycle (OC):**',
      '$$\\text{Operating Cycle} = \\text{Inventory Holding Period} + \\text{Conversion Period} + \\text{Receivable Period}$$',
      '$$\\text{OC} = 45 + 25 + 50 = 120\\ \\text{days}$$',
      '**Step 2: Compute Cash Conversion Cycle (CCC):**',
      '$$\\text{Cash Conversion Cycle} = \\text{Operating Cycle} - \\text{Accounts Payable Period}$$',
      '$$\\text{CCC} = 120 - 40 = 80\\ \\text{days}$$',
      '**Step 3: Analyze introduction stage cash flow delay:**',
      'During product introduction, substantial cash outflows have already occurred to procure raw materials and pay plant workers. Because the Cash Conversion Cycle requires 80 days to turn inventory into liquid collected cash, and heavy ongoing marketing/promotional outlays continue, cash outflows exceed collected inflows, maintaining net negative cash flow.'
    ],
    result:
      'Operating Cycle = 120 days; Cash Conversion Cycle = 80 days. The chemical firm must maintain working capital to finance 80 days of production outlays before sales receipts are realized.',
    explanation:
      'A positive CCC indicates that a company must finance its operational inventories and distributor credits using liquid working capital or short-term bank borrowing.'
  },
  {
    id: 'u16-work-4',
    title: 'Worked Example 4: Continuous vs. Batch Processing Cycle Time & Output Analysis',
    problem:
      'Plant A operates a batch reactor producing an organic intermediate. Each batch takes 4 hours for reaction, 1.5 hours for discharging and filtration, and 2.5 hours for vessel cleaning and sterilization, yielding 2,000 kg of product per completed batch. Plant B operates a dedicated continuous tubular reactor discharging product at a steady steady-state flow rate of 350 kg/hour continuously. Both plants operate 300 days a year, 24 hours a day. Compare the annual output of both plants.',
    steps: [
      '**Step 1: Calculate total cycle time per batch for Plant A:**',
      '$$\\text{Total Cycle Time} = 4.0\\ \\text{h (reaction)} + 1.5\\ \\text{h (discharge)} + 2.5\\ \\text{h (cleaning)} = 8.0\\ \\text{hours/batch}$$',
      '**Step 2: Determine number of batches and annual output for Plant A:**',
      '$$\\text{Batches per 24-hour day} = \\frac{24}{8.0} = 3\\ \\text{batches/day}$$',
      '$$\\text{Daily Output} = 3\\ \\text{batches} \\times 2{,}000\\ \\text{kg} = 6{,}000\\ \\text{kg/day} = 6.0\\ \\text{metric tons/day}$$',
      '$$\\text{Annual Output (Plant A)} = 300\\ \\text{days} \\times 6{,}000\\ \\text{kg} = 1{,}800{,}000\\ \\text{kg} = 1{,}800\\ \\text{metric tons/year}$$',
      '**Step 3: Determine annual continuous output for Plant B:**',
      '$$\\text{Daily Output (Plant B)} = 350\\ \\text{kg/h} \\times 24\\ \\text{h} = 8{,}400\\ \\text{kg/day} = 8.4\\ \\text{metric tons/day}$$',
      '$$\\text{Annual Output (Plant B)} = 300\\ \\text{days} \\times 8{,}400\\ \\text{kg} = 2{,}520{,}000\\ \\text{kg} = 2{,}520\\ \\text{metric tons/year}$$'
    ],
    result:
      'Plant A (Batch) produces 1,800 metric tons/year; Plant B (Continuous) produces 2,520 metric tons/year (an increase of 720 metric tons or 40% higher annual output due to the complete elimination of turnaround and cleaning downtime).',
    explanation:
      'Batch processing incurs a 50% downtime overhead (4 hours turnaround vs 4 hours reaction), whereas continuous processing sustains 100% productive reactor runtime.'
  }
];

export const CHEMISTRY_UNIT16_MCQS: ChemistryUnit16Mcq[] = [
  {
    id: 'u16-mcq-1',
    sourceId: 'chem-u16-mcq-1',
    question:
      'What is the name of a product concept that is developed during the new product development process?',
    choices: [
      'Concept',
      'Model',
      'Prototype',
      'Precedent'
    ],
    correct: 2,
    explanation:
      'A physical, working representation or experimental sample developed during product development to test physical viability and performance is termed a prototype.'
  },
  {
    id: 'u16-mcq-2',
    sourceId: 'chem-u16-mcq-2',
    question:
      'If you have gathered customers in the target market and presented them with a description of your product. What is the name of this process?',
    choices: [
      'Prototyping',
      'Concept testing',
      'Test-marketing',
      'Crowdsourcing'
    ],
    correct: 1,
    explanation:
      'Concept testing involves presenting the formulated product concept (description, symbolic representation, or mock-up) to prospective target customers to assess consumer reactions before building an actual prototype.'
  },
  {
    id: 'u16-mcq-3',
    sourceId: 'chem-u16-mcq-3',
    question:
      'At what stage in the new product development process would you launch the product, complete with full-scale production, distribution, advertising, and sales promotion?',
    choices: [
      'Test-marketing',
      'Product development',
      'Business analysis',
      'Commercialization'
    ],
    correct: 3,
    explanation:
      'Commercialization (or commercial launch) is the final stage of new product development where the company commits to full-scale manufacturing, distribution rollouts, and national advertising.'
  },
  {
    id: 'u16-mcq-4',
    sourceId: 'chem-u16-mcq-4',
    question:
      'What is the first stage in the new product development process?',
    choices: [
      'Idea screening and evaluation',
      'Market strategy development',
      'Commercialization',
      'Idea generation'
    ],
    correct: 3,
    explanation:
      'Idea generation is the very first stage where new product ideas are systematically collected from R&D, market gaps, patents, and customer demands.'
  },
  {
    id: 'u16-mcq-5',
    sourceId: 'chem-u16-mcq-5',
    question:
      'What is a distinguishing characteristic of batch processing than that of continuous processing?',
    choices: [
      'Continuous flow of materials',
      'Fixed processing time for each batch',
      'Simultaneous processing of multiple batches',
      'Minimal need for equipment cleaning'
    ],
    correct: 1,
    explanation:
      'In batch processing, a discreet quantity of material is charged, processed for a fixed duration of time (cycle time), and then discharged completely before the next cycle begins.'
  },
  {
    id: 'u16-mcq-6',
    sourceId: 'chem-u16-mcq-6',
    question:
      'Which of the following is an advantage of continuous processing over batch processing?',
    choices: [
      'Greater flexibility in production scheduling',
      'Lower initial capital investment',
      'Reduced risk of contamination',
      'Easier monitoring and control of individual batches'
    ],
    correct: 2,
    explanation:
      'Because continuous processes operate inside fully enclosed, steady-state hermetic systems without manual handling between stages, the risk of external contamination is drastically reduced.'
  },
  {
    id: 'u16-mcq-7',
    sourceId: 'chem-u16-mcq-7',
    question:
      'Which is true for continuous processes?',
    choices: [
      'Low cost equipment',
      'Moderate variety in the process',
      'Same product with different version',
      'Identical product'
    ],
    correct: 3,
    explanation:
      'Continuous processing operates under unvarying steady-state conditions to manufacture massive quantities of a single, highly standardized, identical product (e.g., pure ammonia, standard sulphuric acid).'
  },
  {
    id: 'u16-mcq-8',
    sourceId: 'chem-u16-mcq-8',
    question:
      'Who is the designer of a chemical plant?',
    choices: [
      'Chemist',
      'Plant manager',
      'Chemical Engineer',
      'Worker'
    ],
    correct: 2,
    explanation:
      'While research chemists discover chemical reactions in the lab, Chemical Engineers design the commercial-scale reactors, separation units, heat exchangers, and plant piping networks.'
  },
  {
    id: 'u16-mcq-9',
    sourceId: 'chem-u16-mcq-9',
    question:
      'Which of the following best describes cash flow in a chemical industry?',
    choices: [
      'The total revenue generated by the industry',
      'The net profit after deducting expenses from revenue',
      'The movement of money in and out of the industry over a specific period',
      'The value of moneys owned by the industry'
    ],
    correct: 2,
    explanation:
      'Cash flow measures the actual inflows and outflows of liquid monetary funds through an enterprise over a specified operating timeline.'
  },
  {
    id: 'u16-mcq-10',
    sourceId: 'chem-u16-mcq-10',
    question:
      'What is the primary source of cash inflow in an industry?',
    choices: [
      'Sales of products',
      'Borrowing from financial institutions',
      'Government subsidies',
      'Purchase of raw materials'
    ],
    correct: 0,
    explanation:
      'The core operational cash inflow of any commercial manufacturing enterprise is revenue generated from selling finished manufactured products to commercial buyers.'
  },
  {
    id: 'u16-mcq-11',
    sourceId: 'chem-u16-mcq-11',
    question:
      'Which factor can increase cash outflow in an industry?',
    choices: [
      'Efficient energy utilization',
      'Decreased maintenance costs',
      'Expansion of production capacity',
      'Reduction in workforce'
    ],
    correct: 2,
    explanation:
      'Expanding production capacity requires heavy capital expenditures for purchasing new reactors, land, instrumentation, and construction, substantially increasing cash outflows.'
  },
  {
    id: 'u16-mcq-12',
    sourceId: 'chem-u16-mcq-12',
    question:
      'How does depreciation affect cash flow in a chemical plant?',
    choices: [
      'Increases cash inflow',
      'Decreases cash inflow',
      'No impact on cash flow',
      'Increases cash outflow'
    ],
    correct: 2,
    explanation:
      'Depreciation is a non-cash accounting expense representing the wearing down of assets; it does not involve an actual physical outflow of liquid cash (though it reduces taxable income, which indirectly shelters cash).'
  },
  {
    id: 'u16-mcq-13',
    sourceId: 'chem-u16-mcq-13',
    question:
      'Which one is true at the beginning of the cash flow in the life of a product?',
    choices: [
      'Positive',
      'Negative',
      'Sometimes positive sometimes negative',
      'Not defined'
    ],
    correct: 1,
    explanation:
      'At the beginning of a product’s lifecycle (R&D and market launch), cash flow is strictly negative because substantial capital is expended on research, equipment, and marketing prior to generating sales revenues.'
  }
];

export const CHEMISTRY_UNIT16_SHORT: ChemistryUnit16Question[] = [
  {
    id: 'u16-short-1',
    sourceId: 'chem-u16-saq-1',
    question: 'Define the following terms:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Applied chemistry',
        answer:
          '**Applied chemistry** is the branch of chemistry that applies chemical principles, theories, and laboratory discoveries to solve practical, real-world problems by transforming raw materials into useful commercial products effectively, economically, and in an environmentally sustainable manner.'
      },
      {
        label: '(b)',
        prompt: 'Cash flow',
        answer:
          '**Cash flow** is the net balance of liquid money flowing into (inflow) and out of (outflow) a business enterprise or production cycle over a specified accounting timeframe ($Net\\ Cash\\ Flow = Cash\\ Inflow - Cash\\ Outflow$).'
      },
      {
        label: '(c)',
        prompt: 'Economics of production',
        answer:
          '**Economics of production** is the systematic study and management of resource allocation (land, labor, capital, materials) to optimize production efficiency, minimize manufacturing costs, maximize productivity, and ensure long-term industrial profitability.'
      },
      {
        label: '(d)',
        prompt: 'Batch processing',
        answer:
          '**Batch processing** is a discontinuous industrial manufacturing method in which a discrete, pre-measured quantity of reactants is loaded into a reactor vessel, processed through sequential chemical/physical stages for a fixed duration, and emptied completely before the vessel is sanitized for the next production cycle.'
      }
    ]
  },
  {
    id: 'u16-short-2',
    sourceId: 'chem-u16-saq-2',
    question: 'Differentiate between the following pairs:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Pure chemistry and applied chemistry',
        answer:
          '| Comparison Parameter | Pure Chemistry | Applied Chemistry |\n' +
          '| :--- | :--- | :--- |\n' +
          '| **Primary Objective** | Advancing theoretical knowledge, discovering fundamental natural laws, and understanding atomic/molecular behavior. | Utilizing established chemical theories to solve real-world practical problems and develop commercial consumer goods. |\n' +
          '| **Guiding Motivation** | Driven by academic curiosity and scientific inquiry without immediate requirement for commercial output. | Driven by market demand, economic viability, societal necessity, and corporate profitability. |\n' +
          '| **Operating Environment** | Academic institutions, university research laboratories, and fundamental science institutes. | Industrial research and development (R&D) facilities, pilot plants, and large-scale manufacturing chemical factories. |\n' +
          '| **Economic Outcome** | Indirect and long-term through scientific publications and foundational discoveries. | Direct, immediate, and measurable via marketable products, patents, jobs, and national Gross Domestic Product (GDP). |'
      },
      {
        label: '(b)',
        prompt: 'Idea generation and idea screening',
        answer:
          '| Comparison Parameter | Idea Generation | Idea Screening |\n' +
          '| :--- | :--- | :--- |\n' +
          '| **Primary Focus** | Divergent brainstorming and accumulating a large, unconstrained pool of potential product concepts. | Convergent evaluation and rigorous filtering to systematically eliminate impractical, unfeasible, or unprofitable ideas. |\n' +
          '| **Stage in NPD** | The first stage (Stage 1) in the product development lifecycle. | The second stage (Stage 2), directly evaluating the raw output of Stage 1. |\n' +
          '| **Analytical Approach** | Open-ended, creative, non-judgmental thinking prioritizing the quantity of ideas. | Critical, analytical, risk-assessing scrutiny prioritizing feasibility and quality. |\n' +
          '| **Evaluation Criteria** | Broad suggestions from internal chemists, sales reps, customer feedback, and patent searches. | Strict quantitative criteria: technical synthesis feasibility, raw material security, plant fit, safety, and regulations. |'
      },
      {
        label: '(c)',
        prompt: 'Batch process and continuous process',
        answer:
          '| Comparison Parameter | Batch Process | Continuous Process |\n' +
          '| :--- | :--- | :--- |\n' +
          '| **Material Flow** | Reactants are charged discretely into a closed vessel, reacted for a set duration, and discharged all at once. | Feedstocks continuously enter one end while products and by-products continuously exit the other 24/7 without stopping. |\n' +
          '| **Operational Flexibility** | Extremely high; the same multi-purpose equipment can produce different recipes and grades on different days. | Low flexibility; specialized reactors and dedicated piping are engineered strictly for one continuous chemical reaction. |\n' +
          '| **Turnaround Downtime** | Significant downtime required between batches for draining, solvent cleaning, sterilization, and recharging. | Negligible downtime; operates uninterrupted for months, with shutdowns limited to scheduled annual turnarounds. |\n' +
          '| **Capital Investment** | Lower initial capital outlay (CAPEX); uses standard stirred-tank reactors and flexible multipurpose piping. | Substantial capital investment (CAPEX) required for automated Distributed Control Systems (DCS) and dedicated piping. |\n' +
          '| **Product Uniformity** | Potential batch-to-batch variation due to slight charging discrepancies and cycling temperature gradients. | Superior, invariant product quality and uniformity maintained under constant steady-state conditions. |'
      },
      {
        label: '(d)',
        prompt: 'Fixed factor of production and variable factors of production',
        answer:
          '| Comparison Parameter | Fixed Factors of Production | Variable Factors of Production |\n' +
          '| :--- | :--- | :--- |\n' +
          '| **Economic Definition** | Productive resources that cannot be easily adjusted or scaled in the short term, regardless of output volume. | Productive inputs whose quantities change directly and proportionally with fluctuations in manufacturing volume. |\n' +
          '| **Response to Output** | Cost remains invariant whether the chemical plant runs at 0% idle capacity or 100% full capacity. | Cost scales directly with production: rises when output increases and drops to zero if the plant shuts down. |\n' +
          '| **Typical Plant Examples** | Land, factory buildings, heavy reactors, distillation columns, storage silos, managerial salaries, depreciation. | Chemical feedstocks ($N_2, H_2$, sulphur), process steam, electricity, packaging bags, catalyst replenishment, hourly labor. |\n' +
          '| **Time Horizon** | Fixed in the short run; can only be modified in the long run through capital expansion or decommissioning. | Fully flexible and variable in the short run based on immediate weekly or monthly customer demand. |'
      },
      {
        label: '(e)',
        prompt: 'Cash inflow and cash outflow',
        answer:
          '| Comparison Parameter | Cash Inflow | Cash Outflow |\n' +
          '| :--- | :--- | :--- |\n' +
          '| **Direction of Funds** | Monetary liquid funds flowing into the chemical company\'s bank accounts. | Monetary liquid funds flowing out of the company to settle operational and capital obligations. |\n' +
          '| **Primary Sources / Uses** | Product sales revenues, customer receivables, government research grants/subsidies, and bank loan disbursements. | Feedstock purchasing, utility electricity/fuel bills, employee payroll, reactor maintenance, taxes, and debt interest. |\n' +
          '| **Lifecycle Dynamic** | Begins at zero during development, becomes positive at introduction, and peaks at the maturity stage. | Incurred heavily during early R&D and pilot plant construction; stabilizes into regular operating expenses during production. |\n' +
          '| **Impact on Net Cash** | Increases net liquidity ($\\text{Net Cash Flow} = \\text{Cash Inflows} - \\text{Cash Outflows}$). | Decreases net liquidity; must be maintained below inflows during commercial production to ensure financial solvency. |'
      },
      {
        label: '(f)',
        prompt: 'Concept development and product development',
        answer:
          '| Comparison Parameter | Concept Development | Product Development |\n' +
          '| :--- | :--- | :--- |\n' +
          '| **Nature of Output** | Detailed verbal descriptions, molecular drawings, user benefit statements, and mock packaging specifications. | Tangible physical chemical samples, pilot-scale test batches, and validated industrial production prototypes. |\n' +
          '| **Stage in NPD** | Stage 3 in the lifecycle, occurring prior to technical engineering commitment. | Stage 6 in the lifecycle, occurring after business and financial feasibility clearance. |\n' +
          '| **Primary Focus** | Validating market acceptance, customer willingness to purchase, and perceived value over competing products. | Resolving technical synthesis kinetics, heat-transfer dissipation, mass balance, catalyst life, and scale-up safety. |\n' +
          '| **Resource Investment** | Incurs minimal financial expense; relies primarily on surveys, consumer focus groups, and patent research. | Requires extensive capital expenditure (CAPEX) for laboratory reagents, pilot plant reactors, and analytical testing. |'
      },
      {
        label: '(g)',
        prompt: 'Designing a chemical plant and running a chemical plant',
        answer:
          '| Comparison Parameter | Designing a Chemical Plant | Running a Chemical Plant |\n' +
          '| :--- | :--- | :--- |\n' +
          '| **Project Phase** | Pre-construction engineering phase focusing on architectural planning, sizing, and process optimization. | Post-commissioning operational phase focusing on active 24/7 manufacturing and production management. |\n' +
          '| **Core Responsibilities** | Site selection, piping & instrumentation diagrams (P&IDs), mass/energy balances, reactor sizing, HAZOP reviews. | Feedstock rate control, DCS monitoring, shift scheduling, preventive maintenance, quality testing, and pollution control. |\n' +
          '| **Primary Personnel** | Chemical process engineers, structural architects, environmental consultants, and project capital managers. | Plant operators, control room technicians, shift supervisors, maintenance millwrights, and QC laboratory analysts. |\n' +
          '| **Key Metric of Success** | Delivering a safe, energy-efficient, code-compliant plant design within budgeted capital expenditure limits. | Achieving maximum production throughput, high chemical yield, zero safety accidents, and minimal downtime. |'
      }
    ]
  },
  {
    id: 'u16-short-3',
    sourceId: 'chem-u16-saq-3',
    question: 'Give scientific and economic reasons for the following:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Market testing helps in the commercialization of the new product.',
        answer:
          '**Reason:** Test marketing launches the product in a limited, controlled geographical area to gather authentic consumer feedback, test retail packaging, and evaluate distribution efficiency. This uncovers hidden product flaws or marketing mismatches before committing millions of dollars to high-risk, full-scale nationwide commercialization.'
      },
      {
        label: '(b)',
        prompt: 'Cash flow is maximum at the maturity of the company compared to the initial stage.',
        answer:
          '**Reason:** At the maturity stage, sales revenue has reached its peak volume while heavy initial capital outlays (R&D, construction, pilot testing, launch marketing) are fully amortized. Production runs at peak capacity with optimized economies of scale, generating the widest profit margins and maximum net positive cash inflow.'
      },
      {
        label: '(c)',
        prompt: 'Material and energy balance should be considered during the designing of chemical plants.',
        answer:
          '**Reason:** Material balances (based on the Law of Conservation of Mass) determine the precise quantity of raw materials needed and calculate toxic byproduct yields. Energy balances (based on the First Law of Thermodynamics) size heat exchangers and cooling jackets to prevent thermal runaway and ensure thermal energy recovery, which is critical for operating safety and economic viability.'
      },
      {
        label: '(d)',
        prompt: 'Chemical pollution can be minimized using green solvents.',
        answer:
          '**Reason:** Conventional organic solvents (benzene, carbon tetrachloride, dichloromethane) are volatile, toxic, flammable, and carcinogenic, emitting hazardous VOCs. Green solvents (water, supercritical $\\mathrm{CO_2}$, bio-based ionic liquids, ethyl lactate) are non-toxic, non-flammable, renewable, and biodegradable, eliminating hazardous waste at source.'
      }
    ]
  },
  {
    id: 'u16-short-4',
    sourceId: 'chem-u16-saq-4',
    question:
      'What do you mean by chemical industry? Write any three importance of the chemical industry.',
    answer:
      'A **chemical industry** is an industrial enterprise that uses chemical and physical transformations to convert raw materials (ores, petroleum, biomass, minerals, air, water) into higher-value chemical substances and consumer products.\n\n**Three Key Importances:**\n1. **Agricultural Security:** Produces synthetic fertilizers (urea, DAP) and crop-protection pesticides that prevent famine and support food independence.\n2. **Public Health and Medicine:** Synthesizes life-saving pharmaceuticals, antibiotics, disinfectants, and medical polymers that control diseases and prolong human life.\n3. **National Economic Growth:** Contributes significantly to national Gross Domestic Product (GDP), drives exports, and creates skilled technical employment across industrial sectors.'
  },
  {
    id: 'u16-short-5',
    sourceId: 'chem-u16-saq-5',
    question:
      'What is applied chemistry? Why is it called applied? Give one application of it.',
    answer:
      '**Applied chemistry** is the branch of chemistry that applies theoretical knowledge and laboratory principles to industrial scale-up, technological development, and commercial product manufacturing.\n\n- **Why it is called applied:** It is called "applied" because it does not stop at discovering abstract chemical theories; instead, it puts those theories into practice ("applies" them) to address real-world challenges, engineer useful goods, and generate economic value.\n- **Application:** The synthesis of **Urea fertilizer** from atmospheric nitrogen and natural gas via the Haber and carbamate processes to boost crop productivity in agriculture.'
  },
  {
    id: 'u16-short-6',
    sourceId: 'chem-u16-saq-6',
    question:
      'Define cash flow in the production cycle. What are the key factors that influence cash flow in the company?',
    answer:
      '**Cash flow in the production cycle** is the ongoing movement of liquid financial funds into (inflows) and out of (outflows) a manufacturing enterprise over the duration of developing, producing, and marketing a product.\n\n**Key Factors Influencing Cash Flow:**\n1. **Sales Volume & Pricing:** The primary determinant of cash inflow; higher sales at profitable margins boost positive cash flow.\n2. **Raw Material & Inventory Costs:** Holding excess feedstock or unsold finished goods ties up cash, increasing outflow.\n3. **Credit Terms & Accounts Receivable:** Longer distributor payment windows delay cash realization, increasing the Cash Conversion Cycle.\n4. **Capital Investment (CAPEX):** Major purchases of plant equipment, maintenance repairs, and debt interest payments constitute heavy cash outflows.'
  },
  {
    id: 'u16-short-7',
    sourceId: 'chem-u16-saq-7',
    question:
      'What do you mean by new product? What are the different stages of development of a new product?',
    answer:
      'A **new product** is a good, service, or chemical compound that is perceived by prospective customers as substantially new in terms of functionality, formulation, design, performance, or application, providing novel solutions or enhanced customer value.\n\n**The 8 Sequential Stages of Development:**\n1. Idea Generation\n2. Idea Screening\n3. Concept Development and Testing\n4. Marketing Strategy Development\n5. Business Analysis\n6. Product Development (Prototyping & Pilot Plant Scale-up)\n7. Test Marketing\n8. Commercialization (Full-Scale Production Launch)'
  },
  {
    id: 'u16-short-8',
    sourceId: 'chem-u16-saq-8',
    question:
      'What do you mean by running a chemical plant? What should safety measures be considered while running a chemical plant?',
    answer:
      '**Running a chemical plant** encompasses the day-to-day operational management, automated monitoring, feedstock feeding, unit process control, product separation, and quality assurance required to keep an industrial chemical manufacturing facility operating safely, efficiently, and continuously.\n\n**Key Safety Measures:**\n1. **HAZOP and Process Hazard Analysis:** Continuously assessing potential deviations in flow, temperature, and pressure.\n2. **Personal Protective Equipment (PPE):** Mandatory use of chemical-resistant suits, respirators, safety goggles, face shields, and steel-toe boots.\n3. **Pressure Relief and Venting Systems:** Installing calibrated safety relief valves, rupture discs, and flare stacks to safely vent over-pressure conditions.\n4. **Automated Interlocks (ESD):** Implementing emergency shutdown systems that automatically isolate toxic feeds or quench runaway reactions within milliseconds.\n5. **Preventive Maintenance and Inspections:** Routine ultrasonic wall-thickness scanning, leak detection, and valve calibration to prevent catastrophic pipeline failures.'
  }
];

export const CHEMISTRY_UNIT16_LONG: ChemistryUnit16Question[] = [
  {
    id: 'u16-long-9',
    sourceId: 'chem-u16-laq-9',
    question:
      'One of the stages of the development of new product is research and development (R&D).',
    subparts: [
      {
        label: '(a)',
        prompt: 'What are the other stages in the development of a new product?',
        answer:
          'Along with Research and Development, the complete new product development process includes: **1. Idea Generation**, **2. Idea Screening**, **3. Concept Development and Testing**, **4. Marketing Strategy Development**, **5. Business Analysis**, **6. Pilot Plant Scale-up / Prototyping**, **7. Test Marketing**, and **8. Commercialization (Full Launch)**.'
      },
      {
        label: '(b)',
        prompt: 'What is the role of research and development in this process?',
        answer:
          '**Role of R&D:**\n- Discovers novel synthetic pathways and catalyst formulations.\n- Optimizes reaction conditions (temperature, pressure, catalysts) to maximize chemical yield and selectivity.\n- Formulates physical prototypes and pilot-scale batches to test safety, stability, and regulatory compliance.\n- Replaces toxic reagents with green, eco-friendly alternatives to reduce environmental compliance costs.'
      },
      {
        label: '(c)',
        prompt:
          'Write any three challenges commonly encountered during the development of a new product and give suggestions to overcome these challenges.',
        answer:
          '**Challenge 1: Scale-up Discrepancies:** Laboratory reactions cannot be directly scaled up because heat/mass transfer rates change drastically in large reactors, causing hot spots and byproduct formation.\n*Suggestion:* Build small-scale pilot plants to systematically model heat dissipation and fluid hydrodynamics before constructing a full-scale plant.\n\n**Challenge 2: High Capital Investment & Negative Cash Flow:** Extended R&D timelines consume millions of dollars without immediate revenue, risking financial insolvency.\n*Suggestion:* Conduct rigorous Business Analysis and phased stage-gate reviews to terminate unviable projects early and secure milestone-based financing.\n\n**Challenge 3: Regulatory & Environmental Clearance Delays:** Stringent toxicological testing, patent filings, and environmental emission permits can delay commercial launch.\n*Suggestion:* Integrate Green Chemistry principles from day one and maintain proactive liaison with environmental and regulatory authorities.'
      }
    ]
  },
  {
    id: 'u16-long-10',
    sourceId: 'chem-u16-laq-10',
    question:
      'Urea is primarily produced in a chemical plant through industrial chemical synthesis.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Define the term chemical plant.',
        answer:
          'A **chemical plant** is an industrial facility consisting of specialized engineering vessels, reactors, distillation columns, piping, heat exchangers, and computerized control systems configured to execute chemical reactions, physical separations, and material refining to produce commercial chemicals on a bulk scale.'
      },
      {
        label: '(b)',
        prompt: 'What are the raw materials used in the production of urea?',
        answer:
          'The primary raw materials used in urea manufacture are **liquid anhydrous ammonia ($\\mathrm{NH_3}$)** and **gaseous carbon dioxide ($\\mathrm{CO_2}$)**, typically sourced as coproducts from synthetic ammonia plants via natural gas steam reforming.'
      },
      {
        label: '(c)',
        prompt: 'What is the application of urea in daily life?',
        answer:
          '**Applications:**\n1. **Agricultural Fertilizer:** Supplies $46.67\\%\\ \\text{N}$, promoting vegetative crop growth and protein synthesis in food crops.\n2. **Urea-Formaldehyde Resins:** Used as structural adhesives in manufacturing plywood, particleboard, and laminated furniture.\n3. **Automotive Diesel Exhaust Fluid (DEF / AdBlue):** Injected into diesel vehicle catalytic converters to reduce toxic $\\mathrm{NO_x}$ emissions into harmless $\\mathrm{N_2}$ and $\\mathrm{H_2O}$.\n4. **Pharmaceuticals & Cosmetics:** Utilized in dermatological creams, moisturizers, and synthetic barbiturate sedatives.'
      },
      {
        label: '(d)',
        prompt: 'How does it pollute the environment and what are the preventive measures?',
        answer:
          '**Environmental Pollution:**\n- **Eutrophication:** Excessive urea runoff washes into water bodies, causing explosive algal blooms, light blockage, and aquatic dead zones.\n- **Ammonia & GHG Emissions:** Hydrolysis releases volatile $\\mathrm{NH_3}$ causing soil acidification and secondary greenhouse gas $\\mathrm{N_2O}$ emission.\n\n**Preventive Measures:**\n- Apply **slow-release / polymer-coated urea** (e.g., neem-coated urea) to match nutrient release with plant uptake.\n- Practice precision agricultural dosing and avoid fertilizer application directly before heavy rainfall.'
      }
    ]
  },
  {
    id: 'u16-long-11',
    sourceId: 'chem-u16-laq-11',
    question:
      'Batch processing and continuous processing are the two major types of processing done in the production industry.',
    subparts: [
      {
        label: '(a)',
        prompt:
          'Define batch processing and continuous processing, focusing on key characteristics and operational differences.',
        answer:
          '**Batch Processing:** Involves charging a fixed quantity of reactants into a closed reactor, reacting for a specific duration, and discharging the entire vessel. Key characteristics include discrete cycles, high turnaround time for cleaning, and high recipe flexibility.\n\n**Continuous Processing:** Involves steady-state operation where raw materials continuously enter while finished products continuously exit without interruption. Key characteristics include 24/7 continuous operation, automated DCS control, zero charging/discharging downtime, and massive output.'
      },
      {
        label: '(b)',
        prompt:
          'Write the advantages and disadvantages of these processes based on flexibility, control, and resource utilization.',
        answer:
          '| Parameter | Batch Processing | Continuous Processing |\n| :--- | :--- | :--- |\n| **Flexibility** | **Advantage:** Highly flexible; easily accommodates multiple recipes and varying product grades in the same vessel. | **Disadvantage:** Extremely inflexible; changing product chemistry requires massive, costly re-engineering. |\n| **Control** | **Disadvantage:** Potential batch-to-batch variability; requires manual sampling and individual batch adjustment. | **Advantage:** Unsurpassed steady-state uniformity; continuous automated feedback maintains razor-thin product tolerances. |\n| **Resource Utilization** | **Disadvantage:** Lower energy and labor efficiency; significant energy lost heating and cooling vessels between batches. | **Advantage:** Maximum thermal efficiency through heat recovery exchangers; highly productive labor and capital utilization. |'
      },
      {
        label: '(c)',
        prompt:
          'Provide an example of chemical processes or industries where batch processing is preferred over continuous processing.',
        answer:
          '**Example:** The **Pharmaceutical Formulation Industry** (e.g., antibiotic tablet synthesis, active ingredient crystallization) strongly prefers batch processing because:\n1. Global regulatory bodies (FDA, DDA) require strict batch traceability to trace contaminated batches to a specific lot.\n2. Production volumes are low and high in value.\n3. Frequent recipe adjustments are required to produce multiple distinct dosages using shared multi-purpose reactors.'
      }
    ]
  },
  {
    id: 'u16-long-12',
    sourceId: 'chem-u16-laq-12',
    question:
      'Let us consider the case of a chocolate manufacturing company, which produces different brands of chocolate bars. Each brand has a different shape, size and list of ingredients but the process and raw materials involved are identical for the most part with minor alterations.',
    subparts: [
      {
        label: '(a)',
        prompt:
          'Identify the type of processing (batch or continuous) in the company and give reason for your choice.',
        answer:
          '**Processing Type:** **Batch Processing**.\n\n**Reason:** The factory manufactures a variety of brands requiring distinct shapes, sizes, and specific ingredient alterations (e.g., milk chocolate, dark chocolate, almond inclusion, varying cocoa butter fractions). Batch processing allows operators to mix a specific formulation in one batch, clean or reconfigure molds, and immediately switch to a different product brand without idling an inflexible continuous line.'
      },
      {
        label: '(b)',
        prompt: 'Write any three characteristics of this processing.',
        answer:
          '**Three Characteristics:**\n1. **High Operational Flexibility:** Production equipment can easily handle diverse recipes, flavorings, and packaging formats.\n2. **Discrete Cycle Times:** Involves distinct operational stages—conching, tempering, molding, and cooling—executed over fixed batch durations.\n3. **Scheduled Turnaround and Cleaning:** Equipment must be purged and sanitized between distinct ingredient batches to prevent cross-contamination (e.g., preventing nut allergens from entering plain chocolate bars).'
      }
    ]
  },
  {
    id: 'u16-long-13',
    sourceId: 'chem-u16-laq-13',
    question:
      'The production of sulfuric acid is primarily done through the Contact Process in a plant. It is the most widely used method globally.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Why is this plant called a chemical plant?',
        answer:
          'It is called a **chemical plant** because it employs coordinated industrial unit operations and chemical transformations ($S \\rightarrow SO_2 \\xrightarrow{V_2O_5} SO_3 \\rightarrow H_2S_2O_7 \\rightarrow H_2SO_4$) utilizing specialized reactors, scrubbers, and absorption towers to convert raw sulphur into high-purity commercial chemical acid.'
      },
      {
        label: '(b)',
        prompt: 'What are the uses of sulfuric acid?',
        answer:
          '**Key Uses:**\n1. Manufacturing phosphatic fertilizers (Single Super Phosphate, Triple Super Phosphate, Ammonium sulphate).\n2. Petroleum refining (hydrocarbon alkylation and impurity removal).\n3. Metallurgical processing (pickling iron/steel to remove surface oxide scales prior to galvanizing).\n4. Production of synthetic detergents, paints ($\\mathrm{TiO_2}$), dyestuffs, and lead-acid storage batteries.'
      },
      {
        label: '(c)',
        prompt: 'Write any three environmental impacts of this plant.',
        answer:
          '**Three Impacts:**\n1. **Acid Rain:** Fugitive unreacted $\\mathrm{SO_2}$ and $\\mathrm{SO_3}$ tail gases discharged into the atmosphere hydrolyze into atmospheric sulphuric acid, driving acid rain that damages forests and aquatic ecosystems.\n2. **Acid Mist Emissions:** Dense sulphuric acid fog released from absorption towers causes severe respiratory inflammation in workers and corrosive damage to nearby buildings.\n3. **Thermal Pollution:** The highly exothermic oxidation reactions ($SO_2 \\rightarrow SO_3$ and oleum hydration) generate massive waste heat that can thermally pollute adjacent cooling water bodies.'
      },
      {
        label: '(d)',
        prompt: 'How can we solve the chemical pollution caused by this process?',
        answer:
          '**Pollution Solutions:**\n1. **Double Contact Double Absorption (DCDA):** Routing gases through two catalytic converter stages and two absorption towers boosts $SO_2$ conversion efficiency to $>99.7\\%$, slashing sulfur dioxide tail emissions.\n2. **High-Efficiency Demisters:** Installing glass fiber candle filters in absorption towers captures micro-fine acid mists.\n3. **Ammonia/Lime Gas Scrubbers:** Treating tail gases with lime slurries or dilute ammonia converts residual acid gases into marketable gypsum ($\\mathrm{CaSO_4}$) or ammonium sulphate fertilizer.'
      }
    ]
  },
  {
    id: 'u16-long-14',
    sourceId: 'chem-u16-laq-14',
    question:
      'Use the plot which shows the relationship between cash flow and sales with time across the product life cycle.',
    subparts: [
      {
        label: '(a)',
        prompt: 'What do you mean by cash flow in the production cycle?',
        answer:
          '**Cash flow in the production cycle** is the net balance of monetary cash inflow (revenues collected from product sales) minus cash outflow (capital expenditures, feedstock procurement, labor wages, marketing expenses, debt interest) tracked chronologically across the product lifecycle.'
      },
      {
        label: '(b)',
        prompt: 'Identify the stages in which cash flow is negative whereas sales are positive.',
        answer:
          'The **Introduction (Launch) Stage**. In this stage, initial product sales have commenced, yielding positive sales revenue. However, heavy cash outflows required for national promotional campaigns, distributor incentives, working capital build-up, and manufacturing scale-up heavily outweigh incoming receipts, resulting in a **negative net cash flow**.'
      },
      {
        label: '(c)',
        prompt: 'Why does cash flow start to decrease after maturity of the company?',
        answer:
          'After the maturity stage, cash flow begins to decrease because:\n1. Market saturation and intense competition force the company to slash selling prices, eroding profit margins.\n2. Sales volumes contract as newer, technologically superior chemical substitutes enter the market.\n3. Per-unit fixed production overhead rises due to unutilized plant capacity, alongside rising maintenance costs on aging equipment.'
      },
      {
        label: '(d)',
        prompt: 'Find the relationship between sales and cash flow in the growth of the company.',
        answer:
          'During the **Growth Stage**, there is a strong **positive direct correlation** between sales volume and net cash flow. As sales experience rapid exponential growth, the net cash flow curve crosses the zero-axis from negative into positive territory and rises steeply, driven by high production capacity utilization, lower per-unit fixed costs, and growing distributor repeat orders.'
      }
    ]
  }
];

export const CHEMISTRY_UNIT16_ACTIVITIES: ChemistryUnit16Activity[] = [
  {
    id: 'u16-act-1',
    title: 'Textbook Activity 16.1: Industrial Resource Extraction Analysis',
    type: 'Observational Case Study',
    aim: 'Analyze the transformation of natural raw materials into industrial products and list the socio-economic benefits and environmental drawbacks.',
    procedure: [
      'Observe industrial operations converting natural raw materials (e.g., limestone quarrying for cement production).',
      'Identify the raw material input, energy source, and finished commercial product.',
      'Record the economic advantages to local infrastructure and employment.',
      'Evaluate environmental degradation including dust emissions, carbon release, and landscape alteration.'
    ],
    observations:
      'Chemical industrial conversion provides indispensable structural materials and local jobs, but requires dust bag filters, quarry reclamation, and energy-efficient kilns to prevent ecological collapse.'
  },
  {
    id: 'u16-act-2',
    title: 'Industrial Field Survey: Manufacturing Industries in Nepal',
    type: 'Field Research & Industry Survey',
    aim: 'Compile a comprehensive survey table of manufacturing industries in Nepal, documenting raw materials utilized and finished products produced.',
    procedure: [
      'Survey major manufacturing facilities operating across industrial corridors in Nepal (Birgunj-Pathlaiya, Hetauda, Morang-Sunsari, Pokhara).',
      'Document primary raw materials utilized by each industry and their geographical origin.',
      'Identify the principal finished commercial products supplied to the Nepalese market.',
      'Analyze whether the processing is batch or continuous.'
    ],
    observations:
      '| Industry Name | Location | Raw Materials Used | Product Produced | Processing Mode |\n| :--- | :--- | :--- | :--- | :--- |\n| **Hetauda Cement Industries** | Hetauda, Makwanpur | Limestone, Clay, Gypsum, Coal | Portland Clinker & Cement | Continuous (Rotary Kiln) |\n| **Asian Pharmaceuticals** | Birgunj, Parsa | Active Pharmaceutical Ingredients (APIs), Excipients | Antibiotics, Syrups, Tablets | Batch Processing |\n| **Surya Nepal Paints** | Simara, Bara | Alkyd resins, Titanium dioxide, Pigments, Solvents | Emulsion Paints, Synthetic Enamels | Batch Processing |\n| **Unilever Nepal Ltd.** | Hetauda, Makwanpur | Palm oil, Caustic soda ($NaOH$), Linear alkylbenzene | Soaps, Detergent Powders, Cosmetics | Batch & Semi-Continuous |\n| **Gorakhkali Rubber Udyog** | Majuwa Deurali, Gorkha | Natural/Synthetic Rubber, Carbon black, Sulfur | Automotive Tyres & Flaps | Batch Processing |\n| **Everest Paper Mills** | Janakpur, Dhanusa | Agricultural waste, Bagasse, Waste paper, Caustic soda | Craft Paper, Writing Paper | Semi-Continuous |'
  }
];

export const CHEMISTRY_UNIT16_IMPORTANT: ChemistryUnit16Question[] = [
  {
    id: 'u16-imp-1',
    sourceId: 'chem-u16-imp-1',
    question:
      'Differentiate between Batch Processing and Continuous Processing with respect to: (a) Capital investment, (b) Flexibility, (c) Downtime, and (d) Product uniformity.',
    answer:
      '| Parameter | Batch Processing | Continuous Processing |\n' +
      '| :--- | :--- | :--- |\n' +
      '| **(a) Capital Investment (CAPEX)** | Lower initial capital outlay; utilizes flexible, multi-purpose reaction vessels and standard stirred tanks. | Substantial initial capital investment; requires dedicated custom reactors, specialized high-pressure piping, and complex DCS automation. |\n' +
      '| **(b) Operational Flexibility** | High flexibility; easily adapted to different chemical formulations, recipe modifications, and seasonal product grades. | Inflexible; designed and optimized specifically for a single reaction system; changing chemistries requires costly re-engineering. |\n' +
      '| **(c) Operational Downtime** | High operational downtime between batches for draining, solvent cleaning, sterilization, and reactant recharging. | Extremely low downtime; operates continuously 24/7 with shutdowns limited to scheduled annual maintenance overhauls. |\n' +
      '| **(d) Product Uniformity** | Susceptible to batch-to-batch variations due to charging discrepancies, manual steps, and non-steady-state cycling. | Exceptional uniformity and consistent quality due to time-invariant steady-state temperatures, pressures, and concentrations. |',
    important: true
  },
  {
    id: 'u16-imp-2',
    sourceId: 'chem-u16-imp-2',
    question:
      'Explain the cash flow curve across the five stages of a chemical product’s life cycle. Why is cash flow negative in the development stage?',
    answer:
      'The cash flow curve follows five phases: (1) **Development:** Deeply negative due to pure capital investment in R&D and equipment with zero sales; (2) **Introduction:** Still negative because marketing and scale-up expenses exceed early revenues; (3) **Growth:** Crosses into positive territory and rises sharply as sales surge and fixed costs are amortized; (4) **Maturity:** Reaches its maximum positive peak as production costs are lowest and market share is maximized; (5) **Decline:** Dips downward as competition lowers prices and sales drop.\n\n*Why negative in development:* R&D demands high cash outlays for chemical reagents, laboratory facilities, pilot scale-up, and engineering designs before the product can generate a single rupee of sales revenue.',
    important: true
  },
  {
    id: 'u16-imp-3',
    sourceId: 'chem-u16-imp-3',
    question:
      'What are the key criteria to be considered while selecting a site for designing a chemical plant?',
    answer:
      '1. **Proximity to Raw Materials:** Minimizes heavy freight costs and logistics delays (e.g., cement plants situated near limestone quarries).\n2. **Abundant Water Supply:** Required in vast volumes for cooling towers, steam generation, and industrial washing.\n3. **Reliable Power Grid:** High-voltage industrial electricity is essential to drive heavy compressors, pumps, and automated DCS units.\n4. **Transportation Infrastructure:** Direct connectivity to highways, railways, or deep-water ports for shipping bulk feedstocks and distributing finished products.\n5. **Waste Disposal & Environmental Zoning:** Proximity to authorized hazardous waste containment facilities away from dense urban residential zones.',
    important: true
  },
  {
    id: 'u16-imp-4',
    sourceId: 'chem-u16-imp-4',
    question:
      'State any four principles of Green Chemistry and explain how they contribute to reducing chemical pollution in applied chemistry.',
    answer:
      '1. **Prevention of Waste:** Designing processes so that no waste is generated at all, which is far more efficient than cleaning up waste after synthesis.\n2. **Atom Economy:** Maximizing the proportion of starting materials incorporated into the final desired molecule, minimizing byproduct formation.\n3. **Safer Solvents and Auxiliaries:** Replacing volatile, flammable, and carcinogenic organic solvents (benzene, chloroform) with water or supercritical $\\mathrm{CO_2}$.\n4. **Design for Energy Efficiency:** Performing reactions at ambient temperature and pressure using selective catalysts to minimize carbon fossil-fuel combustion.',
    important: true
  },
  {
    id: 'u16-imp-5',
    sourceId: 'chem-u16-imp-5',
    question:
      'Define Productivity. A fertilizer plant produces 500 tons of urea utilizing 250 tons of ammonia and 1,000 labor hours. Calculate both material yield productivity and labor productivity.',
    answer:
      '**Productivity** is the ratio of valuable output produced per unit of resource input employed ($\\text{Productivity} = \\text{Total Output} / \\text{Total Input}$).\n\n- **Material Yield Productivity:**\n$$\\text{Material Productivity} = \\frac{500\\ \\text{tons urea}}{250\\ \\text{tons ammonia}} = 2.0\\ \\text{tons urea per ton of } \\mathrm{NH_3}$$\n\n- **Labor Productivity:**\n$$\\text{Labor Productivity} = \\frac{500\\ \\text{tons urea}}{1{,}000\\ \\text{labor hours}} = 0.50\\ \\text{tons urea per labor hour}$$',
    important: true
  },
  {
    id: 'u16-imp-6',
    sourceId: 'chem-u16-imp-6',
    question:
      'Why is HAZOP study conducted before operating a chemical plant? What role do Emergency Shutdown Systems (ESD) play?',
    answer:
      'A **HAZOP (Hazard and Operability)** study is a systematic, multi-disciplinary engineering assessment that examines every pipe, valve, and vessel under parameter deviations (e.g., "more pressure", "no cooling", "reverse flow") to identify risks of vessel explosion, toxic leakage, or fire before commissioning.\n\n**Emergency Shutdown Systems (ESD):** These are automated, fail-safe safety interlocks operating independently of the main DCS. If temperature or pressure exceeds critical safety thresholds, the ESD automatically slams shut feed valves, depressurizes vessels into flare stacks, and dumps cooling quench fluids to prevent catastrophic plant disasters.',
    important: true
  }
];
