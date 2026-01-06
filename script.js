const target = new Date("Jan 13, 2026 12:00:00").getTime();
setInterval(()=>{
  const now = new Date().getTime();
  const d = target-now;
  if(d<0) return;
  const days=Math.floor(d/(1000*60*60*24));
  document.getElementById('countdown').innerText = days + " days remaining";
},1000);
