"use strict";

const fileInput = document.getElementById("jsonFile");
const rerollButton = document.getElementById("rerollButton");
const uploadView = document.getElementById("uploadView");
const resultsView = document.getElementById("resultsView");
const leagueGrid = document.getElementById("leagueGrid");
const errorMessage = document.getElementById("errorMessage");
const resultsTitle = document.getElementById("resultsTitle");

let teamsInMemory = null;
let leaguesInMemory = null;

fileInput.addEventListener("change", async (event) => {
  const file = event.target.files && event.target.files[0];
  if (!file) {
    return;
  }

  clearError();

  try {
    const text = await file.text();
    let data;

    try {
      data = JSON.parse(text);
    } catch (error) {
      throw new Error("Plik nie zawiera poprawnego JSON-a.");
    }

    const teams = validateData(data);
    teamsInMemory = teams;
    leaguesInMemory = detectLeagues(teams);

    drawAllLeagues();
  } catch (error) {
    teamsInMemory = null;
    leaguesInMemory = null;
    showError(error instanceof Error ? error.message : "Nie udało się wczytać pliku.");
  } finally {
    event.target.value = "";
  }
});

rerollButton.addEventListener("click", () => {
  if (teamsInMemory && leaguesInMemory) {
    drawAllLeagues();
  }
});

function validateData(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Główny obiekt JSON musi mieć właściwość \"teams\".");
  }

  if (!Object.prototype.hasOwnProperty.call(data, "teams")) {
    throw new Error("Brak wymaganej właściwości \"teams\".");
  }

  if (!Array.isArray(data.teams)) {
    throw new Error("Właściwość \"teams\" musi być tablicą.");
  }

  if (data.teams.length === 0) {
    throw new Error("Tablica \"teams\" musi zawierać co najmniej jedną drużynę.");
  }

  return data.teams.map((team, index) => {
    const position = index + 1;

    if (!team || typeof team !== "object" || Array.isArray(team)) {
      throw new Error(`Drużyna ${position} musi być obiektem.`);
    }

    if (typeof team.name !== "string" || team.name.trim() === "") {
      throw new Error(`Drużyna ${position} musi mieć niepustą nazwę "name".`);
    }

    if (!Number.isSafeInteger(team.probability) || team.probability < 0) {
      throw new Error(`Drużyna "${team.name}" musi mieć nieujemną liczbę całkowitą jako "probability".`);
    }

    if (!Array.isArray(team.leagues) || team.leagues.length === 0) {
      throw new Error(`Drużyna "${team.name}" musi mieć niepustą tablicę "leagues".`);
    }

    team.leagues.forEach((leagueName, leagueIndex) => {
      if (typeof leagueName !== "string" || leagueName.trim() === "") {
        throw new Error(`Liga ${leagueIndex + 1} drużyny "${team.name}" musi być niepustym ciągiem znaków.`);
      }
    });

    return {
      name: team.name,
      probability: team.probability,
      leagues: team.leagues
    };
  });
}

function detectLeagues(teams) {
  const leagues = new Map();

  teams.forEach((team) => {
    team.leagues.forEach((leagueName) => {
      if (!leagues.has(leagueName)) {
        leagues.set(leagueName, []);
      }

      const participants = leagues.get(leagueName);
      if (!participants.includes(team)) {
        participants.push(team);
      }
    });
  });

  return leagues;
}

function weightedRandomWinner(participants) {
  const totalWeight = participants.reduce((sum, team) => sum + team.probability, 0);
  if (totalWeight === 0) {
    return null;
  }

  const randomValue = Math.random() * totalWeight;
  let cumulativeWeight = 0;
  let lastEligibleTeam = null;

  for (const team of participants) {
    if (team.probability === 0) {
      continue;
    }

    lastEligibleTeam = team;
    cumulativeWeight += team.probability;
    if (randomValue < cumulativeWeight) {
      return team;
    }
  }

  return lastEligibleTeam;
}

function drawAllLeagues() {
  if (!leaguesInMemory) {
    return;
  }

  leagueGrid.replaceChildren();

  for (const [leagueName, participants] of leaguesInMemory) {
    const winner = weightedRandomWinner(participants);
    leagueGrid.append(createLeagueCard(leagueName, participants, winner));
  }

  uploadView.hidden = true;
  resultsView.hidden = false;
  rerollButton.hidden = false;
  resultsTitle.textContent = `${leaguesInMemory.size} ${polishLeagueWord(leaguesInMemory.size)}`;
  clearError();
}

function createLeagueCard(leagueName, participants, winner) {
  const totalWeight = participants.reduce((sum, team) => sum + team.probability, 0);

  const card = document.createElement("article");
  card.className = "league-card";

  const header = document.createElement("header");
  header.className = "league-card-header";

  const name = document.createElement("p");
  name.className = "league-name";
  name.textContent = leagueName;

  const winnerRow = document.createElement("p");
  winnerRow.className = "winner-row";

  const winnerLabel = document.createElement("span");
  winnerLabel.textContent = "Zwycięzca:";

  const winnerName = document.createElement("strong");
  winnerName.className = "winner-name";
  winnerName.textContent = winner ? winner.name : "Brak — wszystkie wagi wynoszą 0";

  winnerRow.append(winnerLabel, winnerName);
  header.append(name, winnerRow);

  const participantList = document.createElement("ul");
  participantList.className = "participant-list";

  participants.forEach((team) => {
    const item = document.createElement("li");
    item.className = "participant";
    if (team === winner) {
      item.classList.add("is-winner");
    }

    const teamName = document.createElement("span");
    teamName.className = "participant-name";
    teamName.textContent = team.name;

    const stats = document.createElement("span");
    stats.className = "participant-stats";

    const weight = document.createElement("span");
    weight.className = "weight";
    weight.textContent = `waga ${team.probability}`;

    const probability = document.createElement("span");
    probability.className = "probability";
    const chance = totalWeight === 0 ? 0 : (team.probability / totalWeight) * 100;
    probability.textContent = `${chance.toFixed(2)}%`;

    stats.append(weight, probability);
    item.append(teamName, stats);
    participantList.append(item);
  });

  card.append(header, participantList);
  return card;
}

function polishLeagueWord(count) {
  if (count === 1) {
    return "liga";
  }
  if (count >= 2 && count <= 4) {
    return "ligi";
  }
  return "lig";
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
  uploadView.hidden = false;
  resultsView.hidden = true;
  rerollButton.hidden = true;
}

function clearError() {
  errorMessage.textContent = "";
  errorMessage.hidden = true;
}
