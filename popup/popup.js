import { arcadeAudio } from "../shared/audio.js";
import { GAME_CATALOG, getGameName } from "../shared/game-state.js";
import { getData, getGameProgress, getTotalWins, updateData } from "../shared/storage.js";
import { openArcade } from "../shared/navigation.js";

const recentGame = document.querySelector("#recentGame");
const totalWins = document.querySelector("#totalWins");
const continueBtn = document.querySelector("#continueBtn");
const gameList = document.querySelector("#gameList");
const openArcadeBtn = document.querySelector("#openArcadeBtn");
const soundBtn = document.querySelector("#soundBtn");
const helpBtn = document.querySelector("#helpBtn");

let data;

function routeForGame(gameId) {
  return gameId ? `#game=${encodeURIComponent(gameId)}` : "";
}

function renderGameCards() {
  gameList.replaceChildren();
  for (const game of GAME_CATALOG) {
    const card = document.createElement("article");
    card.className = "game-card";
    const badges = [
      ...(game.modes.includes("solo") ? ["Solo"] : []),
      ...(game.modes.includes("two") ? ["Two Player"] : []),
      "Offline",
      ...(game.badges || []),
    ];
    const img = document.createElement("img");
    img.src = game.image;
    img.alt = "";

    const body = document.createElement("div");
    const heading = document.createElement("h2");
    heading.textContent = game.name;
    const progress = document.createElement("p");
    progress.textContent = getGameProgress(data, game.id);
    const badgeRow = document.createElement("div");
    badgeRow.className = "badges";
    for (const badge of badges) {
      const span = document.createElement("span");
      span.className = "badge";
      if (badge === "Two Player") span.classList.add("two");
      if (badge === "Offline") span.classList.add("offline");
      span.textContent = badge;
      badgeRow.append(span);
    }
    body.append(heading, progress, badgeRow);
    card.append(img, body);
    const play = document.createElement("button");
    play.type = "button";
    play.textContent = "Play";
    play.addEventListener("click", () => {
      arcadeAudio.play("button");
      openArcade(routeForGame(game.id));
      window.close();
    });
    card.append(play);
    gameList.append(card);
  }
}

function render() {
  const recent = data.progress.recentlyPlayed;
  recentGame.textContent = recent ? getGameName(recent) : "No games yet";
  totalWins.textContent = String(getTotalWins(data));
  continueBtn.disabled = !recent;
  soundBtn.textContent = data.settings.sound ? "Sound On" : "Sound Off";
  soundBtn.setAttribute("aria-pressed", String(data.settings.sound));
  renderGameCards();
}

continueBtn.addEventListener("click", () => {
  if (!data?.progress.recentlyPlayed) return;
  arcadeAudio.play("button");
  openArcade(routeForGame(data.progress.recentlyPlayed));
  window.close();
});

openArcadeBtn.addEventListener("click", () => {
  arcadeAudio.play("button");
  openArcade();
  window.close();
});

soundBtn.addEventListener("click", async () => {
  data = await updateData((draft) => {
    draft.settings.sound = !draft.settings.sound;
    return draft;
  });
  await arcadeAudio.loadSettings();
  arcadeAudio.play("button");
  render();
});

helpBtn.addEventListener("click", () => {
  arcadeAudio.play("button");
  openArcade("#help");
  window.close();
});

async function boot() {
  data = await getData();
  await arcadeAudio.loadSettings();
  render();
}

boot().catch((error) => {
  console.warn("Unable to load Airplane Arcade launcher", error);
  recentGame.textContent = "Unavailable";
});
