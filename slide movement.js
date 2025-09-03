const slider = document.querySelector('.slider');
const progressBar = document.getElementById('sliderProgress');

// Update the slider position based on the progress bar value
progressBar.addEventListener('input', function() {
  const sliderValue = progressBar.value;
  const newPosition = -(sliderValue - 1) * 100;
  slider.style.transform = `translateX(${newPosition}%)`;
});

document,querySelector('.comparison-table').style.scrollBehavior = 'smooth';