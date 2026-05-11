const bootText = document.getElementById("bootText");
const introScreen = document.getElementById("introScreen");
const mainApp = document.getElementById("mainApp");

const generateBtn = document.getElementById("generateBtn");
const topicInput = document.getElementById("topicInput");

const resultDiv = document.getElementById("result");

const voiceBtn = document.getElementById("voiceFloatingBtn");

const cinematicLoader =
    document.getElementById(
        "cinematicLoader"
    );

const decryptProgress =
    document.getElementById(
        "decryptProgress"
    );

const bgMusic =
    document.getElementById(
        "bgMusic"
    );

const mapInfoTitle =
    document.getElementById(
        "mapInfoTitle"
    );

const mapInfoText =
    document.getElementById(
        "mapInfoText"
    );

const exploreBtn =
    document.getElementById(
        "exploreCivilizationBtn"
    );

const globeMarkers =
    document.querySelectorAll(
        ".globe-marker"
    );

const whatIfCards =
    document.querySelectorAll(
        ".whatif-card"
    );

const quickCards =
    document.querySelectorAll(
        ".quick-card"
    );

const terminalBody =
    document.getElementById(
        "terminalBody"
    );

/* GLOBAL */

let selectedTopic = "";
let voiceEnabled = true;

/* INTRO */

const bootMessages = [

    "Initializing ARCHEON Intelligence System...",
    "Connecting to Civilization Archives...",
    "Decrypting Ancient Historical Vaults...",
    "Recovering Lost Archaeological Records...",
    "Scanning Forbidden Intelligence Database...",
    "Loading Multi-Agent Intelligence Core...",
    "Recovering Ancient World Maps...",
    "ACCESS GRANTED"

];

let messageIndex = 0;

function showBootMessages(){

    if(
        messageIndex <
        bootMessages.length
    ){

        bootText.innerHTML +=
            bootMessages[
                messageIndex
            ] + "<br><br>";

        messageIndex++;

        setTimeout(
            showBootMessages,
            900
        );

    } else {

        setTimeout(() => {

            introScreen.style.opacity =
                0;

            setTimeout(() => {

                introScreen.style.display =
                    "none";

                mainApp.classList.remove(
                    "hidden"
                );

            }, 1000);

        }, 1500);
    }
}

showBootMessages();

/* MUSIC */

if(bgMusic){

    bgMusic.volume = 0.2;

    bgMusic.play().catch(() => {});
}

/* VOICE */

voiceBtn.addEventListener(
    "click",
    () => {

    voiceEnabled =
        !voiceEnabled;

    if(voiceEnabled){

        voiceBtn.innerHTML =
            "🔊 Voice ON";

    } else {

        voiceBtn.innerHTML =
            "🔇 Voice OFF";

        window.speechSynthesis.cancel();
    }

});

/* SEARCH */

generateBtn.addEventListener(
    "click",
    async () => {

    const topic =
        topicInput.value.trim();

    if(!topic){

        alert(
            "Enter civilization topic"
        );

        return;
    }

    selectedTopic =
        topic;

    await loadCivilization(
        topic
    );

});

/* ENTER */

topicInput.addEventListener(
    "keypress",
    (e) => {

    if(e.key === "Enter"){

        generateBtn.click();
    }

});

/* QUICK SEARCH */

quickCards.forEach((card) => {

    card.addEventListener(
        "click",
        async () => {

        const topic =
            card.dataset.topic;

        topicInput.value =
            topic;

        await loadCivilization(
            topic
        );

    });

});

/* WHAT IF */

whatIfCards.forEach((card) => {

    card.addEventListener(
        "click",
        async () => {

        const topic =
            card.dataset.topic;

        topicInput.value =
            topic;

        await loadCivilization(
            topic
        );

    });

});

/* MAP */

globeMarkers.forEach((marker) => {

    marker.addEventListener(
        "click",
        async () => {

        globeMarkers.forEach((m) => {

            m.classList.remove(
                "active-marker"
            );

        });

        marker.classList.add(
            "active-marker"
        );

        selectedTopic =
            marker.dataset.topic;

        mapInfoTitle.innerHTML =
            selectedTopic;

        mapInfoText.innerHTML =
            marker.dataset.info;

        topicInput.value =
            selectedTopic;

        marker.animate(

            [

                {
                    transform:
                    "scale(1)"
                },

                {
                    transform:
                    "scale(1.3)"
                },

                {
                    transform:
                    "scale(1)"
                }

            ],

            {
                duration:1000
            }

        );

        await loadCivilization(
            selectedTopic
        );

    });

});

/* EXPLORE BTN */

exploreBtn.addEventListener(
    "click",
    async () => {

    if(!selectedTopic){

        alert(
            "Select civilization from map"
        );

        return;
    }

    await loadCivilization(
        selectedTopic
    );

});

/* MAIN ENGINE */

async function loadCivilization(topic){

    showLoader();

    resultDiv.innerHTML = "";

    document.getElementById(
        "timelineContainer"
    ).innerHTML = "";

    try{

        const response =
            await fetch(
                "/api/archaeology",
                {
                    method:"POST",

                    headers:{
                        "Content-Type":
                        "application/json"
                    },

                    body:JSON.stringify({
                        topic
                    })
                }
            );

        const data =
            await response.json();

        hideLoader();

        window.scrollTo({

            top:
            document.querySelector(
                ".output-section"
            ).offsetTop - 100,

            behavior:"smooth"

        });

        /* TIMELINE */

        renderTimeline(
            data.report.timeline
        );

        /* STORY */

        typeWriterStory(
            data.report.story
        );

        /* ANALYTICS */

        await loadAnalytics(
            topic
        );

        /* ARTIFACTS */

        await loadArtifacts(
            topic
        );

        /* VOICE */

        if(voiceEnabled){

            setTimeout(() => {

                speakNarration(
                    resultDiv.innerText
                );

            }, 2000);
        }

    } catch(error){

        hideLoader();

        resultDiv.innerHTML = `

            <div class="error-report">

                <h2>
                    ❌ Civilization Archive Error
                </h2>

                <p>
                    Failed to recover lost civilization archives.
                </p>

                <br>

                <p>

                    Check:
                    <br><br>

                    1. OpenAI Billing
                    <br>

                    2. API Key
                    <br>

                    3. Internet Connection

                </p>

            </div>

        `;
    }
}

/* LOADER */

function showLoader(){

    cinematicLoader.style.display =
        "flex";

    decryptProgress.style.width =
        "0%";

    let progress = 0;

    const interval =
        setInterval(() => {

        progress += 10;

        decryptProgress.style.width =
            progress + "%";

        if(progress >= 100){

            clearInterval(interval);
        }

    }, 180);
}

function hideLoader(){

    setTimeout(() => {

        cinematicLoader.style.display =
            "none";

    }, 500);
}

/* REPORT ENGINE */

function typeWriterStory(content){

    resultDiv.innerHTML = "";

    const wrapper =
        document.createElement(
            "div"
        );

    wrapper.classList.add(
        "report-wrapper"
    );

    const paragraphs =
        content
        .split("\n")
        .filter(
            p => p.trim() !== ""
        );

    paragraphs.forEach(
        (paragraph,index) => {

        const card =
            document.createElement(
                "div"
            );

        card.classList.add(
            "report-card"
        );

        if(index === 0){

            card.innerHTML = `

                <h2>
                    🏺 Civilization Intelligence Report
                </h2>

                <p>
                    ${paragraph}
                </p>

            `;

        } else {

            card.innerHTML = `

                <h3>
                    Intelligence Segment ${index}
                </h3>

                <p>
                    ${paragraph}
                </p>

            `;
        }

        wrapper.appendChild(card);

    });

    resultDiv.appendChild(wrapper);
}

/* TIMELINE */

function renderTimeline(events){

    const timelineContainer =
        document.getElementById(
            "timelineContainer"
        );

    timelineContainer.innerHTML = "";

    const title =
        document.createElement(
            "h2"
        );

    title.innerHTML =
        "⏳ Civilization Timeline";

    title.classList.add(
        "timeline-title"
    );

    timelineContainer.appendChild(
        title
    );

    events.forEach((item) => {

        const card =
            document.createElement(
                "div"
            );

        card.classList.add(
            "timeline-card"
        );

        card.innerHTML = `

            <h3>
                ${item.year}
            </h3>

            <p>
                ${item.event}
            </p>

        `;

        timelineContainer.appendChild(
            card
        );

    });
}

/* VOICE ENGINE */

function speakNarration(text){

    const speech =
        new SpeechSynthesisUtterance();

    speech.text = text;

    speech.volume = 1;

    speech.rate = 0.92;

    speech.pitch = 0.85;

    speech.lang = "en-US";

    window.speechSynthesis.cancel();

    window.speechSynthesis.speak(
        speech
    );
}

/* ANALYTICS */

async function loadAnalytics(topic){

    try{

        const response =
            await fetch(
                "/data/civilizations.json"
            );

        const data =
            await response.json();

        const analyticsGrid =
            document.getElementById(
                "analyticsGrid"
            );

        analyticsGrid.innerHTML = "";

        const civilization =
            data.find((item) =>
                topic.toLowerCase()
                .includes(
                    item.name.toLowerCase()
                )
            );

        if(!civilization)
            return;

        analyticsGrid.innerHTML = `

            <div class="analytics-card">

                <h3>
                    ${civilization.name}
                </h3>

                ${createMetric(
                    "Influence Score",
                    civilization.influence_score
                )}

                ${createMetric(
                    "Mystery Score",
                    civilization.mystery_score
                )}

                ${createMetric(
                    "Innovation Score",
                    civilization.innovation_score
                )}

                ${createMetric(
                    "War Impact Score",
                    civilization.war_score
                )}

            </div>

        `;

    } catch(error){

        console.log(error);
    }
}

function createMetric(
    label,
    score
){

    return `

        <div class="metric">

            <div class="metric-label">

                ${label}: ${score}

            </div>

            <div class="metric-bar">

                <div
                    class="metric-fill"
                    style="
                    width:${score}%;
                    "
                ></div>

            </div>

        </div>

    `;
}

/* ARTIFACTS */

async function loadArtifacts(topic){

    try{

        const response =
            await fetch(
                "/data/artifacts.json"
            );

        const data =
            await response.json();

        const gallery =
            document.getElementById(
                "artifactGallery"
            );

        gallery.innerHTML = "";

        data.forEach((item) => {

            if(
                topic.toLowerCase()
                .includes(
                    item.civilization
                    .toLowerCase()
                )
            ){

                item.artifacts.forEach(
                    (artifact) => {

                    const card =
                        document.createElement(
                            "div"
                        );

                    card.classList.add(
                        "artifact-card"
                    );

                    card.innerHTML = `

                        <img
                            src="${artifact.image}"
                        >

                        <h3>
                            ${artifact.name}
                        </h3>

                    `;

                    gallery.appendChild(
                        card
                    );

                });

            }

        });

    } catch(error){

        console.log(error);
    }
}

/* AGENTS */

async function loadAgents(){

    try{

        const response =
            await fetch(
                "/data/agents.json"
            );

        const agents =
            await response.json();

        const grid =
            document.getElementById(
                "agentGrid"
            );

        if(!grid)
            return;

        grid.innerHTML = "";

        agents.forEach((agent,index) => {

            const card =
                document.createElement(
                    "div"
                );

            card.classList.add(
                "agent-card"
            );

            if(index === 0){

                card.classList.add(
                    "active-agent"
                );
            }

            card.innerHTML = `

                <h3>
                    ${agent.emoji}
                    ${agent.name}
                </h3>

                <p>
                    ${agent.speciality}
                </p>

                <br>

                <span>
                    ● ${agent.status}
                </span>

            `;

            card.addEventListener(
                "click",
                () => {

                document
                .querySelectorAll(
                    ".agent-card"
                )
                .forEach((c) => {

                    c.classList.remove(
                        "active-agent"
                    );

                });

                card.classList.add(
                    "active-agent"
                );

            });

            grid.appendChild(card);

        });

    } catch(error){

        console.log(error);
    }
}

loadAgents();

/* LIVE TERMINAL */

const terminalLogs = [

    "[SYSTEM] Initializing archaeology intelligence core...",
    "[SYSTEM] Connecting to ancient civilization archives...",
    "[AI AGENT] Roman Empire archives recovered.",
    "[AI AGENT] Egyptian pyramid intelligence decrypted.",
    "[AI AGENT] Lost Alexandria documents detected.",
    "[WARNING] Forbidden archaeological layer discovered.",
    "[SYSTEM] Multi-agent intelligence synchronization active.",
    "[AI AGENT] Internet archaeology layer loaded.",
    "[CLASSIFIED] Unknown civilization pattern detected."

];

let terminalIndex = 0;

function streamTerminalLogs(){

    if(!terminalBody)
        return;

    const line =
        document.createElement(
            "div"
        );

    line.classList.add(
        "terminal-line"
    );

    line.innerHTML =
        terminalLogs[
            terminalIndex
        ];

    terminalBody.appendChild(
        line
    );

    terminalBody.scrollTop =
        terminalBody.scrollHeight;

    terminalIndex++;

    if(
        terminalIndex >=
        terminalLogs.length
    ){

        terminalIndex = 0;
    }
}

setInterval(
    streamTerminalLogs,
    2500
);