import Link from "next/link";
import { ShareButton } from "@/components/ShareButton";
import PlainWordsTool from "@/components/PlainWordsTool";

export default function PlainWordsPage() {
  return (
    <article>
      <h1>Plain Words</h1>
      <p className="lede">
        Paste a word — or a line from a report — and get it back in plain
        language. The curated library answers first; Muse Ember, our AI
        model, covers what the library does not reach, and says so.
      </p>
      <p>
        <ShareButton title="Plain Words — Brain Cancer Navigator" />
      </p>
      <p className="small">
        Looking at the scan picture itself, not the words?{" "}
        <Link href="/plain-pictures">Plain Pictures</Link> orients you on a
        single slice — what you are looking at, and what it cannot tell.
      </p>
      <PlainWordsTool />
    </article>
  );
}
