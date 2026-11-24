# CancerTracker — Pathway Atlas spec (2026-11-23)

Krish's direction, Mon Nov 23, 2026 evening: not one pathway — a one-stop,
visually pleasing research atlas for ALL brain tumors. You start from a type,
a grade, or a plain question; you click through branches (decision points like
"Is biopsy done?"), into treatments, into the phases of a treatment, and along
segues (the complication or discovery that moves you to a different branch).
Every node is plain language, ends with questions to ask, and links its terms
to the glossary. Curated content, not generated.

## Navigation model

- Node kinds: QUESTION (a decision point), BRANCH (a set of options),
  DEEP-DIVE (a treatment or procedure, with phases), SEGUE (what can branch
  from here — a complication, a finding, a next step), INFO (a plain explainer).
- The user always sees: where they are (breadcrumb), what branches from here
  (chips/cards), and can step back. Mobile-first — families research on phones,
  in waiting rooms.
- Three doors in: by QUESTION ("Can a brain tumor be benign?"), by TYPE
  (the four curated types), by GRADE (1–4 travel paths).

## Top-level content

### Door 1 — Start from a question
- Can a brain tumor be benign? → Yes — many are (most meningiomas, pituitary
  adenomas, grade 1 gliomas). But "benign" in the brain is different: the skull
  has no spare room, so even a slow, non-spreading tumor matters by where it
  sits and what it presses on. Branches: by type, by grade.
- What does grade mean? → Grades 1–4: how fast the cells grow and spread into
  nearby tissue. Grade is not stage. Branches: the four grade travel paths.
- We just got the diagnosis. What happens next? → the diagnosis path below.

### Door 2 — By type
The four curated types (glioblastoma; glioma — astrocytoma/oligodendroglioma;
meningioma; brain metastases), each opening its one-page brief, with its
pathway branches below it.

### Door 3 — By grade (travel paths)
- Grade 1: slow-growing, often well-contained. Surgery may be the whole
  treatment when it can all come out; some are watched with scans instead.
  The path is usually: find it → remove or watch → periodic MRI surveillance.
- Grade 2: grows into nearby tissue (infiltrative). Surgery first where safe,
  then a real decision: watch, or radiation/chemo now. Tends to come back over
  years and can climb a grade — surveillance is for life.
- Grade 3: faster. Surgery, then radiation and chemotherapy as the standard
  sequence; trials worth asking about early.
- Grade 4 (glioblastoma): the full sequence — maximal safe surgery, radiation
  with daily temozolomide, temozolomide after, TTFields, trials at any point.

### The diagnosis path (shared spine)
Symptoms or an incidental scan → MRI with contrast → the team forms a likely
type from imaging → QUESTION: Is biopsy done?
- Not yet → what a biopsy is, why imaging alone is not enough (type, grade,
  and markers like IDH and MGMT decide the plan), how it is done (often as
  part of surgery), what the wait for pathology feels like.
- Done → type + grade + markers known → branch to the type's page and its
  treatment branches.

## Treatment deep-dives (each: what it is, when it is considered, phases,
## recovery, risks, segues)

### Surgery (craniotomy) — phases and segues exist in the curated guides;
### the atlas adds the branch logic: location/size/eloquence decide how much
### can come out; awake mapping when near speech/movement; segues →
### residual tumor (infiltration), post-op edema, seizures, rehab.

### LITT (laser interstitial thermal therapy) — the fully worked example
- What it is: a thin laser fiber passed through a small hole in the skull;
  under live MRI temperature guidance it heats and destroys (ablates) tumor
  tissue from the inside. No large opening.
- When it is considered: tumors deep or hard to reach with open surgery;
  tumors infiltrating tissue that cannot be cut out; butterfly gliomas
  (growing across the corpus callosum into both hemispheres); recurrence
  after prior treatment; patients for whom open surgery is too risky.
- One laser or several: the number of placements (trajectories) follows the
  tumor's size and shape — a small, round tumor may need one; a larger or
  irregular one may need two or three to cover it. The team plans this from
  imaging.
- Phases: planning scans and trajectory mapping → the procedure under general
  anesthesia, with MRI thermometry watched live → a night or two in hospital
  (often ICU or step-down first) → steroids for swelling, tapered → recovery
  at home over days to weeks; follow-up MRI to see what was ablated.
- Recovery: typically shorter than open surgery — no large incision — but
  fatigue is common, and seizure precautions and medicines continue.
- Risks (plainly): seizures; swelling (edema) around the ablated tissue that
  peaks in the days after; bleeding; the ablation missing part of the tumor;
  heat affecting a nearby working area of brain.
- SEGUES from LITT:
  - Post-ablation edema / fluid buildup → steroids first → if dead (necrotic)
    tissue plus fluid raises pressure, a further surgery to remove the dead
    tissue and drain fluid can follow.
  - Seizure → anti-seizure medicine (e.g. Keppra) started or adjusted; EEG
    monitoring; driving restrictions.
  - Residual or recurrent tumor → radiation, chemotherapy, a clinical trial,
    or repeat ablation — the branch loops back to the type's main path.

### The ward vocabulary (INFO nodes, most already in the glossary — link, and
### show in-path): edema (swelling); neuro checks (what the nurses are testing
### and why so often); the drain (EVD) — what it drains, why it is sometimes
### clamped, why clamping can raise pressure; seizures and EEG; steroids and
### the taper; Keppra and anti-seizure medicines.

## New glossary terms to add
- Butterfly glioma — a glioma that grows across the corpus callosum into both
  hemispheres, named for the shape on a scan; its spread is why open surgery
  is usually not the main tool.
- Infiltration — tumor cells mixing into healthy brain tissue beyond the
  visible edge; why "getting it all" is often impossible for gliomas.
- Trajectory (LITT) — the planned path of one laser placement; bigger or
  irregular tumors can need more than one.
- Ablation — destroying tissue with heat (in LITT) rather than removing it.
- Neuro check — a short, repeated bedside exam (alertness, pupils, strength,
  speech) that catches swelling or bleeding early.

## Build notes
- Data-driven: nodes/branches defined as content data so new pathways slot in
  without redesign.
- Depth honesty: the glioma → infiltration/butterfly → LITT chain is the fully
  worked vertical; other treatment deep-dives (radiation, temozolomide,
  TTFields, steroids) start as solid summary nodes with phases, and deepen
  over the window.
- Standing disclaimer on every node. Information only, not medical advice;
  pathways describe what commonly happens and what teams commonly discuss —
  never a prediction for a specific person.
