export default function PrivacyPage() {
  return (
    <>
      <h1>Privacy, in plain words</h1>
      <p className="lede">
        This site was built to be used at 2 a.m. by a worried family, so it
        collects as little as it possibly can. Here is everything it keeps,
        in one page.
      </p>

      <h2>Browsing needs nothing</h2>
      <p>
        You can read every page, search the glossary, look at trials, and use
        the Atlas without an account. We do not run ads, sell data, or use
        third-party advertising trackers. We do count visits with Vercel
        Analytics — page views and rough location at the country level, with
        no cookies and nothing that identifies you — because knowing whether
        anyone is being helped is how this site gets better.
      </p>

      <h2>What stays in your browser</h2>
      <p>
        The Journey, the Tracker (seizures, medicines, symptoms), Start Here
        checklists, your saved pages, and your My Page answers are stored in
        your own browser, on your device. On their own, they never leave it.
      </p>

      <h2>If you choose to sign in</h2>
      <p>
        Sign-in is optional and exists for one reason: so that same journey
        and tracker are there on your other devices too. When you sign in
        with Google, Google tells us your name, email address, and profile
        picture — we never see your Google password. We then save a copy of
        the items listed above under your email address, and keep it updated
        while you are signed in. Signing out stops the saving; what is
        already in your browser stays in your browser.
      </p>

      <h2>If you send us something</h2>
      <p>
        The Connect form and Community submissions store what you type so a
        person can read it and, for Connect requests, so the right person can
        be introduced. Community stories are never published without a human
        review.
      </p>

      <h2>Ask and Plain Pictures</h2>
      <p>
        Ask answers only from this site&apos;s own pages. A question with no
        matching page never reaches the AI model at all. Plain Pictures sends
        the image you choose to the Muse Ember model for orientation only;
        the image itself is not stored — only the call&apos;s token count and
        cost are logged, so the site&apos;s AI use stays auditable; the
        running record is published on the AI Report Card page.
      </p>

      <h2>Your scan library (Scan Changes)</h2>
      <p>
        Reports you save to the Scan Changes library stay in your browser
        only — they are <strong>not</strong> part of the sign-in copy above,
        even if you sign in, because report text is more private than a
        checklist. When you compare two reports, the two texts are sent to
        the Muse Ember model once to sort the differences; as with Plain
        Pictures, only the call&apos;s token count and cost are logged.
        Removing a report from the library deletes it from your browser.
      </p>

      <h2>Deleting your saved copy</h2>
      <p>
        To have the copy saved under your email deleted, send a note through
        the Connect page saying so, from the email address you signed in
        with. We delete the row — there is nothing else to delete, because
        there is nothing else stored about you.
      </p>

      <p className="note">Last updated November 30, 2026.</p>
    </>
  );
}
