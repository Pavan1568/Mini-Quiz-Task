$(document).ready(function () {

    var username = "";
    var index = 0;
    var score = 0;

    var questionTime = 60;
    var totalTime = 600;

    var qTimer;
    var totalTimer;

    var questions = [
        {
            q: "Which language runs in the browser?",
            o: ["Python", "Java", "C", "JavaScript"],
            a: 3
        },
        {
            q: "Which is not a programming language?",
            o: ["HTML", "Python", "Java", "C"],
            a: 0
        },
        {
            q: "CSS is used for?",
            o: ["Logic", "Database", "Styling", "Server"],
            a: 2
        },
        {
            q: "Which tag is used for JavaScript?",
            o: ["<js>", "<javascript>", "<script>", "<code>"],
            a: 2
        },
        {
            q: "JavaScript was created by?",
            o: ["Google", "Microsoft", "Netscape", "Amazon"],
            a: 2
        }
    ];

    $("#startBtn").click(function () {
        username = $("#username").val();

        if (username === "") {
            alert("Please enter your name");
            return;
        }

        $("#namePage").hide();
        $("#instructionPage").show();
    });

    $("#beginQuiz").click(function () {
        $("#instructionPage").hide();
        $("#quizPage").show();
        loadQuestion();
        startTotalTimer();
    });

    function loadQuestion() {
        $("#question").text(questions[index].q);
        $("#opt0").text(questions[index].o[0]);
        $("#opt1").text(questions[index].o[1]);
        $("#opt2").text(questions[index].o[2]);
        $("#opt3").text(questions[index].o[3]);

        $("input[name='option']").prop("checked", false);
        $("#progress").text("Question " + (index + 1) + " of " + questions.length);

        resetQuestionTimer();
    }

    function resetQuestionTimer() {
        clearInterval(qTimer);
        questionTime = 60;
        $("#qTime").text(questionTime);

        qTimer = setInterval(function () {
            questionTime--;
            $("#qTime").text(questionTime);

            if (questionTime === 0) {
                nextQuestion();
            }
        }, 1000);
    }

    function nextQuestion() {
        clearInterval(qTimer);

        var selected = $("input[name='option']:checked").val();
        if (selected != undefined && selected == questions[index].a) {
            score++;
        }

        index++;

        if (index < questions.length) {
            loadQuestion();
        } else {
            finishQuiz();
        }
    }

    $("#nextBtn").click(function () {
        nextQuestion();
    });

    function startTotalTimer() {
        totalTimer = setInterval(function () {
            totalTime--;
            $("#tTime").text(totalTime);

            if (totalTime === 0) {
                finishQuiz();
            }
        }, 1000);
    }

    function finishQuiz() {
        clearInterval(qTimer);
        clearInterval(totalTimer);

        $("#quizPage").html(
            "<h2>Quiz Completed</h2>" +
            "<p>Name: " + username + "</p>" +
            "<p>Score: " + score + " / " + questions.length + "</p>"
        );
    }

});
