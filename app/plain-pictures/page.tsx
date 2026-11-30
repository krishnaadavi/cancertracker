"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ShareButton } from "@/components/ShareButton";

const MAX_BYTES = 5 * 1024 * 1024;
const ACCEPTED = ["image/jpeg", "image/png", "image/webp"];

// Shown under "What this cannot tell" even when Ember's own uncertainty
// section is present — a single slice has fixed limits, stated plainly.
const CANNOT_TELL_STANDING =
  "A single slice cannot show the rest of the brain, cannot name what anything is, and cannot say how anything will change. Shift, brightness, and size are especially hard to judge from one image — the radiologist reads the whole scan, in sequence, and their wording governs.";

interface Sections {
  modality: string;
  structures: string;
  unusual: string;
  uncertainty: string;
}

type Result =
  | { source: "ember"; sections: Sections | null; raw: string }
  | { source: "none"; emberConfigured: boolean }
  | { source: "error" };

/** Shrink a chosen image to at most ~1024px on the long edge, as JPEG. */
function downscale(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const longEdge = Math.max(img.naturalWidth, img.naturalHeight);
      if (longEdge <= 1024 && file.size < 800 * 1024) {
        // Small enough already — send the original bytes untouched.
        const r = new FileReader();
        r.onload = () => resolve(String(r.result));
        r.onerror = reject;
        r.readAsDataURL(file);
        return;
      }
      const scale = longEdge > 1024 ? 1024 / longEdge : 1;
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.naturalWidth * scale);
      canvas.height = Math.round(img.naturalHeight * scale);
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("canvas"));
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("image"));
    };
    img.src = url;
  });
}

function readAsDataUri(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}

function SectionBody({ text }: { text: string }) {
  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  const bullets = lines.filter((l) => l.startsWith("- ") || l.startsWith("• "));
  if (lines.length > 1 && bullets.length >= Math.ceil(lines.length / 2)) {
    return (
      <ul>
        {lines.map((l, i) => (
          <li key={i}>{l.replace(/^[-•]\s*/, "")}</li>
        ))}
      </ul>
    );
  }
  return <p style={{ whiteSpace: "pre-wrap" }}>{text}</p>;
}

export default function PlainPictures() {
  const [preview, setPreview] = useState<string | null>(null);
  const [payload, setPayload] = useState<string | null>(null);
  const [isSample, setIsSample] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    setFileError(null);
    setResult(null);
    if (!file) return;
    if (!ACCEPTED.includes(file.type)) {
      setFileError(
        "That file is not a JPEG, PNG, or WebP picture. A screenshot of the slice, saved as one of those, works."
      );
      return;
    }
    if (file.size > MAX_BYTES) {
      setFileError(
        "That picture is over 5 MB. Try a screenshot of the single slice instead of the full scan file — screenshots are smaller and work just as well."
      );
      return;
    }
    try {
      const dataUri = await downscale(file).catch(() => readAsDataUri(file));
      setPayload(dataUri);
      setPreview(dataUri);
      setIsSample(false);
    } catch {
      setFileError(
        "That picture could not be opened on this device. Try a screenshot of the slice instead."
      );
    }
  }

  function useSample() {
    setFileError(null);
    setResult(null);
    setPayload(null);
    setPreview("/teaching-normal-axial-t2.jpg");
    setIsSample(true);
    if (inputRef.current) inputRef.current.value = "";
  }

  async function explain(e: React.FormEvent) {
    e.preventDefault();
    if (!isSample && !payload) return;
    setBusy(true);
    setResult(null);
    try {
      const res = await fetch("/api/plain-pictures", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          isSample ? { sample: true } : { image: payload }
        ),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setResult({ source: "error" });
        setFileError(
          data?.error ??
            "Something went wrong with that picture. Try again in a moment."
        );
      } else {
        setResult(data as Result);
      }
    } catch {
      setResult({ source: "error" });
    }
    setBusy(false);
  }

  const sections =
    result?.source === "ember" ? result.sections : null;

  return (
    <div>
      <h1>Plain Pictures</h1>
      <p className="lede">
        Problem: the hospital hands you the scan pictures themselves — a
        disc, a portal full of images — and nobody explains what you are
        even looking at. Value: upload one slice and get a plain
        orientation — what kind of picture it is, which parts of the brain
        are visible in it, where an unusual area sits, and what a single
        slice cannot tell you.
      </p>
      <p>
        <ShareButton title="Plain Pictures — Brain Cancer Navigator" />
      </p>

      <p className="notice">
        <strong>Orientation, not a reading.</strong> This page explains the
        picture — it does not diagnose, it does not name what anything is,
        and it is not a substitute for the scan report.{" "}
        <strong>Your radiologist&apos;s report governs.</strong> If anything
        here ever seems to differ from the report, the report is right and
        this page is the approximation.
      </p>
      <p className="notice">
        <strong>Your picture, and privacy:</strong> the image is sent to
        Muse Ember (Meta&apos;s model) to generate the explanation.
        Brain Cancer Navigator does not store the image — not in a database, not on
        a server — and only the explanation&apos;s word counts (tokens and
        cost) are logged. Before you upload,{" "}
        <strong>
          crop out any name, date of birth, or record number visible on the
          image
        </strong>{" "}
        — screenshots from patient portals often show them at the edges.
      </p>

      <form onSubmit={explain} className="card">
        <label htmlFor="pp-input">One scan slice (JPEG, PNG, or WebP, up to 5 MB)</label>
        <input
          id="pp-input"
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={onFile}
        />
        <p className="small">
          A screenshot of a single slice from the patient portal is ideal.
          A photo of the screen works too. One picture at a time — this
          explains a single slice, not a whole scan.
        </p>
        <p>
          <button
            className="btn secondary"
            type="button"
            onClick={useSample}
          >
            Try a teaching example first
          </button>{" "}
          <span className="small">
            A normal brain MRI slice, so you can see what an orientation
            looks like before using your own picture.
          </span>
        </p>
        {preview && (
          <p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={preview}
              alt="The scan slice you chose"
              style={{
                maxWidth: "min(420px, 100%)",
                borderRadius: "10px",
                border: "1px solid var(--line)",
              }}
            />
          </p>
        )}
        {isSample && (
          <p className="small">
            Teaching example: a normal axial T2 MRI of the brain, by
            Novaksean, via{" "}
            <a
              href="https://commons.wikimedia.org/wiki/File:Normal_axial_T2-weighted_MR_image_of_the_brain.jpg"
              target="_blank"
              rel="noreferrer"
            >
              Wikimedia Commons
            </a>{" "}
            (Creative Commons license). It is a healthy brain, used so the
            example stays an example.
          </p>
        )}
        {fileError && (
          <p className="notice error" role="alert">
            {fileError}
          </p>
        )}
        <button
          className="btn"
          type="submit"
          disabled={busy || (!isSample && !payload)}
        >
          {busy
            ? "Explaining the picture… this takes about 10–15 seconds"
            : "Explain this slice"}
        </button>
      </form>

      {result?.source === "ember" && (
        <div>
          {sections ? (
            <div className="card">
              <span className="label-ember">Explained by Muse Ember</span>
              <h3 style={{ marginTop: "0.7rem" }}>What you&apos;re looking at</h3>
              <SectionBody text={sections.modality} />
              <h3>Structures visible</h3>
              <SectionBody text={sections.structures} />
              <h3>Anything that stands out</h3>
              <SectionBody text={sections.unusual} />
              <p className="small">
                A note on this part: on a single slice — especially one
                with a large unusual area — whether the midline looks
                pushed and which area looks brighter are the hardest
                things to judge, and a first impression here can overstate
                them. Treat any such wording as &ldquo;appears,&rdquo; and
                let the report&apos;s wording govern.
              </p>
              <h3>What this cannot tell</h3>
              {sections.uncertainty && (
                <SectionBody text={sections.uncertainty} />
              )}
              <p>{CANNOT_TELL_STANDING}</p>
            </div>
          ) : (
            <div className="card">
              <span className="label-ember">Explained by Muse Ember</span>
              <div className="output-box" style={{ marginTop: "0.7rem" }}>
                {result.raw}
              </div>
              <h3>What this cannot tell</h3>
              <p>{CANNOT_TELL_STANDING}</p>
            </div>
          )}
          <p className="notice">
            One slice, one moment: shift, brightness, and size are hard to
            judge from a single image — the full scan and the
            radiologist&apos;s report govern. And to say it once more:
            this was orientation, not a reading.
          </p>
          <p className="small">
            This explanation was written by Muse Ember, not the curated
            library. Pair it with the words in the report:{" "}
            <Link href="/plain-words">Plain Words</Link> explains those,
            and <Link href="/anatomy">Brain Anatomy</Link> shows the same
            structures on a labeled diagram.
          </p>
        </div>
      )}
      {result?.source === "none" && (
        <p className="notice">
          {result.emberConfigured
            ? "Ember did not answer just now — give it a moment and try again. Nothing about your picture was stored."
            : "Ember is not configured on this site yet, so the picture explainer is not live. The labeled diagram on Brain Anatomy covers the same structures in the meantime."}{" "}
          <Link href="/anatomy">Open Brain Anatomy</Link>.
        </p>
      )}
      {result?.source === "error" && !fileError && (
        <p className="notice error">
          Something went wrong explaining that picture. Try again in a
          moment.
        </p>
      )}

      <p className="small">
        The map behind this page: <Link href="/anatomy">Brain Anatomy</Link>{" "}
        · the words in the report: <Link href="/plain-words">Plain Words</Link>{" "}
        · every word, listed: <Link href="/glossary">Glossary</Link>.
      </p>
    </div>
  );
}
