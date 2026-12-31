// What opens before the app the first time: "Where do you want to start?"
import * as data from "./data.js";
import { progress } from "./store.js";
import { EDITION } from "./edition.js";
import { setSetting } from "./settings.js";
import { levelOf } from "./hsk.js";
import { repick } from "./characters.js";
import { inBrowserOnIOS } from "./sync.js";
import { fam } from "./family.js";

const ABOUT = { 1: "I'm new to Chinese", 2: "I know the basics", 3: "I can hold a simple chat" };
let door = null;

export const isOpen = () => door !== null;

// Shows the question if it hasn't been answered yet. True if it did. route: redraws the app.
export function start(route) {
  if (progress().settings.start || !data.allEntries().length) return false;
  const behind = [...document.body.children].filter((el) => el.tagName !== "SCRIPT");
  door = document.createElement("section");
  door.className = "door";
  door.setAttribute("role", "dialog");
  door.setAttribute("aria-modal", "true");
  door.setAttribute("aria-labelledby", "door-title");
  door.innerHTML = `<div class="door-box">
      <div class="door-logo" lang="zh-Hans" aria-hidden="true">${["汉", "字", "块"].map((c) => `<span ${fam(c, "can")}>${c}</span>`).join("")}</div>
      <h1>${EDITION.name}</h1>
      <p>Search, write and practise the words of HSK 1 to 3, the first levels of China's official Chinese exam. Free, with no account.</p>
      ${inBrowserOnIOS ? `<aside class="home-tip"><b>First, put it on your Home Screen</b>
        <p>Tap Share, then <b>Add to Home Screen</b>, and open it from there. Safari can delete your progress if you don't visit for a week; the Home Screen app keeps it.</p></aside>` : ""}
      <h2 id="door-title" tabindex="-1">Where do you want to start?</h2>
      <div class="door-levels">${EDITION.levels.map((n) => `<button type="button" data-start="${n}">
        <b>HSK ${n}</b><span>${ABOUT[n]}<small>${data.allEntries().filter((e) => levelOf(e) === n).length} words</small></span></button>`).join("")}</div>
      <p class="sub">You can change this in Settings. Easier words stay searchable.</p>
    </div>`;
  document.body.append(door);
  document.body.classList.add("locked");
  for (const el of behind) el.inert = true;
  door.querySelector("#door-title").focus({ preventScroll: true });
  door.onclick = (ev) => {
    const b = ev.target.closest("[data-start]");
    if (!b) return;
    setSetting("start", Number(b.dataset.start));
    repick();
    door.remove();
    door = null;
    for (const el of behind) el.inert = false;
    route();
  };
  return true;
}
