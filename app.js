let container = document.querySelector(".container");
let btn = document.getElementById("spin");
let number = Math.ceil(Math.random() * 5000+100);

let clicks = 0;
btn.onclick = function () {
  clicks += 1;
  if(clicks == 1 || 2 ){
	container.style.transform = "rotate(" + number + "deg)";
    container.style.transition = "3s"
	number += Math.ceil(Math.random() * 5000);
  }
  
var body = document.querySelector('body'),
    bar = document.querySelector('.progress-bar'),
    counter = document.querySelector('.count'),
    i = 0,
    throttle = 1; // 0-1

(function draw() {
  if(i <= 100) {
    var r = Math.random();
    
    requestAnimationFrame(draw);  
    bar.style.width = i + '%';
    counter.innerHTML = Math.round(i) + '%';
    
    if(r < throttle) { // Simulate d/l speed and uneven bitrate
      i = i + r;
    }
  } else {;
    bar.className += " done";
  }
})();
}
