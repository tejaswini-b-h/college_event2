// small helper: day tabs for schedule
document.querySelectorAll('.tab').forEach(btn=>{
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
    btn.classList.add('active');
    const day = btn.dataset.day;
    filterSchedule(day);
  });
});

function filterSchedule(day){
  document.querySelectorAll('.schedule-card').forEach(card=>{
    if(card.dataset.day === day) card.style.display = 'block';
    else card.style.display = 'none';
  });
}
// initialize show day 1
filterSchedule('1');

// simple vertical dot nav active toggling (visual only)
const dots = document.querySelectorAll('.hero-dots .dot');
dots.forEach((d,i)=>{
  d.addEventListener('click', ()=>{
    dots.forEach(x=>x.classList.remove('active'));
    d.classList.add('active');
  });
});

// Countdown header (example)
(function countdown(){
  // you can set the target date/time here
  const target = new Date('June 20, 2025 09:00:00').getTime();
  function tick(){
    const now = Date.now();
    const diff = Math.max(0, target - now);
    const days = Math.floor(diff / (1000*60*60*24));
    const hours = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
    const minutes = Math.floor((diff % (1000*60*60)) / (1000*60));
    const seconds = Math.floor((diff % (1000*60)) / 1000);
    // set anywhere you want; in this design counters are static,
    // but we update a few example elements if they exist:
    try {
      document.getElementById('c-days').innerText = days;
      document.getElementById('c-hours').innerText = hours;
      document.getElementById('c-minutes')?.innerText = minutes;
      document.getElementById('c-seconds')?.innerText = seconds;
    } catch(e){}
    // request next tick
    setTimeout(tick, 1000);
  }
  tick();
})();

// small accessibility: button keyboard focus style
document.querySelectorAll('button, a.btn').forEach(el=>{
  el.addEventListener('keyup', (e) => {
    if(e.key === 'Enter') el.click();
  });
});








