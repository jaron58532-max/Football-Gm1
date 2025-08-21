const app = document.getElementById("app");

function mainMenu() {
  app.innerHTML = `
    <h1>🏈 Pro Gridiron GM</h1>
    <button onclick="startExhibition()">Play Exhibition</button>
    <button onclick="alert('Franchise Mode Coming Soon')">Franchise</button>
    <button onclick="alert('Settings Coming Soon')">Settings</button>
  `;
}

function startExhibition() {
  app.innerHTML = `
    <h2>Exhibition Game</h2>
    <div id="scoreboard">0 - 0</div>
    <button onclick="callPlay('Run')">Run</button>
    <button onclick="callPlay('Short Pass')">Short Pass</button>
    <button onclick="callPlay('Deep Pass')">Deep Pass</button>
    <button onclick="callPlay('Field Goal')">Field Goal</button>
    <button onclick="callPlay('Punt')">Punt</button>
    <div id="commentary"></div>
    <button onclick="mainMenu()">Main Menu</button>
  `;
}

let homeScore = 0;
let awayScore = 0;
let down = 1;
let yardsToGo = 10;
let ballPos = 25;

function callPlay(playType) {
  const commentary = document.getElementById("commentary");
  let resultText = "";
  let yards = Math.floor(Math.random() * 10);
  if (playType === "Deep Pass" && Math.random() > 0.7) {
    yards = 40;
    resultText = `QB goes deep... it's CAUGHT! ${yards} yards!`;
  } else if (playType === "Run") {
    resultText = `RB runs for ${yards} yards.`;
  } else if (playType === "Short Pass") {
    resultText = `Quick pass complete for ${yards} yards.`;
  } else if (playType === "Field Goal") {
    if (ballPos > 50 && Math.random() > 0.5) {
      homeScore += 3;
      resultText = "The kick is GOOD! 3 points.";
    } else {
      resultText = "The kick is NO GOOD.";
    }
  } else if (playType === "Punt") {
    ballPos = 20;
    resultText = "Punt away... opponent takes over.";
  }

  ballPos += yards;
  yardsToGo -= yards;

  if (yardsToGo <= 0) {
    down = 1;
    yardsToGo = 10;
    resultText += " First down!";
  } else {
    down++;
    if (down > 4) {
      resultText += " Turnover on downs.";
      down = 1;
      yardsToGo = 10;
      ballPos = 25;
    }
  }

  if (ballPos >= 100) {
    homeScore += 7;
    resultText = "TOUCHDOWN! 7 points.";
    ballPos = 25;
    down = 1;
    yardsToGo = 10;
  }

  document.getElementById("scoreboard").innerText = `${homeScore} - ${awayScore}`;
  commentary.innerHTML += `<p>${resultText}</p>`;
  commentary.scrollTop = commentary.scrollHeight;
}

mainMenu();