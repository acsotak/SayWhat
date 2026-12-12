const suggestedPhrasesList = document.getElementById("suggestedPhrasesList");
const suggestedPhrases = getSuggestedPhrases();

if (suggestedPhrases.length === 0) {
    suggestedPhrasesList.textContent = "Nothing suggested yet";
}
else {
    suggestedPhrases.forEach(phrase => {
        const phraseCard = document.createElement("div");
        phraseCard.className = "savedPhraseCard";

        const expression = document.createElement("h2");
        expression.textContent = phrase.expression;

        phraseCard.appendChild(expression);
        suggestedPhrasesList.appendChild(phraseCard);
    });
}