import Link from "next/link";
import { homeChecklists, behaviorCauses } from "@/lib/home-life";

export const metadata = {
  title: "Life at Home — Home Care, Behavior & Memory Changes",
  description:
    "Brain tumor home care checklists and a by-cause guide to behavior and memory changes: steroids, fatigue, location, and what actually helps.",
};

export default function LifeAtHomePage() {
  return (
    <div>
      <h1>Life at home</h1>
      <p className="lede">
        Hospitals hand a family discharge papers; nobody hands
        them the next six weeks. What does the first week look like, how do
        we run the medicines, why is he suddenly a different person on
        steroids? This page collects the practical answers — checklists for
        the home, and a by-cause guide to the behavior and memory changes
        families ask about most.
      </p>
      <p className="notice">
        General information only. Your care team&apos;s discharge
        instructions for your person override anything here — where they
        differ, they are right and this page is background. When in doubt,
        call the team.
      </p>

      <h2 id="home-care">Home care checklists</h2>
      <p className="small">
        Written to be printed or screenshotted for the fridge. Checkboxes
        are yours to use on paper or screen — nothing is saved or sent.
      </p>
      {homeChecklists.map((c) => (
        <div className="card" key={c.id} id={c.id}>
          <h3>{c.title}</h3>
          <p>{c.intro}</p>
          <div className="checklist">
            {c.items.map((item) => (
              <label key={item}>
                <input type="checkbox" />
                {item}
              </label>
            ))}
          </div>
        </div>
      ))}
      <p className="small">
        The call-now list lives on{" "}
        <Link href="/red-flags">Red Flags</Link> — read it once before you
        need it.
      </p>

      <h2 id="behavior">Behavior &amp; memory changes — by cause</h2>
      <p>
        First, the sentence this whole section exists to say:{" "}
        <strong>
          personality and memory changes in brain tumors are symptoms of a
          disease and its treatment — not the person choosing to be
          difficult, lazy, or distant.
        </strong>{" "}
        The husband who cannot start anything after a frontal tumor, the
        wife who is furious and sleepless on steroids — the family that can
        name the cause can stay on the same side of it. Below, the causes,
        what each one looks like, and what helps.
      </p>

      {behaviorCauses.map((c) => (
        <div className="card" key={c.id}>
          <h3>{c.title}</h3>
          <p>{c.intro}</p>
          <h3 style={{ fontSize: "1rem" }}>What it can look like</h3>
          <ul>
            {c.looks.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
          <h3 style={{ fontSize: "1rem" }}>What helps</h3>
          <ul>
            {c.helps.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
      ))}

      <h2 id="palliative">Palliative care — it is not hospice</h2>
      <div className="card">
        <p>
          Many families hear "palliative care" and flinch, because it
          sounds like giving up. It is not, and the confusion costs people
          real relief. <strong>Palliative care is a symptom-and-support
          specialty that runs alongside treatment, from diagnosis
          on</strong> — a team (doctors, nurses, social workers) whose
          whole job is how the person <em>feels</em>: pain, nausea,
          headaches, sleep, appetite, mood, and the exhaustion of the
          family itself. Hospice is one specific form of it, for the end
          of life. Palliative care is the whole field, and most of it has
          nothing to do with the end of anything.
        </p>
        <p>
          <strong>What it can take off your plate:</strong>
        </p>
        <ul>
          <li>
            Symptoms the oncology visit has no time for — the pain that is
            "managed" but still ruins sleep, the nausea between cycles.
          </li>
          <li>
            A second set of eyes on the medicine list, including steroid
            side effects and sleep.
          </li>
          <li>
            Help thinking through hard decisions, with time to actually
            talk — and support for the caregiver, who is also their
            patient in every way that matters.
          </li>
        </ul>
        <p>
          <strong>How to get it:</strong> ask the oncologist, in these
          words — "Can we have a palliative care referral? We want help
          with symptoms alongside treatment." Most cancer centers have a
          team; it is a normal consult, usually covered like any other
          specialist visit, and asking changes nothing about the treatment
          plan. The teams themselves will tell you: they wish families
          asked a year earlier than they do.
        </p>
        <p className="small">
          Sources: National Cancer Institute, "Palliative Care in Cancer";
          American Cancer Society, "Palliative Care." This site takes no
          position on end-of-life care — that conversation belongs to each
          family and their team.
        </p>
      </div>

      <div className="card">
        <h3>When a change is a red flag, not a phase</h3>
        <p>
          Behavior and memory changes that are <em>sudden</em>,{" "}
          <em>rapidly worsening</em>, or paired with new weakness, speech
          change, vomiting, a seizure, or hard-to-wake sleepiness are not
          “wait for the next visit” items — they can mean swelling, bleeding,
          infection, or seizure activity. See{" "}
          <Link href="/red-flags">Red Flags — when to call now</Link>, and
          when in doubt, make the call.
        </p>
        <p className="small">
          Slower changes still matter: keep a dated note of what changed and
          when, and bring it to the next appointment —{" "}
          <Link href="/my-page">My Page&apos;s question builder</Link> is a
          good place to keep it. Where the change comes from, mapped:{" "}
          <Link href="/anatomy">Brain Anatomy</Link>. Families living the
          same changes: <Link href="/community">Community</Link>.
        </p>
      </div>
    </div>
  );
}
