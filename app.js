console.log("WebAR application started.");

const scene = document.querySelector("a-scene");

scene.addEventListener("loaded", () => {
    console.log("A-Frame scene loaded.");

    const xrSystem = scene.systems["tracked-controls-webxr"];

    console.log("WebXR system:", xrSystem);
});