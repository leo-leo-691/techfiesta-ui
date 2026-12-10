import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { TLink } from "../lib/app.jsx";
import { useFest } from "../data/fest.js";

/* Terms and privacy notice, linked from the sign-up consent box (/privacy#terms, /privacy#privacy).
   DRAFT written by Team B from what the system does today; NMIMS (privacy or legal) must approve it before real sign-ups.
   Every statement here is something the site or backend already does; anything not yet decided is marked "To be confirmed".
   The version must match CONSENT_NOTICE_VERSION in the backend (apps/accounts/services/signup.py), which is stored with
   each account's consent: change both together when the approved text differs. */
export const NOTICE_VERSION = "2026-12-v1";

const Tbc = ({ children }) => <p><strong className="notice__tbc">To be confirmed by NMIMS:</strong> {children}</p>;

export default function Privacy() {
  const FEST = useFest();
  const { hash } = useLocation();
  const short = `${FEST.name} ’${FEST.edition.slice(2)}`;

  // Opened from the sign-up form at #terms or #privacy: go to that section once the app has finished its own
  // route-change scroll to the top (two animation frames, see AppProvider), so it is not undone. Native scrolling, not
  // lenis.scrollTo: on a fresh page load Lenis has not measured the page yet and would clamp the target to 0.
  // The sections' scroll-margin-top keeps the heading clear of the fixed nav.
  useEffect(() => {
    const el = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!el) return;
    let id = requestAnimationFrame(() => { id = requestAnimationFrame(() => { id = requestAnimationFrame(() => el.scrollIntoView({ block: "start" })); }); });
    return () => cancelAnimationFrame(id);
  }, [hash]);

  return (
    <div className="page auth">
      <div className="auth__wrap auth__wrap--wide">
        <header className="auth__head">
          <p className="eyebrow">{short}</p>
          <h1 className="page-title">Terms and privacy notice</h1>
          <p className="page-lead">What you agree to when you create an account.</p>
        </header>

        <article className="auth__card notice">
          <p className="notice__draft" role="note">
            <strong>Draft, awaiting approval by NMIMS.</strong> This describes how the site works today. It may change before it is approved.
          </p>

          <section id="terms" aria-labelledby="terms-h">
            <h2 id="terms-h">Terms and conditions</h2>
            <p>The organisers have not published the terms and conditions for {short} yet. They will appear here.</p>
            <p>Each event’s own rules, such as team size, fee and who can take part, are shown on that event’s page once they are announced.</p>
          </section>

          <section id="privacy" aria-labelledby="privacy-h">
            <h2 id="privacy-h">Privacy notice</h2>

            <h3>What we collect when you sign up</h3>
            <ul>
              <li><b>NMIMS students:</b> full name, email, mobile number, SAP ID, campus (or the campus name you type, if you choose “Other”), year, and your programme if you give it.</li>
              <li><b>Students from other colleges:</b> full name, email, mobile number, college or institution, city, year, your programme if you give it, and a photo or scan of your college ID.</li>
              <li>Your password. It is stored only in a scrambled (hashed) form that cannot be turned back into the password.</li>
              <li>The date and time you agreed to this notice, and which version you agreed to.</li>
            </ul>

            <h3>Why we collect it</h3>
            <ul>
              <li>To create your account, keep it secure, and confirm your email address with a one-time code.</li>
              <li>For students from other colleges: an organiser checks your college ID before your account is approved.</li>
              <li>To let you register for events, and to email you about your account (codes, approval, password changes). Email is the only way the site contacts you.</li>
            </ul>

            <h3>Who can see it</h3>
            <ul>
              <li>Festival staff see only what their role needs. Only Admins can open college ID documents.</li>
              <li>Sign-in attempts are recorded in a security log with the time and your network (IP) address. Account actions such as signing up and changing your password are recorded in the same log. Its records cannot be edited.</li>
            </ul>

            <h3>How long we keep it</h3>
            <ul>
              <li>College ID documents are deleted within 90 days after an organiser approves or rejects the account, unless the account is suspended.</li>
            </ul>
            <Tbc>how long the rest of your account details are kept after the festival.</Tbc>

            <h3>What is stored in your browser</h3>
            <ul>
              <li>Two cookies the site needs to work: one keeps you signed in, the other protects forms from being submitted by other websites. There are no advertising or analytics cookies.</li>
              <li>Your saved events and your avatar choices stay in this browser only. They are not sent to the organisers.</li>
            </ul>

            <h3>Questions</h3>
            <p>
              Questions about your data:{" "}
              {FEST.email ? <a className="link" href={`mailto:${FEST.email}?subject=Privacy question`}>{FEST.email}</a> : <TLink className="link" to="/contact">contact the organisers</TLink>}.
            </p>
            <Tbc>who is responsible for your data, and how to ask for a copy of it or for it to be deleted.</Tbc>
          </section>

          <p className="notice__meta">Version {NOTICE_VERSION} (draft)</p>
        </article>
      </div>
    </div>
  );
}
