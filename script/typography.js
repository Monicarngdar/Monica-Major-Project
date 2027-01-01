const challenges = [
    {
        sample: "Design matters.",
        description: "Adjust the font size until your version matches the reference.",
        type: "size",
        target: 54,
        initial: 30,
        min: 20,
        max: 90,
        step: 1
    },
    {
        sample: "Find the balance between letters.",
        fontSize: 35,
        description: "Look closely at the space between the letters. Adjust the spacing to recreate the reference.",
        type: "spacing",
        target: 5,
        initial: 0,
        min: -5,
        max: 12,
        step: 0.5
    },
    {
        sample: "Create a sense of order.",
        fontSize: 35,
        description: "Choose the alignment that matches the reference.",
        type: "alignment",
        target: "left",
        initial: "center"
    },
    {
        sample: "Boldness Speaks.",
        description: "Adjust the font weight and text darkness to match the reference.",
        type: "weight",
        targetWeight: 700,
        targetDarkness: 35,
        initialWeight: 400,
        initialDarkness: 100
    },
    {
        description: "Adjust the button padding and text alignment so the text sits correctly inside the button.",
        type: "button",
        targetX: 36,
        targetY: 18,
        targetAlignment: "center",
        initialX: 15,
        initialY: 8,
        initialAlignment: "left"
    }
];


let currentChallenge = 0;
let scores = [];
let values = {};

const referenceCanvas = document.getElementById("referenceCanvas");
const workCanvas = document.getElementById("workCanvas");
const controls = document.getElementById("controls");

function createTextSample() {
    const sample = document.createElement("div");
    sample.className = "demo-text";
    sample.textContent = challenges[currentChallenge].sample;

    if (challenges[currentChallenge].fontSize) {
        sample.style.fontSize = challenges[currentChallenge].fontSize + "px";
    }

    return sample;
}

function renderChallenge() {
    const challenge = challenges[currentChallenge];

    document.getElementById("challengeTitle").textContent = challenge.title;
    document.getElementById("taskDescription").textContent = challenge.description;

    document.getElementById("headingAccuracy").classList.remove("show");
    document.getElementById("submitButton").style.display = "block";
    document.getElementById("nextButton").style.display = "none";
    document.getElementById("actionRow").style.display = "flex";

    controls.innerHTML = "";
    referenceCanvas.innerHTML = "";
    workCanvas.innerHTML = "";

    if (challenge.type === "button") {
        const referenceButton = document.createElement("button");
        referenceButton.className = "demo-button";
        referenceButton.textContent = "Explore more";
        referenceButton.style.padding = `${challenge.targetY}px ${challenge.targetX}px`;
        referenceButton.style.justifyContent = challenge.targetAlignment;

        const workButton = document.createElement("button");
        workButton.className = "demo-button";
        workButton.textContent = "Explore more";
        workButton.id = "workButton";

        referenceCanvas.appendChild(referenceButton);
        workCanvas.appendChild(workButton);

        values = {
            x: challenge.initialX,
            y: challenge.initialY,
            alignment: challenge.initialAlignment
        };

        createSlider("Horizontal padding", "x", 5, 60, 1, "px");
        createSlider("Vertical padding", "y", 5, 35, 1, "px");
        createButtonAlignment();
        updateButton();
        return;
    }

    const referenceText = createTextSample();
    const workText = createTextSample();
    workText.id = "workText";

    referenceCanvas.appendChild(referenceText);
    workCanvas.appendChild(workText);

    values = {};

    if (challenge.type === "size") {
        referenceText.style.fontSize = challenge.target + "px";
        values.size = challenge.initial;
        createSlider("Font size", "size", challenge.min, challenge.max, challenge.step, "px");
    }

    if (challenge.type === "spacing") {
        referenceText.style.letterSpacing = challenge.target + "px";
        values.spacing = challenge.initial;
        createSlider("Letter spacing", "spacing", challenge.min, challenge.max, challenge.step, "px");
    }

    if (challenge.type === "alignment") {
        referenceText.style.textAlign = challenge.target;
        referenceText.style.width = "100%";
        workText.style.width = "100%";
        values.alignment = challenge.initial;
        createAlignmentOptions();
    }

    if (challenge.type === "weight") {
        referenceText.style.fontWeight = challenge.targetWeight;
        referenceText.style.color =
            `rgb(${challenge.targetDarkness},${challenge.targetDarkness},${challenge.targetDarkness})`;

        values.weight = challenge.initialWeight;
        values.darkness = challenge.initialDarkness;

        createSlider("Font weight", "weight", 300, 800, 100, "");
        createSlider("Text darkness", "darkness", 0, 100, 5, "%");
    }

    updatePreview();
}

function createSlider(label, key, min, max, step, unit) {
    const wrapper = document.createElement("div");
    wrapper.className = "control-item";

    const top = document.createElement("div");
    top.className = "control-label";

    const labelElement = document.createElement("label");
    labelElement.textContent = label;

    const valueElement = document.createElement("span");
    valueElement.className = "control-value";
    valueElement.textContent = values[key] + unit;

    const slider = document.createElement("input");
    slider.type = "range";
    slider.min = min;
    slider.max = max;
    slider.step = step;
    slider.value = values[key];

    slider.addEventListener("input", () => {
        values[key] = Number(slider.value);
        valueElement.textContent = values[key] + unit;
        updatePreview();
    });

    top.appendChild(labelElement);
    top.appendChild(valueElement);
    wrapper.appendChild(top);
    wrapper.appendChild(slider);
    controls.appendChild(wrapper);
}

function createAlignmentOptions() {
    const wrapper = document.createElement("div");
    wrapper.className = "control-item";

    const top = document.createElement("div");
    top.className = "control-label";

    const label = document.createElement("label");
    label.textContent = "Text alignment";
    top.appendChild(label);

    const options = document.createElement("div");
    options.className = "alignment-options";

    ["left", "center", "right"].forEach(alignment => {
        const button = document.createElement("button");
        button.textContent = alignment;
        button.classList.toggle("active", values.alignment === alignment);

        button.onclick = () => {
            values.alignment = alignment;
            options.querySelectorAll("button").forEach(item => item.classList.remove("active"));
            button.classList.add("active");
            updatePreview();
        };

        options.appendChild(button);
    });

    wrapper.appendChild(top);
    wrapper.appendChild(options);
    controls.appendChild(wrapper);
}

function createButtonAlignment() {
    const wrapper = document.createElement("div");
    wrapper.className = "control-item";

    const top = document.createElement("div");
    top.className = "control-label";

    const label = document.createElement("label");
    label.textContent = "Text alignment";
    top.appendChild(label);

    const options = document.createElement("div");
    options.className = "alignment-options";

    [
        { label: "Left", value: "flex-start" },
        { label: "Centre", value: "center" },
        { label: "Right", value: "flex-end" }
    ].forEach(item => {
        const button = document.createElement("button");
        button.textContent = item.label;
        button.classList.toggle("active", values.alignment === item.value);

        button.onclick = () => {
            values.alignment = item.value;
            options.querySelectorAll("button").forEach(option => option.classList.remove("active"));
            button.classList.add("active");
            updatePreview();
        };

        options.appendChild(button);
    });

    wrapper.appendChild(top);
    wrapper.appendChild(options);
    controls.appendChild(wrapper);
}

function updateButton() {
    const button = document.getElementById("workButton");
    if (!button) return;

    button.style.padding = `${values.y}px ${values.x}px`;
    button.style.justifyContent = values.alignment;
}

function updatePreview() {
    const challenge = challenges[currentChallenge];
    const workText = document.getElementById("workText");

    if (challenge.type === "size") {
        workText.style.fontSize = values.size + "px";
    }

    if (challenge.type === "spacing") {
        workText.style.letterSpacing = values.spacing + "px";
    }

    if (challenge.type === "alignment") {
        workText.style.textAlign = values.alignment;
    }

    if (challenge.type === "weight") {
        workText.style.fontWeight = values.weight;
        workText.style.color =
            `rgb(${values.darkness},${values.darkness},${values.darkness})`;
    }

    if (challenge.type === "button") {
        updateButton();
    }
}

function calculateScore() {
    const challenge = challenges[currentChallenge];
    let score = 0;

    if (challenge.type === "size") {
        score = 100 - Math.abs(values.size - challenge.target) / 70 * 100;
    }

    if (challenge.type === "spacing") {
        score = 100 - Math.abs(values.spacing - challenge.target) / 17 * 100;
    }

    if (challenge.type === "alignment") {
        score = values.alignment === challenge.target ? 100 : 0;
    }

    if (challenge.type === "weight") {
        const weightScore = 100 - Math.abs(values.weight - challenge.targetWeight) / 500 * 100;
        const darknessScore = 100 - Math.abs(values.darkness - challenge.targetDarkness) / 100 * 100;
        score = (weightScore + darknessScore) / 2;
    }

    if (challenge.type === "button") {
        const xScore = 100 - Math.abs(values.x - challenge.targetX) / 55 * 100;
        const yScore = 100 - Math.abs(values.y - challenge.targetY) / 30 * 100;
        const alignmentScore = values.alignment === challenge.targetAlignment ? 100 : 0;
        score = (xScore + yScore + alignmentScore) / 3;
    }

    return Math.max(0, Math.min(100, Math.round(score)));
}

function submitChallenge() {
    const score = calculateScore();
    scores.push(score);

    document.getElementById("headingScore").textContent = score;
    document.getElementById("headingAccuracy").classList.add("show");

    document.getElementById("submitButton").style.display = "none";
    document.getElementById("nextButton").style.display = "block";

    document.getElementById("nextButton").textContent =
        currentChallenge === challenges.length - 1
            ? "See final score"
            : "Next challenge";
}

function nextChallenge() {
    currentChallenge++;

    if (currentChallenge >= challenges.length) {
        showFinalScore();
        return;
    }

    renderChallenge();
}

function showFinalScore() {
    document.getElementById("challengeScreen").style.display = "none";
    document.getElementById("finalScreen").classList.add("show");

    const total = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
    document.getElementById("finalScore").textContent = total + "%";
}

function restartTest() {
    currentChallenge = 0;
    scores = [];

    document.getElementById("challengeScreen").style.display = "block";
    document.getElementById("finalScreen").classList.remove("show");

    renderChallenge();
}

renderChallenge();

