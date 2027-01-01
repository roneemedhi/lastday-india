
const $=id=>document.getElementById(id);

let lastText='';
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
$('calc').onclick=()=>{
 const rawGross=Number($('gross').value)||0, rawNotice=Number($('notice').value)||0;
 const r=LastDayLogic.plan({resignation:$('res').value,noticeDays:$('notice').value,leaveAdjust:$('leave').value,desiredExit:$('exit').value,monthlyGross:$('gross').value,joining:$('join').value});
 if(r.error){$('out').innerHTML='<p>'+esc(r.error)+'</p>';return;}
 const nice=new Date(r.lastWorkingDay+'T00:00:00Z').toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
 let h='<p>Your last working day</p><p class="big">'+esc(nice)+'</p>';
 if(r.shortfallDays>0)h+='<p>Early-exit shortfall: <b>'+r.shortfallDays+' days</b>'+(r.buyout?' , estimated buyout <b>₹'+r.buyout.toLocaleString('en-IN')+'</b> (gross/30 per day)':'')+'</p>';
 if(r.gapToJoining!==null)h+='<p>Gap to joining: <b>'+r.gapToJoining+' days</b>'+(r.gapToJoining<0?' , that overlaps your notice, negotiate one of the dates':'')+'</p>';
 if(rawNotice>365)h+='<p class="muted">Notice days are limited to 0 to 365, so the value was limited to 365.</p>';
 if(rawGross>1000000)h+='<p class="muted">Monthly gross is capped at ₹10,00,000 (1,000,000) in code for this estimate, so the buyout uses the capped figure.</p>';
 $('out').innerHTML=h; lastText='My last working day works out to '+nice+'. Calculated free with LastDay India.';
};
$('share').onclick=()=>{ if(!lastText)$('calc').click(); window.open('https://wa.me/?text='+encodeURIComponent(lastText),'_blank'); };

// Theme toggle: flips data-theme, persists the choice, keeps aria-pressed honest.
(function () {
  var btn = document.getElementById('themeToggle');
  if (!btn) return;
  var KEY = 'lastday-india-theme';
  function sync() {
    var dark = document.documentElement.dataset.theme === 'dark';
    btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    btn.textContent = dark ? 'Light theme' : 'Dark theme';
  }
  btn.addEventListener('click', function () {
    var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    try { window.localStorage.setItem(KEY, next); } catch (e) {}
    sync();
  });
  sync();
})();

document.getElementById('printBtn').addEventListener('click',()=>window.print());
