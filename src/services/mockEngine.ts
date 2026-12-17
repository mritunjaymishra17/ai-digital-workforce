import type {
  AuditReview,
  ClientBrief,
  FinalReport,
  MissingDetailsPrompt,
  N8nWorkforceResult,
} from '../types/workflow';
import { formatINR } from '../utils/formatters';
import { parseWorkforceFinalReport, parseWorkforceReview } from './n8nParser';

export interface SamplePreset {
  id: string;
  label: string;
  tag: string;
  brief: ClientBrief;
  result: N8nWorkforceResult;
}

export const SAMPLE_PRESETS: SamplePreset[] = [
  {
    id: 'kalabrew',
    label: 'KalaBrew Cold Brew',
    tag: 'F&B • ₹80k',
    brief: {
      title: 'KalaBrew — Ready-to-Drink Artisanal Cold Brew (4-Pack)',
      problemStatement:
        'Launch a zero-sugar, single-origin Chikmagalur cold brew coffee 4-pack tailored for urban tech professionals and late-night coders in Bengaluru and Pune, validating D2C & quick-commerce repeat demand within 45 days.',
      budgetInr: 80000,
      sellingPriceInr: 349,
      launchPeriodDays: 45,
      surveyNotes:
        '72% of surveyed developers buy iced coffee 3+ times per week but feel café cold brews at ₹250+ per cup are overpriced; ideal 4-pack price threshold is under ₹350.',
    },
    result: {
      review: {
        verdict: 'HUMAN REVIEW REQUIRED',
        math_check_passed: true,
        constraints_respected: true,
        flagged_issues: [
          'FSSAI manufacturing/repacker license and nutritional shelf-life lab testing costs are not itemized inside the ₹80,000 budget.',
          'Assumed ₹160 landed cost per 4-pack (including aluminum cans & sleeve printing) requires verified co-packer MOQ quote at 300 packs.',
          'Ambient vs. chilled last-mile shipping assumptions may increase logistics cost above ₹12,000 if cold-chain couriers are required.',
        ],
        unsupported_claims: [
          'Projected surplus of ₹24,700 assumes 100% sell-through of all 300 packs within the 45-day pilot window.',
        ],
        revision_notes:
          'Financial ratios balance cleanly against the ₹80,000 capital ceiling. Before greenlighting production, a human reviewer must verify FSSAI compliance timelines and confirm retort/aseptic shelf-stable canning rates with the Chikmagalur co-packer.',
      },
      analysis: {
        budget_inr: 80000,
        planned_expense_inr: 80000,
        remaining_budget_inr: 0,
        potential_revenue_inr: 104700,
        potential_surplus_inr: 24700,
        supplier_cost_verified: false,
        assumptions: [
          'Landed co-packing cost is estimated at ₹160 per 4-pack.',
          'Digital & creator marketing is capped at ₹20,000 (25% of budget).',
          'Initial pilot batch is 300 packs over 45 days.',
          'FSSAI registration and barcode fees are handled outside this pilot budget.',
        ],
        metrics_table: [
          {
            metric: 'Inventory Cost',
            calculation: '300 packs multiplied by 160 INR co-packing unit cost',
            result: '48000',
          },
          {
            metric: 'Marketing Allocation',
            calculation: '25 percent of total budget for creator seeding & meta ads',
            result: '20000',
          },
          {
            metric: 'Potential Revenue',
            calculation: '300 packs sold at 349 INR selling price',
            result: '104700',
          },
          {
            metric: 'Remaining Budget',
            calculation: '80000 budget minus 80000 planned expense',
            result: '0',
          },
          {
            metric: 'Potential Surplus',
            calculation: '104700 revenue minus 80000 total expense',
            result: '24700',
          },
          {
            metric: 'Logistics & Packaging',
            calculation: 'Insulated cartons and metro courier fulfillment for 300 packs',
            result: '12000',
          },
        ],
      },
      strategy: {
        budget_feasible: true,
        recommended_pilot:
          "A 45-day 'Late-Night Coder Drop' focused on Koramangala/Indiranagar (Bengaluru) and Baner (Pune) tech parks & co-working spaces. Pair online pre-orders with Friday tasting pop-ups at 4 startup offices to clear the 300-pack batch.",
        pricing_strategy:
          "Anchor the 4-pack at 349 INR (87 INR per can — 65% cheaper than café cold brew). Offer a 'Sprint Pack' subscription (2 boxes for 649 INR) and a ₹50 referral credit on repeat orders to lock in Week 3 retention.",
        marketing_channels: [
          'Co-working space Friday desk-drop sampling (WeWork / 91springboard)',
          'Tech & founder X/Twitter and Instagram Reels late-night productivity reels',
          'WhatsApp D2C reorder bot with 1-tap UPI checkout',
          'Hyper-local Instagram ads within 3km of Bengaluru & Pune IT corridors',
        ],
        risks_and_mitigations: [
          {
            risk: 'Short shelf life or spoilage during transit in warm weather.',
            mitigation:
              'Use retort-sterilized shelf-stable cans rated for 6 months ambient storage rather than fresh glass bottles.',
          },
          {
            risk: 'High CAC on cold paid ads for an unfamiliar beverage brand.',
            mitigation:
              'Route 60% of acquisition through office tasting pop-ups and QR discount sleeves inside partner tech hubs.',
          },
          {
            risk: 'Delayed co-packer turnaround eating into the 45-day launch window.',
            mitigation:
              'Use pre-printed matte sleeves over standard blank cans to cut packaging lead time from 3 weeks to 5 days.',
          },
        ],
        success_criteria: [
          'Sell out 300 packs within 45 days at >= 25% gross contribution margin',
          'Achieve at least 22% repeat reorder rate within 21 days of first delivery',
          'Keep blended Customer Acquisition Cost (CAC) under ₹95 per 4-pack',
        ],
      },
      research: {
        competitors: [
          'Blue Tokai',
          'Sleepy Owl',
          'Rage Coffee',
          'Third Wave Coffee',
          'Nescafé Ready-to-Drink',
        ],
        customer_needs: [
          'Sub-₹100 per serving price vs. ₹250+ café iced coffee',
          'Zero added sugar & clean bold Chikmagalur roast profile',
          'Grab-and-go convenience for desk work & late-night coding',
          'Consistent chill-ready packaging without messy brewing gear',
        ],
        verified_facts: [
          'Target audience is urban tech professionals in Bengaluru and Pune.',
          'Total allocated launch budget is INR 80,000.',
          'Intended selling price per 4-pack is INR 349.',
          'Launch sprint timeline is 45 days.',
          'Survey shows 72% buy iced coffee 3+ times weekly under ₹350 pack threshold.',
        ],
        assumptions: [
          'Co-packer supports a 300-pack trial MOQ at ₹160 per 4-pack.',
          'Shelf-stable canning eliminates refrigerated warehouse overhead.',
          'Co-working partnerships allow zero-fee desk sampling.',
        ],
        missing_information: [
          'Signed FSSAI repacker/brand owner license timeline.',
          'Co-packer minimum order quantity & lead-time confirmation.',
          'Exact courier slab rates for 1.2kg beverage parcels.',
        ],
      },
    },
  },
  {
    id: 'deskflow',
    label: 'DeskFlow Laptop Stand',
    tag: 'Hardware • ₹1.2L',
    brief: {
      title: 'DeskFlow — Foldable Aluminum Ergonomic Laptop Stand',
      problemStatement:
        'Launch an ultra-slim, 6-angle anodized aluminum laptop stand for remote software engineers and café workers in Indian tier-1 cities, validating direct D2C and startup team bulk orders in 30 days.',
      budgetInr: 120000,
      sellingPriceInr: 1299,
      launchPeriodDays: 30,
      surveyNotes:
        'Remote engineers report neck strain on travel setups and dislike bulky plastic stands; 68% are willing to pay ₹1,199–₹1,499 for pocket-slim metal builds.',
    },
    result: {
      review: {
        verdict: 'HUMAN REVIEW REQUIRED',
        math_check_passed: true,
        constraints_respected: true,
        flagged_issues: [
          'Import/customs duty or domestic CNC machining variance could push unit cost past the ₹480 estimate at 150-unit volume.',
          'Defective hinge warranty replacement reserve (typically 3-5% of units) is not budgeted separately.',
          'B2B startup bulk orders often demand 15-30 day net credit terms, impacting working capital.',
        ],
        unsupported_claims: [
          'Surplus projection of ₹74,850 assumes zero customer returns and full 150-unit sell-through in 30 days.',
        ],
        revision_notes:
          'Strong unit gross margin at ₹1,299 selling price vs ₹480 estimated landed cost. Human sign-off needed to verify supplier defect-replacement policy and confirm prepaid-only checkout for B2B packs.',
      },
      analysis: {
        budget_inr: 120000,
        planned_expense_inr: 120000,
        remaining_budget_inr: 0,
        potential_revenue_inr: 194850,
        potential_surplus_inr: 74850,
        supplier_cost_verified: false,
        assumptions: [
          'Unit landed cost is estimated at 480 INR per stand.',
          'Performance marketing & creator seeding capped at 30,000 INR.',
          'Target volume is 150 units within 30 days.',
        ],
        metrics_table: [
          {
            metric: 'Inventory Cost',
            calculation: '150 units multiplied by 480 INR unit cost',
            result: '72000',
          },
          {
            metric: 'Marketing Allocation',
            calculation: '25 percent of total budget for LinkedIn/IG & tech creators',
            result: '30000',
          },
          {
            metric: 'Potential Revenue',
            calculation: '150 units sold at 1299 INR each',
            result: '194850',
          },
          {
            metric: 'Remaining Budget',
            calculation: '120000 budget minus 120000 planned expense',
            result: '0',
          },
          {
            metric: 'Potential Surplus',
            calculation: '194850 revenue minus 120000 total expense',
            result: '74850',
          },
          {
            metric: 'Logistics & Packaging',
            calculation: 'Felt carry pouches, boxes & pan-India shipping for 150 units',
            result: '18000',
          },
        ],
      },
      strategy: {
        budget_feasible: true,
        recommended_pilot:
          "A 30-day 'Remote Setup Upgrade' sprint combining direct D2C sales with a 'Team Pack of 5' B2B outreach campaign targeting early-stage HR/Ops leads at 25 remote-first Indian startups.",
        pricing_strategy:
          "Price single units at 1299 INR with a complimentary neoprene travel sleeve. Offer a 'Startup Team Bundle (5 stands)' at 5499 INR (15% off) to move 40% of inventory in bulk orders.",
        marketing_channels: [
          'YouTube Shorts & Instagram Reels desk-setup aesthetic creators',
          'LinkedIn direct outreach to People Ops / Founding teams',
          'Developer community Discord & Slack perk partnerships',
          'Retargeting Meta Ads featuring posture comparison visuals',
        ],
        risks_and_mitigations: [
          {
            risk: 'Price competition from ₹499 generic plastic stands on marketplaces.',
            mitigation:
              'Demonstrate CNC anodized aluminum rigidity, 15kg load test, and offer a 1-year hinge replacement guarantee.',
          },
          {
            risk: 'RTO (Return to Origin) losses on Cash-on-Delivery orders.',
            mitigation:
              'Offer ₹100 instant UPI prepaid discount and verify COD orders via automated WhatsApp confirmation.',
          },
          {
            risk: 'Slow single-unit D2C velocity in Week 1.',
            mitigation:
              'Prioritize 5-pack B2B onboarding kits in Days 1-10 to lock in baseline cash flow early.',
          },
        ],
        success_criteria: [
          'Sell 150 stands (including at least 10 B2B team bundles) in 30 days',
          'Maintain return/defect rate below 2.5%',
          'Achieve blended ROAS >= 3.2x on paid social spend',
        ],
      },
      research: {
        competitors: ['Portronics', 'Tukzer', 'Dyazo', 'Amazon Basics', 'Twelve South'],
        customer_needs: [
          'Pocket-slim portability with zero backpack bulk',
          'Stable non-wobbly typing support for 14-16 inch laptops',
          'Premium aluminum finish matching MacBook/ThinkPad gear',
          'Quick 6-angle posture adjustment for cafés & home desks',
        ],
        verified_facts: [
          'Target audience is remote software engineers & café workers in India.',
          'Total allocated budget is INR 1,20,000.',
          'Selling price per stand is INR 1,299.',
          'Launch period is 30 days.',
        ],
        assumptions: [
          'Supplier guarantees 150-unit batch delivery prior to Day 1.',
          'Prepaid orders represent at least 70% of checkout volume.',
          'B2B startup perk bundles convert without custom logo engraving delays.',
        ],
        missing_information: [
          'Verified supplier quote & HS code customs breakdown.',
          'Courier dimensional weight tariff across metro lanes.',
        ],
      },
    },
  },
  {
    id: 'vedapaws',
    label: 'VedaPaws Pet Care',
    tag: 'D2C Pet • ₹60k',
    brief: {
      title: 'VedaPaws — Natural Anti-Tick Oat & Neem Pet Shampoo',
      problemStatement:
        'Launch a sulphate-free, pH-balanced oat & neem dog coat cleanser for urban pet parents in Mumbai and Gurugram, testing vet-clinic shelf placement and D2C subscription refills within 30 days.',
      budgetInr: 60000,
      sellingPriceInr: 449,
      launchPeriodDays: 30,
      surveyNotes:
        'Dog owners avoid harsh chemical tick shampoos due to skin allergies; 78% trust vet recommendations and prefer 300ml flip-cap bottles under ₹499.',
    },
    result: {
      review: {
        verdict: 'HUMAN REVIEW REQUIRED',
        math_check_passed: true,
        constraints_respected: true,
        flagged_issues: [
          'Veterinary/cosmetic topical formulation batch testing and label compliance are not budgeted inside ₹60,000.',
          'Liquid bottle transit leakage requires induction-sealed caps & bubble-wrap sleeves within the ₹12,000 logistics budget.',
          'Vet clinic consignment terms may delay cash collection by 30 days compared to direct UPI sales.',
        ],
        unsupported_claims: [
          'Full 200-bottle sell-through assumes immediate clinic adoption in Week 1.',
        ],
        revision_notes:
          'Healthy ₹299 unit contribution margin before marketing. Reviewer should confirm third-party ayurvedic/pet cosmetic manufacturing license and leak-proof induction sealing before dispatch.',
      },
      analysis: {
        budget_inr: 60000,
        planned_expense_inr: 60000,
        remaining_budget_inr: 0,
        potential_revenue_inr: 89800,
        potential_surplus_inr: 29800,
        supplier_cost_verified: false,
        assumptions: [
          'Contract manufacturing cost estimated at 150 INR per 300ml bottle.',
          'Marketing & vet-sample kit spend capped at 18,000 INR.',
          'Target pilot volume is 200 bottles in 30 days.',
        ],
        metrics_table: [
          {
            metric: 'Inventory Cost',
            calculation: '200 bottles multiplied by 150 INR formulation & bottling cost',
            result: '30000',
          },
          {
            metric: 'Marketing Allocation',
            calculation: '30 percent of budget for pet-parent reels & clinic sample kits',
            result: '18000',
          },
          {
            metric: 'Potential Revenue',
            calculation: '200 bottles sold at 449 INR selling price',
            result: '89800',
          },
          {
            metric: 'Remaining Budget',
            calculation: '60000 budget minus 60000 planned expense',
            result: '0',
          },
          {
            metric: 'Potential Surplus',
            calculation: '89800 revenue minus 60000 total expense',
            result: '29800',
          },
          {
            metric: 'Logistics & Sealing',
            calculation: 'Induction seals, waterproof labels & courier fees for 200 bottles',
            result: '12000',
          },
        ],
      },
      strategy: {
        budget_feasible: true,
        recommended_pilot:
          'A 30-day hyper-local pilot partnering with 8 boutique dog grooming salons and vet clinics across Bandra/Powai (Mumbai) and DLF Phase 4 (Gurugram) alongside direct WhatsApp neighborhood pet-group drops.',
        pricing_strategy:
          "Position at 449 INR for 300ml with a 'Bath + Paw Balm' starter combo at 699 INR and a 15% discount on 60-day refill subscriptions.",
        marketing_channels: [
          'Grooming salon & vet clinic counter displays with QR trial codes',
          'Housing-society pet parent WhatsApp communities',
          'Instagram Reels featuring before/after shiny coat grooming demos',
          'Dog-park weekend micro-sampling with 30ml trial sachets',
        ],
        risks_and_mitigations: [
          {
            risk: 'Bottle leakage or cap breakage during parcel transit.',
            mitigation:
              'Mandate heat-induction foil seals under flip-caps and ship in partitioned corrugated mailers.',
          },
          {
            risk: 'Slow trust-building against established vet pharmacy brands.',
            mitigation:
              'Publish full ingredient transparency card & secure testimonials from 3 local groomers prior to launch.',
          },
          {
            risk: 'Low repeat velocity after single bottle lasts 6-8 weeks.',
            mitigation:
              'Introduce multi-pet household bundles and automated Day-45 WhatsApp refill reminders.',
          },
        ],
        success_criteria: [
          'Onboard 8 active grooming/vet retail partners across 2 cities',
          'Achieve 200-bottle sell-through within 30 days',
          'Zero leakage/damage claims across parcel dispatches',
        ],
      },
      research: {
        competitors: [
          'Heads Up For Tails',
          'Captain Zack',
          'Himalaya Erina',
          'Wahl India',
        ],
        customer_needs: [
          'Gentle itch-free oat & neem formula without harsh sulphates',
          'Effective natural tick/flea deterrence during humid months',
          'Mild botanical scent & easy-rinse lather',
          'Trusted vet/groomer validation under ₹499',
        ],
        verified_facts: [
          'Target buyers are urban dog parents in Mumbai and Gurugram.',
          'Allocated budget is INR 60,000.',
          'Target unit price is INR 449 per 300ml bottle.',
          'Pilot launch timeline is 30 days.',
        ],
        assumptions: [
          'Third-party formulator fulfills 200-bottle MOQ at ₹150/unit.',
          'Local salons accept commission-per-sale display stands.',
        ],
        missing_information: [
          'Third-party manufacturer dermatological safety certificate.',
          'Salon retail margin split (20-30%) verification.',
        ],
      },
    },
  },
];

export const SAMPLE_CLIENT_BRIEF: ClientBrief = SAMPLE_PRESETS[0].brief;

function findMatchingPreset(brief: ClientBrief): SamplePreset | undefined {
  const titleLower = brief.title.toLowerCase();
  return SAMPLE_PRESETS.find(
    (preset) =>
      preset.brief.title.toLowerCase() === titleLower ||
      (brief.budgetInr === preset.brief.budgetInr &&
        brief.sellingPriceInr === preset.brief.sellingPriceInr &&
        brief.launchPeriodDays === preset.brief.launchPeriodDays)
  );
}

export function checkDemoMissingFields(brief: ClientBrief): MissingDetailsPrompt | null {
  const missing: MissingDetailsPrompt['missingFields'] = [];
  if (brief.budgetInr === null || brief.budgetInr <= 0) missing.push('budgetInr');
  if (brief.sellingPriceInr === null || brief.sellingPriceInr <= 0) missing.push('sellingPriceInr');
  if (brief.launchPeriodDays === null || brief.launchPeriodDays <= 0) missing.push('launchPeriodDays');

  if (missing.length === 0) return null;
  return {
    message:
      'Budget, selling price, and launch period are required for the analysis. Missing details are requested, never invented.',
    missingFields: missing,
  };
}

export function buildDemoWorkforceResult(brief: ClientBrief): N8nWorkforceResult {
  const preset = findMatchingPreset(brief);
  if (preset) {
    return preset.result;
  }

  const budget = brief.budgetInr ?? 80000;
  const price = brief.sellingPriceInr ?? 349;
  const days = brief.launchPeriodDays ?? 45;
  const estUnitCost = Math.max(Math.round(price * 0.45), 50);
  const inventoryTarget = Math.round(budget * 0.6);
  const units = Math.max(Math.floor(inventoryTarget / estUnitCost), 10);
  const inventoryCost = units * estUnitCost;
  const marketingAlloc = Math.round(budget * 0.25);
  const logisticsCost = Math.max(budget - inventoryCost - marketingAlloc, 0);
  const plannedExpenses = inventoryCost + marketingAlloc + logisticsCost;
  const potentialRevenue = units * price;
  const potentialSurplus = potentialRevenue - plannedExpenses;
  const remainingBudget = budget - plannedExpenses;

  return {
    review: {
      verdict: 'HUMAN REVIEW REQUIRED',
      math_check_passed: true,
      constraints_respected: true,
      flagged_issues: [
        `Supplier unit cost (${formatINR(estUnitCost)}) is unverified and based on an assumption.`,
        `Logistics and packaging costs (${formatINR(logisticsCost)}) are estimates and may fluctuate.`,
        `Legal and GST registration fees are explicitly excluded from the ${formatINR(budget)} budget.`,
      ],
      unsupported_claims: [
        `Potential revenue calculation assumes a 100% sell-through rate (${units} units) within ${days} days.`,
      ],
      revision_notes: `All arithmetic projections for ${brief.title} reconcile with your ${formatINR(budget)} budget and ${formatINR(price)} price point over ${days} days. Human sign-off is required to confirm supplier quotes, regulatory fees, and fulfillment buffers before executing.`,
    },
    analysis: {
      budget_inr: budget,
      planned_expense_inr: plannedExpenses,
      remaining_budget_inr: remainingBudget,
      potential_revenue_inr: potentialRevenue,
      potential_surplus_inr: potentialSurplus,
      supplier_cost_verified: false,
      metrics_table: [
        {
          metric: 'Inventory Cost',
          calculation: `${units} units multiplied by ${estUnitCost} INR unit cost`,
          result: String(inventoryCost),
        },
        {
          metric: 'Marketing Allocation',
          calculation: `Fixed budget for ${days}-day digital campaign`,
          result: String(marketingAlloc),
        },
        {
          metric: 'Potential Revenue',
          calculation: `${units} units sold at ${price} INR each`,
          result: String(potentialRevenue),
        },
        {
          metric: 'Remaining Budget',
          calculation: `${budget} budget minus ${plannedExpenses} planned expense`,
          result: String(remainingBudget),
        },
        {
          metric: 'Potential Surplus',
          calculation: `${potentialRevenue} revenue minus ${plannedExpenses} total expense`,
          result: String(potentialSurplus),
        },
        {
          metric: 'Logistics Cost',
          calculation: `Estimated shipping and packaging for ${units} units`,
          result: String(logisticsCost),
        },
      ],
    },
    strategy: {
      budget_feasible: true,
      recommended_pilot: `A ${days}-day hyper-focused launch sprint for "${brief.title}" targeting early-adopter cohorts in a single high-density metro cluster using pre-orders to manage the ${units}-unit inventory.`,
      pricing_strategy: `Anchor pricing at ${formatINR(price)} to protect gross margin while offering a launch-week value-add bundle to accelerate velocity within ${days} days.`,
      marketing_channels: [
        'Short-form vertical video reels showcasing core product value',
        'WhatsApp community & direct conversational outreach',
        'Micro-creator seeding with niche community leads',
        'Geo-fenced QR-code and local social retargeting',
      ],
      risks_and_mitigations: [
        {
          risk: 'Price sensitivity among early target customers.',
          mitigation: 'Emphasize long-term durability and cost-per-use savings over cheaper alternatives.',
        },
        {
          risk: `Marketing budget (${formatINR(marketingAlloc)}) may limit paid reach.`,
          mitigation: 'Prioritize organic micro-creators and referral incentives over broad paid ads.',
        },
        {
          risk: `Logistical delays within the ${days}-day launch window.`,
          mitigation: 'Partner with one centralized courier hub and pre-batch initial dispatches.',
        },
      ],
      success_criteria: [
        `Complete sell-through of ${units} units within ${days} days`,
        'Maintain healthy positive unit contribution margin',
        'Collect 25+ verified buyer testimonials for Phase 2 scaling',
      ],
    },
    research: {
      competitors: ['Established national brands', 'D2C niche challengers', 'Unbranded local suppliers'],
      customer_needs: [
        `Affordability around ${formatINR(price)}`,
        'High durability & daily utility',
        'Strong brand trust & convenience',
      ],
      verified_facts: [
        `Project title: ${brief.title}.`,
        `Total allocated launch budget is ${formatINR(budget)}.`,
        `Target unit selling price is ${formatINR(price)}.`,
        `Planned launch window is ${days} days.`,
        ...(brief.surveyNotes.trim() ? [`Field survey insight: ${brief.surveyNotes.trim()}`] : []),
      ],
      assumptions: [
        `The ${formatINR(budget)} budget covers initial inventory procurement, logistics, and marketing.`,
        `Estimated landed cost of ${formatINR(estUnitCost)} per unit holds at ${units}-unit pilot volume.`,
        `Primary sales occur via direct digital and community-led channels within ${days} days.`,
      ],
      missing_information: [
        'Verified supplier quotations and MOQs.',
        'Exact last-mile shipping & packaging rates.',
        'GST & brand compliance registration fees.',
      ],
    },
  };
}

export function generateDemoAuditReview(brief: ClientBrief): {
  review: AuditReview;
  rawResult: N8nWorkforceResult;
} {
  const rawResult = buildDemoWorkforceResult(brief);
  return {
    review: parseWorkforceReview(rawResult, `demo-${Date.now()}`),
    rawResult,
  };
}

export function generateDemoFinalReport(
  brief: ClientBrief,
  rawResult: N8nWorkforceResult,
  runId: string,
  reviewerNotes: string
): FinalReport {
  return parseWorkforceFinalReport(rawResult, brief, runId, reviewerNotes);
}
