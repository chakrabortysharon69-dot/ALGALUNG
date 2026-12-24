
// =====================================
// ALGA LUNG - MAIN JAVASCRIPT
// =====================================


// =====================================
// ESP32 INTEGRATION - PLACEHOLDERS
// =====================================

// TODO 1: Add ESP32 IP address.
// Example: http://192.168.4.1

const ESP32_URL = "ESP32_IP_ADDRESS_HERE";

// TODO 2: Add ESP32 API endpoint.

const ESP32_DATA_ENDPOINT = "/api/data";

// TODO 3: Set update interval.

const SENSOR_UPDATE_INTERVAL = 1000;

// TODO 4: Enable integration after ESP32 firmware
// and API endpoint are ready.

const ESP32_INTEGRATION_ENABLED = false;


// =====================================
// SENSOR DATA STORAGE
// =====================================

let sensorData = {
    pm25: null,
    gasRaw: null,
    co2: null,
};

let sensorHistory = [];


// =====================================
// DASHBOARD ELEMENTS
// =====================================

const pm25Element = document.getElementById("pm25Value");
const co2Element = document.getElementById("co2Value");
const gasElement = document.getElementById("gasValue");

const connectionText = document.getElementById("connectionText");
const connectionDot = document.getElementById("connectionDot");

const canvas = document.getElementById("airChart");
const ctx = canvas ? canvas.getContext("2d") : null;


// =====================================
// ESP32 DATA INTEGRATION
// =====================================

// TODO: Implement fetch() after ESP32 firmware
// has been configured to return JSON data.

async function getESP32Data() {

    // ESP32 integration currently disabled.
    if (!ESP32_INTEGRATION_ENABLED) return;

    // PLACEHOLDER:
    // 1. Fetch data from ESP32.
    // 2. Parse JSON response.
    // 3. Pass data to updateDashboard().

}


// =====================================
// DASHBOARD UPDATE FUNCTION
// =====================================

function updateDashboard(data) {

    sensorData = {
        ...sensorData,
        ...data
    };

    if (pm25Element) {
        pm25Element.textContent =
            sensorData.pm25 ?? "--";
    }

    if (gasElement) {
        gasElement.textContent =
            sensorData.gasRaw ?? "--";
    }

    if (co2Element) {
        co2Element.textContent =
            sensorData.co2 ?? "--";
    }

    if (rainElement) {
        rainElement.textContent =
            sensorData.rain === true ? "Detected" :
            sensorData.rain === false ? "Clear" : "--";
    }

    if (Number.isFinite(Number(sensorData.pm25)) &&
        sensorData.pm25 !== null &&
        sensorData.pm25 !== "") {

        sensorHistory.push({
            value: Number(sensorData.pm25),
            time: Date.now()
        });

        if (sensorHistory.length > 60) {
            sensorHistory.shift();
        }

        drawChart();
    }
}


// =====================================
// CONNECTION STATUS
// =====================================

function updateConnectionStatus(connected) {

    if (connectionText) {
        connectionText.textContent = connected
            ? "ESP32 CONNECTED"
            : "ESP32 DISCONNECTED";
    }

    if (connectionDot) {
        connectionDot.style.background = connected
            ? "#55c98a"
            : "#e09b54";
    }
}


// =====================================
// LIVE SENSOR GRAPH
// =====================================

function drawChart() {

    if (!canvas || !ctx) return;

    const rect = canvas.getBoundingClientRect();

    if (!rect.width || !rect.height) return;

    const dpr = window.devicePixelRatio || 1;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.clearRect(0, 0, rect.width, rect.height);

    if (sensorHistory.length < 2) return;

    const padding = 25;
    const width = rect.width - padding * 2;
    const height = rect.height - padding * 2;

    const maxValue = Math.max(
        50,
        ...sensorHistory.map(item => item.value)
    );

    // Grid lines
    ctx.beginPath();
    ctx.strokeStyle = "rgba(130,150,140,0.18)";
    ctx.lineWidth = 1;

    for (let i = 0; i <= 4; i++) {

        const y = padding + (height / 4) * i;

        ctx.moveTo(padding, y);
        ctx.lineTo(rect.width - padding, y);
    }

    ctx.stroke();

    // PM2.5 graph
    ctx.beginPath();
    ctx.strokeStyle = "#62bd91";
    ctx.lineWidth = 2.5;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    sensorHistory.forEach((item, index) => {

        const x = padding +
            (index / (sensorHistory.length - 1)) * width;

        const y = padding + height -
            (item.value / maxValue) * height;

        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });

    ctx.stroke();

    // Latest reading point
    const last = sensorHistory[sensorHistory.length - 1];

    ctx.beginPath();

    ctx.arc(
        padding + width,
        padding + height - (last.value / maxValue) * height,
        4,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = "#62bd91";
    ctx.fill();
}


// =====================================
// THEME TRANSITION
// =====================================

const themeToggle = document.getElementById("themeToggle");
const transitionScreen = document.getElementById("transitionScreen");

let isLight = false;
let transitionRunning = false;

if (themeToggle && transitionScreen) {

    themeToggle.addEventListener("click", () => {

        if (transitionRunning) return;

        transitionRunning = true;

        if (!isLight) {

            // DARK TO LIGHT

            transitionScreen.classList.add("to-light");

            setTimeout(() => {

                document.body.classList.add("light-mode");

                isLight = true;
                themeToggle.textContent = "☾";

            }, 2400);

            setTimeout(() => {

                transitionScreen.classList.remove("to-light");
                transitionRunning = false;

            }, 2900);

        } else {

            // LIGHT TO DARK

            transitionScreen.classList.add("to-dark");

            setTimeout(() => {

                document.body.classList.remove("light-mode");

                isLight = false;
                themeToggle.textContent = "☀";

            }, 400);

            setTimeout(() => {

                transitionScreen.classList.remove("to-dark");
                transitionRunning = false;

            }, 1600);
        }
    });
}


// =====================================
// WATER BUBBLE GENERATION
// =====================================

const bubbleContainer = document.querySelector(".bubbles");

if (bubbleContainer) {

    for (let i = 0; i < 28; i++) {

        const bubble = document.createElement("div");

        bubble.className = "bubble";

        const size = Math.random() * 28 + 14;

        bubble.style.width = size + "px";
        bubble.style.height = size + "px";

        bubble.style.left = Math.random() * 100 + "%";

        bubble.style.animationDuration =
            (Math.random() * 4 + 4) + "s";

        bubble.style.animationDelay =
            Math.random() * 5 + "s";

        bubbleContainer.appendChild(bubble);
    }
}


// =====================================
// INITIALIZATION
// =====================================

// Keep sensor values blank until real data arrives.

updateDashboard({
    pm25: null,
    gasRaw: null,
    co2: null,
   });

updateConnectionStatus(false);

// Initialize empty chart.

drawChart();

window.addEventListener("resize", drawChart);


// =====================================
// ESP32 AUTO-UPDATE PLACEHOLDER
// =====================================

// This will be activated after firmware integration.

if (ESP32_INTEGRATION_ENABLED) {

    getESP32Data();

    setInterval(
        getESP32Data,
        SENSOR_UPDATE_INTERVAL
    );
}
