
// =============================================
// SCYVIA X4 — SMART AQUACULTURE PWA
// Ocean Fusion Pro
// MRSM MUAR | CITEC 2027
// =============================================

"use strict";

// =============================================
// 1. APPLICATION CONFIGURATION
// =============================================

const scanOrder = [1, 5, 2, 6, 3, 7, 4, 8];

let scanIndex = -1;
let activeCrab = 0;
let selectedCrab = 1;
let inspectionHistory = [];

// =============================================
// 2. SIMULATION DATABASE
// =============================================

const crabData = [
    {
        id: 1,
        weight: 120,
        width: 8.2,
        length: 5.9,
        status: "normal",
        finding: "No visible abnormalities",
        feeding: "FEED"
    },
    {
        id: 2,
        weight: 85,
        width: 7.1,
        length: 5.2,
        status: "normal",
        finding: "No visible abnormalities",
        feeding: "FEED"
    },
    {
        id: 3,
        weight: 150,
        width: 9.1,
        length: 6.3,
        status: "attention",
        finding: "Possible white spots on shell",
        feeding: "REVIEW"
    },
    {
        id: 4,
        weight: 110,
        width: 8.0,
        length: 5.6,
        status: "danger",
        finding: "Possible shell damage and injury",
        feeding: "REVIEW"
    },
    {
        id: 5,
        weight: 95,
        width: 7.5,
        length: 5.3,
        status: "normal",
        finding: "No visible abnormalities",
        feeding: "FEED"
    },
    {
        id: 6,
        weight: 180,
        width: 9.8,
        length: 7.1,
        status: "molting",
        finding: "Possible post-molting condition",
        feeding: "SKIP"
    },
    {
        id: 7,
        weight: 130,
        width: 8.6,
        length: 6.1,
        status: "attention",
        finding: "Possible dark spots on shell",
        feeding: "REVIEW"
    },
    {
        id: 8,
        weight: 160,
        width: 9.4,
        length: 6.7,
        status: "normal",
        finding: "No visible abnormalities",
        feeding: "FEED"
    }
];

const statusLabels = {
    normal: "Normal",
    attention: "Attention",
    danger: "High Risk",
    molting: "Molting"
};

const statusColors = {
    normal: "#22c55e",
    attention: "#facc15",
    danger: "#f43f5e",
    molting: "#000000"
};

// =============================================
// 3. HELPER FUNCTIONS
// =============================================

function formatID(id) {
    return String(id).padStart(2, "0");
}

function getCrab(id) {
    return crabData.find(crab => crab.id === id);
}

function getLevel(id) {
    return id <= 4 ? 1 : 2;
}

function getZone(id) {
    return ((id - 1) % 4) + 1;
}

function getSize(crab) {
    if (crab.weight < 100) return "Small";
    if (crab.weight < 150) return "Medium";
    return "Large";
}

function getFeedAmount(crab) {
    if (crab.feeding === "SKIP") return "0 g";
    if (crab.feeding === "REVIEW") return "Pending review";

    return (crab.weight * 0.05).toFixed(1) + " g";
}

function getFeedReason(crab) {
    if (crab.status === "molting") {
        return "Possible molting. Temporarily suspend feeding.";
    }

    if (
        crab.status === "attention" ||
        crab.status === "danger"
    ) {
        return "Physical inspection required.";
    }

    return "Example weight-based feeding recommendation.";
}

function reportRow(label, value) {
    return `
        <div class="report-row">
            <span>${label}</span>
            <strong>${value}</strong>
        </div>
    `;
}

// =============================================
// 4. PROFESSIONAL SVG ICONS
// =============================================

const iconPaths = {
    overview: `
        <rect x="3" y="3" width="7" height="7" rx="1"/>
        <rect x="14" y="3" width="7" height="7" rx="1"/>
        <rect x="3" y="14" width="7" height="7" rx="1"/>
        <rect x="14" y="14" width="7" height="7" rx="1"/>
    `,
    health: `
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7
        10.9 4.6a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6
        a5.5 5.5 0 0 0 0-7.8Z"/>
        <path d="M3 12h5l2-4 3 8 2-4h6"/>
    `,
    container: `
        <path d="M3 7l9-5 9 5-9 5-9-5Z"/>
        <path d="M3 7v10l9 5 9-5V7M12 12v10"/>
    `,
    feeding: `
        <path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v19"/>
        <path d="M20 3c-4 3-5 7-5 11h5M20 3v19"/>
    `,
    harvest: `
        <rect x="5" y="4" width="14" height="18" rx="2"/>
        <rect x="9" y="2" width="6" height="4" rx="1"/>
        <path d="m9 14 2 2 5-6"/>
    `,
    bell: `
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18
        c0-2-3-2-3-9M10 21h4"/>
    `,
    scan: `
        <path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/>
        <path d="M5 12h14"/>
    `
};

function icon(name, color = "currentColor", size = 24) {
    return `
        <svg
            width="${size}"
            height="${size}"
            viewBox="0 0 24 24"
            fill="none"
            stroke="${color}"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
        >
            ${iconPaths[name] || iconPaths.scan}
        </svg>
    `;
}

// =============================================
// 5. NATURAL CRAB ILLUSTRATION
// =============================================

let svgCounter = 0;

function crabSVG(crab, snapshot = false) {
    const uid = ++svgCounter;

    let legs = "";

    for (let i = 0; i < 4; i++) {
        const y = 80 + i * 10;

        legs += `
            <path
                d="M125 ${y}
                L${80 - i * 4} ${58 + i * 20}
                L${40 + i * 6} ${85 + i * 20}"
                stroke="#a44632"
                stroke-width="11"
                stroke-linecap="round"
                stroke-linejoin="round"
                fill="none"
            />
        `;

        if (!(crab.id === 4 && i === 2)) {
            legs += `
                <path
                    d="M195 ${y}
                    L${240 + i * 4} ${58 + i * 20}
                    L${280 - i * 6} ${85 + i * 20}"
                    stroke="#a44632"
                    stroke-width="11"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    fill="none"
                />
            `;
        }
    }

    let abnormality = "";

    if (crab.status === "attention") {
        const spotColor =
            crab.id === 3 ? "#fff5df" : "#25251b";

        abnormality = `
            <circle cx="143" cy="88" r="4" fill="${spotColor}"/>
            <circle cx="174" cy="104" r="5" fill="${spotColor}"/>
            <circle cx="183" cy="80" r="3" fill="${spotColor}"/>
            <circle cx="135" cy="112" r="3" fill="${spotColor}"/>
        `;
    }

    if (crab.status === "danger") {
        abnormality = `
            <path
                d="M185 74L172 92L189 105L177 129"
                stroke="#36151a"
                stroke-width="4"
                fill="none"
            />
        `;
    }

    if (crab.status === "molting") {
        abnormality = `
            <path
                d="M96 78Q160 34 224 78L211 128Q160 164 109 128Z"
                transform="translate(10,12)"
                stroke="#e5d4b5"
                stroke-width="2"
                stroke-dasharray="5 4"
                fill="none"
            />
        `;
    }

    const scanner = snapshot ? `
        <path
            d="M16 35V14H37
            M283 14H304V35
            M16 165V186H37
            M283 186H304V165"
            stroke="#22d3ee"
            stroke-width="3"
            fill="none"
        />
    ` : "";

    return `
        <svg viewBox="0 0 320 200"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Illustration of mud crab ${formatID(crab.id)}">

            <defs>
                <radialGradient id="shell-${uid}">
                    <stop offset="0%" stop-color="#ef9a58"/>
                    <stop offset="55%" stop-color="#b94b30"/>
                    <stop offset="100%" stop-color="#65231f"/>
                </radialGradient>

                <linearGradient id="claw-${uid}"
                    x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#ffc18a"/>
                    <stop offset="50%" stop-color="#df693b"/>
                    <stop offset="100%" stop-color="#862c26"/>
                </linearGradient>

                <radialGradient id="floor-${uid}">
                    <stop offset="0%" stop-color="#656452"/>
                    <stop offset="100%" stop-color="#252c2b"/>
                </radialGradient>
            </defs>

            <rect width="320" height="200"
                rx="8" fill="url(#floor-${uid})"/>

            <ellipse cx="160" cy="153"
                rx="115" ry="15"
                fill="#151811" opacity=".4"/>

            ${legs}

            <path
                d="M112 77L76 53L59 29
                M208 77L244 53L261 29"
                stroke="#c65a38"
                stroke-width="20"
                stroke-linecap="round"
                fill="none"
            />

            <path
                d="M40 12Q15 41 45 57Q77 64 80 32
                L69 12L57 34Z
                M280 12Q305 41 275 57Q243 64 240 32
                L251 12L263 34Z"
                fill="url(#claw-${uid})"
                stroke="#772923"
                stroke-width="2"
            />

            <path
                d="M94 78L105 62L126 53L143 45
                H177L194 53L215 62L226 78
                L211 128Q160 164 109 128Z"
                fill="${
                    crab.status === "molting"
                    ? "#cbbc98"
                    : `url(#shell-${uid})`
                }"
                stroke="#e88a58"
                stroke-width="2"
            />

            <path
                d="M120 79Q160 62 200 79
                M135 118Q160 134 185 118"
                stroke="#ffc08b"
                stroke-width="2"
                opacity=".6"
                fill="none"
            />

            <circle cx="137" cy="46"
                r="6" fill="#151710"/>

            <circle cx="183" cy="46"
                r="6" fill="#151710"/>

            <circle cx="135" cy="44"
                r="1.6" fill="#f8f0de"/>

            <circle cx="181" cy="44"
                r="1.6" fill="#f8f0de"/>

            ${abnormality}
            ${scanner}

        </svg>
    `;
}

// =============================================
// 6. FARM OVERVIEW
// =============================================

function renderSummary() {
    const stats = [
        {
            label: "Normal",
            value: 4,
            color: "#22c55e",
            description: "No visible abnormalities"
        },
        {
            label: "Attention",
            value: 2,
            color: "#facc15",
            description: "Further inspection required"
        },
        {
            label: "High Risk",
            value: 1,
            color: "#f43f5e",
            description: "Priority assessment"
        },
        {
            label: "Molting",
            value: 1,
            color: "#c4b5fd",
            description: "Potential soft-shell"
        }
    ];

    document.getElementById("farm-summary").innerHTML = `
        <div class="hero-card"
            style="display:flex;align-items:center;
            justify-content:space-between;gap:15px">

            <div>
                <p>TOTAL MONITORED CRABS</p>
                <h2>08</h2>
                <p>2 Levels · 4 Zones</p>
                <br>
                <p>Inspection: ${scanIndex + 1} / 8</p>
            </div>

            <div style="width:42%;max-width:240px">
                ${crabSVG(crabData[0])}
            </div>
        </div>

        ${stats.map(stat => `
            <div class="stat-card">
                <p style="color:${stat.color}">
                    ${stat.label}
                </p>

                <h3>${formatID(stat.value)}</h3>

                <p>${stat.description}</p>
            </div>
        `).join("")}
    `;
}

// =============================================
// 7. POPULATION HEALTH CHART
// =============================================

function renderPopulationHealth() {
    document.getElementById("population-health").innerHTML = `
        <h2>Population Health</h2>
        <p style="color:var(--muted);font-size:13px">
            Simulated population assessment
        </p>

        <div style="
            display:flex;
            flex-wrap:wrap;
            align-items:center;
            justify-content:center;
            gap:35px;
            margin-top:25px;
        ">

            <div style="
                width:165px;
                height:165px;
                border-radius:50%;
                background:conic-gradient(
                    #22c55e 0% 50%,
                    #facc15 50% 75%,
                    #f43f5e 75% 87.5%,
                    #000000 87.5% 100%
                );
                display:grid;
                place-items:center;
            ">

                <div style="
                    width:125px;
                    height:125px;
                    background:var(--surface);
                    border-radius:50%;
                    display:grid;
                    place-content:center;
                    text-align:center;
                ">
                    <strong style="font-size:38px">8</strong>
                    <span style="color:var(--muted)">
                        Crabs
                    </span>
                </div>
            </div>

            <div style="flex:1;min-width:140px">
                ${reportRow("Normal", "50%")}
                ${reportRow("Attention", "25%")}
                ${reportRow("High Risk", "12.5%")}
                ${reportRow("Molting", "12.5%")}
            </div>
        </div>
    `;
}

// =============================================
// 8. CRAB HOMESTAY
// =============================================

function renderHomestay() {
    const level1 = document.getElementById("level-1");
    const level2 = document.getElementById("level-2");

    level1.innerHTML = "";
    level2.innerHTML = "";

    crabData.forEach(crab => {
        const card = document.createElement("button");

        const scanned = inspectionHistory.some(
            record => record.id === crab.id
        );

        card.className = "crab-card";

        if (activeCrab === crab.id) {
            card.classList.add("active", "scanning");
        }

        card.style.color = "var(--text)";

        card.innerHTML = `
            <div style="
                display:flex;
                align-items:center;
                justify-content:space-between;
                flex-wrap:wrap;
                gap:4px
            ">
                <h4>CRAB ${formatID(crab.id)}</h4>

                <span class="health-dot ${crab.status}">
                </span>
            </div>

            <div class="crab-visual">
                ${crabSVG(crab)}
            </div>

            <p style="color:${
                crab.status === "molting"
                ? "#d8c7ff"
                : statusColors[crab.status]
            }">
                ${statusLabels[crab.status]}
            </p>

            <p>
                ${
                    activeCrab === crab.id
                    ? "ArUco Detected"
                    : scanned ? "Scanned" : "Pending"
                }
            </p>
        `;

        card.addEventListener("click", () => {
            selectedCrab = crab.id;
            renderAnalysis();
        });

        if (getLevel(crab.id) === 1) {
            level1.appendChild(card);
        } else {
            level2.appendChild(card);
        }
    });
}

// =============================================
// 9. STATUS LEGEND
// =============================================

function renderLegend() {
    document.getElementById("status-legend").innerHTML = `
        ${Object.keys(statusLabels).map(status => `
            <div class="legend-item">
                <span class="health-dot ${status}"></span>
                ${statusLabels[status]}
            </div>
        `).join("")}
    `;
}

// =============================================
// 10. ARUCO TRACKING
// =============================================

function renderTracking() {
    document.getElementById("tracking-status").innerHTML = `
        <div class="tracking-info">
            <p>Active Zone</p>
            <strong>
                ${activeCrab ? getZone(activeCrab) : "—"}
            </strong>
        </div>

        <div class="tracking-info">
            <p>Actuator</p>
            <strong>
                ${
                    activeCrab
                    ? "Level " + getLevel(activeCrab)
                    : "Standby"
                }
            </strong>
        </div>

        <div class="tracking-info">
            <p>ArUco ID</p>
            <strong>
                ${activeCrab ? formatID(activeCrab) : "—"}
            </strong>
        </div>
    `;

    let nextOperation;

    if (scanIndex === -1) {
        nextOperation = "Start inspection at CRAB 01";
    } else if (scanIndex === 7) {
        nextOperation =
            "Inspection completed. Lower actuator.";
    } else if (scanIndex % 2 === 0) {
        nextOperation =
            "Raise actuator. Scan CRAB " +
            formatID(scanOrder[scanIndex + 1]);
    } else {
        nextOperation =
            "Lower actuator. Move to next zone. Scan CRAB " +
            formatID(scanOrder[scanIndex + 1]);
    }

    document.getElementById("scan-progress").innerHTML = `
        <div class="tracking-info">
            <p>NEXT OPERATION</p>

            <strong style="font-size:14px">
                ${nextOperation}
            </strong>
        </div>

        <br>

        ${reportRow(
            "Inspection Progress",
            `${scanIndex + 1}/8`
        )}

        <div class="progress-track">
            <div class="progress-fill"
                style="width:${(scanIndex + 1) / 8 * 100}%">
            </div>
        </div>

        <div style="
            display:grid;
            grid-template-columns:repeat(8,1fr);
            gap:5px;
            margin-top:15px;
        ">
            ${scanOrder.map((id, index) => `
                <div style="
                    text-align:center;
                    padding:8px 2px;
                    border-radius:8px;
                    font-size:12px;
                    background:${
                        index === scanIndex
                        ? "#5268ff"
                        : index < scanIndex
                        ? "#14534a"
                        : "#172440"
                    };
                ">
                    ${formatID(id)}
                </div>
            `).join("")}
        </div>
    `;

    const scanBtn = document.getElementById("scan-btn");

    scanBtn.textContent =
        scanIndex === -1
        ? "Start Inspection"
        : scanIndex === 7
        ? "Inspection Completed"
        : "Scan Next Container";

    scanBtn.disabled = scanIndex === 7;
}

// =============================================
// 11. EIGHT AI ANALYSIS MODULES
// =============================================

function renderAnalysis() {
    const crab = getCrab(selectedCrab);

    const molting =
        crab.status === "molting"
        ? "Possible molting"
        : "Not indicated";

    const harvest =
        crab.status === "molting"
        ? "Prompt manual inspection"
        : "Continue monitoring";

    const physical =
        crab.status === "danger"
        ? "Possible injury and missing leg"
        : crab.status === "molting"
        ? "Possible soft-shell condition"
        : "No major visible injury";

    const disease =
        crab.status === "attention" ||
        crab.status === "danger"
        ? crab.finding
        : "No visible disease alert";

    const modules = [
        [
            "Crab Identification",
            "Scylla olivacea · 1 crab"
        ],
        [
            "Growth Monitoring",
            `${crab.weight} g · ${getSize(crab)}`
        ],
        [
            "Disease Detection",
            disease
        ],
        [
            "Molting Detection",
            molting
        ],
        [
            "Feeding Analysis",
            crab.feeding
        ],
        [
            "Physical Condition",
            physical
        ],
        [
            "Container Monitoring",
            "No visible obstruction"
        ],
        [
            "Harvest Monitoring",
            harvest
        ]
    ];

    const snapshot = `
        <div class="snapshot">
            ${crabSVG(crab, true)}

            <div class="snapshot-label">
                CRAB ${formatID(crab.id)} · DEMO SNAPSHOT
            </div>
        </div>
    `;

    const heading = `
        <p style="
            color:var(--cyan);
            font-size:12px;
            letter-spacing:1px
        ">
            ${
                activeCrab === crab.id
                ? "AUTOMATIC CONTAINER FOCUS"
                : "CONTAINER PREVIEW"
            }
        </p>

        <h2>CRAB ${formatID(crab.id)}</h2>

        <p style="color:var(--muted)">
            Level ${getLevel(crab.id)}
            · Zone ${getZone(crab.id)}
        </p>

        <div class="legend-item" style="margin-top:12px">
            <span class="health-dot ${crab.status}"></span>
            ${statusLabels[crab.status]}
        </div>
    `;

    document.getElementById("container-focus").innerHTML = `
        ${heading}
        ${snapshot}

        <h3>AI Analysis Report</h3>

        <div class="analysis-grid">
            ${modules.map(module => `
                <div class="analysis-card">
                    <h3>${module[0]}</h3>
                    <p>${module[1]}</p>
                </div>
            `).join("")}
        </div>
    `;

    // HEALTH MENU

    document.getElementById("health-content").innerHTML = `
        ${heading}
        ${snapshot}

        ${reportRow("Species", "Scylla olivacea")}
        ${reportRow("Crab Count", "1")}
        ${reportRow("Sex", "Not verified")}
        ${reportRow("Estimated Weight", crab.weight + " g")}
        ${reportRow("Carapace Width", crab.width + " cm")}
        ${reportRow("Carapace Length", crab.length + " cm")}
        ${reportRow("Size", getSize(crab))}
        ${reportRow("Disease Detection", disease)}
        ${reportRow("Physical Condition", physical)}
        ${reportRow("Molting Detection", molting)}
        ${reportRow("Eyes", "Not verified")}
        ${reportRow("Posture", "Normal (demo)")}

        <p style="color:var(--muted);margin-top:15px">
            AI screening simulation. Measurements not calibrated.
        </p>
    `;

    // CONTAINER MENU

    document.getElementById("container-content").innerHTML = `
        ${heading}
        ${snapshot}

        ${reportRow("Container ID", formatID(crab.id))}
        ${reportRow("Crab Count", "1")}
        ${reportRow("Visible Object Count", "1")}
        ${reportRow("Other Animals", "None detected")}
        ${reportRow("Foreign Objects", "None detected")}
        ${reportRow("Food Leftover", "Low")}
        ${reportRow("Visible Water Condition", "Clear (demo)")}
        ${reportRow("Dirt", "None detected")}
        ${reportRow("Obstruction", "None detected")}
        ${reportRow("Flap Status", "Not connected")}
    `;

    // FEEDING MENU

    document.getElementById("feeding-content").innerHTML = `
        ${heading}

        <div class="analysis-grid">
            <div class="analysis-card">
                <h3>Example Feed Amount</h3>
                <div class="analysis-value">
                    ${getFeedAmount(crab)}
                </div>
            </div>

            <div class="analysis-card">
                <h3>Feeding Decision</h3>
                <div class="analysis-value ${crab.feeding.toLowerCase()}">
                    ${crab.feeding}
                </div>
            </div>
        </div>

        ${reportRow("Estimated Weight", crab.weight + " g")}
        ${reportRow("Food Presence", "Low")}
        ${reportRow("Estimated Leftovers", "Low")}
        ${reportRow("Molting", molting)}
        ${reportRow("Physical Condition", physical)}
        ${reportRow("Feeder Rotations", "Calibration required")}
        ${reportRow("Feeding Reason", getFeedReason(crab))}
        ${reportRow("Dispensing Status", "Not connected")}

        <p style="color:var(--muted);margin-top:15px">
            Example 5% ration for simulation only.
        </p>
    `;

    // HARVEST MENU

    document.getElementById("harvest-content").innerHTML = `
        ${heading}
        ${snapshot}

        ${reportRow("Estimated Weight", crab.weight + " g")}
        ${reportRow("Estimated Width", crab.width + " cm")}
        ${reportRow("Estimated Length", crab.length + " cm")}
        ${reportRow("Molting", molting)}
        ${reportRow(
            "Soft-shell Possibility",
            crab.status === "molting"
            ? "Requires verification"
            : "Not indicated"
        )}
        ${reportRow("Harvest Recommendation", harvest)}
        ${reportRow(
            "Reason",
            crab.status === "molting"
            ? "Potential soft-shell harvest window"
            : "No molting alert"
        )}
    `;
}

// =============================================
// 12. INSPECTION HISTORY
// =============================================

function renderHistory() {
    document.getElementById("inspection-timeline").innerHTML = `
        <h2>Inspection Timeline</h2>

        ${
            inspectionHistory.length === 0
            ? `<p style="color:var(--muted);margin-top:12px">
                Waiting for first ArUco detection.
               </p>`
            : inspectionHistory.slice().reverse().map(record => `
                <div class="timeline-item">

                    <div class="timeline-icon">
                        ${icon("scan")}
                    </div>

                    <div style="flex:1">
                        <strong>
                            CRAB ${formatID(record.id)}
                        </strong>

                        <p style="color:var(--muted);font-size:12px">
                            ArUco detected ·
                            ${statusLabels[record.status]}
                        </p>
                    </div>

                    <span style="font-size:12px;color:var(--muted)">
                        ${record.time}
                    </span>

                </div>
            `).join("")
        }
    `;
}

// =============================================
// 13. SYSTEM CONNECTIVITY
// =============================================

function renderConnectivity() {
    const systems = [
        "ESP32-S3",
        "ArUco Vision",
        "Gemini AI",
        "Linear Actuator",
        "Automatic Feeder",
        "Cloud Database"
    ];

    document.getElementById("system-connectivity").innerHTML = `
        <h2>System Connectivity</h2>

        ${systems.map(system =>
            reportRow(system, "Simulation")
        ).join("")}
    `;
}

// =============================================
// 14. SCANNING SIMULATION
// =============================================

function scanNext() {
    if (scanIndex >= scanOrder.length - 1) return;

    scanIndex++;

    activeCrab = scanOrder[scanIndex];
    selectedCrab = activeCrab;

    const crab = getCrab(activeCrab);

    inspectionHistory.push({
        id: crab.id,
        status: crab.status,
        time: new Date().toLocaleTimeString("en-MY")
    });

    renderApp();
}

function resetInspection() {
    scanIndex = -1;
    activeCrab = 0;
    selectedCrab = 1;
    inspectionHistory = [];

    renderApp();
}

// =============================================
// 15. SINGLE NAVIGATION BAR
// =============================================

function openPage(pageName) {
    document.querySelectorAll(".page").forEach(page => {
        page.hidden = page.id !== pageName;

        page.classList.toggle(
            "active",
            page.id === pageName
        );
    });

    document.querySelectorAll(".nav-item").forEach(button => {
        const active = button.dataset.page === pageName;

        button.classList.toggle("active", active);

        if (active) {
            button.setAttribute("aria-current", "page");
        } else {
            button.removeAttribute("aria-current");
        }
    });

    window.scrollTo(0, 0);
}

function setupNavigation() {
    document.querySelectorAll(".nav-item").forEach(button => {
        const page = button.dataset.page;
        const label = button.textContent.trim();

        button.innerHTML = `
            ${icon(page)}
            <span>${label}</span>
        `;

        button.addEventListener("click", () => {
            openPage(page);
        });
    });
}

// =============================================
// 16. NOTIFICATION CENTER
// =============================================

function setupNotifications() {
    const button = document.getElementById("notification-btn");

    button.innerHTML = `
        ${icon("bell", "#a78bfa", 22)}
        <span>Alerts · 4</span>
    `;

    button.style.display = "flex";
    button.style.alignItems = "center";
    button.style.gap = "8px";

    const dialog = document.createElement("dialog");

    dialog.style.cssText = `
        position:fixed;
        inset:0;
        margin:auto;
        width:calc(100% - 40px);
        max-width:480px;
        max-height:80vh;
        overflow:auto;
        background:#172440;
        color:#ffffff;
        border:1px solid #5268ff;
        border-radius:22px;
        padding:24px;
    `;

    dialog.innerHTML = `
        <h2>Notification Center</h2>

        <p style="color:var(--muted)">
            Simulated health alerts
        </p>

        ${crabData
            .filter(crab => crab.status !== "normal")
            .map(crab => `
                <button
                    data-alert-id="${crab.id}"
                    style="
                        display:block;
                        width:100%;
                        background:#111b30;
                        color:white;
                        text-align:left;
                        padding:15px;
                        border-radius:12px;
                        margin-top:12px;
                    "
                >
                    <span class="health-dot ${crab.status}"></span>
                    CRAB ${formatID(crab.id)}

                    <p style="
                        color:var(--muted);
                        font-size:13px;
                        margin-top:5px
                    ">
                        ${crab.finding}
                    </p>
                </button>
            `).join("")}

        <button id="close-notification" style="
            background:#5268ff;
            color:white;
            padding:12px;
            width:100%;
            border-radius:12px;
            margin-top:18px;
        ">
            Close
        </button>
    `;

    document.body.appendChild(dialog);

    button.addEventListener("click", () => {
        dialog.showModal();
    });

    dialog.querySelector("#close-notification")
        .addEventListener("click", () => {
            dialog.close();
        });

    dialog.querySelectorAll("[data-alert-id]")
        .forEach(alert => {
            alert.addEventListener("click", () => {
                selectedCrab = Number(alert.dataset.alertId);

                renderAnalysis();

                dialog.close();

                openPage(
                    selectedCrab === 6
                    ? "harvest"
                    : "health"
                );
            });
        });
}

// =============================================
// 17. RENDER APPLICATION
// =============================================

function renderApp() {
    renderSummary();
    renderPopulationHealth();
    renderHomestay();
    renderLegend();
    renderTracking();
    renderAnalysis();
    renderHistory();
    renderConnectivity();
}

// =============================================
// 18. INITIALIZE APPLICATION
// =============================================

document.addEventListener("DOMContentLoaded", () => {

    setupNavigation();
    setupNotifications();

    document.getElementById("scan-btn")
        .addEventListener("click", scanNext);

    document.getElementById("reset-btn")
        .addEventListener("click", resetInspection);

    renderApp();

    console.log("SCYVIA X4 initialized successfully.");

});

// ============================================
// SCYVIA X4 — ADVANCED INSPECTION SYSTEM V3
// ============================================

let inspectionBusy = false;

const inspectionSteps = [
    {
        title: "ArUco Detection",
        detail: "Identifying container marker...",
        icon: "scan",
        duration: 900
    },
    {
        title: "Container Access",
        detail: "Opening container flap...",
        icon: "container",
        duration: 700
    },
    {
        title: "Image Capture",
        detail: "Capturing crab snapshot...",
        icon: "scan",
        duration: 800
    },
    {
        title: "AI Processing",
        detail: "Analysing crab condition...",
        icon: "health",
        duration: 1800
    },
    {
        title: "Feeding Decision",
        detail: "Calculating feeding requirements...",
        icon: "feeding",
        duration: 1000
    },
    {
        title: "Data Recording",
        detail: "Saving inspection report...",
        icon: "harvest",
        duration: 700
    }
];

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function createInspectionPanel() {

    const panel = document.createElement("div");

    panel.id = "advanced-inspection";

    panel.innerHTML = `
        <div class="inspection-header">

            <div class="inspection-icon">
                ${icon("scan", "#67e8f9", 30)}
            </div>

            <div>
                <h3>Intelligent Inspection</h3>
                <p>SCYVIA X4 Vision System</p>
            </div>

        </div>

        <div id="inspection-process">

            <div class="inspection-waiting">
                System ready for inspection
            </div>

        </div>
    `;

    const scanButton =
        document.getElementById("scan-btn");

    scanButton.before(panel);
}

function updateInspectionPanel(index, target) {

    const process =
        document.getElementById("inspection-process");

    const progress = Math.round(
        ((index + 1) / inspectionSteps.length) * 100
    );

    process.innerHTML = `

        <div class="process-target">

            <span>ACTIVE CONTAINER</span>

            <strong>CRAB ${formatID(target)}</strong>

            <small>
                Level ${getLevel(target)}
                · Zone ${getZone(target)}
            </small>

        </div>

        <div class="process-main">

            <div class="processing-orbit">
                ${icon(
                    inspectionSteps[index].icon,
                    "#67e8f9",
                    32
                )}
            </div>

            <h3>${inspectionSteps[index].title}</h3>

            <p>${inspectionSteps[index].detail}</p>

        </div>

        <div class="process-progress-label">
            <span>Inspection progress</span>
            <strong>${progress}%</strong>
        </div>

        <div class="progress-track">

            <div class="progress-fill"
                style="width:${progress}%">
            </div>

        </div>

        <div class="process-list">

            ${inspectionSteps.map((item, i) => `

                <div class="process-item ${
                    i < index
                    ? "completed"
                    : i === index
                    ? "processing"
                    : "pending"
                }">

                    <span class="process-indicator"></span>

                    <span>${item.title}</span>

                    <small>
                        ${
                            i < index
                            ? "Completed"
                            : i === index
                            ? "Processing"
                            : "Waiting"
                        }
                    </small>

                </div>

            `).join("")}

        </div>
    `;
}

async function advancedScan() {

    if (inspectionBusy) return;

    if (scanIndex >= scanOrder.length - 1) return;

    inspectionBusy = true;

    const scanButton =
        document.getElementById("scan-btn");

    const resetButton =
        document.getElementById("reset-btn");

    const target = scanOrder[scanIndex + 1];

    scanButton.disabled = true;
    resetButton.disabled = true;

    scanButton.textContent = "Inspection in Progress...";

    try {

        for (
            let i = 0;
            i < inspectionSteps.length;
            i++
        ) {

            updateInspectionPanel(i, target);

            await delay(inspectionSteps[i].duration);

            // Focus on the container after ArUco detection.
            if (i === 0) {

                activeCrab = target;
                selectedCrab = target;

                renderHomestay();
                renderTracking();
                renderAnalysis();

                scanButton.disabled = true;

                scanButton.textContent =
                    "Inspection in Progress...";
            }
        }

        // Save completed simulated inspection.
        scanNext();

        document.getElementById(
            "inspection-process"
        ).innerHTML = `

            <div class="inspection-success">

                <div class="success-symbol">✓</div>

                <h3>Inspection Completed</h3>

                <p>
                    CRAB ${formatID(target)}
                    successfully inspected.
                </p>

                <small>
                    Simulated analysis recorded.
                </small>

            </div>
        `;

    } catch (error) {

        document.getElementById(
            "inspection-process"
        ).textContent = "Inspection error. Please reset.";

        console.error(error);

    } finally {

        inspectionBusy = false;

        resetButton.disabled = false;

        renderTracking();
    }
}

document.addEventListener("DOMContentLoaded", () => {

    createInspectionPanel();

    const scanButton =
        document.getElementById("scan-btn");

    scanButton.removeEventListener("click", scanNext);

    scanButton.addEventListener("click", advancedScan);

    document.getElementById("reset-btn")
        .addEventListener("click", () => {

            document.getElementById(
                "inspection-process"
            ).innerHTML = `

                <div class="inspection-waiting">
                    System ready for inspection
                </div>

            `;
        });
});

// ============================================
// SCYVIA X4 — ADAPTIVE DISPLAY ENGINE V5
// ============================================

let displayPreference = "auto";

try {
    displayPreference =
        localStorage.getItem("scyviaDisplay") || "auto";
} catch (error) {
    console.warn("Display storage unavailable.");
}

function applyDisplayMode() {

    let mode = displayPreference;

    if (mode === "auto") {

        const width = window.innerWidth;
        const height = window.innerHeight;

        if (width <= 600 || height > width) {

            mode = "mobile";

        } else if (
            width <= 1100 &&
            height <= 800
        ) {

            mode = "robot";

        } else {

            mode = "desktop";

        }
    }

    document.body.dataset.display = mode;
}

// ============================================
// DISPLAY CONTROL
// ============================================

function setupDisplayControls() {

    const tools = document.createElement("div");

    tools.className = "display-tools";

    tools.innerHTML = `
        <select id="display-mode"
            aria-label="Display mode">

            <option value="auto">
                Auto Display
            </option>

            <option value="desktop">
                Desktop
            </option>

            <option value="mobile">
                Mobile
            </option>

            <option value="robot">
                Robot Terminal
            </option>

        </select>

        <button id="fullscreen-btn">
            Fullscreen
        </button>
    `;

    document.querySelector(".app-header")
        .appendChild(tools);

    const selector =
        document.getElementById("display-mode");

    selector.value = displayPreference;

    selector.addEventListener("change", () => {

        displayPreference = selector.value;

        try {

            localStorage.setItem(
                "scyviaDisplay",
                displayPreference
            );

        } catch (error) {

            console.warn(
                "Display preference not saved."
            );
        }

        applyDisplayMode();
    });

    document.getElementById("fullscreen-btn")
        .addEventListener("click", async () => {

            try {

                if (!document.fullscreenElement) {

                    await document.documentElement
                        .requestFullscreen();

                } else {

                    await document.exitFullscreen();

                }

            } catch (error) {

                alert(
                    "Fullscreen is unavailable. " +
                    "Try pressing F11."
                );
            }
        });

    document.addEventListener(
        "fullscreenchange",
        () => {

            document.getElementById(
                "fullscreen-btn"
            ).textContent =
                document.fullscreenElement
                ? "Exit Fullscreen"
                : "Fullscreen";
        }
    );

    window.addEventListener(
        "resize",
        applyDisplayMode
    );

    applyDisplayMode();
}

// ============================================
// SEPARATE AI INTELLIGENCE PANEL
// ============================================

function setupAIIntelligencePanel() {

    const panel = document.createElement("section");

    panel.id = "ai-intelligence";

    document.getElementById("container-focus")
        .after(panel);
}

// Preserve the original rendering functions.

const originalRenderAnalysis = renderAnalysis;

renderAnalysis = function () {

    originalRenderAnalysis();

    const focus =
        document.getElementById("container-focus");

    const intelligence =
        document.getElementById("ai-intelligence");

    if (!intelligence) return;

    const analysisGrid =
        focus.querySelector(".analysis-grid");

    if (!analysisGrid) return;

    const oldHeading = analysisGrid.previousElementSibling;

    if (
        oldHeading &&
        oldHeading.tagName === "H3"
    ) {

        oldHeading.remove();

    }

    intelligence.innerHTML = `
        <h3>AI Intelligence</h3>

        <p style="
            color:var(--muted);
            font-size:12px;
        ">
            Eight intelligent analysis modules
        </p>
    `;

    intelligence.appendChild(analysisGrid);

    const crab = getCrab(selectedCrab);

    const feedColor =
        crab.feeding === "FEED"
        ? "#34d399"
        : crab.feeding === "REVIEW"
        ? "#facc15"
        : "#c4b5fd";

    const metrics = document.createElement("div");

    metrics.className = "focus-metrics";

    metrics.innerHTML = `

        <div class="focus-metric">

            <p>Estimated Weight</p>

            <strong style="color:#67e8f9">
                ${crab.weight} g
            </strong>

        </div>

        <div class="focus-metric">

            <p>Feeding Decision</p>

            <strong style="color:${feedColor}">
                ${crab.feeding}
            </strong>

        </div>

        <div class="focus-metric">

            <p>Carapace Width</p>

            <strong>
                ${crab.width} cm
            </strong>

        </div>

        <div class="focus-metric">

            <p>Harvest Alert</p>

            <strong style="font-size:15px">

                ${
                    crab.status === "molting"
                    ? "Inspect Promptly"
                    : "Monitor"
                }

            </strong>

        </div>
    `;

    focus.appendChild(metrics);
    // V9.8.6: concise selected-crab profile and feeding plan.
    const record = inspectionHistory.slice().reverse().find(r => r.id === crab.id);
    const block = (title, rows, note) => `
        <section class="support-block compact-support">
          <h3>${title}</h3>
          <dl>${rows.map(([label,value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl>
          ${note ? `<p class="support-note">${note}</p>` : ""}
        </section>`;
    focus.insertAdjacentHTML("beforeend", block("Crab Profile", [
        ["Species", "Scylla olivacea"],
        ["Sex", "Not verified"],
        ["Carapace Length", crab.length + " cm"],
        ["Last inspection", record ? record.time : "Pending"]
    ], "Simulation data"));
    intelligence.insertAdjacentHTML("beforeend", block("Feeding Plan", [
        ["Recommended Feed", getFeedAmount(crab)],
        ["Feeder Rotation", crab.feeding === "SKIP" ? "0" : crab.feeding === "REVIEW" ? "Pending review" : "Not calibrated"],
        ["Feeding Reason", getFeedReason(crab)]
    ], "Simulation only: 5% example rate; calibration required."));

};

// ============================================
// INITIALIZE ADAPTIVE INTERFACE
// ============================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        setupDisplayControls();

        setupAIIntelligencePanel();

        const processPanel =
            document.getElementById(
                "advanced-inspection"
            );

        if (processPanel) {

            document.getElementById("overview")
                .appendChild(processPanel);

        }

        renderAnalysis();

        console.log(
            "SCYVIA X4 Adaptive UI V5 ready."
        );
    }
);

// ============================================
// SCYVIA X4 — COMMAND CENTER ENGINE V6
// ============================================

function setupCommandCenter() {

    const overview =
        document.getElementById("overview");

    if (!overview) return;

    if (document.getElementById("command-left")) {
        return;
    }

    const columns = [
        {
            id: "command-left",
            panels: [
                ".tracking-panel",
                "#population-health"
            ]
        },
        {
            id: "command-center",
            panels: [
                "#container-focus",
                "#advanced-inspection",
                "#system-connectivity"
            ]
        },
        {
            id: "command-right",
            panels: [
                "#ai-intelligence",
                "#inspection-timeline"
            ]
        }
    ];

    columns.forEach(config => {

        const column =
            document.createElement("div");

        column.id = config.id;

        column.className = "command-column";

        config.panels.forEach(selector => {

            const panel =
                overview.querySelector(selector);

            if (panel) {

                column.appendChild(panel);

            }
        });

        overview.appendChild(column);

    });

    console.log(
        "SCYVIA X4 Command Center V6 ready."
    );
}

document.addEventListener(
    "DOMContentLoaded",
    setupCommandCenter
);

// ============================================
// SCYVIA X4 V7.1
// INTELLIGENT ALERT & RESPONSE SYSTEM
// ============================================

let smartAlerts = [];
let alertAudioEnabled = false;
let alertVoiceEnabled = false;
let alertAudioContext = null;
let nextAlertID = 1;

// ============================================
// 1. ALERT CONFIGURATION
// ============================================

const smartAlertConfig = {

    attention: {
        title: "ATTENTION REQUIRED",
        label: "! ATTENTION",
        color: "#facc15",
        priority: 3,
        action:
            "Inspect the crab and verify visible abnormalities.",
        voice:
            "Attention. Physical inspection is recommended."
    },

    danger: {
        title: "HIGH RISK DETECTED",
        label: "! HIGH RISK",
        color: "#fb4567",
        priority: 1,
        action:
            "Inspect the crab promptly. Hold automatic feeding pending manual assessment.",
        voice:
            "Warning. High risk condition detected. Physical inspection required."
    },

    molting: {
        title: "POSSIBLE MOLTING",
        label: "MOLTING",
        color: "#e2e8f0",
        priority: 2,
        action:
            "Temporarily suspend feeding and verify soft-shell condition.",
        voice:
            "Harvest alert. Possible molting detected. Please verify the crab condition."
    }

};

// ============================================
// 2. SAFE TEXT DISPLAY
// ============================================

function alertSafeText(value) {

    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

// ============================================
// 3. SMART CONTAINER INDICATORS
// ============================================

const renderHomestayV6 = renderHomestay;

renderHomestay = function () {

    renderHomestayV6();

    document.querySelectorAll(".crab-card")
        .forEach(card => {

            const title = card.querySelector("h4");

            if (!title) return;

            const id = Number(
                title.textContent.match(/\d+/)?.[0]
            );

            const crab = getCrab(id);

            if (!crab) return;

            const inspected = inspectionHistory.some(
                record => record.id === id
            );

            const risk = inspected
                ? crab.status
                : "pending";

            card.dataset.risk = risk;

            if (!inspected) {

                const dot =
                    card.querySelector(".health-dot");

                if (dot) {
                    dot.className =
                        "health-dot pending";
                }

                const statusText =
                    card.querySelector(".crab-visual")
                        ?.nextElementSibling;

                if (statusText) {

                    statusText.textContent =
                        "Not inspected";

                    statusText.style.color =
                        "#94a3b8";
                }
            }

            const label =
                document.createElement("span");

            label.className =
                "crab-risk-label " + risk;

            label.textContent =
                risk === "pending"
                ? "WAITING"
                : risk === "normal"
                ? "✓ NORMAL"
                : smartAlertConfig[risk].label;

            card.appendChild(label);

            card.setAttribute(
                "aria-label",
                "Crab " + formatID(id) +
                ". " + label.textContent
            );
        });
};

// ============================================
// 4. SOUND ALERT ENGINE
// ============================================

async function enableAlertAudio() {

    const AudioEngine =
        window.AudioContext ||
        window.webkitAudioContext;

    if (!AudioEngine) return false;

    try {

        if (!alertAudioContext) {

            alertAudioContext =
                new AudioEngine();
        }

        await alertAudioContext.resume();

        return alertAudioContext.state === "running";

    } catch (error) {

        console.warn("Audio unavailable:", error);

        return false;
    }
}

function playAlertTone(type) {

    if (!alertAudioEnabled) return;

    if (!alertAudioContext) return;

    if (alertAudioContext.state !== "running") return;

    const frequencies = {

        attention: [650],

        danger: [
            880, 520, 880, 520
        ],

        molting: [
            523, 659, 784
        ]

    };

    const tones = frequencies[type] || [600];

    tones.forEach((frequency, index) => {

        const oscillator =
            alertAudioContext.createOscillator();

        const gain =
            alertAudioContext.createGain();

        const start =
            alertAudioContext.currentTime +
            index * 0.28;

        oscillator.type = "sine";

        oscillator.frequency.value = frequency;

        gain.gain.setValueAtTime(
            0.001, start
        );

        gain.gain.exponentialRampToValueAtTime(
            0.12, start + 0.03
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001, start + 0.22
        );

        oscillator.connect(gain);

        gain.connect(
            alertAudioContext.destination
        );

        oscillator.start(start);

        oscillator.stop(start + 0.24);
    });
}

// ============================================
// 5. ENGLISH VOICE ALERT
// ============================================

function speakSmartAlert(crab) {

    if (!alertVoiceEnabled) return;

    if (!("speechSynthesis" in window)) return;

    const config =
        smartAlertConfig[crab.status];

    if (!config) return;

    const message = new SpeechSynthesisUtterance(

        "SCYVIA X4. Container " +
        formatID(crab.id).split("").join(" ") +
        ". " + config.voice

    );

    message.lang = "en-GB";

    message.rate = 0.9;

    message.volume = 0.8;

    window.speechSynthesis.cancel();

    window.speechSynthesis.speak(message);
}

// ============================================
// 6. SMART ALERT STRIP
// ============================================

function setupSmartAlertStrip() {

    const strip =
        document.createElement("section");

    strip.id = "smart-alert-strip";

    strip.setAttribute(
        "aria-label",
        "Smart Alert Center"
    );

    document.querySelector(".app-header")
        .after(strip);

    renderSmartAlertStrip();
}

function renderSmartAlertStrip() {

    const strip =
        document.getElementById("smart-alert-strip");

    if (!strip) return;

    const unresolved = smartAlerts.filter(
        alert => alert.state !== "resolved"
    );

    const danger = unresolved.filter(
        alert => alert.type === "danger"
    ).length;

    const attention = unresolved.filter(
        alert => alert.type === "attention"
    ).length;

    const molting = unresolved.filter(
        alert => alert.type === "molting"
    ).length;

    strip.innerHTML = `

        <div class="alert-strip-title">
            <h3>Smart Alert Center</h3>
            <p role="status">
                ${unresolved.length} unresolved alerts
                · Simulation Mode
            </p>
        </div>

        <div class="alert-counter danger">
            <strong>${danger}</strong>
            High Risk
        </div>

        <div class="alert-counter attention">
            <strong>${attention}</strong>
            Attention
        </div>

        <div class="alert-counter molting">
            <strong>${molting}</strong>
            Molting
        </div>

        <button id="smart-alert-open"
            class="alert-action-btn">

            View Alerts
        </button>
    `;

    document.getElementById("smart-alert-open")
        .onclick = showSmartAlertCenter;

    const bell =
        document.getElementById("notification-btn");

    if (bell) {

        bell.innerHTML = `
            ${icon("bell", "#c4b5fd", 20)}
            <span>Alerts · ${unresolved.length}</span>
        `;
    }
}

// ============================================
// 7. ALERT DIALOG
// ============================================

function getSmartAlertDialog() {

    let dialog =
        document.getElementById("smart-alert-dialog");

    if (!dialog) {

        dialog =
            document.createElement("dialog");

        dialog.id = "smart-alert-dialog";

        document.body.appendChild(dialog);
    }

    return dialog;
}

function showSmartAlertDialog(dialog) {

    if (!dialog.open) {

        dialog.showModal();
    }
}

// ============================================
// 8. SMART ALERT CENTER
// ============================================

function showSmartAlertCenter() {

    const dialog = getSmartAlertDialog();

    dialog.dataset.risk = "";

    const sortedAlerts =
        [...smartAlerts].sort((a, b) => {

            if (a.state === "resolved" &&
                b.state !== "resolved") return 1;

            if (b.state === "resolved" &&
                a.state !== "resolved") return -1;

            return smartAlertConfig[a.type].priority -
                   smartAlertConfig[b.type].priority;
        });

    dialog.innerHTML = `

        <h2>Smart Alert Center</h2>

        <p style="color:#a3b4d2;font-size:13px">
            Inspection alerts and owner action records.
        </p>

        ${
            sortedAlerts.length === 0

            ? `<div class="alert-detail-box">
                No alerts recorded.
               </div>`

            : sortedAlerts.map(record => {

                const config =
                    smartAlertConfig[record.type];

                return `

                    <button
                        class="alert-list-item"
                        data-smart-alert="${record.id}"
                        style="--risk-color:${config.color}">

                        <h3>
                            CRAB ${formatID(record.crabID)}
                            · ${config.title}
                        </h3>

                        <p>
                            ${alertSafeText(record.finding)}
                        </p>

                        <div class="alert-record-status">

                            ${
                                record.state === "resolved"
                                ? "Resolved by owner"
                                : record.state === "acknowledged"
                                ? "Acknowledged — action required"
                                : "Unread — action required"
                            }

                        </div>

                        <p>${alertSafeText(record.time)}</p>

                    </button>
                `;

            }).join("")
        }

        <div class="alert-dialog-buttons">

            <button
                id="close-smart-center"
                class="alert-secondary-btn">

                Close
            </button>

        </div>
    `;

    dialog.querySelectorAll("[data-smart-alert]")
        .forEach(button => {

            button.onclick = () => {

                showAlertDetails(
                    Number(button.dataset.smartAlert)
                );
            };
        });

    dialog.querySelector("#close-smart-center")
        .onclick = () => dialog.close();

    showSmartAlertDialog(dialog);
}

// ============================================
// 9. AUTOMATIC ALERT POP-UP
// ============================================

function showAlertDetails(alertID) {

    const record = smartAlerts.find(
        item => item.id === alertID
    );

    if (!record) return;

    const config =
        smartAlertConfig[record.type];

    const dialog =
        getSmartAlertDialog();

    dialog.dataset.risk = record.type;

    dialog.innerHTML = `

        <div class="alert-hero ${record.type}">

            <div style="font-size:32px">

                ${
                    record.type === "danger"
                    ? "!"
                    : record.type === "attention"
                    ? "⚠"
                    : "◉"
                }

            </div>

            <h2>${config.title}</h2>

            <h3>CRAB ${formatID(record.crabID)}</h3>

            <p>
                Level ${getLevel(record.crabID)}
                · Zone ${getZone(record.crabID)}
            </p>

        </div>

        <div class="alert-detail-box">

            <h4>AI SCREENING FINDING</h4>

            ${alertSafeText(record.finding)}

        </div>

        <div class="alert-detail-box">

            <h4>RECOMMENDED ACTION</h4>

            ${config.action}

        </div>

        <div class="alert-detail-box">

            <h4>ALERT STATUS</h4>

            ${
                record.state === "resolved"
                ? "Resolved by owner"
                : record.state === "acknowledged"
                ? "Acknowledged. Inspection still required."
                : "Awaiting owner acknowledgement."
            }

            <p class="alert-record-status">

                Detected:
                ${alertSafeText(record.time)}

            </p>

            ${
                record.ackTime

                ? `<p class="alert-record-status">
                    Acknowledged:
                    ${alertSafeText(record.ackTime)}
                   </p>`

                : ""
            }

        </div>

        ${
            record.state === "acknowledged"

            ? `

                <label for="corrective-action">

                    Corrective Action Record

                </label>

                <textarea
                    id="corrective-action"
                    class="alert-record-input"
                    placeholder="Describe the physical inspection and action taken...">
                </textarea>

                <p style="font-size:12px;color:#a3b4d2">

                    Only resolve this alert after checking
                    the crab physically.

                </p>

            `

            : ""
        }

        ${
            record.state === "resolved"

            ? `

                <div class="alert-detail-box">

                    <h4>OWNER ACTION RECORD</h4>

                    <span data-no-translate>${alertSafeText(record.action)}</span>

                    <p class="alert-record-status">

                        Resolved:
                        ${alertSafeText(record.resolvedTime)}

                    </p>

                </div>

            `

            : ""
        }

        <p style="font-size:11px;color:#a3b4d2">

            Simulation only. AI screening is not a
            confirmed diagnosis.

        </p>

        <div class="alert-dialog-buttons">

            ${
                record.state === "new"

                ? `<button
                    id="acknowledge-alert"
                    class="alert-action-btn"
                    style="background:${config.color};color:#080e20">

                    Acknowledge Alert

                   </button>`

                : ""
            }

            ${
                record.state === "acknowledged"

                ? `<button
                    id="resolve-smart-alert"
                    class="alert-action-btn"
                    style="background:#34d399;color:#052e25">

                    Save Action & Resolve

                   </button>`

                : ""
            }

            <button
                id="view-alert-container"
                class="alert-secondary-btn">

                View Container

            </button>

            <button
                id="return-alert-center"
                class="alert-secondary-btn">

                Back to Alert Center

            </button>

            <button
                id="close-alert-details"
                class="alert-secondary-btn">

                Close

            </button>

        </div>
    `;

    const acknowledge =
        dialog.querySelector("#acknowledge-alert");

    if (acknowledge) {

        acknowledge.onclick = () => {

            record.state = "acknowledged";

            record.ackTime =
                new Date().toLocaleString("en-MY");

            renderSmartAlertStrip();

            showAlertDetails(record.id);
        };
    }

    const resolve =
        dialog.querySelector("#resolve-smart-alert");

    if (resolve) {

        resolve.onclick = () => {

            const action = dialog
                .querySelector("#corrective-action")
                .value.trim();

            if (!action) {

                window.alert(
                    "Please record the inspection and action taken."
                );

                return;
            }

            record.action = action;

            record.state = "resolved";

            record.resolvedTime =
                new Date().toLocaleString("en-MY");

            renderSmartAlertStrip();

            showAlertDetails(record.id);
        };
    }

    dialog.querySelector("#view-alert-container")
        .onclick = () => {

            selectedCrab = record.crabID;

            renderAnalysis();

            dialog.close();

            openPage(
                record.type === "molting"
                ? "harvest"
                : "health"
            );
        };

    dialog.querySelector("#return-alert-center")
        .onclick = showSmartAlertCenter;

    dialog.querySelector("#close-alert-details")
        .onclick = () => dialog.close();

    showSmartAlertDialog(dialog);
}

// ============================================
// 10. GENERATE ALERT AFTER AI INSPECTION
// ============================================

function createSmartAlert(crab) {

    if (crab.status === "normal") return;

    const existing = smartAlerts.find(
        item =>
            item.crabID === crab.id &&
            item.type === crab.status &&
            item.state !== "resolved"
    );

    if (existing) return;

    const record = {

        id: nextAlertID++,

        crabID: crab.id,

        type: crab.status,

        finding: crab.finding,

        state: "new",

        time:
            new Date().toLocaleString("en-MY"),

        ackTime: null,

        action: "",

        resolvedTime: null
    };

    smartAlerts.push(record);

    renderSmartAlertStrip();

    playAlertTone(crab.status);

    if (
        crab.status === "danger" ||
        crab.status === "molting"
    ) {

        speakSmartAlert(crab);

        showAlertDetails(record.id);
    }
}

// ============================================
// 11. CONNECT TO EXISTING SCAN ENGINE
// ============================================

const scanNextV6 = scanNext;

scanNext = function () {

    const previousIndex = scanIndex;

    scanNextV6();

    if (scanIndex === previousIndex) return;

    const crab = getCrab(activeCrab);

    if (crab) {

        createSmartAlert(crab);
    }
};

// ============================================
// 12. INITIALIZE SMART ALERT SYSTEM
// ============================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        setupSmartAlertStrip();

        const oldBell =
            document.getElementById(
                "notification-btn"
            );

        const newBell =
            oldBell.cloneNode(true);

        oldBell.replaceWith(newBell);

        newBell.addEventListener(
            "click",
            showSmartAlertCenter
        );

        renderSmartAlertStrip();

        console.log(
            "SCYVIA X4 Intelligent Alert System ready."
        );
    }
);

// ============================================
// SCYVIA X4 V7.2
// INTELLIGENT ACTION & RESPONSE SYSTEM
// ============================================

// 1. PROBLEM-SPECIFIC ACTION DATABASE

const intelligentActionRules = [

    {
        keywords: [
            "white spot"
        ],

        problem: "White Spot Detection",

        recommendations: [
            "Inspect the white spots on the shell.",
            "Check for visible shell damage.",
            "Check container cleanliness.",
            "Review feeding before continuing.",
            "Seek further assessment if abnormalities persist."
        ],

        actions: [
            "Physical inspection completed",
            "White spots verified",
            "Shell condition checked",
            "Container cleaned",
            "Feeding reviewed",
            "Further assessment required"
        ]
    },

    {
        keywords: [
            "dark spot",
            "black spot"
        ],

        problem: "Dark Spot Detection",

        recommendations: [
            "Inspect the affected shell areas.",
            "Check for lesions or physical damage.",
            "Review container cleanliness.",
            "Monitor changes during the next inspection.",
            "Seek further assessment if the condition worsens."
        ],

        actions: [
            "Physical inspection completed",
            "Dark spots verified",
            "Shell condition checked",
            "Container cleaned",
            "Feeding reviewed",
            "Further assessment required"
        ]
    },

    {
        keywords: [
            "shell damage",
            "missing leg",
            "injury",
            "missing claw"
        ],

        problem: "Physical Injury Detection",

        recommendations: [
            "Perform a prompt physical inspection.",
            "Check shell damage and missing limbs.",
            "Hold automatic feeding pending assessment.",
            "Review container safety and possible obstructions.",
            "Seek further assessment if injury is serious."
        ],

        actions: [
            "Physical inspection completed",
            "Shell damage verified",
            "Missing limb verified",
            "Feeding suspended",
            "Container safety checked",
            "Crab isolated where appropriate",
            "Further assessment required"
        ]
    },

    {
        keywords: [
            "molting",
            "soft-shell",
            "soft shell"
        ],

        problem: "Possible Molting Detection",

        recommendations: [
            "Temporarily suspend feeding.",
            "Verify the molting and soft-shell condition.",
            "Minimise unnecessary handling.",
            "Assess harvest readiness.",
            "Harvest only if suitability is confirmed."
        ],

        actions: [
            "Physical inspection completed",
            "Feeding suspended",
            "Molting condition confirmed",
            "Soft-shell condition confirmed",
            "Crab harvested",
            "Continue monitoring"
        ]
    },

    {
        keywords: [
            "leftover",
            "uneaten food"
        ],

        problem: "Uneaten Food Detection",

        recommendations: [
            "Inspect remaining food inside the container.",
            "Remove uneaten food safely.",
            "Review the previous feeding quantity.",
            "Check crab condition before feeding again."
        ],

        actions: [
            "Physical inspection completed",
            "Uneaten food removed",
            "Container cleaned",
            "Feeding quantity reviewed"
        ]
    },

    {
        keywords: [
            "foreign object",
            "obstruction"
        ],

        problem: "Container Obstruction",

        recommendations: [
            "Inspect the detected foreign object.",
            "Remove the obstruction if safe.",
            "Check whether the crab is injured.",
            "Verify container accessibility."
        ],

        actions: [
            "Physical inspection completed",
            "Foreign object removed",
            "Obstruction cleared",
            "Container safety checked"
        ]
    },

    {
        keywords: [
            "overturned",
            "trapped"
        ],

        problem: "Abnormal Crab Position",

        recommendations: [
            "Perform a prompt physical inspection.",
            "Check the crab's posture and responsiveness.",
            "Assist the crab safely if required.",
            "Review container safety."
        ],

        actions: [
            "Physical inspection completed",
            "Crab responsiveness checked",
            "Crab assisted",
            "Container safety checked"
        ]
    },

    {
        keywords: [
            "possible death",
            "unresponsive",
            "dead crab"
        ],

        problem: "Possible Mortality",

        recommendations: [
            "Verify crab condition physically.",
            "Check responsiveness and other signs of life.",
            "Suspend automatic feeding pending verification.",
            "Follow farm procedures if mortality is confirmed."
        ],

        actions: [
            "Physical inspection completed",
            "Crab responsiveness checked",
            "Feeding suspended",
            "Mortality confirmed",
            "Farm procedures followed"
        ]
    }

];

// ============================================
// 2. SELECT ACTION BASED ON AI FINDINGS
// ============================================

function getIntelligentActions(record) {

    const finding = String(
        record.finding || ""
    ).toLowerCase();

    const matchedRules =
        intelligentActionRules.filter(rule =>

            rule.keywords.some(keyword =>
                finding.includes(keyword)
            )

        );

    if (matchedRules.length > 0) {

        return {

            problem: matchedRules.map(
                rule => rule.problem
            ).join(" / "),

            recommendations: [
                ...new Set(
                    matchedRules.flatMap(
                        rule => rule.recommendations
                    )
                )
            ],

            actions: [
                ...new Set(
                    matchedRules.flatMap(
                        rule => rule.actions
                    )
                )
            ]
        };
    }

    // Fallback for an unfamiliar AI finding.

    return {

        problem: "Condition Review Required",

        recommendations: [

            "Perform a physical inspection.",
            "Verify the AI screening finding.",
            smartAlertConfig[record.type].action,
            "Record the inspection outcome."

        ],

        actions: [

            "Physical inspection completed",
            "Crab condition verified",
            "Feeding reviewed",
            "Further assessment required"

        ]
    };
}

// ============================================
// 3. UPGRADE EXISTING ALERT DETAILS
// ============================================

const showAlertDetailsV71 = showAlertDetails;

showAlertDetails = function (alertID) {

    showAlertDetailsV71(alertID);

    const record = smartAlerts.find(
        item => item.id === alertID
    );

    if (!record) return;

    const dialog =
        document.getElementById(
            "smart-alert-dialog"
        );

    if (!dialog) return;

    const actionData =
        getIntelligentActions(record);

    // Replace the generic recommended action
    // with a problem-specific action list.

    const recommendationBox = Array.from(

        dialog.querySelectorAll(
            ".alert-detail-box"
        )

    ).find(box =>

        box.querySelector("h4")
            ?.textContent.trim() ===
            "RECOMMENDED ACTION"

    );

    if (recommendationBox) {

        recommendationBox.innerHTML = `

            <h4>
                INTELLIGENT RECOMMENDED ACTION
            </h4>

            <strong style="color:#67e8f9">
                ${alertSafeText(actionData.problem)}
            </strong>

            <div class="smart-recommendation-list">

                ${actionData.recommendations.map(
                    (recommendation, index) => `

                    <div class="smart-recommendation-item">

                        <span class="recommendation-number">

                            ${index + 1}

                        </span>

                        <p>

                            ${alertSafeText(recommendation)}

                        </p>

                    </div>

                `).join("")}

            </div>
        `;
    }

    // Quick actions are available after
    // the alert has been acknowledged.

    if (record.state === "acknowledged") {

        setupQuickCorrectiveAction(
            record,
            actionData,
            dialog
        );
    }
};

// ============================================
// 4. QUICK CORRECTIVE ACTION
// ============================================

function setupQuickCorrectiveAction(
    record,
    actionData,
    dialog
) {

    const oldTextarea =
        dialog.querySelector(
            "#corrective-action"
        );

    if (!oldTextarea) return;

    const oldLabel =
        dialog.querySelector(
            'label[for="corrective-action"]'
        );

    if (oldLabel) {

        oldLabel.remove();
    }

    const panel =
        document.createElement("div");

    panel.className = "quick-action-panel";

    const availableActions = [

        ...actionData.actions,

        "False AI detection",
        "Other action"

    ];

    const previousActions =
        record.selectedActions || [];

    panel.innerHTML = `

        <h3>Quick Corrective Action</h3>

        <p class="quick-action-description">

            Select only actions that have
            actually been completed.

        </p>

        ${availableActions.map(
            (action, index) => `

            <label class="quick-action-option">

                <input
                    type="checkbox"
                    class="quick-action-checkbox"
                    value="${index}"
                    ${previousActions.includes(action)
                        ? "checked" : ""}
                >

                <span>

                    ${alertSafeText(action)}

                </span>

            </label>

        `).join("")}

        <div
            id="quick-action-count"
            class="quick-action-count">

            0 actions selected

        </div>

        <label
            class="quick-notes-label"
            for="corrective-action">

            Additional Notes (Optional)

        </label>
    `;

    oldTextarea.before(panel);

    panel.appendChild(oldTextarea);

    oldTextarea.placeholder =
        "Add inspection findings or additional details...";

    oldTextarea.value =
        record.additionalNotes || "";

    oldTextarea.style.minHeight = "70px";

    // Physical inspection confirmation

    const confirmation =
        document.createElement("label");

    confirmation.className =
        "action-confirmation";

    confirmation.innerHTML = `

        <input
            type="checkbox"
            id="confirm-physical-inspection"
        >

        <span>

            I confirm that the crab has been
            physically inspected and this
            alert is ready to be resolved.

        </span>
    `;

    panel.appendChild(confirmation);

    // Track selected actions.

    function getSelectedActions() {

        return Array.from(

            panel.querySelectorAll(
                ".quick-action-checkbox:checked"
            )

        ).map(input =>

            availableActions[
                Number(input.value)
            ]

        );
    }

    function updateActionDraft() {

        record.selectedActions =
            getSelectedActions();

        record.additionalNotes =
            oldTextarea.value.trim();

        panel.querySelector(
            "#quick-action-count"
        ).textContent =

            record.selectedActions.length +
            " actions selected";
    }

    panel.querySelectorAll(
        ".quick-action-checkbox"
    ).forEach(input => {

        input.addEventListener(
            "change",
            updateActionDraft
        );
    });

    oldTextarea.addEventListener(
        "input",
        updateActionDraft
    );

    updateActionDraft();

    // ========================================
    // 5. SAVE ACTION WITHOUT RESOLVING ALERT
    // ========================================

    const resolveButton =
        dialog.querySelector(
            "#resolve-smart-alert"
        );

    if (!resolveButton) return;

    const saveButton =
        document.createElement("button");

    saveButton.className =
        "alert-secondary-btn";

    saveButton.textContent =
        "Save Action — Keep Alert Open";

    resolveButton.before(saveButton);

    function validateActions() {

        updateActionDraft();

        if (
            record.selectedActions.length === 0 &&
            !record.additionalNotes
        ) {

            window.alert(
                "Select an action or enter inspection notes."
            );

            return false;
        }

        if (
            record.selectedActions.includes(
                "Other action"
            ) &&
            !record.additionalNotes
        ) {

            window.alert(
                scyviaUI("Describe the other action in Additional Notes.",scyviaSettings.appLanguage)
            );

            return false;
        }

        return true;
    }

    function saveActionRecord() {

        record.action = [

            ...record.selectedActions,

            record.additionalNotes
                ? "Notes: " + record.additionalNotes
                : ""

        ].filter(Boolean).join(". ");

        record.actionUpdatedTime =
            new Date().toLocaleString("en-MY");
    }

    saveButton.onclick = () => {

        if (!validateActions()) return;

        saveActionRecord();

        record.state = "acknowledged";

        renderSmartAlertStrip();

        dialog.close();
    };

    // ========================================
    // 6. SAVE AND RESOLVE
    // ========================================

    resolveButton.onclick = () => {

        if (!validateActions()) return;

        const confirmed =
            dialog.querySelector(
                "#confirm-physical-inspection"
            ).checked;

        if (!confirmed) {

            window.alert(

                scyviaUI("Please confirm physical inspection before resolving this alert.",scyviaSettings.appLanguage)

            );

            return;
        }

        if (
            record.selectedActions.includes(
                "Further assessment required"
            )
        ) {

            window.alert(

                scyviaUI("Further assessment is still required. Save the action and keep the alert open.",scyviaSettings.appLanguage)

            );

            return;
        }

        saveActionRecord();

        record.state = "resolved";

        record.resolvedTime =
            new Date().toLocaleString("en-MY");

        renderSmartAlertStrip();

        showAlertDetails(record.id);
    };
}

// ============================================
// 7. INITIALIZE V7.2
// ============================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        console.log(

            "SCYVIA X4 V7.2 Intelligent Action System ready."

        );
    }
);

// ============================================
// SCYVIA X4 V7.3
// PROFESSIONAL CLEAR VOICE ALERT
// ============================================

let scyviaVoices = [];
let scyviaSelectedVoice = "";

// LOAD AVAILABLE ENGLISH VOICES

function loadScyviaVoices() {

    if (!("speechSynthesis" in window)) return;

    scyviaVoices = window.speechSynthesis
        .getVoices()
        .filter(voice =>
            voice.lang.toLowerCase().startsWith("en")
        );

    const selector =
        document.getElementById("scyvia-voice-select");

    if (!selector) return;

    selector.innerHTML = "";

    scyviaVoices.forEach(voice => {

        const option =
            document.createElement("option");

        option.value = voice.voiceURI;

        option.textContent =
            voice.name + " (" + voice.lang + ")";

        selector.appendChild(option);
    });

    const preferred =
        scyviaVoices.find(voice =>
            /Natural|Neural|Premium|Enhanced/i
                .test(voice.name)
        ) ||

        scyviaVoices.find(voice =>
            /Google US English/i.test(voice.name)
        ) ||

        scyviaVoices.find(voice =>
            /Samantha|Aria|Jenny/i.test(voice.name)
        ) ||

        scyviaVoices[0];

    const selected =
        scyviaVoices.find(voice =>
            voice.voiceURI === scyviaSelectedVoice
        ) || preferred;

    if (selected) {

        scyviaSelectedVoice = selected.voiceURI;

        selector.value = scyviaSelectedVoice;
    }
}

// CLEAR VOICE ENGINE

function speakClearEnglish(message) {

    if (!("speechSynthesis" in window)) {

        window.alert(
            "Voice alert is unavailable on this device."
        );

        return;
    }

    window.speechSynthesis.cancel();

    const speech =
        new SpeechSynthesisUtterance(message);

    const voice = scyviaVoices.find(item =>
        item.voiceURI === scyviaSelectedVoice
    );

    if (voice) {

        speech.voice = voice;
        speech.lang = voice.lang;

    } else {

        speech.lang = "en-US";
    }

    speech.rate = 0.8;
    speech.pitch = 1.0;
    speech.volume = 1.0;

    window.speechSynthesis.speak(speech);
}

// CONTAINER NUMBER PRONUNCIATION

const spokenContainerNumbers = {

    1: "one",
    2: "two",
    3: "three",
    4: "four",
    5: "five",
    6: "six",
    7: "seven",
    8: "eight"

};

// GENERATE SHORT AND CLEAR ALERTS

function getClearVoiceMessage(crab) {

    const number =
        spokenContainerNumbers[crab.id] ||
        String(crab.id);

    const container =
        "Crab container number " + number + ".";

    const finding =
        String(crab.finding || "").toLowerCase();

    if (crab.status === "danger") {

        return (
            "Warning. " +
            container +
            " Possible injury detected. " +
            "Please inspect immediately."
        );
    }

    if (crab.status === "molting") {

        return (
            "Harvest alert. " +
            container +
            " Possible molting detected. " +
            "Stop feeding and check the crab."
        );
    }

    if (crab.status === "attention") {

        let problem =
            "Possible abnormal condition detected.";

        if (finding.includes("white spot")) {

            problem = "Possible white spots detected.";

        } else if (
            finding.includes("dark spot") ||
            finding.includes("black spot")
        ) {

            problem = "Possible dark spots detected.";
        }

        return (
            "Attention. " +
            container + " " +
            problem +
            " Please check the crab."
        );
    }

    return (
        container +
        " Condition normal. " +
        "No visible abnormalities detected."
    );
}

// REPLACE OLD VOICE ALERT

speakSmartAlert = function (crab) {

    if (!alertVoiceEnabled) return;

    if (crab.status === "normal") return;

    speakClearEnglish(
        getClearVoiceMessage(crab)
    );
};

// CONNECT VOICE ALERT TO YELLOW STATUS

const createSmartAlertV72 = createSmartAlert;

createSmartAlert = function (crab) {

    const previousCount = smartAlerts.length;

    createSmartAlertV72(crab);

    if (
        crab.status === "attention" &&
        smartAlerts.length > previousCount
    ) {

        speakSmartAlert(crab);
    }
};

// VOICE SETTINGS WINDOW

function openVoiceSettings() {

    if (!("speechSynthesis" in window)) {

        window.alert(
            "Voice synthesis is unavailable."
        );

        return;
    }

    let dialog =
        document.getElementById("voice-settings-dialog");

    if (!dialog) {

        dialog = document.createElement("dialog");

        dialog.id = "voice-settings-dialog";

        dialog.style.cssText = `
            position:fixed;
            inset:0;
            margin:auto;
            width:calc(100% - 30px);
            max-width:480px;
            max-height:85dvh;
            overflow:auto;
            padding:24px;
            background:#172440;
            color:white;
            border:1px solid #5268ff;
            border-radius:22px;
        `;

        document.body.appendChild(dialog);
    }

    dialog.innerHTML = `

        <h2 style="color:#67e8f9">
            Voice Alert Settings
        </h2>

        <p style="color:#a3b4d2;font-size:13px">
            Choose a clear English voice.
        </p>

        <label style="display:block;margin-top:20px">
            Select English Voice
        </label>

        <select
            id="scyvia-voice-select"
            style="
                width:100%;
                padding:12px;
                margin:10px 0;
                background:#0d172c;
                color:white;
                border:1px solid #405474;
                border-radius:10px;
            ">
        </select>

        <div class="alert-detail-box">

            <h4>VOICE SETTINGS</h4>

            <p>Language: English</p>
            <p>Speed: 0.8x</p>
            <p>Volume: 100%</p>

        </div>

        <button
            id="test-clear-voice"
            class="alert-action-btn"
            style="width:100%;margin-top:10px">

            Test Voice

        </button>

        <button
            id="test-yellow-voice"
            class="alert-secondary-btn"
            style="width:100%;margin-top:8px;
            color:#facc15">

            Test Attention Alert

        </button>

        <button
            id="test-red-voice"
            class="alert-secondary-btn"
            style="width:100%;margin-top:8px;
            color:#fb7185">

            Test High Risk Alert

        </button>

        <button
            id="test-molting-voice"
            class="alert-secondary-btn"
            style="width:100%;margin-top:8px">

            Test Molting Alert

        </button>

        <button
            id="close-voice-settings"
            class="alert-secondary-btn"
            style="width:100%;margin-top:15px">

            Close

        </button>
    `;

    loadScyviaVoices();

    dialog.querySelector("#scyvia-voice-select")
        .onchange = event => {

            scyviaSelectedVoice =
                event.target.value;
        };

    dialog.querySelector("#test-clear-voice")
        .onclick = () => {

            speakClearEnglish(
                "Voice alert system activated. " +
                "Your crab monitoring system is ready."
            );
        };

    dialog.querySelector("#test-yellow-voice")
        .onclick = () => {

            speakClearEnglish(
                getClearVoiceMessage(getCrab(3))
            );
        };

    dialog.querySelector("#test-red-voice")
        .onclick = () => {

            speakClearEnglish(
                getClearVoiceMessage(getCrab(4))
            );
        };

    dialog.querySelector("#test-molting-voice")
        .onclick = () => {

            speakClearEnglish(
                getClearVoiceMessage(getCrab(6))
            );
        };

    dialog.querySelector("#close-voice-settings")
        .onclick = () => {

            window.speechSynthesis.cancel();

            dialog.close();
        };

    if (!dialog.open) {

        dialog.showModal();
    }
}

// INITIALIZE PROFESSIONAL VOICE

document.addEventListener(
    "DOMContentLoaded",
    () => {

        if ("speechSynthesis" in window) {

            loadScyviaVoices();

            window.speechSynthesis.addEventListener(
                "voiceschanged",
                loadScyviaVoices
            );
        }

        renderSmartAlertStrip();

        console.log(
            "SCYVIA X4 Clear Voice Alert V7.3 ready."
        );
    }
);
