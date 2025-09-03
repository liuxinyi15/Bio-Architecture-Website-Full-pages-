let currentStep = 0;
showStep(currentStep);

function showStep(stepIndex) {
    const steps = document.getElementsByClassName("step");
    steps[stepIndex].style.display = "block";

    const progress = document.querySelector(".progress");
    const totalSteps = steps.length;
    const stepPercentage = ((stepIndex + 1) / totalSteps) * 100;
    progress.style.width = stepPercentage + "%";
}

function nextStep() {
    const steps = document.getElementsByClassName("step");
    steps[currentStep].style.display = "none";
    currentStep++;
    if (currentStep >= steps.length) {
        currentStep = steps.length - 1;
    }
    showStep(currentStep);
}

function prevStep() {
    const steps = document.getElementsByClassName("step");
    steps[currentStep].style.display = "none";
    currentStep--;
    if (currentStep < 0) {
        currentStep = 0;
    }
    showStep(currentStep);
}

function submitForm(event) {
    event.preventDefault();
    var previousPage = document.referrer;
    if (previousPage) {
        window.location.href = previousPage;
    } else {
        window.location.href = "index.html";
    }
}