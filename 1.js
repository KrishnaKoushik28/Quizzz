const quiz = [
{
q: "What does JS stand for?",options: ["Java Source", "JavaScript", "Just Script"],answer: 1
},
{
q: "Which keyword declares a variable?",
options: ["var", "int", "define"],
answer: 0
},
{
q: "Which symbol is used for comments?",
options: ["//", "<!-- -->", "#"],
answer: 0
},
{
q: "Which method is used to print data to the console?",
options: ["console.log()", "print()", "log.console()"],
answer: 0
},
{
q: "Which data type is NOT supported in JavaScript?",
options: ["String", "Boolean", "Character"],
answer: 2
},
{
q: "Which operator is used for strict equality?",
options: ["==", "===", "="],
answer: 1
},
{
q: "Which function is used to parse a string to an integer?",
options: ["parseInt()", "Number()", "int()"],
answer: 0
},
{
q: "Which keyword is used to define a constant?",
options: ["let", "const", "var"],
answer: 1
},
{
q: "How do you write an arrow function?",
options: ["function => ()", "() => {}", "=> function()"],
answer: 1
},
{
q: "Which object is used to store data locally in the browser?",
options: ["session", "cookie", "localStorage"],
answer: 2
}
];


let index = 0;
let score = 0;

// UI Helpers
function showLogin() {
signupCard.classList.add("hidden");
loginCard.classList.remove("hidden");
}

// Signup
function signup() {
const username = suUsername.value.trim();
const password = suPassword.value.trim();

if (!username || !password) {
alert("Fill all fields");
return;
}

localStorage.setItem("user", JSON.stringify({ username, password }));
alert("Account created successfully!");
showLogin();
}

// Login
function login() {
const storedUser = JSON.parse(localStorage.getItem("user"));

if (!storedUser) {
alert("No account found. Please sign up first.");
return;
}

const u = liUsername.value.trim();
const p = liPassword.value.trim();

if (u === storedUser.username && p === storedUser.password) {
loginCard.classList.add("hidden");
startQuiz();
} else {
alert("Invalid credentials");
}
}

// Quiz Logic
function startQuiz() {
quizCard.classList.remove("hidden");
loadQuestion();
}

function loadQuestion() {
if (index >= quiz.length) {
quizCard.classList.add("hidden");
resultCard.classList.remove("hidden");
finalScore.textContent = score;
return;
}

question.textContent = quiz[index].q;
options.innerHTML = "";

quiz[index].options.forEach((opt, i) => {
const btn = document.createElement("button");
btn.className = "btn btn-outline-dark option-btn";
btn.textContent = opt;
btn.onclick = () => checkAnswer(i);
options.appendChild(btn);
});
}

function checkAnswer(selectedIndex) {
const buttons = document.querySelectorAll(".option-btn");
const correctIndex = quiz[index].answer;

// Disable all buttons
buttons.forEach(btn => btn.disabled = true);

// Mark selected answer
if (selectedIndex === correctIndex) {
buttons[selectedIndex].classList.add("correct");
score++;
} else {
buttons[selectedIndex].classList.add("wrong");
buttons[correctIndex].classList.add("correct");

// Show correct answer text
const correctText = document.createElement("div");
correctText.className = "correct-text";
correctText.textContent =
"Correct Answer: " + quiz[index].options[correctIndex];
options.appendChild(correctText);
}

document.getElementById("score").textContent = score;

// Move to next question after 1.5 seconds
setTimeout(() => {
index++;
loadQuestion();
}, 1500);
}