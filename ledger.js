/** Pure finance and history rules shared by the UI and its unit tests. */
export function calculateTotals(entries){
  return entries.reduce((totals,entry)=>{
    const amount=Number(entry.amountPaise)||0;
    if(entry.type==='income')totals.incomePaise+=amount;
    if(entry.type==='expense')totals.expensePaise+=amount;
    if(entry.type==='save')totals.savedPaise+=amount;
    if(entry.type==='withdraw')totals.savedPaise-=amount;
    if(entry.type==='income'||entry.type==='withdraw')totals.cashPaise+=amount;
    if(entry.type==='expense'||entry.type==='save')totals.cashPaise-=amount;
    return totals;
  },{incomePaise:0,expensePaise:0,savedPaise:0,cashPaise:0});
}

export function goalMath(savedPaise,targetPaise,dueDate,today){
  const target=Math.max(0,Number(targetPaise)||0),saved=Math.max(0,Number(savedPaise)||0),remaining=Math.max(0,target-saved);
  const days=dueDate&&today?Math.ceil((Date.parse(`${dueDate}T12:00:00`)-Date.parse(`${today}T12:00:00`))/86400000):null;
  return {remainingPaise:remaining,progress:target?Math.min(1,saved/target):0,days,dailyPaise:days>0?Math.ceil(remaining/days):0};
}

export function bankTier(progress){
  if(progress>=1)return 4;
  if(progress>=.75)return 3;
  if(progress>=.5)return 2;
  if(progress>=.25)return 1;
  return 0;
}

export function filterAndSort(entries,{query='',category='',from='',to='',sort='newest'}={}){
  const q=String(query).trim().toLowerCase();
  const filtered=entries.filter(t=>(!category||t.category===category)&&(!from||t.date>=from)&&(!to||t.date<=to)&&(!q||`${t.note||''} ${t.category||''} ${t.type||''}`.toLowerCase().includes(q)));
  const tie=(a,b)=>String(a.id).localeCompare(String(b.id));
  if(sort==='oldest')filtered.sort((a,b)=>a.date.localeCompare(b.date)||tie(a,b));
  else if(sort==='amount-high')filtered.sort((a,b)=>b.amountPaise-a.amountPaise||b.date.localeCompare(a.date)||tie(a,b));
  else if(sort==='amount-low')filtered.sort((a,b)=>a.amountPaise-b.amountPaise||b.date.localeCompare(a.date)||tie(a,b));
  else filtered.sort((a,b)=>b.date.localeCompare(a.date)||tie(b,a));
  return filtered;
}
