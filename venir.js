const pronouns = [
  "je",
  "tu",
  "il",
  "elle",
  "on",
  "nous",
  "vous",
  "ils",
  "elles",
];

const venir = {
  je: "viens",
  tu: "viens",
  thirdSingular: "vient",
  nous: "venons",
  vous: "venez",
  thirdPlural: "viennent",
};

const thirds = ["il", "elle", "on", "ils", "elles"];

function checkInput(input, pronoun, verb) {
  // check if pronoun is third person and convert accordingly
  if (thirds.includes(pronoun)) {
    pronoun =
      pronoun == "ils" || pronoun == "elles" ? "thirdPlural" : "thirdSingular";
  }

  return verb[pronoun] === input; // use brackets to use a var value as a property
}

// randomize pronoun
const pronounElement = document.getElementById("pronoun");

function randPronoun(pronouns) {
  chosenPronoun = pronouns[Math.floor(Math.random() * pronouns.length)];
  pronounElement.textContent = chosenPronoun;
}

// Display feedback:
const feedback = document.getElementById("feedback");

document.getElementById("quiz").addEventListener("submit", (e) => {
  e.preventDefault(); // stop the page reload
  let input = document.getElementById("answer").value.trim().toLowerCase();
  // check
  // display feedback
  if (checkInput(input, pronounElement.textContent, venir)) {
    feedback.textContent = "Correct!";
    feedback.style.color = "green";
  } else {
    feedback.textContent = "Try again!";
    feedback.style.color = "red";
  }
  console.log("ended");
});

// ON LOAD:
randPronoun(pronouns);
