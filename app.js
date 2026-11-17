(() => {
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let activePeriod="3M",refreshCount=0,assetMode=0;
const notes=[
" Treasury yields slipped 18 basis points this week as inflation printed softer than forecast, lifting long-duration bonds.",
"Equity breadth improved across large-cap technology as investors rotated toward profitable growth and quality balance sheets.",
"Credit spreads remained orderly, while duration-sensitive assets found support from a calmer rates outlook."
];
const chartSets={
 "1D":[36,38,35,43,41,48,45,52,49,55,51,59,56,61,58,65,62,67,63,70,66,72,68,75,72,79,76,82,78,84,81,86],
 "1W":[42,45,43,49,46,53,50,57,54,60,58,63,59,66,62,68,65,71,68,75,72,78,73,80,76,82,79,84,80,86,83,88],
 "1M":[44,48,45,52,49,55,52,60,56,62,58,67,63,70,66,73,68,76,72,80,75,78,70,65,59,55,48,43,39,36,38,41,45,44,47,50],
 "3M":[43,46,42,49,47,53,49,55,51,58,55,62,59,66,63,71,68,75,72,78,74,81,78,83,79,85,81,87,83,82,77,75,71,67,63,58,53,49,45,40,36,34,31,28,27,26,25,27,29,31,29,32,34,33,36,38,37,40,42,43,45],
 "1Y":[29,32,30,35,33,38,36,42,39,45,42,48,45,52,49,56,52,60,57,64,60,69,65,72,69,76,71,80,76,82,77,73,69,65,60,56,51,47,42,38,35,31,28,25,23,24,26,28,27,30,32,34,33,37,39,41,43,46,48,51],
 "All":[22,24,23,26,25,28,27,31,30,34,32,36,35,40,38,43,41,47,45,51,48,55,53,60,57,64,61,68,65,72,68,74,70,66,62,58,53,48,44,40,36,33,30,28,26,25,24,23,22,21,22,23,24,25,27,29,31,34,37,41,45,49,53,58]
};
const axes={"1D":["9 AM","12 PM","3 PM","4 PM"],"1W":["Mon","Tue","Wed","Thu","Fri"],"1M":["Sep 1","Sep 8","Sep 15","Sep 27"],"3M":["Jul 01","Aug 01","Sep 01","Sep 27"],"1Y":["Oct '25","Jan '26","Apr '26","Sep '26"],"All":["2022","2023","2024","2025","2026"]};
function drawChart(period){
 const vals=chartSets[period],W=700,H=150,pad=8;
 const pts=vals.map((v,i)=>[pad+i*(W-pad*2)/(vals.length-1),H-(v/100)*(H-14)-4]);
 const line=pts.map((p,i)=>(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" ");
 $("#linePath").setAttribute("d",line);
 $("#areaPath").setAttribute("d",line+` L ${W-pad} ${H} L ${pad} ${H} Z`);
 let bars="";pts.forEach((p)=>{bars+=`M${p[0].toFixed(1)} ${p[1].toFixed(1)}V${H}`});
 $("#barPath").setAttribute("d",bars);
 $("#axisLabels").innerHTML=axes[period].map(x=>`<span>${x}</span>`).join("");
}
function toast(s){let t=$("#toast");t.textContent=s;t.classList.add("show");clearTimeout(window._toast);window._toast=setTimeout(()=>t.classList.remove("show"),1800)}
function setVol(v){v=Math.max(5,Math.min(95,v));$("#volScore").textContent=v;$("#gaugeValue").style.strokeDasharray=`${v} 100`;let angle=Math.PI-(v/100)*Math.PI;let cx=110+88*Math.cos(angle),cy=112-88*Math.sin(angle);$("#gaugeDot").setAttribute("cx",cx);$("#gaugeDot").setAttribute("cy",cy)}
function modal(title,body){$("#modalContent").innerHTML=`<div class="eyebrow">MERIDIAN / PORTFOLIO</div><h2>${title}</h2>${body}`;$("#modal").classList.add("open")}
function closeModal(){$("#modal").classList.remove("open")}
$("#periods").addEventListener("click",e=>{let b=e.target.closest("button[data-period]");if(!b)return;activePeriod=b.dataset.period;$$(".periods button").forEach(x=>x.classList.toggle("selected",x===b));drawChart(activePeriod);toast(`Showing ${activePeriod} performance`)});
$$(".nav-item").forEach(b=>b.addEventListener("click",()=>{$$(".nav-item").forEach(x=>x.classList.toggle("active",x===b));if(b.textContent!=="Portfolio")toast(`${b.textContent} preview selected`)}));
$("#refreshBtn").onclick=()=>{refreshCount++;let g=(12406.8+refreshCount*147.32).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});$("#netGains").innerHTML=`$${g} <span class="positive">+8.1%</span>`;$("#totalHoldings").innerHTML=`$${(128722.15+refreshCount*214.7).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})} <span class="positive">+4.3%</span>`;drawChart(activePeriod);setVol(31+(refreshCount*7)%26);toast("Portfolio refreshed · demo data")};
$("#filtersBtn").onclick=()=>modal("Portfolio filters",`<p>Choose which holdings to include in the portfolio view.</p><label>Asset class</label><select id="filterClass"><option>All assets</option><option>Equities</option><option>Treasuries</option><option>Real estate</option><option>Crypto</option></select><label>Performance</label><select id="filterPerf"><option>All performance</option><option>Positive only</option><option>Negative only</option></select><button class="confirm" id="applyFilter">APPLY FILTERS</button>`);
$("#expandBtn").onclick=()=>modal("Holdings performance",`<p>Total portfolio value is <b>$128,722.15</b>, with net gains of <b>$12,406.80</b> across the selected period.</p><p>This is an illustrative portfolio dashboard. Values are sample data and are not connected to a brokerage account.</p>`);
$("#searchBtn").onclick=()=>modal("Search Meridian",`<label>Search assets, transactions or pages</label><input id="searchInput" placeholder="Try NVDA, ledger, vault…"><button class="confirm" id="searchGo">SEARCH</button>`);
$("#helpBtn").onclick=()=>modal("Portfolio help",`<p><b>Holdings performance</b> summarizes the demo portfolio. Choose a period to update the chart, use Filters to narrow the view, and refresh to roll the sample metrics.</p>`);
$("#profileBtn").onclick=()=>modal("Chand Rayee",`<p>Personal portfolio workspace</p><p>Account status: <b style="color:#caff35">Demo mode</b></p><button class="confirm" id="profileDone">CLOSE</button>`);
$("#mixMode").onclick=()=>{assetMode=(assetMode+1)%2;$("#mixMode").textContent=assetMode?"By value⌄":"By class⌄";let vals=assetMode?[72,58,34,21]:[45,85,57,63];$$(".mix-bar span").forEach((el,i)=>el.style.height=vals[i]+"%");$$(".mix-caption small").forEach((el,i)=>el.textContent=vals[i]+"%");toast(assetMode?"Asset mix by value":"Asset mix by class")};
$("#tickerNext").onclick=()=>{let first=$(".ticker-item");first.parentElement.insertBefore(first.nextElementSibling,first);toast("Market watch reordered")};
$("#notesExpand").onclick=()=>modal("Market notes",`<p>${$("#marketNote").textContent}</p><p>Sources shown in the interface: Q, WSJ, BL, RT and FT. This dashboard uses sample editorial copy, not live market news.</p>`);
$$(".source").forEach(b=>b.onclick=()=>{$$(".source").forEach(x=>x.classList.toggle("active",x===b));toast(`Market note source: ${b.textContent}`)});
$("#modalClose").onclick=closeModal;$("#modal").onclick=e=>{if(e.target.id==="modal")closeModal()};
document.addEventListener("click",e=>{if(e.target.id==="applyFilter"){let v=$("#filterClass").value;closeModal();toast(v==="All assets"?"All asset classes shown":`${v} filter applied (sample view)`)}if(e.target.id==="searchGo"){let q=$("#searchInput").value.trim();closeModal();toast(q?`Searching ${q} · demo only`:"Enter a search term")}if(e.target.id==="profileDone")closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
drawChart(activePeriod);setVol(31);
})();