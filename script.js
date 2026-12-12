const textForm = document.getElementById("textForm");
const promptStart = document.getElementById("promptStart");
const saveButton = document.getElementById("saveButton");
const inputHeading = document.getElementById("inputHeading");
const exitButton = document.getElementById("exitButton");

let currentExpression = null;
let currentExplanation = null;

const feedbackQuestion = document.getElementById("feedbackQuestion");
const feedbackOptions = document.getElementById("feedbackOptions");
const feedbackYes = document.getElementById("feedbackYes");
const feedbackNo = document.getElementById("feedbackNo");
const feedbackResult = document.getElementById("feedbackResult");

let feedbackRound = 0;
let barrierScores = {
    delivery: 0,
    contextual: 0
};

textForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const userInput = promptStart.value.trim();

    if (userInput === "") {
        return;
    }

    let data;

    try {
        const response = await fetch("/analyze", {
            method: "POST",
            headers: {
            "Content-Type": "application/json"
            },
            body: JSON.stringify({ text: userInput })
        });

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        data = await response.json();

        console.log("Backend response:", data);

    } catch (error) {
        console.error("Backend request failed:", error);
        return;
    }

    resetFeedback();
    const recognized = data.recognized;
    if (recognized) {
        document.body.classList.remove("unrecognized");
        saveButton.textContent = "♡ Save this phrase";

        const supportedInterpretations = data["interpretation results"]
            .filter(result => result.supported);

        const displayedInterpretations = 
            supportedInterpretations.length === 1
                ? data.details.interpretations.filter(
                    interpretation => interpretation.id === supportedInterpretations[0].id
                )
                : data.details.interpretations;

        document.getElementById("resultDefinition").textContent = 
            displayedInterpretations
                .map(interpretation => interpretation.meaning)
                .join("\n\n");
     
        currentExpression = data.expression;
        currentExplanation = document.getElementById("resultDefinition").textContent;

        const toneTags = document.getElementById("toneTags");

        toneTags.replaceChildren();

        displayedInterpretations.forEach(tone => {
            const tag = document.createElement("span");

            tag.textContent = 
                tone.id.charAt(0).toUpperCase() +
                tone.id.slice(1);

            toneTags.appendChild(tag);
        });

        document.getElementById("exampleText").textContent =
            displayedInterpretations
                .map(interpretation => interpretation.example)
                .join("\n\n");
    }

    else {
        document.body.classList.add("unrecognized");
        saveButton.textContent = "+ Suggest this phrase";
        currentExpression = null;
        currentExplanation = null;
    }

    inputHeading.classList.remove(
        "expression-highlight", "expression-isolated"
    );

    inputHeading.replaceChildren();

    if (recognized) {
        const expression = data.expression;

        const startIndex = userInput.toLowerCase()
            .indexOf(expression.toLowerCase());

        const endIndex = startIndex + expression.length;

        const beforeText = document.createElement("span");
        beforeText.className = "surrounding-text";
        beforeText.textContent = userInput.slice(0, startIndex);

        const recognizedText = document.createElement("span");
        recognizedText.className = "recognized-expression";
        recognizedText.textContent = userInput.slice(startIndex, endIndex);

        const afterText = document.createElement("span");
        afterText.className = "surrounding-text";
        afterText.textContent = userInput.slice(endIndex);

        inputHeading.append(beforeText, recognizedText, afterText);
    }
    
    else {
        inputHeading.textContent = userInput;
    }

    document.body.classList.add("response-active");

    setTimeout(function() {
        document.body.classList.add("loading-finish");

        setTimeout(function() {
            const responseLabel = document.getElementById("responseLabel");
            
            responseLabel.style.opacity = "0";
            responseLabel.textContent = "RESULTS READY";
            responseLabel.classList.add("label-pop");

            document.body.classList.add("results-active");

            if (recognized) {
                inputHeading.classList.add("expression-highlight");

                setTimeout(function() {
                    inputHeading.classList.add("expression-isolated");

                    setTimeout(function() {
                        const phrase = inputHeading.querySelector(".recognized-expression");

                        const phrasePosition = phrase.getBoundingClientRect();

                        const headingPosition = inputHeading.getBoundingClientRect();

                        const distance =
                            headingPosition.left + headingPosition.width / 2 -
                            (phrasePosition.left + phrasePosition.width / 2);

                        phrase.animate([
                            {transform: "translateX(0) scale(1)"},
                            {transform: `translateX(${distance}px) scale(1.4)`}
                        ], {
                            duration: 1000,
                            easing: "ease-in-out",
                            fill: "forwards"
                        });
                    }, 800);
                }, 1000);
            }

        }, 800);
        
    }, 3000);
});

saveButton.addEventListener("click", function () {
    if (document.body.classList.contains("unrecognized")) {
        suggestPhrase(inputHeading.textContent.trim());

        saveButton.textContent = "✓ Phrase suggested";
        return;
    }

    if (currentExpression === null) {
        return;
    }

    savePhrase(currentExpression, currentExplanation);

    saveButton.textContent = "♥ Phrase saved";
});

function handleFeedback(answer) {
    if (feedbackRound === 0) {
        if (answer === "yes") {
            feedbackQuestion.textContent = "Thanks for your feedback!";
            feedbackOptions.style.display = "none";
            return;
        }

        feedbackQuestion.textContent =
            "Let's figure out why. Was the speaker speaking clearly?";

        feedbackRound = 1;
    }

    else if (feedbackRound === 1) {
        if (answer === "no") {
            barrierScores.delivery += 1;
        }

        feedbackQuestion.textContent =
            "Did the expression seem appropriate for the situation?";

        feedbackRound = 2;
    }

    else if (feedbackRound === 2) {
        if (answer === "no") {
            barrierScores.contextual += 1;
        }

        displayBarriers();
    }
}

feedbackYes.addEventListener("click", function() {
    handleFeedback("yes");
});

feedbackNo.addEventListener("click", function() {
    handleFeedback("no");
});

function displayBarriers() {
    const findings = [];

    if (barrierScores.delivery > 0) {
        findings.push(
            "Delivery barrier: The speaker's delivery may have contributed to the confusion."
        );
    }

    if (barrierScores.contextual > 0) {
        findings.push(
            "Contextual barrier: The expression may have seemed inconsistent with the situation."
        );
    }

    if (findings.length === 0) {
        findings.push(
            "So... bad news. We investigated why you're confused, and now we're also confused. We might need a little more context to crack this one."
        );
    }

    feedbackQuestion.textContent = "Here's what we found:";
    feedbackOptions.style.display = "none";

    feedbackResult.textContent = findings.join("\n\n");
    feedbackResult.hidden = false;
}

function resetFeedback() {
    feedbackRound = 0;

    barrierScores.delivery = 0;
    barrierScores.contextual = 0;

    feedbackQuestion.textContent = "Was this helpful?";
    feedbackOptions.style.display = "flex";

    feedbackResult.textContent = "";
    feedbackResult.hidden = true;
}

exitButton.addEventListener("click", function() {
        document.body.classList.remove("response-active");
        document.body.classList.remove("results-active");
        document.body.classList.remove("loading-finish");
        document.body.classList.remove("unrecognized");

        const responseLabel = document.getElementById("responseLabel");

        responseLabel.textContent = "INVESTIGATING";
        responseLabel.style.opacity = "1";
        responseLabel.classList.remove("label-pop");

        promptStart.value = "";
    });

document.getElementById("newButton").addEventListener("click", function() {
    exitButton.click();
});