import React, { useEffect, useState } from "react";
import {
  Card, CardBody, H1, Text, Stack, Row, Grid,
  Pill, Button,
  useHostTheme
} from "./ui";

// ─── Controlled collapsible row ───────────────────────────────────────────────
function ExpandableRow({
  isOpen, onToggle, flagged, onFlag, completed, onComplete,
  leading, title, trailing, children, borderColor,
}: {
  isOpen: boolean;
  onToggle: () => void;
  flagged: boolean;
  onFlag: () => void;
  completed: boolean;
  onComplete: () => void;
  leading?: React.ReactNode;
  title: string;
  trailing?: React.ReactNode;
  children: React.ReactNode;
  borderColor: string;
}) {
  return (
    <div style={{
      borderBottom: `1px solid ${borderColor}`,
      opacity: completed ? 0.5 : 1,
      transition: "opacity 0.15s ease",
    }}>
      <div
        onClick={onToggle}
        style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: "10px 4px", cursor: "pointer", userSelect: "none",
          flexWrap: "wrap",
        }}
      >
        <span style={{
          display: "inline-block", width: 12, height: 12, flexShrink: 0,
          transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
          transition: "transform 0.15s ease",
          fontSize: 10, lineHeight: "12px", color: "inherit", opacity: 0.5,
        }}>▶</span>
        {leading && <span style={{ flexShrink: 0 }}>{leading}</span>}
        <span style={{
          flex: 1, minWidth: 180, fontSize: 14, fontWeight: 500,
          textDecoration: completed ? "line-through" : "none",
        }}>{title}</span>
        {/* Mark complete toggle */}
        <span
          onClick={e => { e.stopPropagation(); onComplete(); }}
          title={completed ? "Mark incomplete" : "Mark complete"}
          style={{
            flexShrink: 0, fontSize: 15, lineHeight: 1,
            color: completed ? "#22c55e" : borderColor,
            cursor: "pointer", transition: "color 0.15s ease",
            padding: "2px 4px", fontWeight: 700,
          }}
        >
          {completed ? "✓" : "○"}
        </span>
        {/* Flag toggle */}
        <span
          onClick={e => { e.stopPropagation(); onFlag(); }}
          title={flagged ? "Remove flag" : "Flag this item"}
          style={{
            flexShrink: 0, fontSize: 15, lineHeight: 1,
            color: flagged ? "#f59e0b" : borderColor,
            cursor: "pointer", transition: "color 0.15s ease",
            padding: "2px 6px",
          }}
        >
          {flagged ? "⚑" : "⚐"}
        </span>
        {trailing && <span style={{ flexShrink: 0 }}>{trailing}</span>}
      </div>
      {isOpen && (
        <div style={{ paddingLeft: 26, paddingBottom: 12 }}>{children}</div>
      )}
    </div>
  );
}

// ─── Data ────────────────────────────────────────────────────────────────────

type Priority = "High" | "Medium" | "Low" | "Roadmap";
type OQ = { id: number; topic: string; description: string; raisedBy: string; theme: string; session: string; priority: Priority };
type AI = { id: number; owner: string; task: string; context: string; theme: string; session: string };
type Decision = { id: number; decision: string; implication: string; evidence: string; session: string; status: "Aligned" | "Tentative" | "Open Follow-Up" };
type RoadmapRequirement = { id: number; area: string; requirement: string; owner: string; details: string; status: "October" | "Post-October" | "Deferred" | "Needs confirmation" };
type ItemTagOverride = { priority?: Priority; theme?: string };

const STORAGE_KEYS = {
  // Keep these keys stable across canvas updates so user actions persist.
  // Flagged state is keyed as "oq-{id}" or "ai-{id}". Completed state uses a
  // content-based key and still recognizes the older ID-based keys.
  flagged: "ams-workshop.flaggedIds",
  completed: "ams-workshop.completedIds",
  completedOpen: "ams-workshop.completedOpenIds",
  flaggedOpen: "ams-workshop.flaggedOpenIds",
  oqOpen: "ams-workshop.oqOpenIds",
  aiOpen: "ams-workshop.aiOpenIds",
  decisionOpen: "ams-workshop.decisionOpenIds",
  customOpenQuestions: "ams-workshop.customOpenQuestions",
  customActionItems: "ams-workshop.customActionItems",
  customDecisions: "ams-workshop.customDecisions",
  itemNotes: "ams-workshop.itemNotes",
  itemTagOverrides: "ams-workshop.itemTagOverrides",
  savedExportApplied: "ams-workshop.savedExportApplied",
};

const SAVED_CANVAS_EXPORT = {
  exportedAt: "2026-07-28T17:25:24",
  storageKeys: {
    "ams-workshop.flaggedIds": [
      "oq-8",
      "oq-25",
      "oq-27",
      "oq-29",
      "oq-30",
      "oq-32",
      "oq-114",
      "oq-113",
      "oq-109",
      "oq-106",
      "oq-98",
      "oq-97",
      "oq-93",
      "oq-94",
    ],
    "ams-workshop.completedIds": [
      "oq-topic-rate-calculator-etl-vs-api",
      "oq-topic-scribe-connector-for-salesforce",
      "oq-topic-sso-deep-link-gallagher-go-salesforce",
      "oq-topic-omnistudio-vs-nintex-ownership-boundary",
      "oq-topic-gallagher-go-pi3-planning-ams-dependencies",
      "oq-topic-endorsement-portal-deep-link-architecture",
      "oq-topic-marketing-cloud-bounce-back-letter-trigger",
      "oq-topic-campaign-codes-marketing-attribution",
      "oq-topic-membership-only-enrollment",
      "oq-topic-certificate-download-on-confirmation-screen",
      "oq-topic-internal-quoting-process-outstanding-work",
      "oq-topic-october-go-live-realism",
      "oq-topic-maintain-membership-on-cancellation-operational-process",
      "oq-topic-gallagher-go-capacity-for-digital-endorsement-forms",
      "oq-topic-cancel-and-rewrite-decision-logic-where-does-it-live",
      "oq-topic-aft-decision-matrix-logic-correctness",
      "oq-topic-account-flags-after-policy-denial",
      "oq-topic-confirmation-email-full-application-copy",
      "oq-topic-document-upload-confirmation-screen-vs-gallagher-go",
      "oq-topic-aft-cross-sell-upsell-handoff",
      "oq-topic-aft-confirmation-language-varies-by-enrollment-type",
      "oq-topic-aft-e-consent-two-separate-opt-ins",
      "oq-topic-5k-no-cost-enrollment-legal-product-name",
      "oq-topic-up-quote-status-auto-assignment",
      "oq-topic-quote-to-policy-conversion-trigger",
      "oq-topic-field-locking-on-ops-created-quotes",
      "oq-topic-party-on-policy-open-field-vs-contact-lookup",
      "oq-topic-indication-form-format-for-high-income-declined-applicants",
      "oq-topic-erp-extended-replacement-policy-on-cancellation",
      "oq-topic-endorsement-form-scope-for-october",
      "oq-topic-third-party-admin-portal-day-one-functionality",
    ],
    "ams-workshop.completedOpenIds": [],
    "ams-workshop.flaggedOpenIds": [],
    "ams-workshop.oqOpenIds": [1, 3, 4, 8, 9, 11, 102, 26, 14, 13, 17, 24],
    "ams-workshop.aiOpenIds": [],
    "ams-workshop.decisionOpenIds": [],
    "ams-workshop.customOpenQuestions": [],
    "ams-workshop.customActionItems": [],
    "ams-workshop.customDecisions": [],
    "ams-workshop.itemNotes": {
      "oq-3": "Still solutioning but decision is confirmed.",
      "oq-4": "Termination and cancellation letters will be owned by Omni",
      "oq-9": "Marketing Cloud",
      "oq-11": "Additional 13 points. Needs to be discussed for Day 1",
      "oq-26": "Not for Day 1",
    },
    "ams-workshop.itemTagOverrides": {},
  },
} as const;

function restoreSavedExportOnce() {
  if (typeof window === "undefined") return;

  const restoreVersion = SAVED_CANVAS_EXPORT.exportedAt;
  if (window.localStorage.getItem(STORAGE_KEYS.savedExportApplied) === restoreVersion) return;

  Object.entries(SAVED_CANVAS_EXPORT.storageKeys).forEach(([key, value]) => {
    window.localStorage.setItem(key, JSON.stringify(value));
  });
  window.localStorage.setItem(STORAGE_KEYS.savedExportApplied, restoreVersion);
}

function loadStringSet(key: string): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

function loadNumberSet(key: string): Set<number> {
  return new Set(Array.from(loadStringSet(key)).map(Number).filter(Number.isFinite));
}

function persistSet<T>(key: string, values: Set<T>) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(Array.from(values)));
}

function loadArray<T>(key: string): T[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function persistArray<T>(key: string, values: T[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(values));
}

function loadStringRecord(key: string): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function persistRecord(key: string, values: Record<string, string>) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(values));
}

function storageSlug(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96);
}

const OPEN_QUESTIONS: OQ[] = [
  // Integration & Architecture
  { id: 1, topic: "Rate Calculator: ETL vs. API", description: "No final decision on whether the NAPA rate calculator should query Salesforce in real-time via REST API, use an ETL process to pre-populate the existing data structure, or wait for Salesforce React app hosting (Winter 27). Decision needed by end of onsite week.", raisedBy: "Brian Kim / Ryan Sorensen / Jim (BDT)", theme: "Integration & Architecture", session: "Day 1 Part 3", priority: "High" },
  { id: 2, topic: "Scribe Connector for Salesforce", description: "Whether a Salesforce connector exists for Scribe so that legacy CRM can check Salesforce for duplicate coverage (reverse direction). Rick was previously looking into this. Stewart Webb to follow up.", raisedBy: "BDT / Ryan Sorensen", theme: "Integration & Architecture", session: "Day 1 Part 3", priority: "High" },
  { id: 3, topic: "SSO / Deep-Link: Gallagher Go ↔ Salesforce", description: "The single sign-on and deep-link architecture for moving a customer from Gallagher Go into the Salesforce enrollment portal (for endorsements, renewal underwriting questions, etc.) has not been finalized. SIAM integration design needed. Flagged as an area of risk.", raisedBy: "Sunil Pai / Aaron (Salesforce)", theme: "Integration & Architecture", session: "Day 1 Part 3 / Day 2 Parts 1 & 2", priority: "High" },
  { id: 4, topic: "OmniStudio vs. Nintex Ownership Boundary", description: "The delineation between what is built in OmniStudio (Salesforce DocGen) vs. Nintex, and which team (Salesforce vs. AJG) builds each piece, has not been formally documented. Has been a source of ongoing confusion.", raisedBy: "Sarah / BDT (Warqaa)", theme: "Integration & Architecture", session: "Day 1 Parts 2 & 3", priority: "High" },
  { id: 5, topic: "Gallagher Go PI3 Planning — AMS Dependencies", description: "AMS must be formally included as a dependency before Gallagher Go's PI3 planning locks (July start). Many new scope items were placed in Gallagher Go's bucket during the onsite without their awareness.", raisedBy: "Hunter / BDT", theme: "Integration & Architecture", session: "Day 1 Part 3", priority: "High" },
  { id: 6, topic: "Endorsement Portal Deep-Link Architecture", description: "No story exists for the technical mechanism to construct and send the correct deep-link URL dropping a customer from Gallagher Go into the right page of the Salesforce enrollment portal during an endorsement flow.", raisedBy: "Hunter / BDT", theme: "Integration & Architecture", session: "Day 2 Part 2", priority: "High" },
  { id: 7, topic: "Marketing Cloud Bounce-Back → Letter Trigger", description: "How Marketing Cloud will notify AMS when an email is undeliverable (bounce), so a physical letter can be queued, has not been designed. Ownership of this trigger is unclear.", raisedBy: "Hunter / BDT", theme: "Integration & Architecture", session: "Day 2 Part 2", priority: "Medium" },
  { id: 8, topic: "Single Sign-On / IDP for Enrollment Entry Point", description: "Whether the marketing site is the sole IDP/entry point forcing all users through it before enrollment, vs. allowing direct entry from Gallagher Go. Mark's position: all traffic must enter via marketing site. Deferred to a dedicated session.", raisedBy: "Hunter / Mark", theme: "Integration & Architecture", session: "Day 1 Part 1", priority: "High" },
  { id: 9, topic: "Campaign Codes / Marketing Attribution", description: "How campaign/marketing codes get passed through enrollment URLs and linked to endorsements and Marketing Cloud reports. Needs coordination with Stewart Webb's team and Marketing Cloud.", raisedBy: "Lauren Duckworth / Hunter", theme: "Integration & Architecture", session: "Day 1 Part 1", priority: "Medium" },

  // Enrollment
  { id: 10, topic: "Membership-Only Enrollment", description: "A separate enrollment flow for membership-only was raised and noted as needing a deeper dive. Full requirements exist but were not reviewed during the session.", raisedBy: "Hunter / Jameson Naismith", theme: "Enrollment", session: "Day 1 Part 1", priority: "Medium" },
  { id: 11, topic: "Certificate Download on Confirmation Screen", description: "Whether the ability to download the certificate immediately on the confirmation screen is a day-one requirement or fast follow. Jim/Mark indicated it may be a 'staple' but no final decision was made — pending usage stats.", raisedBy: "Jim / Mark", theme: "Enrollment", session: "Day 1 Part 1", priority: "Medium" },
  { id: 12, topic: "Confirmation Email — Full Application Copy", description: "Whether the confirmation email includes a full copy of the enrollment application (selections, eligibilities, acknowledgements, underwriting, rep & warranty). Raised as an important CYA document; not confirmed in stories.", raisedBy: "Jameson Naismith", theme: "Enrollment", session: "Day 1 Part 1", priority: "Medium" },
  { id: 13, topic: "Document Upload — Confirmation Screen vs. Gallagher Go", description: "Where applicants are directed to upload supporting documents after an unfavorable underwriting answer. Day-one plan: link from confirmation screen to Gallagher Go. Ideal future state: inline at the point of unfavorable answer.", raisedBy: "Jameson Naismith / Hunter", theme: "Enrollment", session: "Day 1 Part 1", priority: "Medium" },
  { id: 14, topic: "Account Flags After Policy Denial", description: "When a policy is denied after underwriting review, should the account be flagged to prevent future enrollments or track the denial reason? Not documented in existing stories.", raisedBy: "Jameson Naismith", theme: "Enrollment", session: "Day 1 Part 1", priority: "Medium" },
  { id: 15, topic: "AFT Decision Matrix — Logic Correctness", description: "Lauren confirmed the built AFT decision matrix story has errors (e.g., simplified issue path missing for disability within first year). Updates needed before MetLife review.", raisedBy: "Lauren Duckworth", theme: "Enrollment", session: "Day 1 Part 1", priority: "High" },
  { id: 16, topic: "AFT Cross-Sell/Upsell Handoff", description: "No shell story exists for pre-filling and linking from one AFT application to another (disability ↔ term life). The exact UX flow (where they land, what gets grayed out) was discussed but not spec'd.", raisedBy: "Lauren Duckworth / Aaron", theme: "Enrollment", session: "Day 1 Part 1", priority: "High" },
  { id: 17, topic: "AFT Confirmation Language — Varies by Enrollment Type", description: "Different confirmation screen language is needed depending on whether the outcome is simplified issue, full statement of health, or guaranteed issue. New requirement surfaced during the session; not in any user story.", raisedBy: "Lauren Duckworth / Aaron", theme: "Enrollment", session: "Day 1 Part 1", priority: "Medium" },
  { id: 18, topic: "AFT E-Consent — Two Separate Opt-Ins", description: "The current design has a single e-consent checkbox. It needs to be split into (1) consent for policy documents and (2) consent for marketing communications. Discussions ongoing with Chase and Sam.", raisedBy: "Lauren Duckworth", theme: "Enrollment", session: "Day 1 Part 1", priority: "High" },
  { id: 19, topic: "5K No-Cost Enrollment — Legal Product Name", description: "MetLife changed the product name for legal reasons. The correct language needs to come from Sam Torres and be updated in Figma/stories.", raisedBy: "Lauren Duckworth", theme: "Enrollment", session: "Day 1 Part 1", priority: "Medium" },
  { id: 20, topic: "UP Quote Status Auto-Assignment", description: "Whether all UP applications should default to 'needs underwriting review' status automatically, or whether ops must choose it manually. Lauren stated it must be chosen by user; Warqaa said something was already built. Needs offline resolution.", raisedBy: "Lauren Duckworth / Warqaa", theme: "Enrollment", session: "Day 2 Part 1", priority: "High" },
  { id: 21, topic: "Quote-to-Policy Conversion Trigger", description: "At exactly what point does a quote flip to a policy — is it a button click, a status change, or something else? Explicitly flagged as unresolved.", raisedBy: "Aaron (Salesforce)", theme: "Enrollment", session: "Day 2 Part 1", priority: "High" },
  { id: 22, topic: "Field Locking on Ops-Created Quotes", description: "If an ops person creates a quote with modified/backdated dates, should those fields be locked so the customer cannot change them in the enrollment portal? Decision was to use a 'mark for review' flag instead of locking, but not fully locked in.", raisedBy: "Jameson Naismith / Warqaa", theme: "Enrollment", session: "Day 2 Part 1", priority: "Medium" },
  { id: 23, topic: "Party on Policy — Open Field vs. Contact Lookup", description: "When adding a spouse or dependent to a quote, should the user type the name directly in an open field or select from an existing contact record? Open design/UX decision.", raisedBy: "Warqaa / Rajan", theme: "Enrollment", session: "Day 2 Part 1", priority: "Medium" },
  { id: 24, topic: "Indication Form Format for High-Income Declined Applicants", description: "Original approach was to email the full indication form; revised approach collects ~4 yes/no questions to generate a hot lead. Story is only a shell; alignment still in progress.", raisedBy: "Jameson Naismith / Aaron", theme: "Enrollment", session: "Day 1 Part 1", priority: "Medium" },
  { id: 25, topic: "AFT Test Environment Access for Lauren", description: "Lauren has only accessed Figma (which doesn't work well on Windows). She needs sandbox/test environment access to validate dynamic behavior before MetLife review.", raisedBy: "Lauren Duckworth / Hunter", theme: "Enrollment", session: "Day 1 Part 1", priority: "High" },

  // Endorsements
  { id: 26, topic: "Cancel-and-Rewrite Decision Logic — Where Does It Live?", description: "No final decision on whether Gallagher Go should build the logic to determine if an endorsement requires a cancel-and-rewrite, or whether ops staff will make that call manually on Day 1. Deferred to post-MVP; ops will handle manually.", raisedBy: "Aaron (Salesforce) / Rajan / Warqaa", theme: "Endorsements", session: "Day 2 Part 2", priority: "High" },
  { id: 27, topic: "Billing/Refund for Cancel-and-Rewrite", description: "When a policy is canceled mid-term and a new one issued, how is the financial settlement handled? Three options discussed: (1) full refund + new payment, (2) ops calculates delta and overrides, (3) lookup reference for accounting. No decision. Accounting team must weigh in.", raisedBy: "Rajan / Hunter / Brian Kim", theme: "Endorsements", session: "Day 2 Part 2", priority: "High" },
  { id: 28, topic: "Gallagher Go Capacity for Digital Endorsement Forms", description: "Open question on whether Gallagher Go can build digitized endorsement forms (increasing/decreasing coverage, smoker/non-smoker change, adding a child) that pre-populate a quote in Salesforce. Nobody present could speak to their capacity.", raisedBy: "Aaron (Salesforce) / Hunter / Lauren Duckworth", theme: "Endorsements", session: "Day 2 Part 2", priority: "High" },
  { id: 29, topic: "Self-Serve Premium-Bearing Endorsements Scope", description: "Whether self-serve premium-bearing endorsements (increase/decrease benefit amount, smoker status change) use: (a) Gallagher Go UI + Salesforce APIs, or (b) Salesforce enrollment portal with built-on experiences. Both require significant build; deferred post-October.", raisedBy: "Aaron (Salesforce)", theme: "Endorsements", session: "Day 1 Part 3", priority: "Medium" },
  { id: 30, topic: "Dependents / Spouse — Premium-Bearing or Not?", description: "Adding a dependent for the first time IS premium-bearing (requires a quote). Adding more children if already on the plan is not. Edge case handling for products that don't allow dependents, and spouse in certain states, was flagged but not fully addressed.", raisedBy: "Aaron (Salesforce) / Lauren Duckworth", theme: "Endorsements", session: "Day 2 Part 2", priority: "Medium" },
  { id: 31, topic: "Policy Versioning vs. Policy Number Stability (UP)", description: "Salesforce internally 'versions' a policy on each endorsement. Lauren (UP) insists the policy number never changes — only the schedule page updates. Terminology/architecture alignment needed before endorsement design is finalized.", raisedBy: "Lauren Duckworth / Aaron (Salesforce)", theme: "Endorsements", session: "Day 1 Part 3", priority: "High" },
  { id: 32, topic: "Cancel-and-Rewrite: Auto-Cancel of Prior Policy Timing", description: "When a new policy is bound, should the prior policy be auto-canceled, or must a CSR manually cancel it? Agreed in principle on auto-cancel, but no story exists to auto-close the case once the new policy hits approved status.", raisedBy: "Aaron (Salesforce) / Hunter", theme: "Endorsements", session: "Day 2 Part 2", priority: "Medium" },
  { id: 33, topic: "Structured Data Storage for Digital Endorsement Form Responses", description: "When Gallagher Go submits a digital form, how are field-level responses stored in Salesforce? A custom object was proposed but not decided. This affects all endorsement activities (DBA, beneficiary, cancellation, etc.).", raisedBy: "Aaron (Salesforce)", theme: "Endorsements", session: "Day 1 Part 3", priority: "High" },
  { id: 34, topic: "Hartford Riders — Bundled vs. Optional", description: "Hartford's rider coverages are bundled into the policy and cannot be added or removed post-issuance (unlike MetLife's optional AD&D). This must be reflected in the product model and any future endorsement UI.", raisedBy: "Bob Sadler / Lauren Duckworth", theme: "Endorsements", session: "Day 2 Part 2", priority: "Medium" },

  // Cancellation
  { id: 35, topic: "Cancellation Form — E-Signature / E-Consent Mechanism", description: "No tool decision has been made for how e-consent or e-signature will be captured in the cancellation flow. DocuSign was mentioned but not confirmed. An acknowledgement checkbox may suffice for some flows.", raisedBy: "BDT (Warqaa) / Jameson Naismith", theme: "Cancellation", session: "Day 1 Part 3", priority: "High" },
  { id: 36, topic: "Maintain Membership on Cancellation — Operational Process", description: "When a customer cancels their policy but wants to retain their membership, the step-by-step operational process has not been fully defined. Case would be created but how ops handles membership retention in Salesforce is unclear.", raisedBy: "BDT / Jameson Naismith", theme: "Cancellation", session: "Day 1 Part 3", priority: "High" },
  { id: 37, topic: "October Go-Live Realism", description: "Jim (BDT) explicitly stated he is not rushing to ship something incomplete and that a frank conversation with Mark is needed about October go-live feasibility given the scope being discussed.", raisedBy: "Jim (BDT)", theme: "Cancellation", session: "Day 1 Part 3", priority: "High" },
  { id: 38, topic: "ERP (Extended Replacement Policy) on Cancellation", description: "Whether ERP should be included in the cancellation flow was flagged by Jameson as valuable (can drive dollars) but was deferred due to complexity. Agreed to exclude from October; needs to stay on radar.", raisedBy: "Jameson Naismith", theme: "Cancellation", session: "Day 2 Part 2", priority: "Medium" },

  // DocGen
  { id: 39, topic: "Missing NAPA Documents Scope", description: "Enrollment PDFs, renewal certificates, and additional policy documents were identified as not yet included in the DocGen plan. It is unclear whether these were fully captured in the backlog.", raisedBy: "Sarah / BDT (Warqaa)", theme: "Document Generation", session: "Day 1 Part 2", priority: "High" },
  { id: 40, topic: "Email Delivery Channel — Salesforce vs. Gallagher Go", description: "Whether generated documents should be emailed from Salesforce, surfaced via the Gallagher Go portal, or both. 'Both ideally' was the directional answer but no firm decision was made.", raisedBy: "Sarah / Warqaa", theme: "Document Generation", session: "Day 1 Part 2", priority: "High" },
  { id: 41, topic: "COI Triggering Events — Complete List", description: "The complete, documented list of events that should trigger a new COI regeneration (address changes, DBA additions, certificate holder additions, etc.) has not been captured anywhere.", raisedBy: "Aaron (Salesforce) / Sarah / Warqaa", theme: "Document Generation", session: "Day 1 Part 2", priority: "Medium" },
  { id: 42, topic: "COI Suppression When Payment Is Past Due", description: "A COI should NOT be auto-generated if a member's payment status is past due/delinquent. This requires an accounting handshake, but the logic and stories for this dependency have not been defined.", raisedBy: "Sarah (BDT)", theme: "Document Generation", session: "Day 1 Part 2", priority: "Medium" },
  { id: 43, topic: "Cancellation/Termination Letter Timing — Real-Time vs. Batch", description: "Whether letters should be generated the moment a status changes (real-time flow trigger) or swept up in a daily/scheduled batch job. Frequency discussed but never finalized.", raisedBy: "Sarah / Warqaa / Aaron", theme: "Document Generation", session: "Day 1 Part 2", priority: "Medium" },
  { id: 44, topic: "Document Retention & Archiving Strategy", description: "Files stored in Salesforce will eventually need to be archived (e.g., to Azure Blob Storage) for performance. Retention rules, timing, and the deletion process from Salesforce have not been defined.", raisedBy: "Brian Kim", theme: "Document Generation", session: "Day 1 Part 2", priority: "Medium" },
  { id: 45, topic: "Marketing Cloud Involvement for Automated Emails", description: "If document emailing is automated (not manual), there may be Marketing Cloud work required. Flagged by Oleg but not resolved.", raisedBy: "Oleg Rikkers", theme: "Document Generation", session: "Day 1 Part 2", priority: "Medium" },
  { id: 46, topic: "DocGen Agency Cert Addendum", description: "Whether the agency cert's addendum page (listing all agency owners and producers) is captured in a DocGen story. A shell story exists but requirements have not been filled in.", raisedBy: "Warqaa / Brian Kim", theme: "Document Generation", session: "Day 1 Part 1", priority: "Medium" },

  // Notifications & Consent
  { id: 47, topic: "Hartford Transactional Email Consent", description: "Hartford currently does not agree that transactional emails (billing reminders, payment notices) can be sent without explicit opt-in. This conflicts with standard CAN-SPAM rules. Needs direct resolution with Hartford before notification stories are finalized.", raisedBy: "Lauren Duckworth", theme: "Notifications & Consent", session: "Day 2 Part 2", priority: "High" },
  { id: 48, topic: "E-Consent Definition & Requirements for UP", description: "Confusion exists around what 'e-consent' means for Union Plus and what Hartford requires. Additional discussions with UP and Hartford needed before finalized consent requirements can be delivered.", raisedBy: "Lauren Duckworth", theme: "Notifications & Consent", session: "Day 2 Part 2", priority: "High" },
  { id: 49, topic: "Branded Email Templates — Extent of Branding", description: "How branded (logo, colors, font, signature) transactional emails from Salesforce AMS can be, per program/sponsor, has not been finalized. Marketing team (Matt, Derek, Sam Torres) needs to confirm requirements.", raisedBy: "Hunter / BDT", theme: "Notifications & Consent", session: "Day 2 Part 2", priority: "Medium" },
  { id: 50, topic: "Rep-Facing Notification Bell in AMS", description: "Whether AMS will have a rep-facing notification flag/bell (for past-due, aging-out, reinstatement pending) so a rep on a call can immediately see policy alerts. Flagged as a separate Account 360-type story, not in current notifications epic.", raisedBy: "Lauren Duckworth", theme: "Notifications & Consent", session: "Day 2 Part 2", priority: "Medium" },
  { id: 51, topic: "Email Opt-In vs. Opt-Out Field on Account", description: "Whether the account layout should have an email opt-out or opt-in field, and whether to wait for the broader consent management decision before configuring it. Deferred to the consent management session.", raisedBy: "Aaron (Salesforce)", theme: "Notifications & Consent", session: "Day 1 Part 1", priority: "Medium" },

  // Renewals
  { id: 52, topic: "Renewal Underwriting Question Delivery & Authentication", description: "How are renewal underwriting questions delivered to the customer at the 125-day mark? Gallagher Go proposed as owner. Four variants exist. Whether the form requires the customer to be logged in (authenticated) is a business decision not yet made.", raisedBy: "Warqaa / Aaron", theme: "Renewals", session: "Day 2 Part 1", priority: "High" },
  { id: 53, topic: "Renewal Certificate Available Before Effective Date", description: "Customers need a certificate downloadable at the 60-day mark before renewal is effective, but payment has not been collected yet. Direction: create the renewal policy in a pending/grace-period status at day 60. Exact policy status and full workflow not yet built into stories.", raisedBy: "Jameson Naismith / Aaron", theme: "Renewals", session: "Day 2 Part 1", priority: "High" },
  { id: 54, topic: "Master Policy Renewal Automation — Pausing Individual Renewals", description: "If a master policy is approaching expiration, individual certificate renewals should be paused automatically. The exact mechanism and who ensures the master policy is updated in time was left as an open operational concern.", raisedBy: "Warqaa / Aaron", theme: "Renewals", session: "Day 2 Part 1", priority: "Medium" },
  { id: 55, topic: "NAPA Master Policies With No End Date", description: "NAPA Direct master policies are open-ended. How automation checking master policy expiration before allowing individual policy renewals will work for these is not fully specified.", raisedBy: "Jameson Naismith / Aaron", theme: "Renewals", session: "Day 2 Part 1", priority: "Medium" },
  { id: 56, topic: "Customer Cancels Renewal but Keeps Membership", description: "When a customer cancels their policy renewal but wants to maintain their membership (a separate product), the process is unclear. Flagged for further discussion.", raisedBy: "Warqaa", theme: "Renewals", session: "Day 2 Part 1", priority: "Medium" },

  // Data Model & Configuration
  { id: 57, topic: "Policy Number vs. Certificate Number Field Label", description: "The standard Salesforce 'policy number' field label should be renamed to 'certificate number' for NAPA and UP. Future-proofing question (what happens when a program with individual policies is onboarded) was not fully resolved.", raisedBy: "Warqaa / Bob Sadler / Jameson Naismith", theme: "Data Model & Configuration", session: "Day 2 Part 1", priority: "Medium" },
  { id: 58, topic: "Policy Name Naming Convention", description: "Discussion over 'master policy name' alone vs. 'master policy name + certificate number.' Lauren flagged that combining them could break document templates. Whiteboard decision reconfirmed but not complete for UP since UP master policy names don't include the master policy code.", raisedBy: "Bob Sadler / Lauren Duckworth", theme: "Data Model & Configuration", session: "Day 2 Part 1", priority: "Medium" },
  { id: 59, topic: "Contact Creation from Account — ACR Error", description: "When creating a contact from an account record, the system throws an error requiring users to re-associate the contact due to the ACR model. Active UAT issue needing investigation; solution explicitly deferred.", raisedBy: "Warqaa", theme: "Data Model & Configuration", session: "Day 2 Part 1", priority: "High" },
  { id: 60, topic: "Default Billing Term for UP Paper Applications", description: "Since there is no payment information at submission time and the carrier mandates policy issuance before chasing payment, a default billing term (monthly vs. quarterly) must be defined. Flagged for accounting team.", raisedBy: "Bob Sadler / Lauren Duckworth", theme: "Data Model & Configuration", session: "Day 2 Part 1", priority: "Medium" },
  { id: 61, topic: "Third-Party Admin Contacts — Policy vs. Account", description: "Whether third-party admin contacts are policy-related participants (Insurance Policy Participant) or account-related contacts. Accounting also had questions about this. Not resolved.", raisedBy: "Warqaa", theme: "Data Model & Configuration", session: "Day 2 Part 1", priority: "Medium" },
  { id: 62, topic: "Prior Union Name / Historical Sub-Client Field", description: "For sub-clients representing unions that merged or renamed, a 'prior entity name' field may be needed. Not yet fully defined.", raisedBy: "Bob Sadler", theme: "Data Model & Configuration", session: "Day 1 Part 1", priority: "Low" },
  { id: 63, topic: "Householding — Agents With Both Agent and Agency Policies", description: "An agent with both an agent policy and an agency policy currently needs two Salesforce accounts and potentially two portal logins. A true householding solution would take 3-6 months. October solution is a query-based portal view (VA 2858).", raisedBy: "Jameson Naismith / Aaron / Brian Kim", theme: "Data Model & Configuration", session: "Day 1 Part 1", priority: "Medium" },

  // Duplicate Management
  { id: 64, topic: "Finalized Duplicate Matching Criteria — NAPA & UP", description: "The exact fields to use for matching (license number, email, name, phone, address, etc.) for search-before-create rules have not been finalized for either program.", raisedBy: "Warqaa / Aaron / Lauren Duckworth", theme: "Duplicate Management", session: "Day 1 Part 1", priority: "High" },
  { id: 65, topic: "Duplicate Queue Management & Operational Workflow", description: "When duplicates are detected (via integration, EXL file load, or manual CSR entry), they go into a queue for manual review and merging. Who works that queue and how is not defined as an operational process.", raisedBy: "Aaron / multiple", theme: "Duplicate Management", session: "Day 1 Part 1", priority: "Medium" },
  { id: 66, topic: "Cross-System Duplicate Coverage — Frequency", description: "How frequently do dual-system (Salesforce + legacy CRM) duplicate coverage scenarios actually occur? Stewart Webb to ask Diana. The answer will help determine whether a manual monthly report is sufficient as a fallback.", raisedBy: "BDT", theme: "Duplicate Management", session: "Day 1 Part 3", priority: "Medium" },

  // ── Day 3 Part 1 ──────────────────────────────────────────────────────────
  { id: 67, topic: "Online Cancellation Form Solution", description: "The existing PDF cancellation form is obsolete. It is unclear whether the replacement will be built on Gallagher Go, Click Dimensions, or another platform — and what solution exists for customers who don't want to log into a portal.", raisedBy: "Warqaa Qasem", theme: "Cancellation", session: "Day 3 Part 1", priority: "High" },
  { id: 68, topic: "Automated vs. Manual Cancellation Approach", description: "Whether to auto-process cancellations for 'low value' (agent) customers vs. routing 'high value' (agency) customers to a retention team is unresolved. Automation was deferred to fast follow for October.", raisedBy: "Jameson Naismith", theme: "Cancellation", session: "Day 3 Part 1", priority: "High" },
  { id: 69, topic: "ERP Day-One Solution", description: "Multiple approaches debated — full automation, a manual quote, an auto-calculated field/checkbox, or an ERP interest flag on the cancellation form. Tentative alignment on the interest flag, but Sarah/Jim wanted to discuss further with Aaron early the following week before finalizing.", raisedBy: "Jameson Naismith / Warqaa Qasem / Aaron", theme: "Cancellation", session: "Day 3 Part 1", priority: "High" },
  { id: 70, topic: "ERP Roadmap Placement", description: "Whether ERP calculation is considered a 'premium bearing endorsement' in the roadmap and whether it is truly a fast follow vs. something further out. Not definitively answered.", raisedBy: "Jameson Naismith", theme: "Cancellation", session: "Day 3 Part 1", priority: "Medium" },
  { id: 71, topic: "Applying Endorsement Refund Funds Toward ERP Purchase", description: "A solution must exist for applying refund funds toward ERP — not just issuing a refund. Deferred to the accounting backlog without explicit confirmation it was captured there.", raisedBy: "Warqaa Qasem", theme: "Endorsements", session: "Day 3 Part 1", priority: "Medium" },
  { id: 72, topic: "Gallagher Go 'Cancel Auto-Renewal' Button", description: "Whether Gallagher Go will expose a cancel-renewal (non-renewal per insured request) option to customers has not been decided. This affects the cancellation flow branching logic.", raisedBy: "Warqaa Qasem", theme: "Integration & Architecture", session: "Day 3 Part 1", priority: "Medium" },
  { id: 73, topic: "Membership Handling During Cancellation (NAPA)", description: "When a policy is cancelled, membership is non-refundable through end of term. The technical approach — separate membership-only policy, account-level attribute, or another mechanism — was not resolved. Pushed offline, particularly for multi-policy customers.", raisedBy: "Sarah / Jim / Jameson Naismith", theme: "Cancellation", session: "Day 3 Part 1", priority: "High" },
  { id: 74, topic: "Carrier Cancellation Extension — Process and Quoting", description: "For the edge case where a carrier cancels a policy but offers a renewal extension (e.g., 90 days per state law), it is unclear if a new quote is needed or if Tier 3 Ops simply updates dates on the existing policy. The premium-bearing variant of this edge case is unresolved.", raisedBy: "Warqaa Qasem / Sarah / Jim", theme: "Termination & Age-Out", session: "Day 3 Part 1", priority: "Medium" },
  { id: 75, topic: "Carrier Renewal Extension — Policy Transaction Auto-Creation", description: "Whether updating the end date on a policy will automatically generate an Insurance Policy Transaction (IPT), or if it must be entered manually. Confirmed as a requirement but not resolved.", raisedBy: "Sarah / Jim", theme: "Termination & Age-Out", session: "Day 3 Part 1", priority: "Medium" },
  { id: 76, topic: "Spousal Continuation — Product Model Feasibility", description: "Whether the product configuration allows removing the member IPP while keeping the spouse (avoiding creating a new policy), and how it interacts with the pricing engine for premium recalculation. Pushed to a separate endorsement discussion.", raisedBy: "Sarah / Jim / Aaron", theme: "Endorsements", session: "Day 3 Part 1", priority: "High" },
  { id: 77, topic: "Spouse/Dependent Age-Out Endorsement", description: "When a spouse or dependent ages out (not the primary member), a new quote/endorsement with premium change is needed. The exact process was deferred to the endorsement conversation.", raisedBy: "Sarah / Jim", theme: "Termination & Age-Out", session: "Day 3 Part 1", priority: "Medium" },
  { id: 78, topic: "Marketing Cloud Initiative (MCI) Approval Status", description: "The abandoned cart journey in Marketing Cloud and related reporting out of MCI depends on MCI being approved. Approval status was still open at time of discussion.", raisedBy: "Sarah / Jim", theme: "Notifications & Consent", session: "Day 3 Part 1", priority: "Medium" },
  { id: 79, topic: "UP Non-Payment Collections Process — AMS vs. Accounting Ownership", description: "UP has a distinct collections process (SMS, ringless voicemail, emails, physical letters with different frequency than NAPA). Not confirmed whether those notifications are fully covered in the Accounting workstream stories.", raisedBy: "Lauren Duckworth / Sarah / Jim", theme: "Notifications & Consent", session: "Day 3 Part 1", priority: "High" },
  { id: 80, topic: "Reporting Architecture — OneSource Gold Layer Data Coverage", description: "Which Salesforce/Revenue Cloud data fields need to flow into the OneSource gold layer for carrier and operational reporting has not been mapped. This is an open risk that could require additional Salesforce-side stories if certain data can't reach the gold layer.", raisedBy: "Sarah / Jim / Bob Sadler", theme: "Reporting", session: "Day 3 Part 1", priority: "High" },
  { id: 81, topic: "Budget Data in Salesforce/Revenue Cloud", description: "Whether budget numbers (used in the NAPA Direct bi-weekly report) will ever live in Revenue Cloud or remain in Excel was not decided.", raisedBy: "Sarah / Jim / Aimee Calhoun", theme: "Reporting", session: "Day 3 Part 1", priority: "Medium" },
  { id: 82, topic: "Prior-Year Data Availability for Year-Over-Year Reports", description: "No confirmed plan for how prior-year policy/revenue data will be accessible for year-over-year trending comparisons once the system goes live.", raisedBy: "Aimee Calhoun", theme: "Reporting", session: "Day 3 Part 1", priority: "Medium" },
  { id: 83, topic: "SOQL Join Limitations for Carrier Reporting", description: "Aimee and Anitha noted that SOQL has limitations on multi-object joins, making some carrier census/bordereau reports difficult to build directly in Salesforce. Pushed toward OneSource but architecture not finalized.", raisedBy: "Aimee Calhoun / Anitha Puttagunta", theme: "Reporting", session: "Day 3 Part 1", priority: "Medium" },
  { id: 84, topic: "Hartford Carrier Reports Timing — Day One vs. Fast Follow", description: "Lauren noted Hartford requires specific reports and won't allow go-live until sample outputs are approved. Whether certain report due dates (e.g., March 15 annual, first workday of April quarterly) allow deferral as a fast follow has not been confirmed with Hartford.", raisedBy: "Lauren Duckworth", theme: "Reporting", session: "Day 3 Part 1", priority: "High" },
  { id: 85, topic: "UP SLA Requirements Revision", description: "Lauren raised whether existing SLAs (e.g., PDM issuance timing, invoice QA) should be revised given Salesforce automation. Agreed to revisit post-go-live after 3 months of data, but not resolved.", raisedBy: "Lauren Duckworth", theme: "Renewals", session: "Day 3 Part 1", priority: "Low" },
  { id: 86, topic: "Policy Date Fields — Date vs. DateTime, Time Zone Handling", description: "UP wants datetime fields while NAPA wants date-only for effective/expiration dates. The configuration was built but not confirmed with Warqaa. The time default (12:01 AM Eastern for effective, 11:59 PM Eastern for expiration) was noted but not formally approved.", raisedBy: "Sarah / Jim / Mugdha", theme: "Data Model & Configuration", session: "Day 3 Part 1", priority: "High" },
  { id: 87, topic: "UP Complete Report List Missing from Spreadsheet", description: "Lauren confirmed the reports spreadsheet shared prior to the session did not include the full UP report list she had documented. The gap needs to be filled before the deep-dive session.", raisedBy: "Lauren Duckworth", theme: "Reporting", session: "Day 3 Part 1", priority: "High" },
  { id: 88, topic: "Referral Source / Channel Code Report — Day One Necessity", description: "Whether the channel code report (tracking UTM parameters/orders by channel) is necessary for day one or can be deferred is unclear, and the best data source (Google Analytics, CRM, or other) was not confirmed.", raisedBy: "Sarah / Jim / Aimee Calhoun", theme: "Reporting", session: "Day 3 Part 1", priority: "Medium" },

  // ── Day 3 Part 2 ──────────────────────────────────────────────────────────
  { id: 89, topic: "Effective Date Fields for UP / Hartford", description: "Date field decisions were resolved for NAPA (effective date + planned renewal date, date-only), but explicitly deferred for Union Plus / Hartford. Lauren's preferences were not captured.", raisedBy: "Bradenton_BDT / Sarah / Mugdha", theme: "Data Model & Configuration", session: "Day 3 Part 2", priority: "High" },
  { id: 90, topic: "Reinstatement Payment Mechanism — Non-AFT Union Plus Policies", description: "The team debated creating a quote vs. keeping the policy in a 'ghost status' to collect payment for UP reinstatements. Tabled pending a decision on whether Gallagher Go can build a payment screen for UP policies outside the three AFT master policies.", raisedBy: "Bradenton_BDT / Sarah / Aaron", theme: "Reinstatement", session: "Day 3 Part 2", priority: "High" },
  { id: 91, topic: "Gallagher Go — Cancellation Reason Check on Member Portal for NAPA Reinstatement", description: "For NAPA reinstatement, the portal should check why the policy was canceled (carrier vs. insured) and gray out or block reinstatement accordingly. Whether Gallagher Go will actually build this was unconfirmed — the team is 'under the assumption' it might not happen.", raisedBy: "Bradenton_BDT / Sarah / Warqaa", theme: "Reinstatement", session: "Day 3 Part 2", priority: "High" },
  { id: 92, topic: "NAPA Grace Periods — Full Documentation", description: "Two different grace periods exist for NAPA (one for past-due, one post-cancellation; different for current vs. renewal policies). Mugdha confirmed she only has the 90-day figure and is missing the others. Needs full documentation.", raisedBy: "Aaron / Mugdha", theme: "Reinstatement", session: "Day 3 Part 2", priority: "High" },
  { id: 93, topic: "Claims-Free Warranty Form — Digital vs. PDF for NAPA Reinstatement", description: "Whether Gallagher Go will build a digital version of the claims-free warranty form or whether a PDF will be used was not confirmed. Framed as a Gallagher Go requirement/assumption.", raisedBy: "Aaron", theme: "Reinstatement", session: "Day 3 Part 2", priority: "Medium" },
  { id: 94, topic: "Retroactive Billing for NAPA Reinstatement", description: "When reinstating a policy, the system needs to bill retroactively for the months the policy was canceled. How the billing system knows to charge back those months is an open accounting question.", raisedBy: "Aaron", theme: "Reinstatement", session: "Day 3 Part 2", priority: "High" },
  { id: 95, topic: "Auto-Renewal Generation After Reinstatement Past the Renewal Date", description: "A scenario where a canceled policy is reinstated after its renewal date has already passed requires the system to automatically generate a renewal quote. The batch/job approach was discussed but no story was confirmed.", raisedBy: "Warqaa", theme: "Reinstatement", session: "Day 3 Part 2", priority: "Medium" },
  { id: 96, topic: "Admin Exception: Backdating Renewals Up to 3 Years", description: "Ops/ops supervisors need the ability to manually backdate and create renewal quotes up to 3 years back (for cases of system error). The workflow (how many separate quotes, how payment is collected once vs. multiple times) was discussed but not resolved.", raisedBy: "Warqaa", theme: "Reinstatement", session: "Day 3 Part 2", priority: "Medium" },
  { id: 97, topic: "Endorsement: Ability to Apply Funds Within the Same Account", description: "When endorsing a policy, rather than canceling, refunding, and recharging, the system needs a way to apply funds from one policy version to another within the same account. This was unresolved for October.", raisedBy: "Warqaa", theme: "Endorsements", session: "Day 3 Part 2", priority: "High" },
  { id: 98, topic: "Endorsement Refund / Pro-Rate Calculation Workbook", description: "If the system cannot automatically calculate the net premium difference for an endorsement, a reference workbook (where ops inputs from/to dates and gets the amount owed) needs to be built. Needs confirmation from accounting.", raisedBy: "Warqaa", theme: "Endorsements", session: "Day 3 Part 2", priority: "Medium" },
  { id: 99, topic: "Third-Party Admin Portal — Day One Functionality", description: "What day-one functionality looks like for a third-party admin (viewing policies, managing, downloading certificates) was not resolved. Marked as medium/future-phase but underlying data structure needs to be confirmed.", raisedBy: "Jameson Naismith", theme: "Integration & Architecture", session: "Day 3 Part 2", priority: "Medium" },
  { id: 100, topic: "Search Before Create for Existing Customers (Win-Back / Re-Enroll)", description: "When an existing customer with a canceled policy logs in to apply for new coverage, the system needs logic to recognize them, compare current vs. prior policies, and route to reinstatement vs. new enrollment. Requirements are partially captured but the full flow has not been walked through.", raisedBy: "Warqaa", theme: "Duplicate Management", session: "Day 3 Part 2", priority: "High" },
  { id: 101, topic: "Ownership of Gallagher Go Coordination Going Forward", description: "With a large number of items reclassified or added to Gallagher Go's scope, it was unclear who on the AMS/Gallagher side will own driving those conversations going forward.", raisedBy: "Bradenton_BDT / Sarah", theme: "Integration & Architecture", session: "Day 3 Part 2", priority: "High" },
  { id: 102, topic: "Internal Quoting Process — Outstanding Work", description: "Jameson flagged that the internal quoting process still has outstanding work and needs to be circled back on.", raisedBy: "Jameson Naismith", theme: "Enrollment", session: "Day 3 Part 2", priority: "Medium" },
  { id: 103, topic: "List View Sharing Permissions", description: "Whether to restrict the 'share list views' permission to supervisors/admins only vs. giving it more broadly was discussed but not finalized.", raisedBy: "Bradenton_BDT / Sarah / Warqaa", theme: "Data Model & Configuration", session: "Day 3 Part 2", priority: "Low" },
  { id: 104, topic: "Membership Maintenance After Policy Cancellation", description: "The process for a member who wants to maintain their login/membership beyond a policy cancellation or renewal date was flagged as important and unresolved. How it works within the cancellation flow, what steps an internal user takes, and portal access implications all need separate discussion.", raisedBy: "Warqaa", theme: "Cancellation", session: "Day 3 Part 2", priority: "High" },

  // ── GGO Roadmap Session ─────────────────────────────────────────────────────
  { id: 105, topic: "NAPA Marketing Website Authentication for Member Benefits", description: "Need to confirm how login/authentication works for NAPA benefits on the marketing site, including CE courses, third-party pass-through vendors, and benefits tied to member email or identity.", raisedBy: "Warqaa Qasem", theme: "Integration & Architecture", session: "GGO Roadmap Session", priority: "High" },
  { id: 106, topic: "SIAM Implementation Ownership and Path", description: "SSO from Gallagher Go to Salesforce enrollment is a day-one need, but the concrete SIAM implementation path and contact ownership still need to be confirmed.", raisedBy: "Jason Stopne / Gallagher Go team", theme: "Integration & Architecture", session: "GGO Roadmap Session", priority: "High" },
  { id: 107, topic: "Existing User Migration Strategy", description: "The group needs a detailed plan for migrated NAPA Direct and Union Plus users, including no password migration, setup/reset flow, MFA, email suppression, redirects, preferences, permissions, and staged communications.", raisedBy: "Warqaa Qasem", theme: "Integration & Architecture", session: "GGO Roadmap Session", priority: "High" },
  { id: 108, topic: "CSR Visibility into Welcome Email / Provisioning Status", description: "Day-one Gallagher Go admin visibility may be enough, but the longer-term need is for Affinity support users to see portal provisioning and welcome-email status from Salesforce activity or an integrated support view.", raisedBy: "James Stellaci", theme: "Integration & Architecture", session: "GGO Roadmap Session", priority: "Medium" },
  { id: 109, topic: "Long-Term CMS Architecture", description: "October may rely on Salesforce/Experience Cloud, Gallagher Go CMS, and Marketing Cloud content stores. The long-term target, including whether Sitecore can serve as a consolidated source, remains open.", raisedBy: "Jason Stopne / team", theme: "Document Generation", session: "GGO Roadmap Session", priority: "Medium" },
  { id: 110, topic: "Endorsement Form Scope for October", description: "Gallagher Go needs to estimate which forms and branching logic can fit October, including non-premium endorsements, premium endorsement intake, claims-free warranty, cancellation reasons, ERP, and maintain-membership prompts.", raisedBy: "Salesforce / Gallagher Go", theme: "Endorsements", session: "GGO Roadmap Session", priority: "High" },
  { id: 111, topic: "Eligibility and Action Flags for Portal UX", description: "Need concrete Salesforce/OneSource attributes that tell Gallagher Go which actions are allowed, which are premium-bearing, and whether a case, quote, self-service write, or blocked state should be shown.", raisedBy: "Salesforce / Gallagher Go", theme: "Data Model & Configuration", session: "GGO Roadmap Session", priority: "High" },
  { id: 112, topic: "Pending Endorsement Quote Editability", description: "Need to confirm whether a customer returning to a pending endorsement quote can change earlier selections after operations builds the quote, or whether they must submit a new request.", raisedBy: "Warqaa Qasem", theme: "Endorsements", session: "GGO Roadmap Session", priority: "Medium" },
  { id: 113, topic: "ERP and Maintain-Membership Implementation Model", description: "ERP and maintain-membership prompts may be captured in a cancellation flow, but the policy/product model and processing path are still unresolved for October versus fast follow.", raisedBy: "Warqaa Qasem", theme: "Cancellation", session: "GGO Roadmap Session", priority: "High" },
  { id: 114, topic: "Reinstatements, Renewals, and Policy Billing Coverage", description: "These topics were on the agenda but were not substantively covered in the provided roadmap transcript segment. They need separate analysis from later transcript parts before being treated as decided.", raisedBy: "Facilitator / team", theme: "Renewals", session: "GGO Roadmap Session", priority: "Medium" },
];

const ACTION_ITEMS: AI[] = [
  // Catherine Pelowski-Wright
  { id: 1, owner: "Catherine Pelowski-Wright", task: "Create shell story for abbreviated digital form (4 yes/no questions for high-income declined applicants)", context: "Replacing full indication form email with a quick digital intake", theme: "Enrollment", session: "Day 1 Part 1" },
  { id: 2, owner: "Catherine Pelowski-Wright", task: "Create shell story for Save-for-Later enhancements", context: "Current save-for-later uses out-of-box Omni URL; future state should be richer", theme: "Enrollment", session: "Day 1 Part 1" },
  { id: 3, owner: "Catherine Pelowski-Wright", task: "Create shell story for document upload from confirmation screen / Gallagher Go link for unfavorable underwriting answers", context: "Day-one: link to Gallagher Go; future: inline upload at point of unfavorable answer", theme: "Enrollment", session: "Day 1 Part 1" },
  { id: 4, owner: "Catherine Pelowski-Wright", task: "Create shell story for AFT cross-sell/upsell handoff (disability ↔ term life, bi-directional with pre-fill and grayed-out fields). Tag Lauren when created.", context: "No story exists yet; needed for MetLife approval", theme: "Enrollment", session: "Day 1 Part 1" },
  { id: 5, owner: "Catherine Pelowski-Wright", task: "Create shell story for AFT dynamic confirmation page language (varies by enrollment outcome: simplified issue / statement of health / guaranteed issue). Tag Lauren.", context: "New requirement surfaced during session; not in any existing story", theme: "Enrollment", session: "Day 1 Part 1" },
  { id: 6, owner: "Catherine Pelowski-Wright", task: "Create shell story for AFT dynamic idle/tab-switching pop-ups (post-October backlog)", context: "Sam Torres requirement; custom Salesforce work required; not a MetLife blocker", theme: "Enrollment", session: "Day 1 Part 1" },
  { id: 7, owner: "Catherine Pelowski-Wright", task: "Create shell story for 'mark for review' / managing effective/expiration date override on ops-created quotes. Epic TBD.", context: "Ops occasionally need to backdate/modify dates on quotes; 'mark for review' prevents auto-binding", theme: "Enrollment", session: "Day 2 Part 1" },
  { id: 8, owner: "Catherine Pelowski-Wright", task: "Add Gallagher Go dependencies as 'assumptions' in all relevant shell stories (renewals, underwriting questions, self-service cancellation). Tag with 'portal' label.", context: "Customer-facing UX for renewals is being delegated to Gallagher Go; requirements must not be lost", theme: "Renewals", session: "Day 2 Part 1" },
  { id: 9, owner: "Catherine Pelowski-Wright", task: "Create shell stories for master policy renewal workflow: (1) monthly report for master policies approaching expiration, (2) automation to pause individual certificate renewals when master policy expiration is within a defined window, (3) process to re-enable renewals once master policy is renewed.", context: "Designed in session; no stories existed yet", theme: "Renewals", session: "Day 2 Part 1" },
  { id: 10, owner: "Catherine Pelowski-Wright", task: "Create story for renewal certificate availability — creating renewal policy in a pending state at the 60-day mark so a certificate is downloadable before the effective date.", context: "Customers need proof of upcoming coverage for appointments before effective date", theme: "Renewals", session: "Day 2 Part 1" },
  { id: 11, owner: "Catherine Pelowski-Wright", task: "Create shell story for preview/checkout screen with pricing override by ops during a cancel-and-rewrite endorsement.", context: "Ops need a mechanism to override/input delta premium so customer sees the correct amount at checkout; includes QA and billing/accounting dependency", theme: "Endorsements", session: "Day 2 Part 2" },
  { id: 12, owner: "Catherine Pelowski-Wright", task: "Create shell story for auto-canceling the prior policy when a new endorsement policy is bound (cancel-and-rewrite flow).", context: "Currently no story covers this; auto-cancel should fire when new policy hits approved/bound status", theme: "Endorsements", session: "Day 2 Part 2" },
  { id: 13, owner: "Catherine Pelowski-Wright", task: "Create shell story for the deep-link/SSO mechanism that allows a customer to be sent from Gallagher Go into the correct page of the Salesforce enrollment portal (for endorsements).", context: "Architectural need; keeps the customer from going backwards in the flow", theme: "Integration & Architecture", session: "Day 2 Part 2" },
  { id: 14, owner: "Catherine Pelowski-Wright", task: "Update story VA 5224 (120-day renewal notice) to the Marketing Cloud sprint instead of the AMS build board.", context: "Renewal notices will be handled by Marketing Cloud, not triggered from AMS", theme: "Notifications & Consent", session: "Day 2 Part 2" },
  { id: 15, owner: "Catherine Pelowski-Wright", task: "Tag the reinstatement notification story for Marketing Cloud sprint.", context: "Reinstatement confirmation email will be sent by Marketing Cloud; AMS just needs to trigger the event", theme: "Notifications & Consent", session: "Day 2 Part 2" },

  // Brian Kim
  { id: 16, owner: "Brian Kim", task: "Double-check with accounting team to confirm whether billing receipt and renewal notification DocGen will follow the same OmniStudio/DocGen template pattern.", context: "Accounting currently uses an Omni Script; needs alignment confirmation", theme: "Document Generation", session: "Day 1 Part 2" },
  { id: 17, owner: "Brian Kim (with Catherine)", task: "Organize KT session with Ray on DocGen components so Ray can begin contributing to DocGen stories.", context: "Long-term maintainability post-October handoff", theme: "Document Generation", session: "Day 1 Part 2" },
  { id: 18, owner: "Brian Kim / Gary", task: "Clarify and formally document what is built in OmniStudio (Salesforce DocGen) vs. Nintex, and which team owns building each piece.", context: "Sarah raised this as an unresolved boundary at the end of the Day 1 Part 2 session", theme: "Integration & Architecture", session: "Day 1 Parts 2 & 3" },
  { id: 19, owner: "Brian Kim / Mark / Ryan / Stewart", task: "Define document retention rules — how long files stay in Salesforce, when archived to Azure Blob Storage, when deleted from Salesforce.", context: "Brian flagged this as a longer-term storage/performance consideration", theme: "Document Generation", session: "Day 1 Part 2" },
  { id: 20, owner: "Brian Kim", task: "Add billing/refund discussion ticket to the all-tech call with Orhan next week so accounting team can weigh in on cancel-and-rewrite refund/credit approach.", context: "Key open question: full refund + new charge, or apply overpayment as credit against new policy", theme: "Endorsements", session: "Day 2 Part 2" },
  { id: 21, owner: "Brian Kim (with Sunil and Ryan)", task: "Align on the SSO strategy between Gallagher Go and Salesforce/Experience Cloud for the endorsement scenario where customers access the enrollment portal from Gallagher Go.", context: "Discussed in session; Brian said 'we need to continue the conversation we had with Sunil yesterday'", theme: "Integration & Architecture", session: "Day 2 Part 2" },
  { id: 22, owner: "Brian Kim / Ryan Sorensen / Stewart Webb (and Morley)", task: "Evaluate and provide effort estimate for building the NAPA rate calculator as a React app with Salesforce API integration vs. ETL approach vs. future Salesforce-native React hosting option.", context: "No decision can be made on architecture without this sizing; needed by end of onsite week", theme: "Integration & Architecture", session: "Day 2 Part 2" },

  // Aaron - Salesforce
  { id: 23, owner: "Aaron (Salesforce) / Rajan", task: "Finalize and document the exact trigger (button vs. status change) that converts a quote into a policy.", context: "Foundational for both new enrollments and renewals; explicitly flagged as unresolved", theme: "Enrollment", session: "Day 2 Part 1" },
  { id: 24, owner: "Aaron (Salesforce)", task: "Add the sub-client selection step to the UP process flow chart/map.", context: "Lauren pointed out the sub-client step is missing between program and master policy in the UP quoting flow", theme: "Enrollment", session: "Day 2 Part 1" },
  { id: 25, owner: "Aaron (Salesforce) / Warqaa", task: "Align offline on the ADO label/tag to use for stories that have Gallagher Go dependencies.", context: "Currently using 'AMS-portal' tag; Gallagher Go will need their own story backlog built from these assumptions", theme: "Integration & Architecture", session: "Day 2 Part 1" },
  { id: 26, owner: "Aaron (Salesforce) / Catherine", task: "Create two separate duplicate/matching rule stories: one for NAPA, one for UP, based on criteria provided by Jameson, Warqaa, and Lauren.", context: "Currently captured as a single undifferentiated requirement", theme: "Duplicate Management", session: "Day 1 Part 1" },

  // Hunter / BDT
  { id: 27, owner: "Hunter (BDT)", task: "Get usage stats from Matt on how frequently users download the certificate immediately on the confirmation screen vs. relying on the email.", context: "Decision point on whether cert download is day-one vs. fast follow", theme: "Enrollment", session: "Day 1 Part 1" },
  { id: 28, owner: "Hunter (BDT)", task: "Rename enrollment story/epic naming for the 5K guaranteed issue flow to clearly say '5K no cost' to avoid confusion.", context: "Hunter confirmed he's wanted to do this; took the action item", theme: "Enrollment", session: "Day 1 Part 1" },
  { id: 29, owner: "Hunter (BDT) / Salesforce team", task: "Arrange test environment (sandbox) access for Lauren Duckworth to validate AFT dynamic enrollment behavior before MetLife review.", context: "Lauren has only seen Figma; needs hands-on testing", theme: "Enrollment", session: "Day 1 Part 1" },
  { id: 30, owner: "Hunter (BDT)", task: "Invite Matt, Derek, and Sam Torres from marketing for ~15 minutes to confirm email branding standards for transactional AMS emails vs. what must go through Marketing Cloud.", context: "Need brand team requirements to be compatible with Salesforce out-of-box email capabilities", theme: "Notifications & Consent", session: "Day 2 Part 2" },
  { id: 31, owner: "Hunter (BDT)", task: "Ensure cancel-and-rewrite logic (decision matrix based on entity type + lines of business) is preserved in the backlog for post-MVP development even though ops will handle it manually on Day 1.", context: "Jameson Naismith explicitly asked that design work already done not be lost", theme: "Endorsements", session: "Day 2 Part 2" },
  { id: 32, owner: "Hunter (BDT)", task: "Confirm the Gallagher Go team is looped in after the workshop to understand all additional scope placed in their bucket (endorsement forms, case creation, portal display, SSO, etc.) and revise estimates accordingly.", context: "Many new items were identified as Gallagher Go dependencies throughout Day 2", theme: "Integration & Architecture", session: "Day 2 Part 2" },
  { id: 33, owner: "Hunter (BDT) / Sarah / Rajan", task: "Adjust story points for endorsement stories now that scope has been refined from Day 2 workshop decisions.", context: "Some stories may need resizing based on new decisions", theme: "Endorsements", session: "Day 2 Part 2" },

  // Lauren Duckworth
  { id: 34, owner: "Lauren Duckworth", task: "Provide corrected/updated business rules for the AFT enrollment decision matrix (at minimum: simplified issue path for disability within first year). Share with Fabian.", context: "Built story has incorrect logic; MetLife will not approve without correct dynamic rules", theme: "Enrollment", session: "Day 1 Part 1" },
  { id: 35, owner: "Lauren Duckworth", task: "Coordinate with Chase and Sam to finalize two separate AFT e-consent opt-ins (policy documents + marketing communications) and get buttoned up by end of next week.", context: "Explicitly called out as Lauren's action item by Hunter at the end of the AFT section", theme: "Enrollment", session: "Day 1 Part 1" },
  { id: 36, owner: "Lauren Duckworth", task: "Get and share the updated legal product name/language for the 5K no-cost plan from Sam Torres (MetLife changed the name for legal reasons).", context: "Current Figma uses placeholder language", theme: "Enrollment", session: "Day 1 Part 1" },
  { id: 37, owner: "Lauren Duckworth", task: "Engage Hartford and UP to resolve e-consent ambiguity — specifically whether Hartford will accept that transactional emails don't require explicit opt-in, and what final consent requirements are.", context: "Current Hartford stance is blocking automated email notifications; Lauren hopes Salesforce/Marketing Cloud capabilities will change their position", theme: "Notifications & Consent", session: "Day 2 Part 2" },

  // Mugdha Mohindra
  { id: 38, owner: "Mugdha Mohindra", task: "Create shell user stories for (1) email notifications for policies with attachments and (2) email notifications for quotes with attachments.", context: "Captures automated email delivery bucket of work identified during DocGen discussion", theme: "Document Generation", session: "Day 1 Part 2" },
  { id: 39, owner: "Mugdha Mohindra", task: "Remove incorrect 'agency' value from the account type picklist.", context: "Identified during live account stories review as an erroneous duplicate value", theme: "Data Model & Configuration", session: "Day 1 Part 1" },
  { id: 40, owner: "Mugdha Mohindra / Sarah", task: "Add TPA (Third Party Administrator) and generic 'Third Party' as new account type designations; confirm with Bob that these are sufficient vs. also needing a 'Vendor' type.", context: "Bob raised TPA for carriers like R.R. Donnelly and claim administrators", theme: "Data Model & Configuration", session: "Day 1 Part 1" },
  { id: 41, owner: "Mugdha Mohindra", task: "Review and tag any existing reinstatement notification stories for the Marketing Cloud sprint.", context: "Hunter asked Mugdha on the call to handle this", theme: "Notifications & Consent", session: "Day 2 Part 2" },

  // Fabian M
  { id: 42, owner: "Fabian M (Salesforce)", task: "Review beneficiary required fields against story VA 3179 (GI 5K enrollment beneficiary story) to confirm they are captured.", context: "Lauren noted required fields are not reflected in current Figma for this story", theme: "Enrollment", session: "Day 1 Part 1" },
  { id: 43, owner: "Fabian M (Salesforce)", task: "Review and incorporate all comments Lauren left in the Figma (agency basic information, language updates, etc.) and work with Catherine to identify stories needing creation or updates.", context: "Jameson noted Fabian was gathering these; Lauren returning from PTO with updates", theme: "Enrollment", session: "Day 1 Part 1" },

  // Stewart Webb / Ryan Sorensen
  { id: 44, owner: "Stewart Webb", task: "Check on whether a Scribe connector for Salesforce exists (Rick was previously looking into this) so legacy CRM can check Salesforce for duplicate coverage.", context: "Required for the reverse-direction duplicate coverage check between systems", theme: "Integration & Architecture", session: "Day 1 Part 3" },
  { id: 45, owner: "Stewart Webb", task: "Ask Diana how frequently dual-system duplicate coverage scenarios actively occur today.", context: "Frequency data will inform whether a manual monthly report is acceptable as a fallback", theme: "Duplicate Management", session: "Day 1 Part 3" },
  { id: 46, owner: "Mark (AJG) / Stewart Webb", task: "Coordinate with Gallagher Go team and ODR team on SSO session passing so users who click from the enrollment confirmation page into Gallagher Go don't have to log in again.", context: "Brian Kim confirmed this is technically feasible via SSO session; needs team coordination", theme: "Integration & Architecture", session: "Day 1 Part 1" },
  { id: 47, owner: "Mark (AJG) / Stewart Webb", task: "Define and communicate URL parameter values for enrollment links (AFT disability, NAPA, etc.) so AJG marketing site team can correctly tag enrollment entry-point URLs.", context: "Enrollment distinguishes programs via URL parameters; Stewart Webb's ODR team owns the marketing site", theme: "Integration & Architecture", session: "Day 1 Part 1" },

  // Salesforce Team (general)
  { id: 48, owner: "Salesforce Team (Oleg / Brian Kim)", task: "Document the trigger events, frequencies, and data points for each document type (COI, welcome letter, cancellation letter, termination notice, renewal notice) — real-time flow-triggered or batch-scheduled.", context: "Oleg flagged that this documentation does not exist anywhere", theme: "Document Generation", session: "Day 1 Part 2" },
  { id: 49, owner: "Salesforce Team", task: "Mark COI auto-generation stories as dependent on accounting (payment status check) — COI must not be generated when a member's payment status is past due.", context: "Sarah identified this dependency during the COI triggering discussion", theme: "Document Generation", session: "Day 1 Part 2" },
  { id: 50, owner: "Salesforce Team", task: "Build ETL processes to (1) push generated Salesforce files to FTP/Azure Blob Storage for print vendor processing and (2) create zip files for bulk download.", context: "Part of the DocGen end-to-end integration for NAPA and Union Plus", theme: "Document Generation", session: "Day 1 Part 2" },

  // Gallagher Go Team
  { id: 51, owner: "Gallagher Go Team", task: "Build the renewal underwriting question form (4 variants) — own the favorable/unfavorable response logic, send API call into Salesforce to create a case + insert assessment question responses. Pull questions from Salesforce Discovery Framework.", context: "Agreed in session that Gallagher Go owns this UX to avoid managing questions in two places", theme: "Renewals", session: "Day 2 Part 1" },
  { id: 52, owner: "Gallagher Go Team", task: "Build the 'upcoming renewal' component for customers to view their renewal quote details and initiate a cancellation of renewal. When a customer cancels, update the Salesforce quote/policy status accordingly.", context: "Customer self-service renewal management is being delegated to Gallagher Go", theme: "Renewals", session: "Day 2 Part 1" },

  // Bob Sadler
  { id: 53, owner: "Bob Sadler / Mugdha Mohindra", task: "Confirm that the 'policy number' standard field on the Insurance Policy object will be relabeled to 'certificate number' and populated using the agreed naming convention (abbreviated Sponsor/Program code + Group/Product + 8-character alphanumeric).", context: "Resolved in favor of renaming rather than creating a net-new field for current programs", theme: "Data Model & Configuration", session: "Day 2 Part 1" },
  { id: 54, owner: "Bob Sadler / Lauren Duckworth", task: "Finalize which unions (sub-clients) relate to which clients for data migration; clarify the 'prior union name' field requirement for merging/renamed unions.", context: "Partially worked through; Bob noted one custom field may be needed", theme: "Data Model & Configuration", session: "Day 1 Part 1" },
  { id: 55, owner: "Bob Sadler / Data Migration Team", task: "Ensure the consent model is comprehensive with a default assigned for every communication pathway before final data migration, so there is no ambiguity on blank consent records.", context: "Bob emphasized this during the consent management discussion; not an immediate migration blocker", theme: "Notifications & Consent", session: "Day 2 Part 2" },

  // Accounting Team
  { id: 56, owner: "Accounting Team (UP)", task: "Decide on the default billing term (monthly vs. quarterly) for UP paper app enrollments where no payment method is provided at submission.", context: "Paper app doesn't capture payment frequency; someone must define the default", theme: "Data Model & Configuration", session: "Day 2 Part 1" },

  // Warqaa / Rajan
  { id: 57, owner: "Warqaa (BDT)", task: "Find the previously built automation for UP application status assignment ('needs underwriting review') and clarify to Lauren exactly what was built, so the team can determine if changes are needed.", context: "Warqaa confirmed something was built based on prior acceptance criteria; Lauren said it needs to change", theme: "Enrollment", session: "Day 2 Part 1" },
  { id: 58, owner: "Warqaa / Fabian / Linda", task: "Finalize Figma mockups for the updated quote page layouts (UP and NAPA) and send to the client team for approval.", context: "Quote page layouts need to be cleaned up to show only relevant fields per product type", theme: "Enrollment", session: "Day 2 Part 1" },
  { id: 59, owner: "Warqaa / Rajan + Aaron + Fabian", task: "Resolve the party-on-policy UX decision (open field entry vs. contact lookup for spouse/dependent) and clarify whether third-party admin contacts belong on the policy or account. Present a few UX options.", context: "Affects quote configuration; flagged as a topic to discuss offline", theme: "Enrollment", session: "Day 2 Part 1" },
  { id: 60, owner: "Warqaa / Rajan", task: "Investigate and resolve the ACR (Account Contact Relationship) error in UAT that occurs when creating a contact directly from an account record.", context: "Users are getting an error about needing to supply an ID even when already within an account, making contact creation unusable", theme: "Data Model & Configuration", session: "Day 2 Part 1" },

  // Jameson Naismith
  { id: 61, owner: "Jameson Naismith / Warqaa", task: "Provide finalized matching/duplicate criteria fields for NAPA search-before-create rules.", context: "Criteria not yet finalized; needed for the two separate duplicate stories Aaron will create", theme: "Duplicate Management", session: "Day 1 Part 1" },

  // Marketing Cloud
  { id: 62, owner: "Marketing Cloud / Chais Team", task: "Provide consent type definitions and requirements to the AMS team by approximately August, so the AMS pick list can be updated and records can be migrated.", context: "AMS will be the source of truth for consent records; pick list update depends on Marketing Cloud defining what consent types are needed", theme: "Notifications & Consent", session: "Day 2 Part 2" },

  // Ray Zhao
  { id: 63, owner: "Ray Zhao", task: "Ensure the NAP DocGen agency cert story includes the addendum/second page listing all agency owners and producers. A shell story exists but needs requirements filled in.", context: "Hunter called Ray out during the session to make sure his 'ears were perked up'", theme: "Document Generation", session: "Day 1 Part 1" },
  { id: 64, owner: "Ray Zhao", task: "Get acclimated with DocGen components and begin helping build out DocGen user stories.", context: "Brian Kim suggested this as part of the post-October maintainability plan", theme: "Document Generation", session: "Day 1 Part 2" },

  // Kiaya / Catherine
  { id: 65, owner: "Kiaya / Salesforce Team", task: "Continue updating and maintaining the story map documentation artifact to show what is done, what is in-flight, and what is in the backlog.", context: "Christine Hancock has been spearheading this; still a work in progress going into the workshop", theme: "Enrollment", session: "Day 1 Part 1" },

  // Team-wide
  { id: 66, owner: "Catherine / Mugdha / Linda", task: "Document the changes to the cancellation process scope (stripping out purchase ERP, cross-sell, and maintaining membership — resulting in a digital form owned by Gallagher Go).", context: "Aaron called this out at end of Day 1 Part 3 as needing immediate documentation", theme: "Cancellation", session: "Day 1 Part 3" },
  { id: 67, owner: "Team (general)", task: "Review the full stories spreadsheet at the close of Day 3 to verify all items from the workshop have been captured and nothing was missed.", context: "Hunter/Sarah mentioned at end of Day 2 session", theme: "Enrollment", session: "Day 2 Part 2" },

  // ── Day 3 Part 1 ──────────────────────────────────────────────────────────
  { id: 68, owner: "Warqaa Qasem / Team", task: "Define and build an online replacement for the PDF cancellation form — determine whether it will live on Gallagher Go, Click Dimensions, or another platform, and ensure it covers customers who won't log into a portal.", context: "Current PDF form is obsolete; needed for the cancellation intake flow", theme: "Cancellation", session: "Day 3 Part 1" },
  { id: 69, owner: "Sarah / Jim (Bradenton / Hunter)", task: "Discuss the ERP day-one solution with Aaron early the following week, and bring back a recommendation to the group. Multiple approaches discussed but no final decision made; tentative agreement on an ERP interest flag on the form pending Sarah's review.", context: "ERP day-one approach unresolved after workshop discussion", theme: "Cancellation", session: "Day 3 Part 1" },
  { id: 70, owner: "Aaron (Salesforce)", task: "Provide a step-by-step walkthrough/demo to Warqaa of what the CSR/Ops person will actually do in Salesforce to cancel a policy — including the manual flow for October go-live.", context: "Warqaa asked for this explicitly at ~minute 20 of the session", theme: "Cancellation", session: "Day 3 Part 1" },
  { id: 71, owner: "Mugdha Mohindra", task: "Add the 'State of California' role as a certificate holder/IPP type on the policy, to ensure cancellation notifications are sent to them for all cancellation types.", context: "Sarah/Hunter flagged this during cancellation flow review; Mugdha acknowledged", theme: "Data Model & Configuration", session: "Day 3 Part 1" },
  { id: 72, owner: "Sarah / Hunter (Bradenton)", task: "Meet with Warqaa next week to review and untangle the policy-related contacts vs. account contacts, which have gotten mixed up in recent weeks.", context: "Noted during cancellation flow review", theme: "Data Model & Configuration", session: "Day 3 Part 1" },
  { id: 73, owner: "Catherine Pelowski-Wright", task: "Create a shell user story for 'maintain membership attribute on account/user,' so Sarah/Rajan can add details after their offline discussion.", context: "NAPA membership needs to remain active after policy cancellation through end of term; complex multi-policy scenarios need design", theme: "Cancellation", session: "Day 3 Part 1" },
  { id: 74, owner: "Catherine Pelowski-Wright", task: "Schedule a meeting between Hunter, Rajan, and Aaron to work through the spousal continuation product model (whether it can be done as an endorsement on existing policy vs. creating a new policy).", context: "Spousal continuation for UP exiting cancellation flow; product rule constraints unclear", theme: "Endorsements", session: "Day 3 Part 1" },
  { id: 75, owner: "Mugdha Mohindra", task: "Add a requirement note/sticky on the termination story: when a spouse or dependent ages out (not the primary member), the system must trigger a new quote/endorsement process for premium recalculation.", context: "Age-out scenario discussed during termination section", theme: "Termination & Age-Out", session: "Day 3 Part 1" },
  { id: 76, owner: "Mugdha Mohindra", task: "Create a QA story for 'no cost termination' (level term / UP policies that simply expire on their end date) to verify the system correctly applies the expired status automatically with no manual intervention.", context: "Confirmed as out-of-the-box behavior but needs test validation", theme: "Termination & Age-Out", session: "Day 3 Part 1" },
  { id: 77, owner: "Sarah / Jim (Bradenton) + Ray / Brian (DocGen / Nintex)", task: "Provide Ray the notification time trigger mapping for termination letters — confirm 30-day advance notice letter for age-out, then a cancellation/termination letter on the effective date.", context: "Termination batch job flagging policies; Lauren confirmed 30-day notice requirement", theme: "Termination & Age-Out", session: "Day 3 Part 1" },
  { id: 78, owner: "Lauren Duckworth", task: "Document the carrier-specific termination notification lead times (number of days of advance notice required before age-out termination, by carrier/product).", context: "Mugdha confirmed she needs this for the termination batch job logic", theme: "Termination & Age-Out", session: "Day 3 Part 1" },
  { id: 79, owner: "Sarah / Jim (Bradenton)", task: "Confirm with accounting team (Mercedes, Eric, Hafreet) that their notification stories for payment failure cover UP's distinct collections process (SMS, ringless voicemail, emails, physical letters with different frequency than NAPA).", context: "Lauren confirmed UP has a fundamentally different non-payment follow-up process", theme: "Notifications & Consent", session: "Day 3 Part 1" },
  { id: 80, owner: "Sarah / Jim (Bradenton)", task: "Confirm with accounting team that $0.00 cash collection for carrier renewal extensions will still generate a traceable policy transaction for border/carrier reporting purposes.", context: "Carrier cancellation with no-cost renewal extension edge case", theme: "Reporting", session: "Day 3 Part 1" },
  { id: 81, owner: "Catherine Pelowski-Wright / Mugdha", task: "Add a requirement that when Tier 3 Ops updates a policy end date for a carrier cancellation renewal extension, an Insurance Policy Transaction (IPT) record must be created. Verify whether this is automatic or needs a manual step.", context: "Carrier reporting requires a transaction record for any policy date change", theme: "Termination & Age-Out", session: "Day 3 Part 1" },
  { id: 82, owner: "Zibin Wang (Salesforce)", task: "Schedule a deep-dive reporting session including Aaron, Lauren Duckworth, and Eric (Accounting).", context: "UP reporting requirements are not fully captured; Hartford requires sign-off on report output formats before go-live", theme: "Reporting", session: "Day 3 Part 1" },
  { id: 83, owner: "Brian Kim (Portland)", task: "Version the reporting spreadsheet, save it to SharePoint, and grant edit access to Lauren Duckworth, Aimee Calhoun, and Anitha Puttagunta so they can annotate day-one vs. fast-follow and note data sources.", context: "Requested by Aaron during the reporting session", theme: "Reporting", session: "Day 3 Part 1" },
  { id: 84, owner: "Lauren Duckworth", task: "Before the deep-dive reporting session, go through the full UP report list and mark which reports are required day-one vs. fast follow, and identify where each data source lives.", context: "Current spreadsheet is incomplete for UP; Hartford will not approve go-live without sample report output", theme: "Reporting", session: "Day 3 Part 1" },
  { id: 85, owner: "Aimee Calhoun", task: "Share the abandoned cart Power BI report with Brian Kim's team for review of data points.", context: "Needed to map what data points must be replicated in the Marketing Cloud / OneSource future-state solution", theme: "Reporting", session: "Day 3 Part 1" },
  { id: 86, owner: "Anitha Puttagunta", task: "Share the UP abandoned cart Power BI report sample with Brian Kim's team.", context: "Currently in development and not yet in production", theme: "Reporting", session: "Day 3 Part 1" },
  { id: 87, owner: "Aimee Calhoun", task: "Compile a list of all data dimensions used in the NAPA Direct bi-weekly report (new vs. renewal, L&H vs. P&C, revenue dollars, units, sponsor, product type, cancellations, year-over-year comparisons, etc.).", context: "This report is sent twice a week and is a must-have for go-live; needs to be mapped to OneSource gold layer", theme: "Reporting", session: "Day 3 Part 1" },
  { id: 88, owner: "Anitha Puttagunta + Aimee Calhoun", task: "Have a focused conversation with the OneSource team (Suchitra's team) to map which Salesforce/Revenue Cloud data fields need to reach the gold layer for carrier reporting and the NAPA Direct report. Confirm the process for getting any missing fields added.", context: "Conversations with Suchitra's team have begun but data field mapping is not complete; this is a go-live risk", theme: "Reporting", session: "Day 3 Part 1" },
  { id: 89, owner: "Sarah / Jim (Bradenton) / Mark", task: "Initiate the conversation about what AMS/Salesforce data needs to flow to the OneSource gold layer, and create a story or VTA item to track it — flagged as a potential timeline risk.", context: "No current JIRA stories reflect this dependency", theme: "Reporting", session: "Day 3 Part 1" },
  { id: 90, owner: "Oleg Rikkers (Salesforce)", task: "Find and share the prior report categorization document (done ~2 months ago with Aimee and Anitha) with Brian Kim, to avoid duplicating the exercise of classifying reports as out-of-the-box vs. Power BI vs. OneSource.", context: "Oleg confirmed it exists on SharePoint; Brian was unaware", theme: "Reporting", session: "Day 3 Part 1" },
  { id: 91, owner: "Aaron (Salesforce)", task: "Add the full list of UP reports into the reporting spreadsheet before the deep-dive session.", context: "Aaron was adding them during the meeting; needs to be completed", theme: "Reporting", session: "Day 3 Part 1" },
  { id: 92, owner: "Bob Sadler + Lauren Duckworth", task: "Connect on the requirement to insert blank pages into UP PDMs (policy document mailings) so documents print correctly and fold into envelopes properly.", context: "Lauren flagged this during UP reporting discussion; Bob offered to make the changes to the policy package", theme: "Document Generation", session: "Day 3 Part 1" },
  { id: 93, owner: "Brian Kim (Portland) + Reporting Architecture Team", task: "Document and communicate the full end-to-end reporting architecture (Salesforce → OneSource → Power BI / SSRS) so all teams have a shared picture of where each report type will live, and what stories are needed to build the data pipelines.", context: "Architecture has never been formally mapped end-to-end", theme: "Reporting", session: "Day 3 Part 1" },
  { id: 94, owner: "Sarah / Jim (Bradenton)", task: "Confirm with Gallagher Go team what form/form-sending solution will be used for customers who want to cancel but won't use the portal — ensure it is reflected in the cancellation user stories.", context: "Multiple forms are needed; Gallagher Go has many forms to build and this requires coordination", theme: "Cancellation", session: "Day 3 Part 1" },
  { id: 95, owner: "Mugdha Mohindra / Sarah's Team", task: "Confirm and document the time configuration for NAPA and UP policy effective/expiration date fields (NAPA: date only; UP: datetime defaulted to 12:01 AM Eastern for effective and 11:59 PM Eastern for expiration). Get explicit sign-off from Warqaa on the NAPA configuration.", context: "Time zone and datetime/date distinction has caused data loading issues in the past", theme: "Data Model & Configuration", session: "Day 3 Part 1" },

  // ── Day 3 Part 2 ──────────────────────────────────────────────────────────
  { id: 96, owner: "Mugdha Mohindra", task: "Create or update story 5392 for NAPA effective date fields (date-only) and confirm the corresponding planned renewal date field. Separate from UP/Hartford discussion.", context: "Date field decisions resolved for NAPA but story needs to formally capture them", theme: "Data Model & Configuration", session: "Day 3 Part 2" },
  { id: 97, owner: "Mugdha Mohindra + Lauren Duckworth", task: "Schedule a dedicated discussion about Union Plus / Hartford effective date field requirements (date vs. datetime, time zone defaults).", context: "Explicitly deferred during Day 3 Part 2; Lauren's preferences not captured", theme: "Data Model & Configuration", session: "Day 3 Part 2" },
  { id: 98, owner: "Mugdha Mohindra", task: "Build the email flow for UP reinstatement — 4 templates needed: (1) reinstatement initiation/acknowledgment, (2) approval/denial notification, (3) payment confirmation, (4) policy reinstated confirmation.", context: "UP reinstatement requires email-based notifications distinct from NAPA", theme: "Reinstatement", session: "Day 3 Part 2" },
  { id: 99, owner: "Mugdha Mohindra", task: "Add approval letter/doc gen step to the UP reinstatement flow story, and confirm with Bob Sadler whether a new template is needed or if an existing template can be repurposed.", context: "UP reinstatement requires a formal approval document to be sent to the member", theme: "Reinstatement", session: "Day 3 Part 2" },
  { id: 100, owner: "Mugdha Mohindra", task: "Add a note to the NAPA reinstatement story that the original effective date must be preserved post-reinstatement (i.e., the policy reverts to its original start date, not the reinstatement date).", context: "Raised during NAPA reinstatement flow discussion", theme: "Reinstatement", session: "Day 3 Part 2" },
  { id: 101, owner: "Mugdha Mohindra", task: "Add a retroactive billing note/requirement to the NAPA reinstatement story so accounting knows the system must bill for the months the policy was canceled.", context: "How the billing system handles retroactive charges for the lapsed period is an open accounting question", theme: "Reinstatement", session: "Day 3 Part 2" },
  { id: 102, owner: "Lauren Duckworth (and Lindsay)", task: "Provide the UP reinstatement PDF form to the team for review and to inform whether a digital version needs to be built.", context: "UP reinstatement uses a paper/PDF-based form; team needs to see it to plan digitization", theme: "Reinstatement", session: "Day 3 Part 2" },
  { id: 103, owner: "Bob Sadler", task: "Raise the UP reinstatement payment screen requirement with the Gallagher Go team — confirm whether they can build a payment collection screen for UP policies outside the three AFT master policies.", context: "Reinstatement payment mechanism for non-AFT UP policies is the key blocker for the flow", theme: "Reinstatement", session: "Day 3 Part 2" },
  { id: 104, owner: "Brian Kim (Portland)", task: "Schedule a follow-up session with Warqaa to walk through the search-before-create / win-back flow for existing customers who want to re-enroll after a canceled policy.", context: "Requirements partially captured but the full flow has not been walked through end-to-end", theme: "Duplicate Management", session: "Day 3 Part 2" },
  { id: 105, owner: "Brian Kim (Portland)", task: "Add endorsement billing items (endorsement refund/pro-rate calculation and ability to apply funds within the same account) to the Architect Sync agenda for resolution.", context: "These items were raised during the endorsement wrap-up and deferred to an architecture decision", theme: "Endorsements", session: "Day 3 Part 2" },
  { id: 106, owner: "Team (Sarah / Zibin)", task: "Compile all revised and newly identified Gallagher Go stories, schedule a scope-alignment meeting with the Gallagher Go team, and determine who will own driving that coordination going forward.", context: "A large number of items were reclassified as Gallagher Go work during the workshop and ownership is unclear", theme: "Integration & Architecture", session: "Day 3 Part 2" },
  { id: 107, owner: "Sanjay", task: "Write the user stories for the Gallagher Go scope items identified during the workshop.", context: "Multiple new Gallagher Go items were surfaced; Sanjay was identified as the owner for writing the stories", theme: "Integration & Architecture", session: "Day 3 Part 2" },
  { id: 108, owner: "Mugdha / Team", task: "Review the NAPA reinstatement session recording for any additional edge cases or scenarios not captured during the live discussion.", context: "The NAPA reinstatement flow discussion surfaced several complex scenarios; recording review needed before stories are finalized", theme: "Reinstatement", session: "Day 3 Part 2" },
  { id: 109, owner: "Team (Warqaa / Salesforce)", task: "Confirm with Gallagher Go whether the portal will implement a check for cancellation reason on the member portal to block or gray out reinstatement for carrier-cancelled policies.", context: "Currently operating under an assumption this may not be built; needs explicit confirmation", theme: "Reinstatement", session: "Day 3 Part 2" },
  { id: 110, owner: "Zibin Wang", task: "Schedule internal follow-up meetings flagged during Day 3 wrap-up, including the endorsement architecture discussion, reporting deep-dive, and Gallagher Go scope meeting.", context: "Multiple sessions were flagged for follow-up at the close of the workshop", theme: "Integration & Architecture", session: "Day 3 Part 2" },

  // GGO Roadmap Session
  { id: 111, owner: "Stewart Webb / AGG", task: "Meet with the SIAM team and identify the implementation path for SSO from Gallagher Go into Salesforce enrollment.", context: "Day-one SSO was called out as required for existing customers returning to enrollment from Gallagher Go", theme: "Integration & Architecture", session: "GGO Roadmap Session" },
  { id: 112, owner: "Jason Stopne / Salesforce Architecture", task: "Explore long-term CMS consolidation, including whether Sitecore can become the central source for Salesforce, Marketing Cloud, and Gallagher Go content.", context: "The October fallback may involve three separate content stores", theme: "Document Generation", session: "GGO Roadmap Session" },
  { id: 113, owner: "Warqaa Qasem / Salesforce", task: "Add NAPA marketing website authenticated-benefits concerns to the technical architecture follow-up.", context: "NAPA benefits, CE courses, and third-party pass-through flows may depend on authenticated marketing-site behavior", theme: "Integration & Architecture", session: "GGO Roadmap Session" },
  { id: 114, owner: "Gallagher Go / Grant Bonham", task: "Explore automated no-touch provisioning from OneSource into Gallagher Go/SIAM and the welcome-email setup process.", context: "Manual provisioning for B2C volume was treated as a non-starter for October", theme: "Integration & Architecture", session: "GGO Roadmap Session" },
  { id: 115, owner: "Gallagher Go", task: "Provide or enable support visibility into welcome email provisioning status, with longer-term consideration for Salesforce activity writeback.", context: "Support teams need to answer customer questions about whether portal setup emails were sent", theme: "Integration & Architecture", session: "GGO Roadmap Session" },
  { id: 116, owner: "Migration Team / Gallagher Go / AMS", task: "Create migration work items for bulk user setup, email suppression, password reset/MFA, redirects, and NAPA/Union Plus migrated-user volumes.", context: "Existing customer login and portal migration planning was raised as a major dependency", theme: "Integration & Architecture", session: "GGO Roadmap Session" },
  { id: 117, owner: "Salesforce / AMS", task: "Provide product/action flags or data model outputs that identify allowed portal actions and premium vs non-premium handling.", context: "Gallagher Go needs reliable data to decide what UI, form, case, quote, or blocked state to show", theme: "Data Model & Configuration", session: "GGO Roadmap Session" },
  { id: 118, owner: "Gallagher Go", task: "Estimate and prioritize October forms for non-premium endorsements, premium endorsement intake, claims-free warranty, cancellation reasons, ERP, and maintain-membership prompts.", context: "Form scope and branching complexity were unresolved dependencies for October readiness", theme: "Endorsements", session: "GGO Roadmap Session" },
  { id: 119, owner: "Salesforce Team", task: "Confirm pending endorsement quote behavior, including where the customer lands and whether they can edit prior selections.", context: "Warqaa raised whether customers can change a pending quote after operations builds it", theme: "Endorsements", session: "GGO Roadmap Session" },
  { id: 120, owner: "Change / CSR Team", task: "Prepare communication and training around OneSource latency and what users and CSRs should expect after portal write actions.", context: "Gallagher Go will read primarily from OneSource for October and must handle near-real-time latency in UX and operations", theme: "Integration & Architecture", session: "GGO Roadmap Session" },
];

const DECISIONS: Decision[] = [
  {
    id: 1,
    decision: "NAPA endorsements are case-driven for day one.",
    implication: "Every endorsement request starts as a Salesforce case, whether it originates from Gallagher Go or a phone call. The case captures what the customer is trying to change, and Ops/CSR works the case based on endorsement type.",
    evidence: "An endorsement request comes in via Gallagher Go case submission or phone call; a case gets created for every endorsement type on day one, but how the case gets worked varies by endorsement type.",
    session: "Day 2 Part 2",
    status: "Aligned",
  },
  {
    id: 2,
    decision: "Premium-bearing endorsements require an endorsement quote.",
    implication: "If the requested change affects premium, Ops/CSR should use the modify/endorse policy flow to create a quote from the existing policy, update the relevant CML/coverage values, and send it to the customer for review.",
    evidence: "For premium bearing, you always want a quote. Modify policy should always create a quote.",
    session: "Day 2 Part 2",
    status: "Aligned",
  },
  {
    id: 3,
    decision: "Non-premium or administrative endorsements can be completed from the case.",
    implication: "Administrative updates do not necessarily need a quote. They can follow the same pattern as name updates: case intake, supporting documents if needed, and direct record update by the authorized user.",
    evidence: "For non-premium endorsement, we can treat that the same thing like we did name update, where we did it from the case.",
    session: "Day 2 Part 2",
    status: "Aligned",
  },
  {
    id: 4,
    decision: "Cancel-and-rewrite depends primarily on whether the master policy changes.",
    implication: "The decision logic must evaluate the customer's current entity type and lines of business against the desired change. If the change moves the customer to a different master policy, a cancel-and-rewrite path is needed.",
    evidence: "The decision matrix only needs entity type and lines of business, and then the master policy can be identified. If they are switching master policy, then go through cancel-and-rewrite.",
    session: "Day 2 Part 2",
    status: "Tentative",
  },
  {
    id: 5,
    decision: "Gallagher Go should collect lightweight intake details rather than recreate the full enrollment form for day one.",
    implication: "The intake should capture the requested action, lines of business or coverage change, optional effective date, and open-text details. This equips Ops/CSR to build the quote without putting full self-service endorsement scope on Gallagher Go for October.",
    evidence: "The group discussed a simple form: change coverage yes/no, a few true/false questions, and a free-text box for what the customer wants to change.",
    session: "Day 2 Part 2",
    status: "Tentative",
  },
  {
    id: 6,
    decision: "Customers complete premium-bearing endorsements by reviewing and approving the quote in Gallagher Go / enrollment portal.",
    implication: "After Ops/CSR builds the endorsement quote, the customer reviews the quote, completes remaining eligibility/underwriting/reps and warranties/consent steps, previews checkout, and approves the endorsement.",
    evidence: "Once the customer says the endorsement quote looks good, Gallagher Go can flip the quote status to approved and Salesforce can automatically generate the endorsed policy.",
    session: "Day 2 Part 2",
    status: "Aligned",
  },
  {
    id: 7,
    decision: "Endorsement quotes expire after 30 days if the customer takes no action.",
    implication: "Unlike renewal quotes, endorsement quotes should not auto-renew or auto-bind. If the customer does not complete the quote within 30 days, the quote expires and the existing policy remains in force.",
    evidence: "For renewal, no action can auto-renew. For endorsement, if no action is taken within 30 days, the quote expires.",
    session: "Day 2 Part 2",
    status: "Aligned",
  },
  {
    id: 8,
    decision: "Same-policy endorsements create a new policy version, not a brand-new unrelated policy.",
    implication: "When the endorsement is accepted, Salesforce creates a new version under the same mother policy. The new version starts on the endorsement date and keeps the same end date as the original policy term.",
    evidence: "When they accept the endorsement on Gallagher Go, it automatically creates a new version of the policy; the new version start date is the endorsement date and the end date is the same as the mother policy.",
    session: "Day 2 Part 2",
    status: "Aligned",
  },
  {
    id: 9,
    decision: "Cancel-and-rewrite should not cancel the current policy until the replacement policy is bound.",
    implication: "The cancellation acknowledgement may be collected up front where required, but cancellation should be conditional on the customer completing the endorsement/rewrite path.",
    evidence: "The team discussed collecting cancellation form/signature up front, but only making the cancellation effective once the endorsement policy is finalized.",
    session: "Day 2 Part 2",
    status: "Tentative",
  },
  {
    id: 10,
    decision: "Existing policy auto-cancellation after replacement bind needs a story.",
    implication: "For cancel-and-rewrite, the originating case or quote needs a reference to the prior policy so Salesforce can auto-cancel the previous policy and close/update the case once the replacement reaches the correct status.",
    evidence: "The group called out auto-canceling the previous policy based on the case reference and noted that a story was needed for closing the case when the quote reaches the right status.",
    session: "Day 2 Part 2",
    status: "Open Follow-Up",
  },
  {
    id: 11,
    decision: "Deep-link and SSO support are required for customer completion.",
    implication: "The system needs a generated link that drops the customer into the correct enrollment/endorsement page from Gallagher Go without forcing them backward through unrelated steps.",
    evidence: "A shell story was needed to generate the right deep link and align on SSO/SIAM so Gallagher Go can take customers to the specific enrollment page.",
    session: "Day 2 Part 2",
    status: "Open Follow-Up",
  },
  {
    id: 12,
    decision: "Billing treatment for endorsement deltas remains unresolved.",
    implication: "The team still needs accounting/billing input on whether to refund and rebill, apply funds from the old policy to the new policy, manually override the endorsement quote amount, or provide a worksheet/calculation tool for Ops.",
    evidence: "The discussion explicitly deferred applying funds, refund/rebill, manual override, and worksheet support to billing/accounting follow-up.",
    session: "Day 2 Part 2 / Day 3 Part 1",
    status: "Open Follow-Up",
  },
  {
    id: 13,
    decision: "Coverage downgrade language must be shown at checkout.",
    implication: "If the endorsement removes or downgrades coverage, the customer should see clear acknowledgement language comparing what they came from and what they are moving to, even when it is not a true cancellation.",
    evidence: "The team noted that checkout should show what the customer came from and what they are going to, with language for losing coverage.",
    session: "Day 2 Part 2",
    status: "Tentative",
  },
  {
    id: 14,
    decision: "NAPA membership maintenance during cancellation is an endorsement-like scenario, but design remains open.",
    implication: "When a customer cancels policy coverage but must retain NAPA membership through the paid term, the team needs a way to preserve membership access and dates. Options included a membership-only policy or account/user-level membership attribute.",
    evidence: "The team described cancelling coverage while maintaining membership as an endorsement-like scenario and created a shell story for maintaining a membership attribute on account or user.",
    session: "Day 3 Part 1",
    status: "Open Follow-Up",
  },
  {
    id: 15,
    decision: "Salesforce owns the common customer ID.",
    implication: "Salesforce/AMS will mint the shared customer identifier, publish it through OneSource, and Gallagher Go will use it to provision users and make API calls against the correct customer.",
    evidence: "Jason aligned the group that Salesforce will create the customer ID and both systems will hold the same unique identifier.",
    session: "GGO Roadmap Session",
    status: "Aligned",
  },
  {
    id: 16,
    decision: "Gallagher Go reads primarily from OneSource for October.",
    implication: "Gallagher Go will keep the LATAM-style read pattern for October, while Salesforce APIs handle writes, documents, cases, payment actions, and exceptions.",
    evidence: "The group agreed Gallagher Go would read from OneSource and write to Salesforce; direct Salesforce reads were parked for a later simplification discussion.",
    session: "GGO Roadmap Session",
    status: "Aligned",
  },
  {
    id: 17,
    decision: "OneSource latency is accepted and handled in the portal UX.",
    implication: "Gallagher Go must message customers after write actions when replicated data may take minutes to appear, and CSRs need to understand the delay operationally.",
    evidence: "The group discussed near-real-time Fivetran/OneSource latency, with a max of roughly three minutes, and agreed the portal must handle the delay.",
    session: "GGO Roadmap Session",
    status: "Aligned",
  },
  {
    id: 18,
    decision: "SIAM SSO from Gallagher Go to Salesforce enrollment is a day-one need.",
    implication: "Existing customers entering enrollment from Gallagher Go for cross-sell, upsell, or pending application completion should not re-enter identity data or create duplicate person records.",
    evidence: "The call labeled the SIAM SSO path as a day-one need and assigned Stewart Webb to find the right SIAM implementation path.",
    session: "GGO Roadmap Session",
    status: "Open Follow-Up",
  },
  {
    id: 19,
    decision: "Payments should use Salesforce/ePay UI rather than a separate Gallagher Go payment integration.",
    implication: "Gallagher Go should embed or launch Salesforce payment collection experiences so credit card and bank details stay within the existing ePay/PCI pattern.",
    evidence: "Jason stated Gallagher Go should not build a separate ePay integration or touch payment credentials directly.",
    session: "GGO Roadmap Session",
    status: "Aligned",
  },
  {
    id: 20,
    decision: "Three content stores are acceptable for October, with long-term CMS consolidation open.",
    implication: "Salesforce/Experience Cloud, Gallagher Go CMS, and Marketing Cloud content may all remain in play for October, but the team needs to evaluate whether Sitecore or another CMS can consolidate content later.",
    evidence: "The group accepted a three-CMS interim state and took a follow-up to explore Sitecore.",
    session: "GGO Roadmap Session",
    status: "Tentative",
  },
  {
    id: 21,
    decision: "Salesforce live chat will be embedded in Gallagher Go for October.",
    implication: "The portal can use Salesforce embedded chat JavaScript for human chat at launch, while AI chat remains a day-two capability.",
    evidence: "The group aligned that Salesforce chat can be embedded and Lauren confirmed live chat for October with AI later.",
    session: "GGO Roadmap Session",
    status: "Aligned",
  },
  {
    id: 22,
    decision: "Users are not kicked directly into Gallagher Go immediately after enrollment.",
    implication: "After binding in Salesforce enrollment, the customer waits for OneSource/Gallagher Go/SIAM provisioning and a welcome email instead of an immediate portal redirect.",
    evidence: "The group stated there is no kick-out to Gallagher Go after enrollment; portal entry follows provisioning and welcome email setup.",
    session: "GGO Roadmap Session",
    status: "Aligned",
  },
  {
    id: 23,
    decision: "Gallagher Go should expose only portal-originated cases for October.",
    implication: "The portal should show simple status/request-date visibility for cases started from Gallagher Go, not every internal AMS, Genesis, or CSR case and not internal notes.",
    evidence: "Warqaa aligned that only portal-originated requests should be shown for October with limited external status detail.",
    session: "GGO Roadmap Session",
    status: "Aligned",
  },
];

const ROADMAP_REQUIREMENTS: RoadmapRequirement[] = [
  { id: 1, area: "Identity / SIAM", requirement: "SIAM authenticates Gallagher Go customers and supports SSO into Salesforce enrollment.", owner: "SIAM / Gallagher Go / Salesforce", details: "Enrollment should avoid password creation; customers verify email by code or magic link. Existing customers need SSO so cross-sell, upsell, and resume flows do not create duplicate identities.", status: "October" },
  { id: 2, area: "Identity / SIAM", requirement: "Gallagher Go needs no-touch customer provisioning after bind.", owner: "Gallagher Go / SIAM", details: "A bound customer appears in OneSource, Gallagher Go detects the new customer, provisions the SIAM user, and sends the welcome/setup email without manual support work.", status: "October" },
  { id: 3, area: "Enrollment", requirement: "Salesforce/Experience Cloud remains the enrollment host.", owner: "Salesforce / AMS", details: "Marketing website and Gallagher Go can launch enrollment, but the enrollment application itself remains in Salesforce. Person accounts or business accounts are created based on the applicant type.", status: "October" },
  { id: 4, area: "Marketing Website", requirement: "Marketing site remains the entry point for shopping and browsing.", owner: "Marketing / Affinity", details: "Unauthenticated window-shopping happens on the marketing site. Account management and policy functions require login to Gallagher Go.", status: "October" },
  { id: 5, area: "Data / OneSource", requirement: "OneSource is the primary read source for Gallagher Go for October.", owner: "OneSource / Gallagher Go", details: "Salesforce data replicates to OneSource through Fivetran. Gallagher Go needs UX and operational handling for near-real-time latency.", status: "October" },
  { id: 6, area: "Salesforce APIs", requirement: "Salesforce APIs support writes, documents, cases, claims, profile updates, and payment actions.", owner: "Salesforce / AMS", details: "Gallagher Go writes transactional records to Salesforce and reads or uploads documents through Salesforce APIs rather than OneSource.", status: "October" },
  { id: 7, area: "Payments / ePay", requirement: "Payment credential collection stays in Salesforce/ePay.", owner: "Salesforce / ePay", details: "Gallagher Go should embed or launch the Salesforce payment UI and avoid handling raw card or bank data.", status: "October" },
  { id: 8, area: "Documents", requirement: "Gallagher Go must display/download policy documents and upload claim/case documents.", owner: "Gallagher Go / Salesforce", details: "Documents such as certificates and submitted attachments are handled through Salesforce APIs and document generation patterns.", status: "October" },
  { id: 9, area: "Endorsements", requirement: "Non-premium endorsements should self-service through Gallagher Go when feasible.", owner: "Gallagher Go / Salesforce", details: "Gallagher Go presents forms and writes allowed policy or participant updates to Salesforce. Fallback is a generated case if self-service is not ready.", status: "October" },
  { id: 10, area: "Endorsements", requirement: "Premium-bearing endorsements use case intake and quote handling.", owner: "Gallagher Go / AMS / CSR", details: "Gallagher Go collects request details and creates a Salesforce case. CSR/operations builds the quote/version, and the customer may complete final steps through a pending quote/application flow.", status: "October" },
  { id: 11, area: "Cancellations", requirement: "NAPA cancellation starts with an online form and CSR processing.", owner: "Gallagher Go / AMS", details: "Gallagher Go captures reason and branching questions; AMS/CSR processes the cancellation. Real-time refund calculation, ERP self-service, and maintain-membership automation are out of October scope.", status: "October" },
  { id: 12, area: "Content / CMS", requirement: "Three content stores may remain for October.", owner: "Salesforce / Gallagher Go / Marketing", details: "Salesforce/Experience Cloud, Gallagher Go CMS, and Marketing Cloud content may coexist at launch while long-term consolidation is investigated.", status: "Needs confirmation" },
  { id: 13, area: "Chat", requirement: "Salesforce live chat embeds in Gallagher Go.", owner: "Salesforce / Gallagher Go", details: "Live human chat is the October baseline; AI chat is a later enhancement.", status: "October" },
  { id: 14, area: "Roadmap", requirement: "Reinstatements, renewals, and policy billing need separate follow-up coverage.", owner: "AMS / Gallagher Go / Salesforce", details: "They were on the agenda but not materially covered in this transcript segment.", status: "Deferred" },
];

const THEMES = ["All", "Integration & Architecture", "Enrollment", "Endorsements", "Cancellation", "Document Generation", "Notifications & Consent", "Renewals", "Reinstatement", "Termination & Age-Out", "Reporting", "Data Model & Configuration", "Duplicate Management"];
const SESSIONS = ["All", "Day 1 Part 1", "Day 1 Part 2", "Day 1 Part 3", "Day 2 Part 1", "Day 2 Part 2", "Day 3 Part 1", "Day 3 Part 2", "GGO Roadmap Session"];
const PRIORITIES = ["All", "High", "Medium", "Low", "Roadmap"];

const OWNERS = ["All", ...Array.from(new Set(ACTION_ITEMS.map(a => a.owner.split(" / ")[0].split(" (")[0]))).sort()];

// ─── Component ────────────────────────────────────────────────────────────────

export default function AMSWorkshop() {
  restoreSavedExportOnce();

  const theme = useHostTheme();
  const t = theme.tokens;

  const [activeTab, setActiveTab] = useState<"oq" | "ai" | "roadmap" | "decisions" | "add" | "flagged" | "completed">("oq");
  // Flagged items: "oq-{id}" or "ai-{id}"
  const [flaggedIds, setFlaggedIds] = useState<Set<string>>(() => loadStringSet(STORAGE_KEYS.flagged));
  const toggleFlag = (key: string, legacyKey?: string) => setFlaggedIds(prev => {
    const next = new Set(prev);
    const currentlyFlagged = next.has(key) || (legacyKey ? next.has(legacyKey) : false);
    if (currentlyFlagged) {
      next.delete(key);
      if (legacyKey) next.delete(legacyKey);
    } else {
      next.add(key);
    }
    persistSet(STORAGE_KEYS.flagged, next);
    return next;
  });

  // Completed items
  const [completedIds, setCompletedIds] = useState<Set<string>>(() => loadStringSet(STORAGE_KEYS.completed));
  const toggleComplete = (key: string, legacyKey?: string) => setCompletedIds(prev => {
    const next = new Set(prev);
    const currentlyComplete = next.has(key) || (legacyKey ? next.has(legacyKey) : false);
    if (currentlyComplete) {
      next.delete(key);
      if (legacyKey) next.delete(legacyKey);
    } else {
      next.add(key);
    }
    persistSet(STORAGE_KEYS.completed, next);
    return next;
  });
  const [completedOpenIds, setCompletedOpenIds] = useState<Set<string>>(() => loadStringSet(STORAGE_KEYS.completedOpen));
  const toggleCompletedRow = (key: string) => setCompletedOpenIds(prev => {
    const next = new Set(prev);
    next.has(key) ? next.delete(key) : next.add(key);
    return next;
  });

  // User-created items persist separately and are merged into the main views.
  const [customOpenQuestions, setCustomOpenQuestions] = useState<OQ[]>(() => loadArray<OQ>(STORAGE_KEYS.customOpenQuestions));
  const [customActionItems, setCustomActionItems] = useState<AI[]>(() => loadArray<AI>(STORAGE_KEYS.customActionItems));
  const [customDecisions, setCustomDecisions] = useState<Decision[]>(() => loadArray<Decision>(STORAGE_KEYS.customDecisions));
  const [itemNotes, setItemNotes] = useState<Record<string, string>>(() => loadStringRecord(STORAGE_KEYS.itemNotes));
  const [itemTagOverrides, setItemTagOverrides] = useState<Record<string, ItemTagOverride>>(() => loadStringRecord(STORAGE_KEYS.itemTagOverrides) as Record<string, ItemTagOverride>);
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [newItemType, setNewItemType] = useState<"oq" | "ai" | "decision">("oq");
  const [draftTitle, setDraftTitle] = useState("");
  const [draftDescription, setDraftDescription] = useState("");
  const [draftOwner, setDraftOwner] = useState("");
  const [draftTheme, setDraftTheme] = useState("User Added");
  const [draftSession, setDraftSession] = useState("User Added");
  const [draftPriority, setDraftPriority] = useState<Priority>("Medium");
  const [draftDecisionStatus, setDraftDecisionStatus] = useState<"Aligned" | "Tentative" | "Open Follow-Up">("Tentative");
  const [createMessage, setCreateMessage] = useState("");

  // Open Questions filters
  const [oqSearch, setOqSearch] = useState("");
  const [oqTheme, setOqTheme] = useState("All");
  const [oqSession, setOqSession] = useState("All");
  const [oqPriority, setOqPriority] = useState("All");
  // Controlled open state: Set of item IDs that are expanded
  const [oqOpenIds, setOqOpenIds] = useState<Set<number>>(() => loadNumberSet(STORAGE_KEYS.oqOpen));

  const [flaggedOpenIds, setFlaggedOpenIds] = useState<Set<string>>(() => loadStringSet(STORAGE_KEYS.flaggedOpen));
  const toggleFlaggedRow = (key: string) => setFlaggedOpenIds(prev => {
    const next = new Set(prev);
    next.has(key) ? next.delete(key) : next.add(key);
    return next;
  });

  // Action Items filters
  const [aiSearch, setAiSearch] = useState("");
  const [aiTheme, setAiTheme] = useState("All");
  const [aiSession, setAiSession] = useState("All");
  const [aiOwner, setAiOwner] = useState("All");
  const [aiOpenIds, setAiOpenIds] = useState<Set<number>>(() => loadNumberSet(STORAGE_KEYS.aiOpen));
  const [decisionOpenIds, setDecisionOpenIds] = useState<Set<number>>(() => loadNumberSet(STORAGE_KEYS.decisionOpen));
  const toggleDecision = (id: number) => setDecisionOpenIds(prev => {
    const next = new Set(prev);
    next.has(id) ? next.delete(id) : next.add(id);
    return next;
  });

  const oqCompleteKey = (q: OQ) => `oq-topic-${storageSlug(q.topic)}`;
  const aiCompleteKey = (a: AI) => `ai-task-${storageSlug(a.task)}`;
  const decisionCompleteKey = (d: Decision) => `decision-text-${storageSlug(d.decision)}`;
  const oqLegacyCompleteKey = (q: OQ) => `oq-${q.id}`;
  const aiLegacyCompleteKey = (a: AI) => `ai-${a.id}`;
  const decisionLegacyKey = (d: Decision) => `decision-${d.id}`;
  const getTagOverride = (key: string, legacyKey?: string): ItemTagOverride =>
    itemTagOverrides[key] ?? (legacyKey ? itemTagOverrides[legacyKey] : undefined) ?? {};

  const rawOpenQuestions = [...OPEN_QUESTIONS, ...customOpenQuestions];
  const rawActionItems = [...ACTION_ITEMS, ...customActionItems];
  const allOpenQuestions = rawOpenQuestions.map(q => {
    const tags = getTagOverride(oqCompleteKey(q), oqLegacyCompleteKey(q));
    return { ...q, priority: tags.priority ?? q.priority, theme: tags.theme ?? q.theme };
  });
  const allActionItems = rawActionItems.map(a => {
    const tags = getTagOverride(aiCompleteKey(a), aiLegacyCompleteKey(a));
    return { ...a, theme: tags.theme ?? a.theme };
  });
  const allDecisions = [...DECISIONS, ...customDecisions];
  const decisionTopicTag = (d: Decision) =>
    getTagOverride(decisionCompleteKey(d), decisionLegacyKey(d)).theme ?? "Decisions";
  const isCompleted = (key: string, legacyKey?: string) =>
    completedIds.has(key) || (legacyKey ? completedIds.has(legacyKey) : false);
  const isFlagged = (key: string, legacyKey?: string) =>
    flaggedIds.has(key) || (legacyKey ? flaggedIds.has(legacyKey) : false);
  const themeOptions = ["All", ...Array.from(new Set([
    ...THEMES.filter(th => th !== "All"),
    ...allOpenQuestions.map(q => q.theme),
    ...allActionItems.map(a => a.theme),
    ...allDecisions.map(d => decisionTopicTag(d)),
  ])).sort()];
  const topicTagOptions = themeOptions.filter(th => th !== "All");
  const sessionOptions = ["All", ...Array.from(new Set([
    ...SESSIONS.filter(s => s !== "All"),
    ...allOpenQuestions.map(q => q.session),
    ...allActionItems.map(a => a.session),
    ...allDecisions.map(d => d.session),
  ])).sort()];
  const ownerOptions = ["All", ...Array.from(new Set(allActionItems.map(a => a.owner.split(" / ")[0].split(" (")[0]))).sort()];

  useEffect(() => persistSet(STORAGE_KEYS.flagged, flaggedIds), [flaggedIds]);
  useEffect(() => persistSet(STORAGE_KEYS.completed, completedIds), [completedIds]);
  useEffect(() => persistSet(STORAGE_KEYS.completedOpen, completedOpenIds), [completedOpenIds]);
  useEffect(() => persistSet(STORAGE_KEYS.flaggedOpen, flaggedOpenIds), [flaggedOpenIds]);
  useEffect(() => persistSet(STORAGE_KEYS.oqOpen, oqOpenIds), [oqOpenIds]);
  useEffect(() => persistSet(STORAGE_KEYS.aiOpen, aiOpenIds), [aiOpenIds]);
  useEffect(() => persistSet(STORAGE_KEYS.decisionOpen, decisionOpenIds), [decisionOpenIds]);
  useEffect(() => persistArray(STORAGE_KEYS.customOpenQuestions, customOpenQuestions), [customOpenQuestions]);
  useEffect(() => persistArray(STORAGE_KEYS.customActionItems, customActionItems), [customActionItems]);
  useEffect(() => persistArray(STORAGE_KEYS.customDecisions, customDecisions), [customDecisions]);
  useEffect(() => persistRecord(STORAGE_KEYS.itemNotes, itemNotes), [itemNotes]);
  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEYS.itemTagOverrides, JSON.stringify(itemTagOverrides));
  }, [itemTagOverrides]);

  useEffect(() => {
    setCompletedIds(prev => {
      const next = new Set(prev);
      let changed = false;

      for (const q of allOpenQuestions) {
        const legacyKey = oqLegacyCompleteKey(q);
        const stableKey = oqCompleteKey(q);
        if (next.has(legacyKey) && !next.has(stableKey)) {
          next.add(stableKey);
          changed = true;
        }
      }

      for (const a of allActionItems) {
        const legacyKey = aiLegacyCompleteKey(a);
        const stableKey = aiCompleteKey(a);
        if (next.has(legacyKey) && !next.has(stableKey)) {
          next.add(stableKey);
          changed = true;
        }
      }

      for (const d of allDecisions) {
        const legacyKey = decisionLegacyKey(d);
        const stableKey = decisionCompleteKey(d);
        if (next.has(legacyKey) && !next.has(stableKey)) {
          next.add(stableKey);
          changed = true;
        }
      }

      if (changed) {
        persistSet(STORAGE_KEYS.completed, next);
        return next;
      }

      return prev;
    });
  }, [customOpenQuestions.length, customActionItems.length, customDecisions.length]);

  useEffect(() => {
    setFlaggedIds(prev => {
      const next = new Set(prev);
      let changed = false;

      for (const d of allDecisions) {
        const legacyKey = decisionLegacyKey(d);
        const stableKey = decisionCompleteKey(d);
        if (next.has(legacyKey) && !next.has(stableKey)) {
          next.add(stableKey);
          changed = true;
        }
      }

      if (changed) {
        persistSet(STORAGE_KEYS.flagged, next);
        return next;
      }

      return prev;
    });
  }, [customDecisions.length]);

  const oqTerm = oqSearch.toLowerCase().trim();
  const filteredOQ = allOpenQuestions.filter(q => {
    const matchesSearch = !oqTerm || [q.topic, q.description, q.raisedBy, q.theme, q.session]
      .some(f => f.toLowerCase().includes(oqTerm));
    return matchesSearch &&
      (oqTheme === "All" || q.theme === oqTheme) &&
      (oqSession === "All" || q.session.includes(oqSession)) &&
      (oqPriority === "All" || q.priority === oqPriority);
  });

  const aiTerm = aiSearch.toLowerCase().trim();
  const filteredAI = allActionItems.filter(a => {
    const matchesSearch = !aiTerm || [a.owner, a.task, a.context, a.theme, a.session]
      .some(f => f.toLowerCase().includes(aiTerm));
    return matchesSearch &&
      (aiTheme === "All" || a.theme === aiTheme) &&
      (aiSession === "All" || a.session.includes(aiSession)) &&
      (aiOwner === "All" || a.owner.toLowerCase().includes(aiOwner.toLowerCase()));
  });

  const highCount = allOpenQuestions.filter(q => q.priority === "High").length;
  const medCount = allOpenQuestions.filter(q => q.priority === "Medium").length;
  const lowCount = allOpenQuestions.filter(q => q.priority === "Low").length;
  const completedItemCount =
    allOpenQuestions.filter(q => isCompleted(oqCompleteKey(q), oqLegacyCompleteKey(q))).length +
    allActionItems.filter(a => isCompleted(aiCompleteKey(a), aiLegacyCompleteKey(a))).length +
    allDecisions.filter(d => isCompleted(decisionCompleteKey(d), decisionLegacyKey(d))).length;
  const flaggedItemCount =
    allOpenQuestions.filter(q => flaggedIds.has(`oq-${q.id}`)).length +
    allActionItems.filter(a => flaggedIds.has(`ai-${a.id}`)).length +
    allDecisions.filter(d => isFlagged(decisionCompleteKey(d), decisionLegacyKey(d))).length;

  const resetDraft = () => {
    setDraftTitle("");
    setDraftDescription("");
    setDraftOwner("");
    setDraftTheme("User Added");
    setDraftSession("User Added");
    setDraftPriority("Medium");
    setDraftDecisionStatus("Tentative");
  };

  const saveCustomItem = () => {
    const title = draftTitle.trim();
    const description = draftDescription.trim();
    const owner = draftOwner.trim();
    const themeValue = draftTheme.trim() || "User Added";
    const sessionValue = draftSession.trim() || "User Added";
    const id = Date.now() + Math.floor(Math.random() * 1000);

    if (!title || !description) {
      setCreateMessage("Add a title and details before saving.");
      return;
    }

    if (newItemType === "oq") {
      const next: OQ = {
        id,
        topic: title,
        description,
        raisedBy: owner || "User Added",
        theme: themeValue,
        session: sessionValue,
        priority: draftPriority,
      };
      setCustomOpenQuestions(prev => [...prev, next]);
      setOqOpenIds(prev => new Set([...Array.from(prev), id]));
      setCreateMessage("Open question added.");
      resetDraft();
      return;
    }

    if (newItemType === "ai") {
      const next: AI = {
        id,
        owner: owner || "User Added",
        task: title,
        context: description,
        theme: themeValue,
        session: sessionValue,
      };
      setCustomActionItems(prev => [...prev, next]);
      setAiOpenIds(prev => new Set([...Array.from(prev), id]));
      setCreateMessage("Action item added.");
      resetDraft();
      return;
    }

    const next: Decision = {
      id,
      decision: title,
      implication: description,
      evidence: owner || "User added decision",
      session: sessionValue,
      status: draftDecisionStatus,
    };
    setCustomDecisions(prev => [...prev, next]);
    setCreateMessage("Decision added.");
    resetDraft();
  };

  const priorityTone = (p: string): "danger" | "warning" | "default" => {
    if (p === "High") return "danger";
    if (p === "Medium") return "warning";
    return "default";
  };

  const ownerColor = (owner: string): string => {
    const map: Record<string, string> = {
      "Catherine": "#6366f1", "Brian Kim": "#0891b2", "Aaron": "#059669",
      "Hunter": "#d97706", "Lauren": "#7c3aed", "Mugdha": "#db2777",
      "Fabian": "#65a30d", "Stewart": "#0f766e", "Warqaa": "#b45309",
      "Gallagher Go": "#2563eb", "Bob Sadler": "#7c2d12", "Jameson": "#4338ca",
      "Mark": "#1d4ed8", "Ryan": "#0369a1", "Ray": "#15803d",
      "Marketing Cloud": "#9333ea", "Accounting": "#dc2626",
      "Team": "#475569", "Kiaya": "#0891b2",
    };
    for (const key of Object.keys(map)) {
      if (owner.includes(key)) return map[key];
    }
    return t.accentFg;
  };

  const searchInputStyle: React.CSSProperties = {
    height: 32, padding: "0 10px", borderRadius: 6, fontSize: 13,
    border: `1px solid ${t.borderSubtle}`,
    background: t.inputBg ?? t.cardBg,
    color: t.primaryFg,
    outline: "none", width: "100%", boxSizing: "border-box",
  };

  const fullWidthFieldStyle: React.CSSProperties = {
    width: "100%",
  };

  const filterFieldStyle: React.CSSProperties = {
    minWidth: 0,
    width: 150,
    maxWidth: 150,
  };

  const selectInputStyle: React.CSSProperties = {
    ...searchInputStyle,
    width: 150,
    maxWidth: 150,
    paddingRight: 24,
  };

  const textAreaStyle: React.CSSProperties = {
    ...searchInputStyle,
    minHeight: 88,
    padding: "8px 10px",
    resize: "vertical",
  };

  const updateItemTags = (key: string, legacyKey: string | undefined, patch: ItemTagOverride) => {
    setItemTagOverrides(prev => {
      const prior = prev[key] ?? (legacyKey ? prev[legacyKey] : undefined) ?? {};
      const nextValue: ItemTagOverride = { ...prior, ...patch };
      if (nextValue.theme !== undefined) {
        nextValue.theme = nextValue.theme.trim() || "Uncategorized";
      }

      const next = { ...prev, [key]: nextValue };
      if (legacyKey) delete next[legacyKey];

      if (typeof window !== "undefined") {
        window.localStorage.setItem(STORAGE_KEYS.itemTagOverrides, JSON.stringify(next));
      }

      return next;
    });
  };

  const renderTagEditor = (
    key: string,
    legacyKey: string | undefined,
    currentTheme: string,
    currentPriority?: Priority,
  ) => (
    <Row gap={8} style={{ alignItems: "flex-end", flexWrap: "wrap", marginTop: 4 }}>
      {currentPriority && (
        <Stack gap={4} style={filterFieldStyle}>
          <div style={{ fontSize: 12, fontWeight: 600 }}>Priority Tag</div>
          <select
            style={selectInputStyle}
            value={currentPriority}
            onChange={(e: any) => updateItemTags(key, legacyKey, { priority: e.target.value as Priority })}
          >
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
            <option value="Roadmap">Roadmap</option>
          </select>
        </Stack>
      )}

      <Stack gap={4} style={{ minWidth: 220, flex: "1 1 260px" }}>
        <div style={{ fontSize: 12, fontWeight: 600 }}>Topic Tag</div>
        <input
          list="topic-tag-options"
          style={searchInputStyle}
          value={currentTheme}
          placeholder="Select or create a topic tag..."
          onChange={(e: any) => updateItemTags(key, legacyKey, { theme: e.target.value })}
        />
      </Stack>
    </Row>
  );

  const saveItemNote = (key: string) => {
    const value = (noteDrafts[key] ?? "").trim();
    if (!value) return;

    setItemNotes(prev => {
      const next = { ...prev };
      next[key] = value;
      return next;
    });
    setNoteDrafts(prev => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const renderItemNote = (key: string) => {
    const savedNote = itemNotes[key] ?? "";
    const draft = noteDrafts[key] ?? "";

    return (
      <Stack gap={4} style={{ marginTop: 4 }}>
        <div style={{ fontSize: 12, fontWeight: 600 }}>Note</div>
        {savedNote && (
          <div style={{
            ...textAreaStyle,
            minHeight: "auto",
            height: "auto",
            padding: "8px 10px",
            whiteSpace: "pre-wrap",
            resize: "none",
          }}>
            {savedNote}
          </div>
        )}
        <textarea
          style={{ ...textAreaStyle, minHeight: 64 }}
          placeholder="Add a note..."
          value={draft}
          onChange={(e: any) => setNoteDrafts(prev => ({ ...prev, [key]: e.target.value }))}
        />
        <Row gap={6}>
          <Button variant="secondary" onClick={() => saveItemNote(key)}>Save Note</Button>
        </Row>
      </Stack>
    );
  };

  const tabStyle = (active: boolean) => ({
    padding: "8px 20px", borderRadius: "6px", cursor: "pointer",
    fontWeight: active ? "600" : "400", fontSize: "14px",
    background: active ? t.accentBg : "transparent",
    color: active ? t.accentFg : t.secondaryFg,
    border: "none", transition: "all 0.15s ease",
  } as React.CSSProperties);

  // Toggle a single item
  const toggleOq = (id: number) => setOqOpenIds(prev => {
    const next = new Set(prev);
    next.has(id) ? next.delete(id) : next.add(id);
    return next;
  });
  const toggleAi = (id: number) => setAiOpenIds(prev => {
    const next = new Set(prev);
    next.has(id) ? next.delete(id) : next.add(id);
    return next;
  });

  // Expand / collapse all visible items
  const expandAllOq = () => setOqOpenIds(new Set(filteredOQ.map(q => q.id)));
  const collapseAllOq = () => setOqOpenIds(new Set());
  const expandAllAi = () => setAiOpenIds(new Set(filteredAI.map(a => a.id)));
  const collapseAllAi = () => setAiOpenIds(new Set());

  return (
    <Stack gap={24} style={{ padding: "24px 28px", maxWidth: 1100, margin: "0 auto" }}>
      {/* Header */}
      <Stack gap={4}>
        <H1>AMS + Voyager Portal Tracker</H1>
        <Text color="secondary">Open Questions, Action Items, Decisions & Roadmap Dependencies · 8 Transcripts Analyzed</Text>
      </Stack>

      {/* Summary stats */}
      <Grid columns={6} gap={12}>
        <Card size="sm"><CardBody><Stack gap={2}>
          <Text size="xs" color="secondary">Total Open Questions</Text>
          <Text size="xl" weight="bold">{allOpenQuestions.length}</Text>
        </Stack></CardBody></Card>
        <Card size="sm"><CardBody><Stack gap={2}>
          <Text size="xs" color="secondary">High Priority</Text>
          <Text size="xl" weight="bold" style={{ color: t.accentFg }}>{highCount}</Text>
        </Stack></CardBody></Card>
        <Card size="sm"><CardBody><Stack gap={2}>
          <Text size="xs" color="secondary">Medium Priority</Text>
          <Text size="xl" weight="bold">{medCount}</Text>
        </Stack></CardBody></Card>
        <Card size="sm"><CardBody><Stack gap={2}>
          <Text size="xs" color="secondary">Low Priority</Text>
          <Text size="xl" weight="bold" style={{ color: t.secondaryFg }}>{lowCount}</Text>
        </Stack></CardBody></Card>
        <Card size="sm"><CardBody><Stack gap={2}>
          <Text size="xs" color="secondary">Total Action Items</Text>
          <Text size="xl" weight="bold">{allActionItems.length}</Text>
        </Stack></CardBody></Card>
        <Card size="sm"><CardBody><Stack gap={2}>
          <Text size="xs" color="secondary">Total Decisions</Text>
          <Text size="xl" weight="bold">{allDecisions.length}</Text>
        </Stack></CardBody></Card>
      </Grid>

      {/* Tabs */}
      <Row gap={8} style={{ borderBottom: `1px solid ${t.borderSubtle}`, paddingBottom: 0, flexWrap: "wrap" }}>
        <button style={tabStyle(activeTab === "oq")} onClick={() => setActiveTab("oq")}>
          Open Questions ({allOpenQuestions.length})
        </button>
        <button style={tabStyle(activeTab === "ai")} onClick={() => setActiveTab("ai")}>
          Action Items ({allActionItems.length})
        </button>
        <button style={tabStyle(activeTab === "decisions")} onClick={() => setActiveTab("decisions")}>
          Decisions ({allDecisions.length})
        </button>
        <button style={tabStyle(activeTab === "roadmap")} onClick={() => setActiveTab("roadmap")}>
          Roadmap ({ROADMAP_REQUIREMENTS.length})
        </button>
        <button style={tabStyle(activeTab === "add")} onClick={() => setActiveTab("add")}>
          Add Item
        </button>
        <button style={tabStyle(activeTab === "flagged")} onClick={() => setActiveTab("flagged")}>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ color: flaggedItemCount > 0 ? "#f59e0b" : "inherit" }}>⚑</span>
            Flagged {flaggedItemCount > 0 ? `(${flaggedItemCount})` : ""}
          </span>
        </button>
        <button style={tabStyle(activeTab === "completed")} onClick={() => setActiveTab("completed")}>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ color: completedItemCount > 0 ? "#22c55e" : "inherit", fontWeight: 700 }}>✓</span>
            Completed {completedItemCount > 0 ? `(${completedItemCount})` : ""}
          </span>
        </button>
      </Row>

      <datalist id="topic-tag-options">
        {topicTagOptions.map(tag => (
          <option key={tag} value={tag} />
        ))}
      </datalist>

      {/* Roadmap Tab */}
      {activeTab === "roadmap" && (
        <Stack gap={16}>
          <Card>
            <CardBody>
              <Stack gap={6}>
                <Text weight="bold">GGO Roadmap Session</Text>
                <Text size="sm" color="secondary">
                  Requirements and dependencies extracted from the June 23, 2026 roadmap session, focused on the Gallagher Go / AMS handshake for October readiness.
                </Text>
              </Stack>
            </CardBody>
          </Card>

          <Grid columns={4} gap={12}>
            {["October", "Needs confirmation", "Post-October", "Deferred"].map(status => (
              <div key={status}>
                <Card size="sm">
                  <CardBody>
                    <Stack gap={2}>
                      <Text size="xs" color="secondary">{status}</Text>
                      <Text size="xl" weight="bold">
                        {ROADMAP_REQUIREMENTS.filter(r => r.status === status).length}
                      </Text>
                    </Stack>
                  </CardBody>
                </Card>
              </div>
            ))}
          </Grid>

          {Array.from(new Set(ROADMAP_REQUIREMENTS.map(r => r.area))).map(area => {
            const items = ROADMAP_REQUIREMENTS.filter(r => r.area === area);
            return (
              <div key={area}>
                <Stack gap={8}>
                  <Text size="sm" weight="bold" color="secondary" style={{ textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    {area}
                  </Text>
                  <div>
                    {items.map(item => (
                      <div key={item.id} style={{ borderBottom: `1px solid ${t.borderSubtle}`, padding: "12px 0" }}>
                        <Stack gap={6}>
                          <Row gap={8} style={{ alignItems: "center", flexWrap: "wrap" }}>
                            <Pill size="sm">{item.status}</Pill>
                            <Text weight="bold">{item.requirement}</Text>
                          </Row>
                          <Text>{item.details}</Text>
                          <Text size="sm" color="secondary">Owner / system: {item.owner}</Text>
                          {renderItemNote(`roadmap-${item.id}`)}
                        </Stack>
                      </div>
                    ))}
                  </div>
                </Stack>
              </div>
            );
          })}
        </Stack>
      )}

      {/* Decisions Tab */}
      {activeTab === "decisions" && (
        <Stack gap={16}>
          <Card>
            <CardBody>
              <Stack gap={6}>
                <Text weight="bold">Decisions & Directional Alignments</Text>
                <Text size="sm" color="secondary">
                  Decisions and directional alignments called out during the endorsement and portal roadmap discussions, with the operational implication and transcript evidence.
                </Text>
              </Stack>
            </CardBody>
          </Card>

          <div>
            {allDecisions.map(d => (
              <ExpandableRow
                key={d.id}
                isOpen={decisionOpenIds.has(d.id)}
                onToggle={() => toggleDecision(d.id)}
                flagged={isFlagged(decisionCompleteKey(d), decisionLegacyKey(d))}
                onFlag={() => toggleFlag(decisionCompleteKey(d), decisionLegacyKey(d))}
                completed={isCompleted(decisionCompleteKey(d), decisionLegacyKey(d))}
                onComplete={() => toggleComplete(decisionCompleteKey(d), decisionLegacyKey(d))}
                leading={<Pill size="sm">{d.status}</Pill>}
                title={d.decision}
                trailing={<Pill size="sm">{d.session}</Pill>}
                borderColor={t.borderSubtle}
              >
                <Stack gap={8}>
                  <Text>{d.implication}</Text>
                  <Text size="sm" color="secondary">Call evidence: {d.evidence}</Text>
                  {renderTagEditor(decisionCompleteKey(d), decisionLegacyKey(d), decisionTopicTag(d))}
                  {renderItemNote(`decision-${d.id}`)}
                </Stack>
              </ExpandableRow>
            ))}
          </div>
        </Stack>
      )}

      {/* Add Item Tab */}
      {activeTab === "add" && (
        <Stack gap={16}>
          <Card>
            <CardBody>
              <Stack gap={12}>
                <Stack gap={4}>
                  <Text weight="bold">Create Your Own Item</Text>
                  <Text size="sm" color="secondary">
                    User-created items are saved in this browser and merged into the main Open Questions, Action Items, and Decisions tabs.
                  </Text>
                </Stack>

                <Row gap={12} style={{ alignItems: "flex-end", flexWrap: "wrap" }}>
                  <Stack gap={4} style={filterFieldStyle}>
                    <Text size="xs" color="secondary" weight="medium">Item Type</Text>
                    <select style={selectInputStyle} value={newItemType} onChange={e => {
                      setNewItemType(e.target.value as "oq" | "ai" | "decision");
                      setCreateMessage("");
                    }}>
                      <option value="oq">Open Question</option>
                      <option value="ai">Action Item</option>
                      <option value="decision">Decision</option>
                    </select>
                  </Stack>

                  {newItemType === "oq" && (
                    <Stack gap={4} style={filterFieldStyle}>
                      <Text size="xs" color="secondary" weight="medium">Priority</Text>
                      <select style={selectInputStyle} value={draftPriority} onChange={e => setDraftPriority(e.target.value as Priority)}>
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                        <option value="Roadmap">Roadmap</option>
                      </select>
                    </Stack>
                  )}

                  {newItemType === "decision" && (
                    <Stack gap={4} style={filterFieldStyle}>
                      <Text size="xs" color="secondary" weight="medium">Status</Text>
                      <select style={selectInputStyle} value={draftDecisionStatus} onChange={e => setDraftDecisionStatus(e.target.value as "Aligned" | "Tentative" | "Open Follow-Up")}>
                        <option value="Aligned">Aligned</option>
                        <option value="Tentative">Tentative</option>
                        <option value="Open Follow-Up">Open Follow-Up</option>
                      </select>
                    </Stack>
                  )}
                </Row>

                <Stack gap={4} style={fullWidthFieldStyle}>
                  <Text size="xs" color="secondary" weight="medium">
                    {newItemType === "ai" ? "Task" : newItemType === "decision" ? "Decision" : "Question"}
                  </Text>
                  <input
                    style={searchInputStyle}
                    placeholder={newItemType === "ai" ? "What needs to be done?" : newItemType === "decision" ? "What was decided?" : "What is the open question?"}
                    value={draftTitle}
                    onChange={e => setDraftTitle(e.target.value)}
                  />
                </Stack>

                <Stack gap={4} style={fullWidthFieldStyle}>
                  <Text size="xs" color="secondary" weight="medium">
                    {newItemType === "decision" ? "Implication" : "Details"}
                  </Text>
                  <textarea
                    style={textAreaStyle}
                    placeholder={newItemType === "decision" ? "Why does this decision matter?" : "Add context, notes, or acceptance details."}
                    value={draftDescription}
                    onChange={e => setDraftDescription(e.target.value)}
                  />
                </Stack>

                <Row gap={12} style={{ alignItems: "flex-end", flexWrap: "wrap" }}>
                  <Stack gap={4} style={{ minWidth: 220, flex: 1 }}>
                    <Text size="xs" color="secondary" weight="medium">
                      {newItemType === "ai" ? "Owner" : newItemType === "decision" ? "Evidence / Source" : "Raised By"}
                    </Text>
                    <input
                      style={searchInputStyle}
                      placeholder={newItemType === "decision" ? "Where did this come from?" : "Person or team"}
                      value={draftOwner}
                      onChange={e => setDraftOwner(e.target.value)}
                    />
                  </Stack>
                  <Stack gap={4} style={filterFieldStyle}>
                    <Text size="xs" color="secondary" weight="medium">Theme</Text>
                    <input
                      style={selectInputStyle}
                      value={draftTheme}
                      onChange={e => setDraftTheme(e.target.value)}
                    />
                  </Stack>
                  <Stack gap={4} style={filterFieldStyle}>
                    <Text size="xs" color="secondary" weight="medium">Session</Text>
                    <input
                      style={selectInputStyle}
                      value={draftSession}
                      onChange={e => setDraftSession(e.target.value)}
                    />
                  </Stack>
                </Row>

                <Row gap={8} style={{ alignItems: "center" }}>
                  <Button variant="secondary" onClick={saveCustomItem}>Save Item</Button>
                  <Button variant="secondary" onClick={() => {
                    resetDraft();
                    setCreateMessage("");
                  }}>Clear</Button>
                  {createMessage && <Text size="sm" color="secondary">{createMessage}</Text>}
                </Row>
              </Stack>
            </CardBody>
          </Card>
        </Stack>
      )}

      {/* Open Questions Tab */}
      {activeTab === "oq" && (
        <Stack gap={20}>
          <Stack gap={12}>
            <Stack gap={4} style={fullWidthFieldStyle}>
              <Text size="xs" color="secondary" weight="medium">Search</Text>
              <input
                style={searchInputStyle}
                placeholder="Search topics, descriptions, owners..."
                value={oqSearch}
                onChange={e => setOqSearch(e.target.value)}
              />
            </Stack>

            <Row gap={12} style={{ alignItems: "flex-end", flexWrap: "wrap" }}>
              <Stack gap={4} style={filterFieldStyle}>
                <Text size="xs" color="secondary" weight="medium">Theme</Text>
                <select style={selectInputStyle} value={oqTheme} onChange={e => setOqTheme(e.target.value)}>
                  {themeOptions.map(th => <option key={th} value={th}>{th}</option>)}
                </select>
              </Stack>
              <Stack gap={4} style={filterFieldStyle}>
                <Text size="xs" color="secondary" weight="medium">Session</Text>
                <select style={selectInputStyle} value={oqSession} onChange={e => setOqSession(e.target.value)}>
                  {sessionOptions.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </Stack>
              <Stack gap={4} style={filterFieldStyle}>
                <Text size="xs" color="secondary" weight="medium">Priority</Text>
                <select style={selectInputStyle} value={oqPriority} onChange={e => setOqPriority(e.target.value)}>
                  {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </Stack>
            </Row>

            <Row gap={6} style={{ justifyContent: "flex-end", alignItems: "center" }}>
              <Text size="xs" color="secondary" style={{ marginRight: 4 }}>{filteredOQ.length} shown</Text>
              <Button size="sm" variant="secondary" onClick={expandAllOq}>Expand All</Button>
              <Button size="sm" variant="secondary" onClick={collapseAllOq}>Collapse All</Button>
            </Row>
          </Stack>

          <div>
            {filteredOQ.map(q => (
              <ExpandableRow
                key={q.id}
                isOpen={oqOpenIds.has(q.id)}
                onToggle={() => toggleOq(q.id)}
                flagged={flaggedIds.has(`oq-${q.id}`)}
                onFlag={() => toggleFlag(`oq-${q.id}`)}
                completed={isCompleted(oqCompleteKey(q), oqLegacyCompleteKey(q))}
                onComplete={() => toggleComplete(oqCompleteKey(q), oqLegacyCompleteKey(q))}
                leading={<Pill tone={priorityTone(q.priority)} size="sm">{q.priority}</Pill>}
                title={q.topic}
                trailing={
                  <Row gap={6}>
                    <Pill size="sm">{q.theme}</Pill>
                    <Pill size="sm">{q.session}</Pill>
                  </Row>
                }
                borderColor={t.borderSubtle}
              >
                <Stack gap={6}>
                  <Text>{q.description}</Text>
                  <Text size="sm" color="secondary">Raised by: {q.raisedBy}</Text>
                  {renderTagEditor(oqCompleteKey(q), oqLegacyCompleteKey(q), q.theme, q.priority)}
                  {renderItemNote(`oq-${q.id}`)}
                </Stack>
              </ExpandableRow>
            ))}
            {filteredOQ.length === 0 && (
              <Text color="secondary">No open questions match the selected filters.</Text>
            )}
          </div>
        </Stack>
      )}

      {/* Action Items Tab */}
      {activeTab === "ai" && (
        <Stack gap={20}>
          <Stack gap={12}>
            <Stack gap={4} style={fullWidthFieldStyle}>
              <Text size="xs" color="secondary" weight="medium">Search</Text>
              <input
                style={searchInputStyle}
                placeholder="Search owners, tasks, context..."
                value={aiSearch}
                onChange={e => setAiSearch(e.target.value)}
              />
            </Stack>

            <Row gap={12} style={{ alignItems: "flex-end", flexWrap: "wrap" }}>
              <Stack gap={4} style={filterFieldStyle}>
                <Text size="xs" color="secondary" weight="medium">Theme</Text>
                <select style={selectInputStyle} value={aiTheme} onChange={e => setAiTheme(e.target.value)}>
                  {themeOptions.map(th => <option key={th} value={th}>{th}</option>)}
                </select>
              </Stack>
              <Stack gap={4} style={filterFieldStyle}>
                <Text size="xs" color="secondary" weight="medium">Session</Text>
                <select style={selectInputStyle} value={aiSession} onChange={e => setAiSession(e.target.value)}>
                  {sessionOptions.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </Stack>
              <Stack gap={4} style={filterFieldStyle}>
                <Text size="xs" color="secondary" weight="medium">Owner</Text>
                <select style={selectInputStyle} value={aiOwner} onChange={e => setAiOwner(e.target.value)}>
                  {ownerOptions.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </Stack>
            </Row>

            <Row gap={6} style={{ justifyContent: "flex-end", alignItems: "center" }}>
              <Text size="xs" color="secondary" style={{ marginRight: 4 }}>{filteredAI.length} shown</Text>
              <Button size="sm" variant="secondary" onClick={expandAllAi}>Expand All</Button>
              <Button size="sm" variant="secondary" onClick={collapseAllAi}>Collapse All</Button>
            </Row>
          </Stack>

          <div>
            {filteredAI.map(a => (
              <ExpandableRow
                key={a.id}
                isOpen={aiOpenIds.has(a.id)}
                onToggle={() => toggleAi(a.id)}
                flagged={flaggedIds.has(`ai-${a.id}`)}
                onFlag={() => toggleFlag(`ai-${a.id}`)}
                completed={isCompleted(aiCompleteKey(a), aiLegacyCompleteKey(a))}
                onComplete={() => toggleComplete(aiCompleteKey(a), aiLegacyCompleteKey(a))}
                leading={
                  <span style={{ fontSize: 13, fontWeight: 600, color: ownerColor(a.owner), whiteSpace: "nowrap" }}>
                    {a.owner}
                  </span>
                }
                title={a.task}
                trailing={
                  <Row gap={6}>
                    <Pill size="sm">{a.theme}</Pill>
                    <Pill size="sm">{a.session}</Pill>
                  </Row>
                }
                borderColor={t.borderSubtle}
              >
                <Stack gap={4}>
                  <Text size="sm" color="secondary">Context: {a.context}</Text>
                  {renderTagEditor(aiCompleteKey(a), aiLegacyCompleteKey(a), a.theme)}
                  {renderItemNote(`ai-${a.id}`)}
                </Stack>
              </ExpandableRow>
            ))}
            {filteredAI.length === 0 && (
              <Text color="secondary">No action items match the selected filters.</Text>
            )}
          </div>
        </Stack>
      )}
      {/* Completed Tab */}
      {activeTab === "completed" && (() => {
        const completedOQ = allOpenQuestions.filter(q => isCompleted(oqCompleteKey(q), oqLegacyCompleteKey(q)));
        const completedAI = allActionItems.filter(a => isCompleted(aiCompleteKey(a), aiLegacyCompleteKey(a)));
        const completedDecisions = allDecisions.filter(d => isCompleted(decisionCompleteKey(d), decisionLegacyKey(d)));
        const total = completedOQ.length + completedAI.length + completedDecisions.length;

        if (total === 0) {
          return (
            <Stack gap={12} style={{ paddingTop: 16 }}>
              <Text color="secondary">
                No items marked complete yet. Click the <span style={{ color: "#22c55e", fontWeight: 700 }}>○</span> icon on any Open Question or Action Item to mark it done and move it here.
              </Text>
            </Stack>
          );
        }

        return (
          <Stack gap={24}>
            <Row gap={8} style={{ alignItems: "center" }}>
              <Text size="sm" color="secondary">{total} completed item{total !== 1 ? "s" : ""}</Text>
              <span style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
                <Button size="sm" variant="secondary" onClick={() => setCompletedOpenIds(new Set([
                  ...completedOQ.map(q => oqCompleteKey(q)),
                  ...completedAI.map(a => aiCompleteKey(a)),
                  ...completedDecisions.map(d => decisionCompleteKey(d)),
                ]))}>Expand All</Button>
                <Button size="sm" variant="secondary" onClick={() => setCompletedOpenIds(new Set())}>Collapse All</Button>
                <Button size="sm" variant="secondary" onClick={() => setCompletedIds(new Set())}>Clear All</Button>
              </span>
            </Row>

            {completedOQ.length > 0 && (
              <Stack gap={8}>
                <Text size="sm" weight="bold" color="secondary" style={{ textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Open Questions ({completedOQ.length})
                </Text>
                <div>
                  {completedOQ.map(q => (
                    <ExpandableRow
                      key={oqCompleteKey(q)}
                      isOpen={completedOpenIds.has(oqCompleteKey(q))}
                      onToggle={() => toggleCompletedRow(oqCompleteKey(q))}
                      flagged={flaggedIds.has(`oq-${q.id}`)}
                      onFlag={() => toggleFlag(`oq-${q.id}`)}
                      completed={true}
                      onComplete={() => toggleComplete(oqCompleteKey(q), oqLegacyCompleteKey(q))}
                      leading={<Pill tone={priorityTone(q.priority)} size="sm">{q.priority}</Pill>}
                      title={q.topic}
                      trailing={
                        <Row gap={6}>
                          <Pill size="sm">{q.theme}</Pill>
                          <Pill size="sm">{q.session}</Pill>
                        </Row>
                      }
                      borderColor={t.borderSubtle}
                    >
                      <Stack gap={6}>
                        <Text>{q.description}</Text>
                        <Text size="sm" color="secondary">Raised by: {q.raisedBy}</Text>
                        {renderTagEditor(oqCompleteKey(q), oqLegacyCompleteKey(q), q.theme, q.priority)}
                        {renderItemNote(`oq-${q.id}`)}
                      </Stack>
                    </ExpandableRow>
                  ))}
                </div>
              </Stack>
            )}

            {completedAI.length > 0 && (
              <Stack gap={8}>
                <Text size="sm" weight="bold" color="secondary" style={{ textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Action Items ({completedAI.length})
                </Text>
                <div>
                  {completedAI.map(a => (
                    <ExpandableRow
                      key={aiCompleteKey(a)}
                      isOpen={completedOpenIds.has(aiCompleteKey(a))}
                      onToggle={() => toggleCompletedRow(aiCompleteKey(a))}
                      flagged={flaggedIds.has(`ai-${a.id}`)}
                      onFlag={() => toggleFlag(`ai-${a.id}`)}
                      completed={true}
                      onComplete={() => toggleComplete(aiCompleteKey(a), aiLegacyCompleteKey(a))}
                      leading={
                        <span style={{ fontSize: 13, fontWeight: 600, color: ownerColor(a.owner), whiteSpace: "nowrap" }}>
                          {a.owner}
                        </span>
                      }
                      title={a.task}
                      trailing={
                        <Row gap={6}>
                          <Pill size="sm">{a.theme}</Pill>
                          <Pill size="sm">{a.session}</Pill>
                        </Row>
                      }
                      borderColor={t.borderSubtle}
                    >
                      <Stack gap={4}>
                        <Text size="sm" color="secondary">Context: {a.context}</Text>
                        {renderTagEditor(aiCompleteKey(a), aiLegacyCompleteKey(a), a.theme)}
                        {renderItemNote(`ai-${a.id}`)}
                      </Stack>
                    </ExpandableRow>
                  ))}
                </div>
              </Stack>
            )}

            {completedDecisions.length > 0 && (
              <Stack gap={8}>
                <Text size="sm" weight="bold" color="secondary" style={{ textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Decisions ({completedDecisions.length})
                </Text>
                <div>
                  {completedDecisions.map(d => (
                    <ExpandableRow
                      key={decisionCompleteKey(d)}
                      isOpen={completedOpenIds.has(decisionCompleteKey(d))}
                      onToggle={() => toggleCompletedRow(decisionCompleteKey(d))}
                      flagged={isFlagged(decisionCompleteKey(d), decisionLegacyKey(d))}
                      onFlag={() => toggleFlag(decisionCompleteKey(d), decisionLegacyKey(d))}
                      completed={true}
                      onComplete={() => toggleComplete(decisionCompleteKey(d), decisionLegacyKey(d))}
                      leading={<Pill size="sm">{d.status}</Pill>}
                      title={d.decision}
                      trailing={<Pill size="sm">{d.session}</Pill>}
                      borderColor={t.borderSubtle}
                    >
                      <Stack gap={6}>
                        <Text>{d.implication}</Text>
                        <Text size="sm" color="secondary">Call evidence: {d.evidence}</Text>
                        {renderTagEditor(decisionCompleteKey(d), decisionLegacyKey(d), decisionTopicTag(d))}
                        {renderItemNote(`decision-${d.id}`)}
                      </Stack>
                    </ExpandableRow>
                  ))}
                </div>
              </Stack>
            )}
          </Stack>
        );
      })()}

      {/* Flagged Tab */}
      {activeTab === "flagged" && (() => {
        const flaggedOQ = allOpenQuestions.filter(q => flaggedIds.has(`oq-${q.id}`));
        const flaggedAI = allActionItems.filter(a => flaggedIds.has(`ai-${a.id}`));
        const flaggedDecisions = allDecisions.filter(d => isFlagged(decisionCompleteKey(d), decisionLegacyKey(d)));
        const total = flaggedOQ.length + flaggedAI.length + flaggedDecisions.length;

        if (total === 0) {
          return (
            <Stack gap={12} style={{ paddingTop: 16 }}>
              <Text color="secondary">
                No items flagged yet. Click the <span style={{ color: "#f59e0b" }}>⚐</span> icon on any Open Question or Action Item to add it here.
              </Text>
            </Stack>
          );
        }

        return (
          <Stack gap={24}>
            <Row gap={8} style={{ alignItems: "center" }}>
              <Text size="sm" color="secondary">{total} flagged item{total !== 1 ? "s" : ""}</Text>
              <span style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
                <Button size="sm" variant="secondary" onClick={() => setFlaggedOpenIds(new Set([
                  ...flaggedOQ.map(q => `oq-${q.id}`),
                  ...flaggedAI.map(a => `ai-${a.id}`),
                  ...flaggedDecisions.map(d => decisionCompleteKey(d)),
                ]))}>Expand All</Button>
                <Button size="sm" variant="secondary" onClick={() => setFlaggedOpenIds(new Set())}>Collapse All</Button>
                <Button size="sm" variant="secondary" onClick={() => setFlaggedIds(new Set())}>Clear All Flags</Button>
              </span>
            </Row>

            {flaggedOQ.length > 0 && (
              <Stack gap={8}>
                <Text size="sm" weight="bold" color="secondary" style={{ textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Open Questions ({flaggedOQ.length})
                </Text>
                <div>
                  {flaggedOQ.map(q => (
                    <ExpandableRow
                      key={`oq-${q.id}`}
                      isOpen={flaggedOpenIds.has(`oq-${q.id}`)}
                      onToggle={() => toggleFlaggedRow(`oq-${q.id}`)}
                      flagged={true}
                      onFlag={() => toggleFlag(`oq-${q.id}`)}
                      completed={isCompleted(oqCompleteKey(q), oqLegacyCompleteKey(q))}
                      onComplete={() => toggleComplete(oqCompleteKey(q), oqLegacyCompleteKey(q))}
                      leading={<Pill tone={priorityTone(q.priority)} size="sm">{q.priority}</Pill>}
                      title={q.topic}
                      trailing={
                        <Row gap={6}>
                          <Pill size="sm">{q.theme}</Pill>
                          <Pill size="sm">{q.session}</Pill>
                        </Row>
                      }
                      borderColor={t.borderSubtle}
                    >
                      <Stack gap={6}>
                        <Text>{q.description}</Text>
                        <Text size="sm" color="secondary">Raised by: {q.raisedBy}</Text>
                        {renderTagEditor(oqCompleteKey(q), oqLegacyCompleteKey(q), q.theme, q.priority)}
                        {renderItemNote(`oq-${q.id}`)}
                      </Stack>
                    </ExpandableRow>
                  ))}
                </div>
              </Stack>
            )}

            {flaggedAI.length > 0 && (
              <Stack gap={8}>
                <Text size="sm" weight="bold" color="secondary" style={{ textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Action Items ({flaggedAI.length})
                </Text>
                <div>
                  {flaggedAI.map(a => (
                    <ExpandableRow
                      key={`ai-${a.id}`}
                      isOpen={flaggedOpenIds.has(`ai-${a.id}`)}
                      onToggle={() => toggleFlaggedRow(`ai-${a.id}`)}
                      flagged={true}
                      onFlag={() => toggleFlag(`ai-${a.id}`)}
                      completed={isCompleted(aiCompleteKey(a), aiLegacyCompleteKey(a))}
                      onComplete={() => toggleComplete(aiCompleteKey(a), aiLegacyCompleteKey(a))}
                      leading={
                        <span style={{ fontSize: 13, fontWeight: 600, color: ownerColor(a.owner), whiteSpace: "nowrap" }}>
                          {a.owner}
                        </span>
                      }
                      title={a.task}
                      trailing={
                        <Row gap={6}>
                          <Pill size="sm">{a.theme}</Pill>
                          <Pill size="sm">{a.session}</Pill>
                        </Row>
                      }
                      borderColor={t.borderSubtle}
                    >
                      <Stack gap={4}>
                        <Text size="sm" color="secondary">Context: {a.context}</Text>
                        {renderTagEditor(aiCompleteKey(a), aiLegacyCompleteKey(a), a.theme)}
                        {renderItemNote(`ai-${a.id}`)}
                      </Stack>
                    </ExpandableRow>
                  ))}
                </div>
              </Stack>
            )}

            {flaggedDecisions.length > 0 && (
              <Stack gap={8}>
                <Text size="sm" weight="bold" color="secondary" style={{ textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Decisions ({flaggedDecisions.length})
                </Text>
                <div>
                  {flaggedDecisions.map(d => (
                    <ExpandableRow
                      key={decisionCompleteKey(d)}
                      isOpen={flaggedOpenIds.has(decisionCompleteKey(d))}
                      onToggle={() => toggleFlaggedRow(decisionCompleteKey(d))}
                      flagged={true}
                      onFlag={() => toggleFlag(decisionCompleteKey(d), decisionLegacyKey(d))}
                      completed={isCompleted(decisionCompleteKey(d), decisionLegacyKey(d))}
                      onComplete={() => toggleComplete(decisionCompleteKey(d), decisionLegacyKey(d))}
                      leading={<Pill size="sm">{d.status}</Pill>}
                      title={d.decision}
                      trailing={<Pill size="sm">{d.session}</Pill>}
                      borderColor={t.borderSubtle}
                    >
                      <Stack gap={6}>
                        <Text>{d.implication}</Text>
                        <Text size="sm" color="secondary">Call evidence: {d.evidence}</Text>
                        {renderTagEditor(decisionCompleteKey(d), decisionLegacyKey(d), decisionTopicTag(d))}
                        {renderItemNote(`decision-${d.id}`)}
                      </Stack>
                    </ExpandableRow>
                  ))}
                </div>
              </Stack>
            )}
          </Stack>
        );
      })()}
    </Stack>
  );
}
