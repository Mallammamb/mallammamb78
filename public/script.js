
function startLearning() {
    document.getElementById("tutor").hidden = false;
    document.getElementById("tutor").scrollIntoView({
        behavior: "smooth"
    });
}

function submitAnswer() {
    const answer = document.getElementById("answer").value.trim();
    const response = document.getElementById("response");

    if (answer === "") {
        response.textContent = "Please enter your answer first.";
        return;
    }

    response.textContent =
        "Thanks for your attempt! Our AI tutoring system will be connected in the next step.";
}

function showSolution() {
    document.getElementById("response").textContent =
        "Reference solution: The middle indices are 4, 6, 5. " +
        "The corresponding elements are 23, 38, 31. " +
        "The target 31 is found at index 5 after inspecting 3 middle elements.";
}
