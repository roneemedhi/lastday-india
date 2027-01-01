// LastDay India - pure logic, no personal data, runs fully in browser.
(function (root) {
  function clampNumber(value,min,max){ var n=Number(value); if(!isFinite(n)) return min; return Math.min(1000000,Math.max(min,Math.min(max,n))); }
  function parseDate(s){ const p=String(s||'').split('-').map(Number); if(p.length!==3||p.some(isNaN)) return null; const d=new Date(Date.UTC(p[0],p[1]-1,p[2])); return isNaN(d)?null:d; }
  function fmt(d){ return d.toISOString().slice(0,10); }
  function addDays(d,n){ const x=new Date(d); x.setUTCDate(x.getUTCDate()+n); return x; }
  // Notice period: last working day = resignation date + noticeDays (calendar days, resignation day counted as day 0, standard Indian HR practice varies, disclaimer shown).
  function lastWorkingDay(resignation, noticeDays, leaveAdjust){
    const r=parseDate(resignation); if(!r) return null;
    const n=clampNumber(noticeDays,0,365);
    const adj=clampNumber(leaveAdjust,0,n);
    return fmt(addDays(r, n-adj));
  }
  function daysBetween(a,b){ const x=parseDate(a),y=parseDate(b); if(!x||!y) return null; return Math.round((y-x)/86400000); }
  function buyoutEstimate(monthlyGross, shortfallDays){
    const g=clampNumber(monthlyGross,0,1000000), s=clampNumber(shortfallDays,0,3650);
    return Math.round(g/30*s);
  }
  function plan(input){
    const lwd=lastWorkingDay(input.resignation,input.noticeDays,input.leaveAdjust);
    if(!lwd) return {error:'Enter a valid resignation date.'};
    const shortfall = input.desiredExit ? Math.max(0, daysBetween(input.desiredExit,lwd)||0) : 0;
    return { lastWorkingDay:lwd, shortfallDays:shortfall,
      buyout: buyoutEstimate(input.monthlyGross, shortfall),
      gapToJoining: input.joining ? daysBetween(lwd,input.joining) : null };
  }
  const api={parseDate,fmt,addDays,lastWorkingDay,daysBetween,buyoutEstimate,plan,clampNumber};
  if(typeof module!=='undefined'&&module.exports) module.exports=api; else root.LastDayLogic=api;
})(typeof window!=='undefined'?window:this);
