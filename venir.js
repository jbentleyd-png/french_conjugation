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
    if (pronoun == "ils" || pronoun == "elles") {
      pronoun = "thirdPlural";
    } else {
      pronoun = "thirdSing";
    }
  }

  // get answer from verb object
  // compare
}

// page interaction
document.getElementById("quiz").addEventListener("submit", (e) => {
  e.preventDefault(); // stop the page reload
  const input = document.getElementById("answer").value.trim().toLowerCase();
});
