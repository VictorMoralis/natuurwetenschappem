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

const completedQuestions = new Set();
let totalQuestions = 0;

function initApp() {
    const container = document.getElementById("quiz-container");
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

        exercise.questions.forEach(q => {
            totalQuestions++;
            const qType = q.type || exercise.type;
            const qOptions = q.options || exercise.options;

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
            } else {
                const textarea = document.createElement("textarea");
                textarea.id = `input-${q.id}`;
                textarea.placeholder = "Typ hier jouw antwoord en klik daarna op 'Toon modelantwoord' om te vergelijken...";

                const showBtn = document.createElement("button");
                showBtn.className = "btn-primary";
                showBtn.textContent = "Toon modelantwoord";
                showBtn.addEventListener("click", () => {
                    feedback.className = "feedback show model";
                    feedback.innerHTML = `<strong>Modelantwoord:</strong> ${q.modelAnswer}`;
                    markCompleted(q.id);
                });

                inputRow.appendChild(textarea);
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
    document.getElementById("score-display").textContent = completedQuestions.size;
    document.getElementById("total-display").textContent = totalQuestions;
    const pct = totalQuestions > 0 ? Math.round((completedQuestions.size / totalQuestions) * 100) : 0;
    document.getElementById("progress-bar").style.width = `${pct}%`;
}

// Navigatie tussen de thema's/delen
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

// Reset knop
document.getElementById("reset-btn").addEventListener("click", () => {
    completedQuestions.clear();
    initApp();
});

document.addEventListener("DOMContentLoaded", initApp);
