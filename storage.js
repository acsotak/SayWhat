function getSavedPhrases() {
    const storedPhrases = localStorage.getItem("savedPhrases");

    if (storedPhrases === null) {
        return [];
    }

    return JSON.parse(storedPhrases);
}

function savePhrase(expression, explanation) {
    const savedPhrases = getSavedPhrases();

    const alreadySaved = savedPhrases.some(
        phrase => phrase.expression === expression &&
                  phrase.explanation === explanation
    );

    if (alreadySaved) {
        return false;
    }

    savedPhrases.push({
        expression: expression,
        explanation: explanation
    });

    localStorage.setItem(
        "savedPhrases", 
        JSON.stringify(savedPhrases)
    );

    return true;
}