import { answers, findAnswer } from "./answerEngine.js";

const form = document.querySelector("#chat-form");
const input = document.querySelector("#message-input");
const conversation = document.querySelector("#conversation");
const thinking = document.querySelector("#thinking");
const sendButton = document.querySelector("#send-button");
const questionList = document.querySelector("#question-list");
const questionCount = document.querySelector("#question-count");
const aboutDialog = document.querySelector("#about-dialog");

let isBusy = false;

function scrollToMessage(element) {
  element.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function addUserMessage(text) {
  const bubble = document.createElement("div");
  bubble.className = "message user";
  bubble.textContent = text;
  conversation.appendChild(bubble);
  scrollToMessage(bubble);
}

function addWriterMessage(answer) {
  const bubble = document.createElement("article");
  bubble.className = "message writer";

  const heading = document.createElement("div");
  heading.className = "writer-heading";

  const mark = document.createElement("span");
  mark.className = "writer-mark";
  mark.textContent = "✦";

  const name = document.createElement("span");
  name.textContent = "WRITER";

  const badge = document.createElement("span");
  badge.className = "writer-badge";
  badge.innerHTML = '<span class="badge-star">✧</span> ANCHOR ASSISTANT';

  const body = document.createElement("div");
  body.className = "writer-text";

  heading.append(mark, name, badge);
  bubble.append(heading, body);
  conversation.appendChild(bubble);

  // Recursive typing guarantees ordered characters and avoids overlapping timers.
  let position = 0;
  const typeStep = () => {
    position = Math.min(position + 2, answer.length);
    body.textContent = answer.slice(0, position);
    scrollToMessage(bubble);
    if (position < answer.length) window.setTimeout(typeStep, 13);
  };
  typeStep();
}

function renderQuestions() {
  questionList.replaceChildren();
  questionCount.textContent = String(answers.length);

  answers.forEach((item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `question-chip ${item.color || "orange"}`;
    button.textContent = item.question;
    button.style.animationDelay = `${Math.min(index * 65, 500)}ms`;
    button.addEventListener("click", () => sendQuestion(item.question));
    questionList.appendChild(button);
  });
}

async function sendQuestion(question) {
  if (isBusy || !question.trim()) return;
  isBusy = true;
  sendButton.disabled = true;
  input.disabled = true;

  addUserMessage(question);
  thinking.hidden = false;
  await new Promise(resolve => window.setTimeout(resolve, 720));

  const answer = findAnswer(question);
  thinking.hidden = true;
  addWriterMessage(answer);

  // Keep the composer locked until the typewriter finishes.
  const typeDuration = Math.max(250, Math.ceil(answer.length / 2) * 13 + 50);
  await new Promise(resolve => window.setTimeout(resolve, typeDuration));
  isBusy = false;
  sendButton.disabled = false;
  input.disabled = false;
  input.focus();
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const question = input.value.trim();
  if (!question || isBusy) return;
  input.value = "";
  input.style.height = "auto";
  sendQuestion(question);
});

input.addEventListener("input", () => {
  input.style.height = "auto";
  input.style.height = `${Math.min(input.scrollHeight, 170)}px`;
});
input.addEventListener("keydown", event => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});

document.querySelector("#about-button").addEventListener("click", () => aboutDialog.showModal());
document.querySelector("#dialog-close").addEventListener("click", () => aboutDialog.close());
aboutDialog.addEventListener("click", event => {
  if (event.target === aboutDialog) aboutDialog.close();
});

renderQuestions();
