const question = document.querySelector("#Questions");
const rejouer = document.querySelector("#replay");
const start = document.querySelector("#start");
const scoreValide = document.querySelector("#Score");
const part_question=document.querySelector(".part_question")
const bloc_game = document.querySelector("#domaine")

const bloc = document.querySelector(".block")
const structure= document.querySelector(".structure")
const astuce = document.querySelector(".astuce")
const a = document.querySelector("#Question1");
const b = document.querySelector("#Question2");
const c = document.querySelector("#Question3");

rejouer.style.display = "none";
a.style.display = "none";
b.style.display = "none";
c.style.display = "none";
part_question.style.display="none";
bloc.style.display="none";


let currentindex = 0;
function commencerquiz() {
  part_question.style.display="flex"
  part_question.style.flexDirection="column"
  bloc.style.display = "flex";
  bloc.style.justifyContent = "center"; 
  bloc.style.alignItems = "center";
  structure.style.display="flex"
  
  a.style.display = "block";
  b.style.display = "block";
  c.style.display = "block";
  scoreValide.style.display="flex"
  bloc_game.style.display="flex"
  start.style.display = "none";

  scoreValide.innerText="score " + score
  if (currentindex < question1.length) { 

  bloc_game.innerText ="Domaine : " + question1[currentindex].Domaine;

    question.innerText = "Questions : " + question1[currentindex].question;
    a.innerHTML = question1[currentindex].answers[0];
    b.innerHTML = question1[currentindex].answers[1];
    c.innerHTML = question1[currentindex].answers[2];
  }
}

let score = 0;

function reponse(choix) {
  if (choix == question1[currentindex].correct) {
    score++;
  }
  scoreValide.innerHTML = "Score : " + score;

  currentindex++;

  commencerquiz();
  if (currentindex == question1.length) {
    EndoftheGame();
  }
  else {
    commencerquiz();
  }
}

function EndoftheGame() {
  question.innerHTML =
    "Vous avez fini le quiz votre score final est de : " + score;
  scoreValide.style.display = "none";
  rejouer.style.display = "block";
 a.style.display = "none";
  b.style.display = "none";
  c.style.display = "none";
  bloc_game.style.display="none";
}

function replay() {
  currentindex = 0;
  score = 0;
  question.innerHTML = "";
  scoreValide.innerHTML = "Score : " + score;
  scoreValide.style.display = "block";
  start.style.display = "block";
  rejouer.style.display = "none";
  a.style.display = "none";
  b.style.display = "none";
  c.style.display = "none";
  part_question.style.display="none";
  a.disabled = false;
  b.disabled = false;
  c.disabled = false;
}

const question1 = [
  {
    question: "Quelle est la capitale de l'Australie ?",
    answers: ["Sydney", "Melbourne", "Canberra"],
    Domaine: "Géographie",
    correct: 2,
  },
  {
    question: "Quel film a remporté l'Oscar du meilleur film en 2024 ?",
    answers: ["Oppenheimer", "Barbie", "Anatomie d'une chute"],
    Domaine: "Cinéma",
    correct: 0,
  },
  {
    question: "En quelle année est sorti le premier iPhone ?",
    answers: ["2005", "2007", "2009"],
    Domaine: "Technologie",
    correct: 1,
  },
  {
    question: "Quel est l'organe le plus volumineux du corps humain ?",
    answers: ["Le cerveau", "Le foie", "La peau"],
    Domaine: "Sciences",
    correct: 2,
  },
  {
    question: "Quel réseau social a été renommé 'X' par Elon Musk ?",
    answers: ["Facebook", "Twitter", "Instagram"],
    Domaine: "Tech / Business",
    correct: 1,
  },

  {
    question: "Quel joueur détient le record du plus grand nombre de Ballons d'Or ?",
    answers: ["Cristiano Ronaldo", "Lionel Messi", "Zinédine Zidane"],
    Domaine: "Football",
    correct: 1,
  },
  {
    question: "Quel pays a remporté la première Coupe du Monde en 1930 ?",
    answers: ["Brésil", "Argentine", "Uruguay"],
    Domaine: "Football",
    correct: 2,
  },
  {
    question: "Quelle légende des Bulls a remporté 6 bagues de champion NBA ?",
    answers: ["LeBron James", "Kobe Bryant", "Michael Jordan"],
    Domaine: "Basket-ball",
    correct: 2,
  },
  {
    question: "Combien de points vaut un lancer franc réussi ?",
    answers: ["1 point", "2 points", "3 points"],
    Domaine: "Basket-ball",
    correct: 0,
  },
  {
    question: "Qui est le fondateur principal de Microsoft ?",
    answers: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg"],
    Domaine: "Entrepreneuriat",
    correct: 1,
  },
  {
    question: "Comment appelle-t-on une jeune entreprise à forte croissance ?",
    answers: ["Une PME", "Une Start-up", "Une Holding"],
    Domaine: "Entrepreneuriat",
    correct: 1,
  },
  {
    question: "Quel est l'élément chimique représenté par le symbole 'Au' ?",
    answers: ["Argent", "Aluminium", "Or"],
    Domaine: "Sciences",
    correct: 2,
  },
  {
    question: "Quelle entreprise a créé le moteur de recherche le plus utilisé au monde ?",
    answers: ["Google", "Yahoo", "Bing"],
    Domaine: "Technologie",
    correct: 0,
  },

  {
    question: "Quel est le plus grand océan du monde ?",
    answers: ["Océan Atlantique", "Océan Indien", "Océan Pacifique"],
    Domaine: "Géographie",
    correct: 2,
  },
  {
    question: "Qui a peint la célèbre 'Joconde' ?",
    answers: ["Léonard de Vinci", "Pablo Picasso", "Claude Monet"],
    Domaine: "Art",
    correct: 0,
  },
  {
    question: "En quelle année a eu lieu la chute du mur de Berlin ?",
    answers: ["1985", "1989", "1991"],
    Domaine: "Histoire",
    correct: 1,
  },
  {
    question: "Quelle est la capitale du Japon ?",
    answers: ["Kyoto", "Osaka", "Tokyo"],
    Domaine: "Géographie",
    correct: 2,
  },
  {
    question: "Quel pays a offert la Statue de la Liberté aux États-Unis ?",
    answers: ["L'Angleterre", "La France", "L'Allemagne"],
    Domaine: "Histoire",
    correct: 1,
  },
  {
    question: "Quel est le plus long fleuve du monde ?",
    answers: ["L'Amazone", "Le Nil", "Le Mississippi"],
    Domaine: "Géographie",
    correct: 0,
  },
  {
    question: "Combien de planètes compte notre système solaire ?",
    answers: ["7 planètes", "8 planètes", "9 planètes"],
    Domaine: "Sciences",
    correct: 1,
  }
];

start.addEventListener("click", () => commencerquiz());
a.addEventListener("click", () => reponse(0));
b.addEventListener("click", () => reponse(1));
c.addEventListener("click", () => reponse(2));
rejouer.addEventListener("click", () => replay());
