// src/main.ts
console.log("Playlist Builder startar...");

// DOM-element
const form = document.querySelector("#track-form") as HTMLFormElement;
const titleInput = document.querySelector("#title") as HTMLInputElement;
const durationInput = document.querySelector("#duration") as HTMLInputElement;
const list = document.querySelector("#list") as HTMLUListElement;
const totalEl = document.querySelector("#total") as HTMLSpanElement;

// Typ för en låt
type Track = {
  title: string;
  duration: number; // i sekunder
};

// State
let tracks: Track[] = [];

// Hjälpfunktion: mm:ss → sekunder
function parseDuration(str: string): number | null {
  const parts = str.split(":");
  if (parts.length !== 2) return null;

  const minutes = parseInt(parts[0]!, 10);
  const seconds = parseInt(parts[1]!, 10);


  if (isNaN(minutes) || isNaN(seconds)) return null;
  if (seconds < 0 || seconds > 59) return null;

  return minutes * 60 + seconds;
}

// Hjälpfunktion: sekunder → mm:ss
function formatDuration(sec: number): string {
  const minutes = Math.floor(sec / 60);
  const seconds = sec % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

// Rendera spellistan
function render(): void {
  list.innerHTML = "";
  let total = 0;

  tracks.forEach((track, index) => {
    const li = document.createElement("li");
    li.textContent = `${track.title} (${formatDuration(track.duration)})`;

    // Extra: ta bort-knapp
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "🗑️";
    removeBtn.addEventListener("click", () => {
      tracks.splice(index, 1);
      render();
    });

    li.appendChild(removeBtn);
    list.appendChild(li);

    total += track.duration;
  });

  totalEl.textContent = formatDuration(total);
}

// Lyssna på submit
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = titleInput.value.trim();
  const durationStr = durationInput.value.trim();
  const duration = parseDuration(durationStr);

  if (!title || duration === null) {
    alert("Felaktig titel eller längd (format mm:ss).");
    return;
  }

  const track: Track = { title, duration };
  tracks.push(track);

  form.reset();
  render();
});
