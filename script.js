const questions = [
  { text: "表情が豊かで声も大きく出せる？", yes: 1, no: 2 },
  { text: "表情や声は控えめだけど安定感がある？", yes: "バランスタイプ型", no: "静的タイプ型" },
  { text: "緊張しても即時介入できる？", yes: "即応型", no: 3 },
  { text: "慎重に考えてから行動する？", yes: "慎重型", no: "共感型" },
  { text: "チームを自分から引っ張る？", yes: "リーダー型", no: 4 },
  { text: "参加者・チームのサポートを重視する？", yes: "支援型", no: "調整型" },
];

let current = 0;
const questionContainer = document.getElementById("question-container");
const result = document.getElementById("result");
const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");

function showQuestion(index) {
  if (typeof questions[index].text === "undefined") return;
  questionContainer.textContent = questions[index].text;
}

function showResult(type) {
  questionContainer.textContent = "";
  document.getElementById("buttons").style.display = "none";
  result.textContent = `あなたのタイプは「${type}」です！`;
}

yesBtn.addEventListener("click", () => {
  const next = questions[current].yes;
  if (typeof next === "string") showResult(next);
  else {
    current = next;
    showQuestion(current);
  }
});

noBtn.addEventListener("click", () => {
  const next = questions[current].no;
  if (typeof next === "string") showResult(next);
  else {
    current = next;
    showQuestion(current);
  }
});

showQuestion(current);