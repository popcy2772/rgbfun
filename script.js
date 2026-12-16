const stage = document.getElementById("stage");
const result = document.getElementById("result");

const lights = [
    document.getElementById("redLight"),
    document.getElementById("greenLight"),
    document.getElementById("blueLight")
];

const sliders = [
    document.getElementById("redSlider"),
    document.getElementById("greenSlider"),
    document.getElementById("blueSlider")
];

const rainbowButton = document.getElementById("rainbowButton");
const discoButton = document.getElementById("discoButton");

let mode = "";
let time = 0;
let dragging = null;


function moveLight(light, x, y) {
    light.style.left = x + "%";
    light.style.top = y + "%";
}

function updateColors() {
    const red = Number(sliders[0].value);
    const green = Number(sliders[1].value);
    const blue = Number(sliders[2].value);

    lights[0].style.background = "radial-gradient(rgb(" + red + ", 0, 0) 40%, transparent 70%)";
    lights[1].style.background = "radial-gradient(rgb(0, " + green + ", 0) 40%, transparent 70%)";
    lights[2].style.background = "radial-gradient(rgb(0, 0, " + blue + ") 40%, transparent 70%)";

    const color = "rgb(" + red + ", " + green + ", " + blue + ")";
    result.style.backgroundColor = color;
    result.textContent = color;
}

function setMode(newMode) {
    mode = newMode;
    rainbowButton.classList.toggle("active", mode === "rainbow");
    discoButton.classList.toggle("active", mode === "disco");
}

function reset() {
    setMode("");
    sliders.forEach(function (slider) {
        slider.value = 255;
    });
    moveLight(lights[0], 50, 36);
    moveLight(lights[1], 38, 62);
    moveLight(lights[2], 62, 62);
    updateColors();
}

lights.forEach(function (light) {
    light.addEventListener("pointerdown", function (event) {
        dragging = light;
        light.setPointerCapture(event.pointerId);
    });

    light.addEventListener("pointermove", function (event) {
        if (dragging !== light) return;

        const box = stage.getBoundingClientRect();
        let x = (event.clientX - box.left) / box.width * 100;
        let y = (event.clientY - box.top) / box.height * 100;

        
        x = Math.max(0, Math.min(100, x));
        y = Math.max(0, Math.min(100, y));
        moveLight(light, x, y);
    });

    light.addEventListener("pointerup", function () {
        dragging = null;
    });

    light.addEventListener("pointercancel", function () {
        dragging = null;
    });
});

sliders.forEach(function (slider) {
    slider.addEventListener("input", function () {
        setMode("");
        updateColors();
    });
});

rainbowButton.addEventListener("click", function () {
    setMode(mode === "rainbow" ? "" : "rainbow");
});

discoButton.addEventListener("click", function () {
    setMode(mode === "disco" ? "" : "disco");
});

document.getElementById("randomButton").addEventListener("click", function () {
    setMode("");
    sliders.forEach(function (slider) {
        slider.value = Math.floor(Math.random() * 256);
    });
    updateColors();
});

document.getElementById("resetButton").addEventListener("click", reset);

function animate() {
    if (mode !== "") {
        time += 0.012;

        sliders.forEach(function (slider, i) {
            slider.value = 127 + 127 * Math.sin(time + i * 2);
        });
        updateColors();

        if (mode === "disco") {
            lights.forEach(function (light, i) {
                if (light === dragging) return;
                const x = 50 + 30 * Math.sin(time * 1.5 + i * 2);
                const y = 50 + 28 * Math.cos(time * 1.3 + i);
                moveLight(light, x, y);
            });
        }
    }
    requestAnimationFrame(animate);
}

reset();
animate();
