const music = 
document.getElementById("birthdayMusic");
const musicBtn = 
document.getElementById("musicBtn"); 
musicBtn.addEventListener("click", function() {
    if (music.paused) {
        music.play();
        musicBtn.textContent = "\u23F8 Pause Music"; 
    }
    else {
        music.pause();
        musicBtn.textContent = "\u266B Play Music";
    }
});
function showPage(number) {
    document.getElementById("page1").style.display = "none";
    document.getElementById("page2").style.display = "none";
    document.getElementById("page3").style.display = "none";
    document.getElementById("page4").style.display = "none";
    document.getElementById("page5").style.display = "none";
    document.getElementById("page6").style.display = "none";
    document.getElementById("page" + number).style.display = "block";
}
function playMusic(){
    document.getElementById("music").play();
}
// OUR 19 WISHES
const wishes = [
    {
        title: "Concerning your future exam results",
        message: "For every incourse or professional exam you write in the coming year, I pray it feels like you prayed your dream score into existence.",
    },
    {
        title: "Concerning your memory and understanding",
        message: "I pray that this year, your mind feels like you have some memory superpower. I pray that you don't struggle to understand whatever problem is before you",
    },
    {
        title: "Concerning your health",
        message: "You know those little bouts of fever that always come to shake up your week? May they be very far from you in this coming year. Physically and mentally, perfect health will be your portion.",
    },
    {
        title: "Concerning your investments",
        message: "Majority of Femi Otedola's wealth comes from the shares he owns. I pray that the HolySpirit will guide you to buy shares that will lead you to true riches.",
    },
    {
        title: "Concerning your relationships",
        message: "I pray that the love of Christ will rule in all your relationships. I pray that He will first be your friend and then, bring good people to you as well.",
    },
    {
        title: "Concerning your peace",
        message: "I pray that peace that surpasses all understanding will follow you like a shadow. May anxiety be as far away from you as the North is from the South.",
    },
    {
        title: "Concerning your finances",
        message: "May you never be in a position too financially tight that you don't get to fund your silly, little cravings.",
    },
    {
        title: "Concerning your decision-making",
        message: "May the wisdom of solomon be your portion.",   
    },
    {
        title: "Concerning fufilling destiny",
        message: "May you find and fufill purpose in this coming year. From starting the business to sharing the gospel with the stranger on the road, may you always be walking in the will of God for you.",
    },
    {
        title: "Concerning your passions",
        message: "Whatever it is that gives you joy, may you find the discipline and consistency to stay in it.",
    },
    {
        title: "Concerning bearing fruits",
        message: "May you experience no form of wasted effort in this year. You will see the fruits of your labour and in grace, they will multiply a fourfold.",
    },
    {
        title: "Concerning your present incapabilities",
        message: "I pray that God prunes you and sheds off every part of you that doesn't look like Him.",
    },
    {
        title: "Concerning your walk with God",
        message: "May your hunger for God be greater than your hunger for the world. May your desires be replaced with His desires and may His glory shine through you.",
    },
    {
        title: "Concerning your mind",
        message: "May you overthink a whole lot less this year, Simi. Rest on God and trust that He is holding you. Remember, you have a sound mind.",
    },
    {
        title: "Concerning your personal growth",
        message: "I don't know what metric you use to measure your growth but I hope that you grow into someone you're proud of. May you learn, unlearn, discover and flourish without losing the things that make you beautifully you.",
    },
    {
        title: "Concerning your new adventures",
        message: "I hope 2027 is filled with one fun adventure to the other. May your smile never leave your face and may your days be filled with laughter.",
    },
    {
        title: "Concerning your family",
        message: "I pray that God will you keep your family in love, good health and long life.",
    },
    {
        title: "Concerning your secret desires",
        message: "I pray that you see all our prayers and wishes come true. Like miracles on a Sunday Morning.",
    },
    {
        title: "Concerning your entire life",
        message: "Oh my love. May you watch your life blossom like flowers in spring.",
    }
]
const envelopeGrid = document.getElementById("envelopeGrid");
wishes.forEach((wish, index) => 
{
    const envelope = document.createElement("button"); 
    envelope.classList.add("envelope");
    envelope.type = "button";
    envelope.innerHTML = `
        <span class="envelope-heart">&#10084;</span>
        <span class="envelope-number">Wish ${index + 2}</span>
        `;
    envelopeGrid.appendChild(envelope);
});
const messageModal = document.getElementById("messageModal");
const wishTitle = document.getElementById("wishTitle");
const messageContent = document.getElementById("messageContent");
const closeModal = document.getElementById("closeModal");
const envelopes = document.querySelectorAll(".envelope");
envelopes.forEach((envelope, index) =>
{
    envelope.addEventListener("click", () => {
        wishTitle.textContent = wishes[index].title;
        messageContent.textContent = wishes[index].message;
        messageModal.hidden = false;
    });
});
closeModal.addEventListener("click", () => {
    messageModal.hidden = true;
});
document.querySelectorAll(".envelope").forEach(envelope => {
    envelope.addEventListener("click", function() {
        // Open message
    });
});
const quizQuestions = [
    {
        word: "Ìràwọ̀ òwúrọ̀",
        options: [
            "Evening star",
            "Morning star",
            "Beautiful flower"
        ],
        answer: "Morning star"
    },
    {
        word: "Ọ̀rẹ́ mi ọ̀wọ́n",
        options: [
            "My precious friend",
            "My younger sibling",
            "My teacher"
        ],
        answer: "My precious friend"
    },
    {
        word: "Ayọ̀ mi",
        options: [
            "My home",
            "My joy",
            "My treasure"
        ],
        answer: "My joy"
    },
    {
        word: "Mo mọyì rẹ",
        options: [
            "I miss you",
            "I appreciate you",
            "I forgive you"
        ],
        answer: "I appreciate you"
    },
    {
        word: "Ọmọ ìyebíye",
        options: [
            "A precious child",
            "A beautiful flower",
            "A clever person"
        ],
        answer: "A precious child"
    }
];

let currentQuestion = 0;
let score = 0;

const yorubaWord = document.getElementById("yorubaWord");
const answerOptions = document.getElementById("answerOptions");
const feedback = document.getElementById("feedback");
const nextQuestion = document.getElementById("nextQuestion");

function loadQuestion() {
    const question = quizQuestions[currentQuestion];

    document.getElementById("questionNumber").textContent =
        `Question ${currentQuestion + 1} of ${quizQuestions.length}`;

    yorubaWord.textContent = question.word;
    answerOptions.innerHTML = "";
    feedback.textContent = "";
    nextQuestion.disabled = true;

    question.options.forEach(option => {
        const button = document.createElement("button");

        button.textContent = option;
        button.classList.add("answer-option");

        button.addEventListener("click", function() {
            checkAnswer(button, option);
        });

        answerOptions.appendChild(button);
    });
}

function checkAnswer(button, selectedAnswer) {
    const question = quizQuestions[currentQuestion];
    const buttons = document.querySelectorAll(".answer-option");

    buttons.forEach(btn => {
        btn.disabled = true;
    });

    if (selectedAnswer === question.answer) {
        score++;
        button.classList.add("correct");
        feedback.textContent = "Correct! Ẹ kú oríire! 🎉";
    } else {
        button.classList.add("wrong");
        feedback.textContent =
            `Not quite! The answer is: ${question.answer}`;

        buttons.forEach(btn => {
            if (btn.textContent === question.answer) {
                btn.classList.add("correct");
            }
        });
    }

    nextQuestion.disabled = false;
}

nextQuestion.addEventListener("click", function() {
    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {
        loadQuestion();
    } else {
        document.getElementById("quizContent").hidden = true;
        document.getElementById("quizResult").hidden = false;

        document.getElementById("finalScore").textContent =
            `You scored ${score} out of ${quizQuestions.length}!`;
    }
});

loadQuestion();