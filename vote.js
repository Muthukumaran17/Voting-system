// Simple Voting System (Demo) – stores votes in localStorage

const STORAGE_VOTES_KEY = "vs_votes";
const STORAGE_FLAG_VOTED = "vs_hasVoted";

// Candidates used in the UI (match the values in index.html)
const CANDIDATES = ["Alice", "Bob", "Charlie"];

function initVotes() {
  // Initialize votes map if not present
  const raw = localStorage.getItem(STORAGE_VOTES_KEY);
  if (!raw) {
    const empty = {};
    CANDIDATES.forEach(c => (empty[c] = 0));
    localStorage.setItem(STORAGE_VOTES_KEY, JSON.stringify(empty));
  }
}

function getVotes() {
  initVotes();
  return JSON.parse(localStorage.getItem(STORAGE_VOTES_KEY));
}

function setVotes(votes) {
  localStorage.setItem(STORAGE_VOTES_KEY, JSON.stringify(votes));
}

function hasVoted() {
  return localStorage.getItem(STORAGE_FLAG_VOTED) === "true";
}

function markVoted() {
  localStorage.setItem(STORAGE_FLAG_VOTED, "true");
}

function showMessage(msg, isError = false) {
  const m = document.getElementById("message");
  m.textContent = msg;
  m.style.color = isError ? "crimson" : "green";
}

function renderResults() {
  const votes = getVotes();
  const list = document.getElementById("results");
  list.innerHTML = "";

  // Sort by highest votes
  const sorted = Object.entries(votes).sort((a, b) => b[1] - a[1]);
  const total = sorted.reduce((sum, [, v]) => sum + v, 0);

  // Add header item
  const header = document.createElement("li");
  header.textContent = `Total votes: ${total}`;
  list.appendChild(header);

  // Show each candidate
  sorted.forEach(([name, count]) => {
    const li = document.createElement("li");
    li.textContent = `${name}: ${count}`;
    list.appendChild(li);
  });
}

function handleVote() {
  // Ensure a candidate is selected
  const selected = document.querySelector('input[name="candidate"]:checked');
  if (!selected) {
    showMessage("Please select a candidate before voting.", true);
    return;
  }

  if (hasVoted()) {
    showMessage("You have already voted on this device (demo limit).", true);
    return;
  }

  const candidate = selected.value;
  const votes = getVotes();

  // Safety: ensure key exists
  if (!(candidate in votes)) votes[candidate] = 0;

  votes[candidate] += 1;
  setVotes(votes);
  markVoted();
  showMessage(`Thanks! Your vote for "${candidate}" has been recorded.`);
  renderResults();
}

function handleReset() {
  // Demo/testing only – clears data to allow re-voting
  if (!confirm("Reset all votes and allow voting again?")) return;
  const empty = {};
  CANDIDATES.forEach(c => (empty[c] = 0));
  localStorage.setItem(STORAGE_VOTES_KEY, JSON.stringify(empty));
  localStorage.removeItem(STORAGE_FLAG_VOTED);
  showMessage("Demo data has been reset. You can vote again.");
  renderResults();
}

document.addEventListener("DOMContentLoaded", () => {
  initVotes();
  renderResults();

  document.getElementById("voteBtn").addEventListener("click", handleVote);
  document.getElementById("showBtn").addEventListener("click", renderResults);
  document.getElementById("resetBtn").addEventListener("click", handleReset);
});