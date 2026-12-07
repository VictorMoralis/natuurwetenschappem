const exercisesData = [
    {
        id: "oef1",
        section: "deel1",
        sectionLabel: "Deel 1: Jongen of meisje?",
        title: "Oefening 1 - Primair of secundair?",
        type: "select",
        options: ["primair", "secundair"],
        questions: [
            { id: "1a", text: "a) teelballen", answer: "primair" },
            { id: "1b", text: "b) baardgroei", answer: "secundair" },
            { id: "1c", text: "c) baarmoeder", answer: "primair" },
            { id: "1d", text: "d) borsten", answer: "secundair" },
            { id: "1e", text: "e) zware stem", answer: "secundair" }
        ]
    },
    {
        id: "oef2",
        section: "deel1",
        sectionLabel: "Deel 1: Jongen of meisje?",
        title: "Oefening 2 - Eicel en zaadcel",
        type: "open",
        questions: [
            {
                id: "2a",
                text: "a) Welke cel is de grootste cel van het menselijk lichaam?",
                modelAnswer: "De eicel."
            },
            {
                id: "2b",
                text: "b) Waarom heeft de eicel zo veel cytoplasma?",
                modelAnswer: "Het cytoplasma bevat reservevoedsel om de bevruchte eicel en later het embryo van energie te voorzien."
            },
            {
                id: "2c",
                text: "c) Waarvoor dienen de mitochondriën in de hals van de zaadcel?",
                modelAnswer: "Ze leveren energie zodat de staart kan bewegen."
            },
            {
                id: "2d",
                text: "d) Wat zit er in de kop van de zaadcel, en waarvoor dient dat?",
                modelAnswer: "Het DNA en een enzym dat de eiwitlaag van de eicel afbreekt, zodat de zaadcel de eicel kan binnendringen."
            }
        ]
    },
    {
        id: "oef3",
        section: "deel1",
        sectionLabel: "Deel 1: Jongen of meisje?",
        title: "Oefening 3 - Begrippen",
        legend: "<strong>Legende:</strong> A = op wie je verliefd wordt &bull; B = lichamelijke kenmerken van zowel jongen als meisje &bull; C = hoe je je gender laat zien aan anderen &bull; D = wie je je voelt",
        type: "select",
        options: ["A", "B", "C", "D"],
        questions: [
            { id: "3_1", text: "1) genderidentiteit", answer: "D" },
            { id: "3_2", text: "2) genderexpressie", answer: "C" },
            { id: "3_3", text: "3) seksuele oriëntatie", answer: "A" },
            { id: "3_4", text: "4) interseks", answer: "B" }
        ]
    },
    {
        id: "oef4",
        section: "deel2",
        sectionLabel: "Deel 2: Hormonen",
        title: "Oefening 4 - Hypofyse en hormonen",
        type: "open",
        questions: [
            {
                id: "4a",
                text: "a) Waar ligt de hypofyse?",
                modelAnswer: "Onderaan de hersenen."
            },
            {
                id: "4b",
                text: "b) Wat doen FSH en LH bij de vrouw?",
                modelAnswer: "FSH laat de eicellen in de eierstok groeien en rijpen. LH zorgt voor de eisprong en beïnvloedt de aanmaak van geslachtshormonen."
            },
            {
                id: "4c",
                text: "c) Welk geslachtshormoon maakt de man vooral aan? Waar? Geef één functie.",
                modelAnswer: "Testosteron, in de teelballen. Functie: bijvoorbeeld vorming van zaadcellen, of zorgen voor secundaire geslachtskenmerken (baard, zware stem)."
            }
        ]
    },
    {
        id: "oef5",
        section: "deel2",
        sectionLabel: "Deel 2: Hormonen",
        title: "Oefening 5 - De menstruatiecyclus",
        legend: "Een vrouw heeft een regelmatige cyclus van 28 dagen. Haar menstruatie begint op 3 maart (dag 1).",
        type: "open",
        questions: [
            {
                id: "5a",
                text: "a) Op welke dag van de cyclus is de eisprong ongeveer? Welke datum is dat?",
                modelAnswer: "Rond dag 14 → 16 maart."
            },
            {
                id: "5b",
                text: "b) Hoelang leeft de eicel na de eisprong?",
                modelAnswer: "24 uur."
            },
            {
                id: "5c",
                text: "c) Wat gebeurt er met het baarmoederslijmvlies als de eicel niet bevrucht wordt? Waarom?",
                modelAnswer: "Het wordt afgestoten (menstruatie), omdat het geel lichaam verdwijnt en er minder progesteron (en oestrogeen) is."
            },
            {
                id: "5d",
                text: "d) Een andere vrouw heeft een onregelmatige cyclus. Hoe bereken je dan ongeveer de eisprong?",
                modelAnswer: "Tel 14 dagen terug vanaf de (verwachte) volgende menstruatie."
            }
        ]
    },
    {
        id: "oef6",
        section: "deel2",
        sectionLabel: "Deel 2: Hormonen",
        title: "Oefening 6 - Menopauze",
        type: "open",
        questions: [
            {
                id: "6a",
                text: "a) Rond welke leeftijd begint de menopauze?",
                modelAnswer: "Rond 45 - 55 jaar."
            },
            {
                id: "6b",
                text: "b) Wat is het gevolg voor de vruchtbaarheid? Geef ook twee ongemakken.",
                modelAnswer: "De vrouw is niet meer vruchtbaar (geen eisprong, geen menstruatie). Ongemakken: bijvoorbeeld opvliegers, slecht slapen, stemmingswisselingen, botontkalking."
            }
        ]
    },
    {
        id: "oef7",
        section: "deel3",
        sectionLabel: "Deel 3: Van één cel tot baby",
        title: "Oefening 7 - Bevruchting en innesteling",
        type: "open",
        questions: [
            {
                id: "7a",
                text: "a) Waar gebeurt de bevruchting precies?",
                modelAnswer: "In het begin van de eileider."
            },
            {
                id: "7b",
                text: "b) Wat is de functie van het bevruchtingsmembraan?",
                modelAnswer: "Het zorgt dat geen andere zaadcellen de eicel nog kunnen binnendringen."
            },
            {
                id: "7c",
                text: "c) Hoeveel chromosomen heeft een zaadcel, een eicel en een bevruchte eicel?",
                modelAnswer: "Zaadcel: 23, eicel: 23, bevruchte eicel: 46."
            },
            {
                id: "7d",
                text: "d) Wanneer gebeurt de innesteling?",
                modelAnswer: "Tussen dag 5 en 12 na de bevruchting (duurt ± 1 week)."
            },
            {
                id: "7e",
                text: "e) Waarin ontwikkelen de trophoblast en de embryoblast zich later?",
                modelAnswer: "Trophoblast → placenta; embryoblast (kiemschijf) → embryo."
            }
        ]
    },
    {
        id: "oef8",
        section: "deel3",
        sectionLabel: "Deel 3: Van één cel tot baby",
        title: "Oefening 8 - Embryo of foetus?",
        type: "mixed",
        questions: [
            { id: "8a", type: "select", options: ["embryo", "foetus"], text: "a) Alle organen worden aangelegd.", answer: "embryo" },
            { id: "8b", type: "select", options: ["embryo", "foetus"], text: "b) Het geslacht is zichtbaar op de echo.", answer: "foetus" },
            { id: "8c", type: "select", options: ["embryo", "foetus"], text: "c) Dit is de periode van de eerste 8 weken.", answer: "embryo" },
            { id: "8d", type: "select", options: ["embryo", "foetus"], text: "d) De moeder voelt de baby schoppen.", answer: "foetus" },
            { id: "8e", type: "select", options: ["embryo", "foetus"], text: "e) Dit is de meest kwetsbare periode.", answer: "embryo" },
            { id: "8f", type: "open", text: "f) Vanaf hoeveel weken is een foetus levensvatbaar?", modelAnswer: "Vanaf 24 weken." }
        ]
    },
    {
        id: "oef9",
        section: "deel3",
        sectionLabel: "Deel 3: Van één cel tot baby",
        title: "Oefening 9 - Placenta en geboorte",
        type: "open",
        questions: [
            {
                id: "9a",
                text: "a) Leg uit waarom de placenta zowel een doorgeefluik als een barrière is. Geef telkens een voorbeeld.",
                modelAnswer: "Doorgeefluik: voedingsstoffen, zuurstofgas en afweerstoffen gaan naar de baby; koolstofdioxide en afvalstoffen gaan naar de moeder. Barrière: het bloed van moeder en kind mengt niet en bepaalde stoffen en ziektekiemen worden tegengehouden."
            },
            {
                id: "9b",
                text: "b) Waarom mag een zwangere vrouw geen alcohol drinken?",
                modelAnswer: "Alcohol gaat door de placenta naar de baby en kan schade veroorzaken (bijvoorbeeld foetaal alcoholsyndroom)."
            },
            {
                id: "9c",
                text: "c) Zet de fasen van de geboorte in de juiste volgorde en noteer bij elke fase wat er gebeurt: uitdrijving - nageboorte - ontsluiting.",
                modelAnswer: "1. Ontsluiting: weeën, baarmoederhals gaat open, vruchtvliezen breken. 2. Uitdrijving: persweeën, baby wordt geboren, navelstreng wordt doorgeknipt. 3. Nageboorte: naweeën, placenta en vruchtvliezen komen naar buiten."
            }
        ]
    },
    {
        id: "oef10",
        section: "deel4",
        sectionLabel: "Deel 4: Anticonceptie en hulp bij zwanger worden",
        title: "Oefening 10 - Hormonaal of niet-hormonaal?",
        type: "mixed",
        questions: [
            { id: "10a", type: "select", options: ["hormonaal", "niet-hormonaal"], text: "a) de pil", answer: "hormonaal" },
            { id: "10b", type: "select", options: ["hormonaal", "niet-hormonaal"], text: "b) het condoom", answer: "niet-hormonaal" },
            { id: "10c", type: "select", options: ["hormonaal", "niet-hormonaal"], text: "c) de prikpil", answer: "hormonaal" },
            { id: "10d", type: "select", options: ["hormonaal", "niet-hormonaal"], text: "d) het koperspiraaltje", answer: "niet-hormonaal" },
            { id: "10e", type: "select", options: ["hormonaal", "niet-hormonaal"], text: "e) het hormoonstaafje", answer: "hormonaal" },
            { id: "10f", type: "select", options: ["hormonaal", "niet-hormonaal"], text: "f) sterilisatie", answer: "niet-hormonaal" },
            { id: "10g", type: "open", text: "g) Welk middel beschermt ook tegen soa's?", modelAnswer: "Het condoom." },
            { id: "10h", type: "open", text: "h) Waarom is coïtus interruptus een onveilige methode?", modelAnswer: "Er kunnen al zaadcellen vrijkomen vóór de zaadlozing, en de man trekt zich soms niet op tijd terug." }
        ]
    },
    {
        id: "oef11",
        section: "deel4",
        sectionLabel: "Deel 4: Anticonceptie en hulp bij zwanger worden",
        title: "Oefening 11 - Hulp bij zwanger worden",
        type: "open",
        questions: [
            {
                id: "11a",
                text: "a) Wat is het verschil tussen IVF en KI?",
                modelAnswer: "Bij IVF worden eicellen uit het lichaam gehaald en buiten het lichaam bevrucht; het embryo wordt terug in de baarmoeder geplaatst. Bij KI worden zaadcellen rechtstreeks in de baarmoeder gebracht; de bevruchting gebeurt in het lichaam."
            },
            {
                id: "11b",
                text: "b) Noem de drie soorten donatie.",
                modelAnswer: "Spermadonatie, eiceldonatie en embryodonatie."
            }
        ]
    },
    {
        id: "oef12",
        section: "thema2",
        sectionLabel: "Thema 2: Voedingsstoffen",
        title: "Oefening 12 - Bouwstoffen, brandstoffen of beschermende stoffen?",
        type: "mixed",
        questions: [
            { id: "12a", type: "select", options: ["bouwstoffen", "brandstoffen", "beschermende stoffen"], text: "a) eiwitten", answer: "bouwstoffen" },
            { id: "12b", type: "select", options: ["bouwstoffen", "brandstoffen", "beschermende stoffen"], text: "b) vetten", answer: "brandstoffen" },
            { id: "12c", type: "select", options: ["bouwstoffen", "brandstoffen", "beschermende stoffen"], text: "c) vitaminen", answer: "beschermende stoffen" },
            { id: "12d", type: "select", options: ["bouwstoffen", "brandstoffen", "beschermende stoffen"], text: "d) koolhydraten (suikers)", answer: "brandstoffen" },
            { id: "12e", type: "open", text: "e) Waarom is het belangrijk om gevarieerd te eten?", modelAnswer: "Geen enkel voedingsmiddel bevat alle voedingsstoffen. Door gevarieerd te eten krijg je ze allemaal binnen." },
            { id: "12f", type: "open", text: "f) Wat is het verschil tussen hypovitaminose en hypervitaminose?", modelAnswer: "Hypovitaminose = een tekort aan een vitamine (vb. scheurbuik). Hypervitaminose = te veel van een vitamine (vergiftiging)." }
        ]
    },
    {
        id: "oef13",
        section: "thema2",
        sectionLabel: "Thema 2: Voedingsstoffen",
        title: "Oefening 13 - Het etiket",
        type: "open",
        questions: [
            {
                id: "13a",
                text: "a) Noem vijf zaken die verplicht op een voedingsetiket staan.",
                modelAnswer: "Vijf van: naam, ingrediëntenlijst, allergenen, voedingswaarde, nettohoeveelheid, houdbaarheidsdatum, bewaarvoorschriften, gebruiksaanwijzing, naam/adres fabrikant, land van oorsprong."
            },
            {
                id: "13b",
                text: "b) Wat is het verschil tussen de Nutri-Score en de Eco-Score?",
                modelAnswer: "De Nutri-Score zegt hoe gezond een product is binnen zijn productgroep. De Eco-Score zegt hoe milieuvriendelijk het is."
            },
            {
                id: "13c",
                text: "c) Een reep chocolade levert 540 kcal per 100 g. Een portie is 20 g. Hoeveel kcal eet je per portie? Toon je berekening.",
                modelAnswer: "540 x 20 / 100 = 108 kcal."
            },
            {
                id: "13d",
                text: "d) Van welke factoren hangt je dagelijkse energiebehoefte af? Noem er drie.",
                modelAnswer: "Leeftijd, geslacht, lichaamslengte, hoeveel je beweegt (drie ervan)."
            }
        ]
    },
    {
        id: "oef14",
        section: "thema2",
        sectionLabel: "Thema 2: Voedingsstoffen",
        title: "Oefening 14 - E-nummers",
        type: "mixed",
        questions: [
            { id: "14a", type: "select", options: ["kleurstof", "bewaarmiddel", "antioxidant", "emulgator/verdikkingsmiddel"], text: "a) E102", answer: "kleurstof" },
            { id: "14b", type: "select", options: ["kleurstof", "bewaarmiddel", "antioxidant", "emulgator/verdikkingsmiddel"], text: "b) E211", answer: "bewaarmiddel" },
            { id: "14c", type: "select", options: ["kleurstof", "bewaarmiddel", "antioxidant", "emulgator/verdikkingsmiddel"], text: "c) E300", answer: "antioxidant" },
            { id: "14d", type: "select", options: ["kleurstof", "bewaarmiddel", "antioxidant", "emulgator/verdikkingsmiddel"], text: "d) E471", answer: "emulgator/verdikkingsmiddel" },
            { id: "14e", type: "open", text: 'e) Juist of fout? "Van voedingsadditieven word je ziek." Verklaar.', modelAnswer: "Fout. Alleen stoffen op de positieve lijst van de FOD Volksgezondheid zijn toegelaten; ze worden streng gecontroleerd." }
        ]
    },
    {
        id: "oef15",
        section: "thema2",
        sectionLabel: "Thema 2: Voedingsstoffen",
        title: "Oefening 15 - Gevarensymbolen",
        type: "select",
        options: ["bijtend", "giftig", "schadelijk voor de gezondheid", "schadelijk voor het milieu"],
        questions: [
            { id: "15a", text: "a) GHS05", answer: "bijtend" },
            { id: "15b", text: "b) GHS06", answer: "giftig" },
            { id: "15c", text: "c) GHS08", answer: "schadelijk voor de gezondheid" },
            { id: "15d", text: "d) GHS09", answer: "schadelijk voor het milieu" }
        ]
    }
];

const randomizedQuestionIds = new Set([
    "1a", "1b", "1c", "1d",
    "8a", "8b", "8c", "8d", "8e", "8f",
    "10a", "10b", "10c", "10d", "10e", "10f", "10g", "10h",
    "12a", "12b", "12c", "12e", "12f",
    "14a", "14b", "14c", "14d", "14e",
    "15a", "15b", "15c", "15d"
]);

function shuffleArray(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function getQuestionsWithRandomizer(questions) {
    const randomIndices = [];
    const randomItems = [];

    questions.forEach((q, index) => {
        if (randomizedQuestionIds.has(q.id)) {
            randomIndices.push(index);
            randomItems.push(q);
        }
    });

    const shuffledItems = shuffleArray(randomItems);
    const result = [...questions];

    randomIndices.forEach((targetIndex, i) => {
        result[targetIndex] = shuffledItems[i];
    });

    return result;
}

const dutchStopwords = new Set([
    "de", "het", "een", "en", "van", "in", "op", "aan", "met", "voor", "door",
    "uit", "bij", "naar", "om", "als", "dan", "dat", "die", "dit", "deze",
    "is", "zijn", "was", "waren", "wordt", "worden", "heeft", "hebben", "had",
    "hadden", "kan", "kunnen", "zal", "zullen", "omdat", "want", "zodat",
    "ook", "meer", "minder", "zoals", "bijvoorbeeld", "vb", "of", "niet",
    "geen", "wel", "er", "je", "jouw", "hun", "zij", "ze", "hij"
]);

function normalizeText(str) {
    return (str || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function tokenizeKeywords(str) {
    return normalizeText(str)
        .split(" ")
        .filter(tok => tok.length > 1 && !dutchStopwords.has(tok));
}

function charBigrams(str) {
    const clean = normalizeText(str).replace(/\s+/g, "");
    const grams = new Set();
    if (clean.length < 2) {
        if (clean.length === 1) grams.add(clean);
        return grams;
    }
    for (let i = 0; i < clean.length - 1; i++) {
        grams.add(clean.slice(i, i + 2));
    }
    return grams;
}

function levenshteinSimilarity(a, b) {
    const s1 = normalizeText(a);
    const s2 = normalizeText(b);
    if (!s1.length && !s2.length) return 1;
    if (!s1.length || !s2.length) return 0;

    const dp = Array.from({ length: s1.length + 1 }, () => new Array(s2.length + 1).fill(0));
    for (let i = 0; i <= s1.length; i++) dp[i][0] = i;
    for (let j = 0; j <= s2.length; j++) dp[0][j] = j;

    for (let i = 1; i <= s1.length; i++) {
        for (let j = 1; j <= s2.length; j++) {
            const cost = s1[i - 1] === s2[j - 1] ? 0 : 1;
            dp[i][j] = Math.min(
                dp[i - 1][j] + 1,
                dp[i][j - 1] + 1,
                dp[i - 1][j - 1] + cost
            );
        }
    }
    const maxLen = Math.max(s1.length, s2.length);
    return 1 - dp[s1.length][s2.length] / maxLen;
}

function evaluateProximityAI(userAnswer, modelAnswer) {
    const userKeywords = new Set(tokenizeKeywords(userAnswer));
    const modelKeywords = [...new Set(tokenizeKeywords(modelAnswer))];

    const matchedKeywords = [];
    const missingKeywords = [];

    modelKeywords.forEach(kw => {
        if (userKeywords.has(kw)) {
            matchedKeywords.push(kw);
        } else {
            const stemMatch = [...userKeywords].some(uk => {
                const minLen = Math.min(uk.length, kw.length);
                return minLen >= 4 && uk.slice(0, minLen) === kw.slice(0, minLen);
            });
            if (stemMatch) {
                matchedKeywords.push(kw);
            } else {
                missingKeywords.push(kw);
            }
        }
    });

    const keywordCoverage = modelKeywords.length > 0
        ? matchedKeywords.length / modelKeywords.length
        : 0;

    const g1 = charBigrams(userAnswer);
    const g2 = charBigrams(modelAnswer);
    let overlapCount = 0;
    g1.forEach(gram => {
        if (g2.has(gram)) overlapCount++;
    });
    const unionCount = new Set([...g1, ...g2]).size || 1;
    const bigramScore = overlapCount / unionCount;

    const levScore = levenshteinSimilarity(userAnswer, modelAnswer);

    const rawScore = (keywordCoverage * 0.6) + (bigramScore * 0.25) + (levScore * 0.15);
    const scorePct = Math.min(100, Math.max(0, Math.round(rawScore * 100)));

    let verdict = "Nog aanvullen / herbekijken";
    let cssClass = "incorrect";
    if (scorePct >= 65) {
        verdict = "Sterke nabijheid bij het modelantwoord";
        cssClass = "correct";
    } else if (scorePct >= 35) {
        verdict = "Gedeeltelijke nabijheid — je zit op de goede weg";
        cssClass = "model";
    }

    return {
        scorePct,
        verdict,
        cssClass,
        matchedKeywords,
        missingKeywords: missingKeywords.slice(0, 6)
    };
}

const completedQuestions = new Set();
let totalQuestions = 0;

function initApp() {
    const container = document.getElementById("quiz-container");
    if (!container) return;
    container.innerHTML = "";
    totalQuestions = 0;

    exercisesData.forEach(exercise => {
        const card = document.createElement("section");
        card.className = "exercise-card";
        card.dataset.section = exercise.section;

        let headerHTML = `
            <div class="exercise-header">
                <h2>${exercise.title}</h2>
                <span class="badge">${exercise.sectionLabel}</span>
            </div>
        `;

        if (exercise.legend) {
            headerHTML += `<div class="legend-box">${exercise.legend}</div>`;
        }

        card.innerHTML = headerHTML;

        const orderedQuestions = getQuestionsWithRandomizer(exercise.questions);

        orderedQuestions.forEach(q => {
            totalQuestions++;
            const qType = q.type || exercise.type;
            const rawOptions = q.options || exercise.options || [];
            const qOptions = randomizedQuestionIds.has(q.id)
                ? shuffleArray(rawOptions)
                : [...rawOptions];

            const qBlock = document.createElement("div");
            qBlock.className = "question-block";

            const label = document.createElement("label");
            label.className = "question-label";
            label.htmlFor = `input-${q.id}`;
            label.textContent = q.text;
            qBlock.appendChild(label);

            const inputRow = document.createElement("div");
            inputRow.className = "input-row";

            const feedback = document.createElement("div");
            feedback.className = "feedback";
            feedback.id = `feedback-${q.id}`;

            if (qType === "select") {
                const select = document.createElement("select");
                select.id = `input-${q.id}`;

                const defaultOpt = document.createElement("option");
                defaultOpt.value = "";
                defaultOpt.textContent = "-- Kies een antwoord --";
                select.appendChild(defaultOpt);

                qOptions.forEach(opt => {
                    const optionEl = document.createElement("option");
                    optionEl.value = opt;
                    optionEl.textContent = opt;
                    select.appendChild(optionEl);
                });

                const checkBtn = document.createElement("button");
                checkBtn.type = "button";
                checkBtn.className = "btn-primary";
                checkBtn.textContent = "Controleer";
                checkBtn.addEventListener("click", () => {
                    if (!select.value) {
                        feedback.className = "feedback show incorrect";
                        feedback.textContent = "Selecteer eerst een antwoord uit de lijst.";
                        return;
                    }
                    if (select.value === q.answer) {
                        feedback.className = "feedback show correct";
                        feedback.innerHTML = `<strong>Juist!</strong> Het correcte antwoord is inderdaad <em>${q.answer}</em>.`;
                        markCompleted(q.id);
                    } else {
                        feedback.className = "feedback show incorrect";
                        feedback.innerHTML = `<strong>Niet helemaal juist.</strong> Jouw keuze: <em>${select.value}</em>. Probeer opnieuw!`;
                    }
                });

                inputRow.appendChild(select);
                inputRow.appendChild(checkBtn);
            } else if (qType === "mcq") {
                const mcqGroup = document.createElement("div");
                mcqGroup.className = "mcq-options";
                mcqGroup.style.display = "flex";
                mcqGroup.style.flexWrap = "wrap";
                mcqGroup.style.gap = "0.5rem";

                let selectedMcqValue = "";

                qOptions.forEach(opt => {
                    const optBtn = document.createElement("button");
                    optBtn.type = "button";
                    optBtn.className = "btn-secondary";
                    optBtn.style.color = "var(--text)";
                    optBtn.style.background = "var(--info-bg)";
                    optBtn.style.borderColor = "#cbd5e1";
                    optBtn.textContent = opt;

                    optBtn.addEventListener("click", () => {
                        selectedMcqValue = opt;
                        mcqGroup.querySelectorAll("button").forEach(b => {
                            b.style.background = "var(--info-bg)";
                            b.style.color = "var(--text)";
                            b.style.borderColor = "#cbd5e1";
                        });
                        optBtn.style.background = "var(--primary)";
                        optBtn.style.color = "#ffffff";
                        optBtn.style.borderColor = "var(--primary)";
                    });

                    mcqGroup.appendChild(optBtn);
                });

                const checkBtn = document.createElement("button");
                checkBtn.type = "button";
                checkBtn.className = "btn-primary";
                checkBtn.textContent = "Controleer";
                checkBtn.addEventListener("click", () => {
                    if (!selectedMcqValue) {
                        feedback.className = "feedback show incorrect";
                        feedback.textContent = "Kies eerst een meerkeuze-optie.";
                        return;
                    }
                    if (selectedMcqValue === q.answer) {
                        feedback.className = "feedback show correct";
                        feedback.innerHTML = `<strong>Juist!</strong> Het correcte antwoord is <em>${q.answer}</em>.`;
                        markCompleted(q.id);
                    } else {
                        feedback.className = "feedback show incorrect";
                        feedback.innerHTML = `<strong>Niet helemaal juist.</strong> Jouw keuze: <em>${selectedMcqValue}</em>. Probeer opnieuw!`;
                    }
                });

                inputRow.appendChild(mcqGroup);
                inputRow.appendChild(checkBtn);
            } else {
                const textarea = document.createElement("textarea");
                textarea.id = `input-${q.id}`;
                textarea.placeholder = "Typ hier jouw antwoord en klik op 'AI nabijheidscheck' of 'Toon modelantwoord'...";

                const aiBtn = document.createElement("button");
                aiBtn.type = "button";
                aiBtn.className = "btn-primary";
                aiBtn.textContent = "AI nabijheidscheck";
                aiBtn.addEventListener("click", () => {
                    const userVal = textarea.value.trim();
                    if (!userVal) {
                        feedback.className = "feedback show incorrect";
                        feedback.textContent = "Schrijf eerst een antwoord voordat de AI de nabijheid bekijkt.";
                        return;
                    }

                    const analysis = evaluateProximityAI(userVal, q.modelAnswer);
                    const matchedText = analysis.matchedKeywords.length
                        ? analysis.matchedKeywords.join(", ")
                        : "geen directe kernwoorden";
                    const missingText = analysis.missingKeywords.length
                        ? analysis.missingKeywords.join(", ")
                        : "geen grote kernwoorden gemist";

                    feedback.className = `feedback show ${analysis.cssClass}`;
                    feedback.innerHTML = `
                        <strong>AI-nabijheid: ${analysis.scorePct}%</strong> &mdash; <em>${analysis.verdict}</em><br>
                        <small>Geraakte kernwoorden: ${matchedText} &bull; Mogelijk nog belangrijk: ${missingText}</small>
                    `;

                    if (analysis.scorePct >= 35) {
                        markCompleted(q.id);
                    }
                });

                const showBtn = document.createElement("button");
                showBtn.type = "button";
                showBtn.className = "btn-primary";
                showBtn.textContent = "Toon modelantwoord";
                showBtn.addEventListener("click", () => {
                    feedback.className = "feedback show model";
                    feedback.innerHTML = `<strong>Modelantwoord:</strong> ${q.modelAnswer}`;
                    markCompleted(q.id);
                });

                inputRow.appendChild(textarea);
                inputRow.appendChild(aiBtn);
                inputRow.appendChild(showBtn);
            }

            qBlock.appendChild(inputRow);
            qBlock.appendChild(feedback);
            card.appendChild(qBlock);
        });

        container.appendChild(card);
    });

    updateProgress();
}

function markCompleted(questionId) {
    completedQuestions.add(questionId);
    updateProgress();
}

function updateProgress() {
    const scoreEl = document.getElementById("score-display");
    const totalEl = document.getElementById("total-display");
    const barEl = document.getElementById("progress-bar");
    if (scoreEl) scoreEl.textContent = completedQuestions.size;
    if (totalEl) totalEl.textContent = totalQuestions;
    if (barEl) {
        const pct = totalQuestions > 0 ? Math.round((completedQuestions.size / totalQuestions) * 100) : 0;
        barEl.style.width = `${pct}%`;
    }
}

document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const target = btn.dataset.target;
        document.querySelectorAll(".exercise-card").forEach(card => {
            if (target === "all" || card.dataset.section === target) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        });
    });
});

const resetBtn = document.getElementById("reset-btn");
if (resetBtn) {
    resetBtn.addEventListener("click", () => {
        completedQuestions.clear();
        initApp();
    });
}

document.addEventListener("DOMContentLoaded", initApp);
