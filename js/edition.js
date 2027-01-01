// Hanzi Blocks: the edition anyone can use, built around the HSK words.
// The other edition's version of this file (js/edition.js) explains each line.
const italian = navigator.language?.toLowerCase().startsWith("it");

export const EDITION = {
  name: "Hanzi Blocks",
  keys: "hanziblocks-",
  app: "hanzi-blocks",
  own: false,
  levels: [1, 2, 3],
  flags: false,
  hue: 62, // the earth family (土), as in 块 kuài, "block"
  defaults: { hsk: "classic", meanings: italian ? "both" : "en" },
  pages: { "#/about": () => import("./about.js") },
  settingsFooter: '<footer class="fine"><a href="#/about">About and privacy</a><span>Property of Pierre · made together with Claude</span></footer>',
  text: {
    count: (n) => `<b>${n}</b> words from HSK 1 to 3. Which one?`,
    missing: "It may be in a higher HSK level, or hiding under another spelling.",
    newChars: "Level by level, from the most used words.",
    allLearned: "You've learned every character here. 太好了 tài hǎo le!",
    allChars: "in the order you'll learn them",
    newWords: "level by level, the most used first",
    backup: "It holds your study progress and nothing else.",
  },
};
