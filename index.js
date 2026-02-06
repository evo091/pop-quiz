let quizScore = 0

alert(`Hello! Please answer 3 multiple choice questions. You'll receive your score at the end!`);

let question1 = prompt(`Question 1: Who was Batman's first Robin?\n1. Dick Grayson\n2. Damien Wayne\n3. Jason Todd`);

if (question1 === '1') {
    quizScore += 1;
}

let question2 = prompt(`Question 2: What is the name of the interdimensional imp that torments Superman?\n1. Bizarro\n2. Mister Myxyzptlk\n3. Mix Master General`);

if (question2 === `2`) {
    quizScore += 1;
}

let question3 = prompt(`Question 3: Who is considered DC's Trinity?\n1. Superman, Flash, Green Lantern\n2. Batman, Martian Manhunter, Orion\n3.Batman, Wonder Woman, Superman\n4. Aquaman, Flash, Hawkgirl`);

if (question3 === `3`) {
    quizScore += 1;
}

if (quizScore === 3) {
    alert("Congratulations! You got them all correct!");
}
    else if (quizScore > 0) {
        alert("Almost! Good work!");
        console.log(quizScore)
    }

    else {
        alert("Better luck next time :(");
    }