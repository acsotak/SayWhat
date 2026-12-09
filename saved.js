const savedPhrasesList = document.getElementById("savedPhrasesList");
const savedPhrases = getSavedPhrases();

if (savedPhrases.length === 0) {
    savedPhrasesList.textContent = "Nothing saved yet";
}
else {
    savedPhrases.forEach(phrase => {
        const phraseCard = document.createElement("div");
        phraseCard.className = "savedPhraseCard";

        const expression = document.createElement("h2");
        expression.textContent = phrase.expression;

        const explanation = document.createElement("p");
        explanation.textContent = phrase.explanation;

        phraseCard.append(expression, explanation);
        savedPhrasesList.appendChild(phraseCard);
    });
}