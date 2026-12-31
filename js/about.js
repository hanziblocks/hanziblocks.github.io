// "About and privacy" (#/about), linked at the bottom of Settings.
import { goBack } from "./nav.js";

const out = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;

export function render(el) {
  document.title = "About and privacy · Hanzi Blocks";
  el.innerHTML = `
    <div class="sess-bar">
      <button type="button" class="icon-btn" data-act="close" aria-label="Close"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <h2 class="stats-title">About and privacy</h2>
    </div>
    <div class="sess-body stats-page about">
      <section class="panel">
        <h2>Your privacy</h2>
        <p>Your progress and settings are saved on this device only. There are no accounts, no tracking, no ads and no cookies.</p>
        <p>The site is hosted by GitHub, which may log visitors' IP addresses to keep its service secure: see ${out("https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement", "GitHub's privacy statement")}.</p>
        <p>Words are read aloud by your browser's own voice. Some browsers create that voice online, so they send the word to the browser's maker. You can switch the sound off in ${'<a href="#/settings">Settings</a>'}.</p>
        <p>To delete everything, clear this site's data in your browser, or delete the app from your Home Screen.</p>
      </section>
      <section class="panel">
        <h2>Using it</h2>
        <p>Hanzi Blocks is free and offered as it is, without guarantees. It can contain mistakes: check anything important in a dictionary. Save a backup now and then, because nobody else has a copy of your progress.</p>
        <p>It's unofficial: it isn't made, checked or approved by the organisations behind the HSK exam. The words are those of HSK 1 to 3, 2012 version.</p>
        <p>Found a mistake? ${out("https://github.com/hanziblocks/hanziblocks.github.io/issues", "Report it on GitHub")} (needs a GitHub account; what you write there is public).</p>
      </section>
      <section class="panel">
        <h2>Credits</h2>
        <ul>
          <li>Stroke drawings and character data: ${out("https://github.com/skishore/makemeahanzi", "Make Me a Hanzi")}, from fonts by Arphic Technology (${out("vendor/ARPHICPL.TXT", "Arphic Public License")}).</li>
          <li>Drawing and stroke checks: ${out("https://hanziwriter.org", "Hanzi Writer")} by David Chanin (MIT).</li>
          <li>HSK word lists: ${out("https://github.com/glxxyz/hskhsk.com", "hskhsk.com")} by Alan Davies (MIT).</li>
          <li>Some meanings are based on ${out("https://www.mdbg.net/chinese/dictionary?page=cc-cedict", "CC-CEDICT")}, shortened and corrected, and shared under the same licence (${out("https://creativecommons.org/licenses/by-sa/4.0/", "CC BY-SA 4.0")}).</li>
        </ul>
        <p>${out("vendor/HSK-LICENSE.txt", "Full licence texts")}</p>
      </section>
    </div>`;
  el.querySelector('[data-act="close"]').onclick = () => goBack("#/settings");
}
