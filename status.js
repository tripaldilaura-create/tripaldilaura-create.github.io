// IN FLUX — Edit only the three lines between the braces.
// Type between the double quotes. Keep the commas and use one line per note.
// Save this file, then refresh index.html. Empty notes disappear.
// Leave all three empty to hide the whole box.
const statusNotes = {
  "reading": "*Reckoning with Matter* by Matthew L. Jones",
  "thinking about": "Hafnium oxide interfaces",
  "haunted by": "Rome's sacred underground waters"
};

// HOW TO FORMAT A NOTE
// Copy any example below into the empty quotes above, leaving out the //.
//
// Plain text
// how silicon forgets
//
// Italics — put one asterisk on each side of the words.
// Meister Eckhart, *The Castle of the Soul*
//
// Link — put the clickable words in square brackets, immediately followed
// by the full address in parentheses. Include https:// at the beginning.
// [Urbanomic](https://www.urbanomic.com/)
//
// Italic link — put the asterisks inside the square brackets.
// [*Parallel Minds*](https://www.urbanomic.com/book/parallel-minds/)
//
// You can mix plain text, italics and links in the same note.
// Use curly quotation marks “like these” inside a note to keep the file valid.
// Links open in a new tab. No HTML needed.

// Everything below handles the display.
function appendItalics(parent, text) {
  const parts = text.split(/\*([^*]+)\*/);
  parts.forEach((part, i) => {
    if (i % 2 === 0) return parent.append(part);
    const emphasis = document.createElement("em");
    emphasis.textContent = part;
    parent.append(emphasis);
  });
}

function formatNote(parent, text) {
  const links = /\[([^\]]+)\]\((https?:\/\/(?:[^\s()]|\([^\s()]*\))+)\)/gi;
  let start = 0;
  for (const match of text.matchAll(links)) {
    const [, label, address] = match;
    try {
      new URL(address);
    } catch {
      continue;
    }
    appendItalics(parent, text.slice(start, match.index));
    const link = document.createElement("a");
    link.href = address;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    appendItalics(link, label);
    parent.append(link);
    start = match.index + match[0].length;
  }
  appendItalics(parent, text.slice(start));
}

const box = document.querySelector(".flux");
for (const [label, note] of Object.entries(statusNotes)) {
  if (!note.trim()) continue;
  const term = document.createElement("dt");
  term.textContent = label;
  const value = document.createElement("dd");
  formatNote(value, note);
  box.querySelector("dl").append(term, value);
  box.hidden = false;
}
