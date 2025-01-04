function checkAnswer(button, answerType) {
    
    const buttons = button.parentElement.getElementsByClassName('answer-btn');
    for (let btn of buttons) {
        btn.disabled = true; 
    }

    
    if (answerType === 'correct') {
        button.classList.add('correct');
    } else {
        button.classList.add('incorrect');
    }
}

function submitQuiz() {
    alert("Your quiz has been submitted! (This can be customized for showing scores)");
}
