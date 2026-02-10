const r=8.4611e-5;


function calculateFinalPopulation() {
    let population = parseFloat(document.getElementById("input-population").value);
    let time =  parseFloat(document.getElementById("input-time").value);
    let P = population*(2.7183**(r*time));

    let output = `The Final Population ${P}.`;
    document.getElementById("result-pop").innerText = output;
}