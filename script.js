const tenants=[{name:"BJP Chartered Accountants",users:48,licenses:43,mfa:100,storage:76,health:"Healthy"},{name:"Foodserv",users:126,licenses:120,mfa:96,storage:88,health:"Warning"},{name:"UPPE Marketing",users:32,licenses:30,mfa:91,storage:64,health:"Healthy"},{name:"ILA",users:24,licenses:22,mfa:100,storage:92,health:"Critical"},{name:"Milson",users:18,licenses:17,mfa:94,storage:58,health:"Healthy"}];
const nav=[["▦","Dashboard"],["▥","Tenants"],["♙","Users & Accounts"],["⚿","License Intelligence"],["♧","Groups & Memberships"],["▤","Storage & Services"],["♢","Security & Identity"],["▦","Applications & Permissions"],["▥","Reports"]];
const navEl=document.getElementById("nav");
nav.forEach(([icon,label])=>{const b=document.createElement("button");b.dataset.section=label;b.innerHTML='<span>'+icon+'</span>'+label;if(label==="Dashboard")b.classList.add("active");navEl.appendChild(b)});
const rows=document.getElementById("tenant-rows");
function renderRows(filter=""){rows.innerHTML="";tenants.filter(t=>t.name.toLowerCase().includes(filter.toLowerCase())).forEach(t=>{const tr=document.createElement("tr");tr.innerHTML='<td><span class="building">▥</span>'+t.name+'</td><td>'+t.users+'</td><td>'+t.licenses+'</td><td>'+t.mfa+'%</td><td>'+t.storage+'%</td><td><span class="badge '+t.health.toLowerCase()+'">'+t.health+'</span></td>';rows.appendChild(tr)})}
renderRows();
document.getElementById("tenant-select").innerHTML='<option>All Tenants (12)</option>'+tenants.map(t=>'<option>'+t.name+'</option>').join("");

const dashboardSections=[...document.querySelectorAll(".kpis,.middle,.lower,.bottom,footer")];
const content=document.querySelector(".content");
const licenseView=document.createElement("section");
licenseView.id="license-intelligence-view";
licenseView.className="license-view hidden";
licenseView.innerHTML=`
  <div class="license-heading">
    <div><h2>License Intelligence & Management</h2><p>Understand licence consumption, assignment sources, allocation gaps and renewal exposure across connected tenants.</p></div>
    <div class="license-actions"><button class="secondary-btn" id="license-export">Export audit CSV</button><button class="primary-btn" id="license-audit">Run tenant audit</button></div>
  </div>
  <div class="prototype-note"><strong>Prototype data</strong> · This screen currently uses illustrative sample records. Live Microsoft Graph synchronization and licence changes are not connected yet.</div>
  <div class="license-kpis">
    <article><span>Subscribed SKUs</span><strong>8</strong><small>Across selected tenant</small></article>
    <article><span>Assigned licences</span><strong>612</strong><small>Across 684 users</small></article>
    <article><span>Unlicensed users</span><strong>72</strong><small>Review for service impact</small></article>
    <article><span>Assignment exceptions</span><strong>6</strong><small>Direct / group conflicts and errors</small></article>
  </div>
  <div class="license-toolbar">
    <input id="license-search" placeholder="Search name, email or SKU…" aria-label="Search licences">
    <select id="license-source"><option value="all">All assignment sources</option><option value="Direct">Direct</option><option value="Group">Group</option><option value="Unlicensed">Unlicensed</option></select>
    <select id="license-state"><option value="all">All states</option><option>Active</option><option>Warning</option><option>Error</option><option>Unlicensed</option></select>
    <select id="license-tenant"><option value="all">All tenants</option><option>UPPE Marketing</option><option>Foodserv</option><option>BJP Chartered Accountants</option></select>
  </div>
  <div class="panel license-table-panel">
    <div class="license-table-head"><div><h3>User licence assignments</h3><p>Illustrative records showing the fields available in a live audit.</p></div><span id="license-result-count">6 records</span></div>
    <div class="table-scroll"><table class="license-table"><thead><tr><th>User</th><th>Tenant</th><th>SKU / Product</th><th>Assignment source</th><th>Source group</th><th>State</th></tr></thead><tbody id="license-rows"></tbody></table></div>
    <div class="license-table-foot"><span>Selection and changes are disabled until a tenant is connected and authorized.</span><button class="secondary-btn" id="license-reconcile">Open reconciliation preview</button></div>
  </div>
  <div class="license-bottom-grid">
    <div class="panel"><h3>Licence catalogue</h3><p class="muted">Subscribed products and allocation summary</p><div class="sku-list"><div><b>Microsoft 365 Business Standard</b><span>248 assigned · 12 available</span></div><div><b>Microsoft 365 Business Premium</b><span>96 assigned · 4 available</span></div><div><b>Office 365 E3</b><span>6 assigned · 0 available</span></div><div><b>Microsoft 365 Apps for business</b><span>84 assigned · 16 available</span></div></div></div>
    <div class="panel"><h3>Safe licence operations</h3><p class="muted">A controlled workflow for future approved changes.</p><ol class="workflow-list"><li><b>Discover</b><span>Read users, subscribed SKUs and assignment states.</span></li><li><b>Diagnose</b><span>Identify direct, group-based and conflicting assignments.</span></li><li><b>Preview</b><span>Show exactly which users and service plans are affected.</span></li><li><b>Approve & execute</b><span>Require authorized confirmation and record every change.</span></li><li><b>Verify</b><span>Re-read Graph and produce before/after evidence.</span></li></ol></div>
  </div>`;
content.appendChild(licenseView);

const sampleAssignments=[
 {name:"Alex Morgan",email:"alex.morgan@contoso.com",tenant:"UPPE Marketing",sku:"ENTERPRISEPACK · Office 365 E3",source:"Direct",group:"—",state:"Active"},
 {name:"Jamie Taylor",email:"jamie.taylor@contoso.com",tenant:"UPPE Marketing",sku:"O365_BUSINESS · Business Standard",source:"Group",group:"M365-Business-Standard",state:"Active"},
 {name:"Riley Jordan",email:"riley.jordan@contoso.com",tenant:"Foodserv",sku:"SPB · Business Premium",source:"Direct",group:"—",state:"Warning"},
 {name:"Casey Lee",email:"casey.lee@contoso.com",tenant:"BJP Chartered Accountants",sku:"O365_BUSINESS · Business Standard",source:"Group",group:"Licensing-Standard",state:"Active"},
 {name:"Morgan Blake",email:"morgan.blake@contoso.com",tenant:"UPPE Marketing",sku:"—",source:"Unlicensed",group:"—",state:"Unlicensed"},
 {name:"Avery Quinn",email:"avery.quinn@contoso.com",tenant:"Foodserv",sku:"ENTERPRISEPACK · Office 365 E3",source:"Direct",group:"—",state:"Error"}
];
function renderLicenseRows(){
 const q=(document.getElementById("license-search")?.value||"").toLowerCase();
 const source=document.getElementById("license-source")?.value||"all";
 const state=document.getElementById("license-state")?.value||"all";
 const tenant=document.getElementById("license-tenant")?.value||"all";
 const filtered=sampleAssignments.filter(x=>(!q||[x.name,x.email,x.sku,x.tenant,x.group].join(" ").toLowerCase().includes(q))&&(source==="all"||x.source===source)&&(state==="all"||x.state===state)&&(tenant==="all"||x.tenant===tenant));
 document.getElementById("license-rows").innerHTML=filtered.map(x=>'<tr><td><b>'+x.name+'</b><small>'+x.email+'</small></td><td>'+x.tenant+'</td><td>'+x.sku+'</td><td><span class="source-pill '+x.source.toLowerCase()+'">'+x.source+'</span></td><td>'+x.group+'</td><td><span class="state-pill '+x.state.toLowerCase()+'">'+x.state+'</span></td></tr>').join("")||'<tr><td colspan="6" class="empty-row">No matching records.</td></tr>';
 document.getElementById("license-result-count").textContent=filtered.length+" records";
}
renderLicenseRows();
["license-search","license-source","license-state","license-tenant"].forEach(id=>document.getElementById(id).addEventListener(id==="license-search"?"input":"change",renderLicenseRows));
function showNotice(message){const n=document.getElementById("notice");n.textContent=message;n.classList.remove("hidden");n.scrollIntoView({behavior:"smooth",block:"nearest"});}
function showDashboard(){licenseView.classList.add("hidden");dashboardSections.forEach(el=>el.classList.remove("hidden"));}
function showLicense(){dashboardSections.forEach(el=>el.classList.add("hidden"));licenseView.classList.remove("hidden");renderLicenseRows();}
document.getElementById("license-audit").addEventListener("click",()=>showNotice("Live Microsoft Graph audit is not connected. The current view is a UI prototype using illustrative records."));
document.getElementById("license-reconcile").addEventListener("click",()=>showNotice("Reconciliation preview is a planned workflow. Connect a tenant and enable read permissions before loading live assignments."));
document.getElementById("license-export").addEventListener("click",()=>{const data=[["Name","Email","Tenant","SKU","Assignment source","Source group","State"],...sampleAssignments.map(x=>[x.name,x.email,x.tenant,x.sku,x.source,x.group,x.state])];const csv=data.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(",")).join("\n");const blob=new Blob([csv],{type:"text/csv;charset=utf-8"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="O3I-license-intelligence-demo.csv";a.click();URL.revokeObjectURL(a.href);});
document.getElementById("search").addEventListener("input",e=>{if(!licenseView.classList.contains("hidden")){document.getElementById("license-search").value=e.target.value;renderLicenseRows()}else renderRows(e.target.value)});
document.addEventListener("click",e=>{const b=e.target.closest("[data-section]");if(!b)return;document.querySelectorAll("#nav button").forEach(x=>x.classList.remove("active"));const n=document.querySelector('#nav button[data-section="'+b.dataset.section+'"]');if(n)n.classList.add("active");const isLicense=b.dataset.section==="License Intelligence";if(isLicense)showLicense();else showDashboard();document.getElementById("page-title").textContent=b.dataset.section==="Dashboard"?"Tenant Overview":b.dataset.section;document.getElementById("page-subtitle").textContent=b.dataset.section==="Dashboard"?"Your Microsoft 365 environments at a glance":"O3I "+b.dataset.section+" intelligence and reporting";});
document.getElementById("sync").addEventListener("click",()=>showNotice("Live tenant synchronization is not connected yet. This prototype uses sample dashboard data."));
document.getElementById("export").addEventListener("click",()=>{const csv=[["Tenant","Users","Licenses","MFA %","Storage %","Health"],...tenants.map(t=>[t.name,t.users,t.licenses,t.mfa,t.storage,t.health])].map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(",")).join("\n");const blob=new Blob([csv],{type:"text/csv;charset=utf-8"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="O3I-tenant-overview.csv";a.click();URL.revokeObjectURL(a.href)});
