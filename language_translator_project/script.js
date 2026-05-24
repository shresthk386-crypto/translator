const translateBtn = document.getElementById('translateBtn');
const copyBtn = document.getElementById('copyBtn');
const sourceText = document.getElementById('sourceText');
const targetText = document.getElementById('targetText');
const sourceLang = document.getElementById('sourceLang');
const targetLang = document.getElementById('targetLang');

// Source placeholders
const sourcePlaceholders = {
    en: "Type text here...",
    es: "Escribe el texto aquí...",
    fr: "Tapez le texte ici...",
    de: "Text hier eingeben..."
};

// Target placeholders
const targetPlaceholders = {
    hi: "आपका अनुवाद यहाँ दिखाई देगा...",
    en: "Your translation will appear here...",
    es: "Tu traducción aparecerá aquí...",
    ar: "ستظهر الترجمة هنا..."
};

// Source language change
sourceLang.addEventListener('change', () => {

    const selectedSource = sourceLang.value;

    sourceText.placeholder =
        sourcePlaceholders[selectedSource] || "Type text here...";
});

// Target language change
targetLang.addEventListener('change', () => {

    const selectedTarget = targetLang.value;

    targetText.placeholder =
        targetPlaceholders[selectedTarget] ||
        "Your translation will appear here...";
});


translateBtn.addEventListener('click', async () => {

    const text = sourceText.value.trim();
    const from = sourceLang.value;
    const to = targetLang.value;

    if (!text) {
        alert("Please enter text first!");
        return;
    }

    targetText.value = "Translating...";

    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${from}&tl=${to}&dt=t&q=${encodeURIComponent(text)}`;

    try {

        const response = await fetch(url);
        const result = await response.json();

        let translatedText = "";

        result[0].forEach(item => {
            translatedText += item[0];
        });

        targetText.value = translatedText;

    } catch (error) {

        console.error(error);
        targetText.value = "";
        alert("Translation failed. Check your internet connection.");
    }
});

copyBtn.addEventListener('click', () => {

    if (!targetText.value) {
        alert("No translated text to copy!");
        return;
    }

    navigator.clipboard.writeText(targetText.value);
    alert("Copied to clipboard!");
});
