
const quizQuestions = [
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },
    {
        question: "Which language is used for styling web pages?",
        answer: "css"
    },
    {
        question: "Which language makes websites interactive?",
        answer: "javascript"
    },
    {
        question: "Which keyword is used to declare a constant in JavaScript?",
        answer: "const"
    },
    {
        question: "Which method converts a string into lowercase?",
        answer: "tolowercase"
    }
];

function runQuiz() {

    let score = 0;

    alert("Welcome to the JavaScript Quiz Game!\nYou have 5 questions. Let's begin!");

    for (let i = 0; i < quizQuestions.length; i++) {

        let userAnswer = prompt(
            "Question " + (i + 1) + ":\n" + quizQuestions[i].question
        );

        userAnswer = (userAnswer || "").toLowerCase().trim();

        if (userAnswer === quizQuestions[i].answer) {

            score++;

            alert("Correct Answer! Well Done!");

        } else {

            alert(
                "Wrong Answer!\nCorrect Answer: " +
                quizQuestions[i].answer
            );

        }
    }

    alert(
        "QUIZ COMPLETED!\n\n" +
        "Your Final Score: " + score + " / " + quizQuestions.length +
        "\n\nPercentage: " + (score / quizQuestions.length * 100) + "%"
    );

}

runQuiz();
