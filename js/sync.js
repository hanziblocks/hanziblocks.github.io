// This edition has no accounts: progress stays on the device. These stand in for the
// other edition's sync, so the shared code can call them without checking.
export const session = () => null;
export const sync = async () => {};
export const syncSoon = () => {};

const ios = /iPhone|iPad|iPod/.test(navigator.userAgent)
  || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1); // iPads say they're Macs
export const inBrowserOnIOS = ios && navigator.standalone !== true
  && !matchMedia("(display-mode: standalone)").matches;

// Safari deletes a website's data after 7 days of use without a visit; Home Screen apps
// are exempt, but have storage of their own (hence the backup file).
// Shown where the other edition shows who's logged in.
export function accountHTML() {
  if (!inBrowserOnIOS) return "";
  return `<aside class="home-tip">
    <b>Keep your progress safe</b>
    <p>Safari can delete it if you don't visit for a week. An app on your Home Screen keeps it.</p>
    <p>1. <a href="#/backup">Save a backup</a>. 2. Tap Share, then <b>Add to Home Screen</b>. 3. Open Hanzi Blocks from there and restore the backup.</p>
  </aside>`;
}
