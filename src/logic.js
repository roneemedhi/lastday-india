// LastDay India - pure logic, no personal data, runs fully in browser.
(function (root) {
  function parseDate(s){ const p=String(s||'').split('-').map(Number); if(p.length!==3||p.some(isNaN)) return null; const d=new Date(Date.UTC(p[0],p[1]-1,p[2])); return isNaN(d)?null:d; }
  function fmt(d){ return d.toISOString().slice(0,10); }
  function addDays(d,n){ const x=new Date(d); x.setUTCDate(x.getUTCDate()+n); return x; }
  // Notice period: last working day = resignation date + noticeDays (calendar days, resignation day counted as day 0, standard Indian HR practice varies, disclaimer shown).
  function lastWorkingDay(resignation, noticeDays, leaveAdjust){
    const r=parseDate(resignation); if(!r) return null;
    const n=Math.max(0,Math.min(365,Number(noticeDays)||0));
    const adj=Math.max(0,Math.min(n,Number(leaveAdjust)||0));
    return fmt(addDays(r, n-adj));
  }
  function daysBetween(a,b){ const x=parseDate(a),y=parseDate(b); if(!x||!y) return null; return Math.round((y-x)/86400000); }
  function buyoutEstimate(monthlyGross, shortfallDays){
    const g=Math.max(0,Number(monthlyGross)||0), s=Math.max(0,Number(shortfallDays)||0);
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
  const api={parseDate,fmt,addDays,lastWorkingDay,daysBetween,buyoutEstimate,plan};
  if(typeof module!=='undefined'&&module.exports) module.exports=api; else root.LastDayLogic=api;
})(typeof window!=='undefined'?window:this);
