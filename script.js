const tenants = [
  {name:"BJP Chartered Accountants",domain:"bjp.co.za",users:48,licenses:43,mfa:100,storage:76,health:"Healthy",lastSync:"Demo data"},
  {name:"Foodserv",domain:"foodserv.co.za",users:126,licenses:120,mfa:96,storage:88,health:"Warning",lastSync:"Demo data"},
  {name:"UPPE Marketing",domain:"uppe.co.za",users:32,licenses:30,mfa:91,storage:64,health:"Healthy",lastSync:"Demo data"},
  {name:"ILA",domain:"ila.co.za",users:24,licenses:22,mfa:100,storage:92,health:"Critical",lastSync:"Demo data"},
  {name:"Milson",domain:"milson.co.za",users:18,licenses:17,mfa:94,storage:58,health:"Healthy",lastSync:"Demo data"}
];
const users = [
  {name:"Amanda Dube",upn:"amanda.dube@foodserv.co.za",tenant:"Foodserv",department:"Operations",license:"Business Premium",status:"Active",mfa:"Registered",lastSignIn:"2026-12-02"},
  {name:"Dirk Botha",upn:"dirk@milson.co.za",tenant:"Milson",department:"Finance",license:"Business Standard",status:"Active",mfa:"Registered",lastSignIn:"2026-12-03"},
  {name:"Thabo Ndlovu",upn:"thabo@ila.co.za",tenant:"ILA",department:"Sales",license:"Exchange Online P1",status:"Active",mfa:"Not registered",lastSignIn:"2026-11-29"},
  {name:"Sarah Moyo",upn:"sarah@bjp.co.za",tenant:"BJP Chartered Accountants",department:"Audit",license:"Business Premium",status:"Active",mfa:"Registered",lastSignIn:"2026-10-01"},
  {name:"External Guest",upn:"guest_example.com#EXT#@foodserv.onmicrosoft.com",tenant:"Foodserv",department:"External",license:"None",status:"Guest",mfa:"Unknown",lastSignIn:"2026-08-14"},
  {name:"Old Account",upn:"old.account@uppe.co.za",tenant:"UPPE Marketing",department:"—",license:"Business Standard",status:"Disabled",mfa:"Unknown",lastSignIn:"2026-06-10"}
];
const licenses = [
  {tenant:"Foodserv",product:"Microsoft 365 Business Premium",purchased:130,assigned:120,available:10},
  {tenant:"Foodserv",product:"Exchange Online Plan 2",purchased:20,assigned:18,available:2},
  {tenant:"BJP Chartered Accountants",product:"Microsoft 365 Business Standard",purchased:45,assigned:43,available:2},
  {tenant:"UPPE Marketing",product:"Microsoft 365 Business Premium",purchased:32,assigned:30,available:2},
  {tenant:"ILA",product:"Microsoft 365 Business Standard",purchased:24,assigned:22,available:2},
  {tenant:"Milson",product:"Microsoft 365 Business Standard",purchased:20,assigned:17,available:3}
];
const groups = [
  {tenant:"Foodserv",name:"All Staff",type:"Microsoft 365",email:"allstaff@foodserv.co.za",members:118,owners:2},
  {tenant:"Foodserv",name:"Finance Team",type:"Security",email:"—",members:12,owners:1},
  {tenant:"BJP Chartered Accountants",name:"Audit Distribution",type:"Distribution",email:"audit@bjp.co.za",members:19,owners:2},
  {tenant:"UPPE Marketing",name:"Marketing Team",type:"Microsoft 365",email:"marketing@uppe.co.za",members:14,owners:1},
  {tenant:"ILA",name:"Sales Security",type:"Security",email:"—",members:0,owners:0},
  {tenant:"Milson",name:"Board Members",type:"Distribution",email:"board@milson.co.za",members:7,owners:1}
];
const storage = [
  {tenant:"Foodserv",service:"Exchange Mailboxes",used:"2.3 TB",capacity:"2.8 TB",usage:82,status:"Warning"},
  {tenant:"Foodserv",service:"OneDrive",used:"6.7 TB",capacity:"8.0 TB",usage:84,status:"Warning"},
  {tenant:"ILA",service:"SharePoint Sites",used:"5.5 TB",capacity:"6.0 TB",usage:92,status:"Critical"},
  {tenant:"BJP Chartered Accountants",service:"Exchange Mailboxes",used:"1.1 TB",capacity:"2.0 TB",usage:55,status:"Healthy"},
  {tenant:"Milson",service:"OneDrive",used:"1.8 TB",capacity:"3.0 TB",usage:60,status:"Healthy"}
];
const security = [
  {tenant:"Foodserv",finding:"MFA registration below target",severity:"Warning",affected:5,detail:"5 user accounts are not registered for MFA"},
  {tenant:"ILA",finding:"Privileged account review required",severity:"Critical",affected:3,detail:"Review assigned privileged roles and access necessity"},
  {tenant:"UPPE Marketing",finding:"Inactive account detected",severity:"Warning",affected:4,detail:"Accounts have no recent sign-in activity in sample data"},
  {tenant:"BJP Chartered Accountants",finding:"Guest account review",severity:"Info",affected:2,detail:"Review external guest access periodically"}
];
const applications = [
  {tenant:"Foodserv",name:"Microsoft Teams",appId:"00000002-0000-0000-c000-000000000000",owners:2,permissions:"Delegated",credential:"Managed by Microsoft",status:"Healthy"},
  {tenant:"ILA",name:"Legacy Reporting Connector",appId:"a1b2c3d4-demo-001",owners:0,permissions:"Application",credential:"Expires in 12 days",status:"Warning"},
  {tenant:"UPPE Marketing",name:"Marketing Automation",appId:"a1b2c3d4-demo-002",owners:1,permissions:"Delegated + Application",credential:"Expires in 90 days",status:"Healthy"},
  {tenant:"Milson",name:"Unknown Integration",appId:"a1b2c3d4-demo-003",owners:0,permissions:"Application",credential:"Expired",status:"Critical"}
];
const reports = [
  {name:"Tenant health overview",description:"Tenant status, service health and key indicators",format:"PDF / Excel",frequency:"Monthly"},
  {name:"User and account register",description:"User inventory, account state and sign-in indicators",format:"CSV / Excel",frequency:"On demand"},
  {name:"License utilization",description:"Purchased, assigned and available license counts",format:"CSV / Excel",frequency:"Monthly"},
  {name:"Group membership register",description:"Groups, owners and membership inventory",format:"CSV / Excel",frequency:"On demand"},
  {name:"Storage capacity report",description:"Exchange, OneDrive and SharePoint utilization",format:"PDF / Excel",frequency:"Monthly"},
  {name:"Security and identity review",description:"MFA, privileged accounts, guests and stale accounts",format:"PDF / Excel",frequency:"Monthly"}
];
const nav = [["▦","Dashboard"],["▥","Tenants"],["♙","Users & Accounts"],["⚿","License Intelligence"],["♧","Groups & Memberships"],["▤","Storage & Services"],["♢","Security & Identity"],["▦","Applications & Permissions"],["▥","Reports"]];
const navEl = document.getElementById("nav");
nav.forEach(([icon,label])=>{const b=document.createElement("button");b.dataset.section=label;b.innerHTML="<span>"+icon+"</span>"+label;if(label==="Dashboard")b.classList.add("active");navEl.appendChild(b);});
const moduleView=document.getElementById("module-view");
const dashboardParts=[".kpis",".middle",".lower",".bottom","footer"];
const pageTitles={
 "Dashboard":["Tenant Overview","Your Microsoft 365 environments at a glance"],
 "Tenants":["Tenants","Register, organize and monitor managed Microsoft 365 environments"],
 "Users & Accounts":["Users & Accounts","Search account inventory, status, licensing and identity indicators"],
 "License Intelligence":["License Intelligence","Understand license allocation, availability and utilization"],
 "Groups & Memberships":["Groups & Memberships","Review groups, owners, distribution and membership"],
 "Storage & Services":["Storage & Services","Monitor Exchange, OneDrive and SharePoint capacity"],
 "Security & Identity":["Security & Identity","Review identity posture and security findings"],
 "Applications & Permissions":["Applications & Permissions","Review enterprise applications, owners and credentials"],
 "Reports":["Reports","Generate and export tenant intelligence reports"],
 "Settings":["Settings","Application preferences and access configuration"]
};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const allData={"Tenants":tenants,"Users & Accounts":users,"License Intelligence":licenses,"Groups & Memberships":groups,"Storage & Services":storage,"Security & Identity":security,"Applications & Permissions":applications};
let currentSection="Dashboard", currentRows=[], currentColumns=[], currentSearch="", currentTenant="All tenants";
const rows=document.getElementById("tenant-rows");
function renderRows(filter=""){rows.innerHTML="";tenants.filter(t=>t.name.toLowerCase().includes(filter.toLowerCase())).forEach(t=>{const tr=document.createElement("tr");tr.innerHTML='<td><span class="building">▥</span>'+esc(t.name)+'</td><td>'+t.users+'</td><td>'+t.licenses+'</td><td>'+t.mfa+'%</td><td>'+t.storage+'%</td><td><span class="badge '+t.health.toLowerCase()+'">'+t.health+'</span></td>';rows.appendChild(tr);});}
renderRows();
document.getElementById("tenant-select").innerHTML='<option>All Tenants (12)</option>'+tenants.map(t=>'<option>'+esc(t.name)+'</option>').join("");
function tableMarkup(data,columns){return '<div class="table-wrap"><table class="data-table"><thead><tr>'+columns.map(c=>'<th>'+esc(c.label)+'</th>').join("")+'</tr></thead><tbody>'+data.map(row=>'<tr>'+columns.map(c=>'<td>'+(c.render?c.render(row):esc(row[c.key]))+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';}
function statusBadge(value){const cls=String(value).toLowerCase().replace(/[^a-z]/g,"");return '<span class="badge '+cls+'">'+esc(value)+'</span>';}
function getColumns(section){
 const defs={
 "Tenants":[["name","Tenant"],["domain","Primary domain"],["users","Users"],["licenses","Assigned licenses"],["mfa","MFA coverage",r=>r.mfa+"%"],["storage","Storage used",r=>r.storage+"%"],["health","Health",r=>statusBadge(r.health)],["lastSync","Data source"]],
 "Users & Accounts":[["name","Display name"],["upn","User principal name"],["tenant","Tenant"],["department","Department"],["license","License"],["status","Account status",r=>statusBadge(r.status)],["mfa","MFA",r=>statusBadge(r.mfa)],["lastSignIn","Last sign-in"]],
 "License Intelligence":[["tenant","Tenant"],["product","Product / SKU"],["purchased","Purchased"],["assigned","Assigned"],["available","Available",r=>'<b class="'+(r.available===0?'redtxt':'green-text')+'">'+r.available+'</b>']],
 "Groups & Memberships":[["tenant","Tenant"],["name","Group name"],["type","Group type"],["email","Email address"],["members","Members"],["owners","Owners",r=>r.owners===0?'<span class="badge critical">No owner</span>':r.owners]],
 "Storage & Services":[["tenant","Tenant"],["service","Service"],["used","Used"],["capacity","Capacity"],["usage","Utilization",r=>'<div class="usage-cell"><span>'+r.usage+'%</span><div class="bar"><i class="'+(r.usage>=90?'redbar':r.usage>=75?'amberbar':'greenbar')+'" style="width:'+r.usage+'%"></i></div></div>'],["status","Status",r=>statusBadge(r.status)]],
 "Security & Identity":[["tenant","Tenant"],["finding","Finding"],["severity","Severity",r=>statusBadge(r.severity)],["affected","Affected accounts"],["detail","Details"]],
 "Applications & Permissions":[["tenant","Tenant"],["name","Application"],["appId","Application ID"],["owners","Owners",r=>r.owners===0?'<span class="badge critical">No owner</span>':r.owners],["permissions","Permissions"],["credential","Credential status"],["status","Risk",r=>statusBadge(r.status)]]
 };
 return (defs[section]||[]).map(([key,label,render])=>({key,label,render}));
}
function pageIntro(section){
 const descriptions={
 "Tenants":"A central register for every client environment managed by Osprey.",
 "Users & Accounts":"Use the filters to review account status, assigned licenses and identity indicators.",
 "License Intelligence":"Compare assigned seats with purchased capacity. Values shown are illustrative until tenant sync is connected.",
 "Groups & Memberships":"Review group ownership and membership counts. Membership-level detail will be populated by Microsoft Graph integration.",
 "Storage & Services":"Capacity indicators help identify tenants that may need attention.",
 "Security & Identity":"Findings are review prompts, not automated security enforcement or a certified security score.",
 "Applications & Permissions":"Application permissions and credential findings require the appropriate Microsoft Graph permissions.",
 "Reports":"Choose a report to export the currently available demonstration dataset."
 };
 return descriptions[section]||"Configure the O3I application.";
}
function renderModule(section){
 currentSection=section;currentSearch="";currentTenant="All tenants";
 const title=pageTitles[section]||[section,"O3I module"];
 document.getElementById("page-title").textContent=title[0];
 document.getElementById("page-subtitle").textContent=title[1];
 const isDashboard=section==="Dashboard";
 dashboardParts.forEach(sel=>document.querySelectorAll(sel).forEach(el=>el.classList.toggle("hidden",!isDashboard)));
 moduleView.classList.toggle("hidden",isDashboard);
 if(isDashboard){document.getElementById("notice").classList.add("hidden");return;}
 if(section==="Settings"){renderSettings();return;}
 if(section==="Reports"){renderReports();return;}
 currentColumns=getColumns(section);
 currentRows=(allData[section]||[]).slice();
 const tenantOptions=['All tenants',...new Set(currentRows.map(r=>r.tenant||r.name).filter(Boolean))];
 moduleView.innerHTML='<div class="module-banner"><b>Demonstration data</b><span>These records are sample content. Connect Microsoft Graph to replace them with verified tenant data.</span></div><div class="module-toolbar"><div class="module-search"><input id="module-search" placeholder="Search '+esc(section.toLowerCase())+'..." aria-label="Search '+esc(section)+'"></div><select id="module-tenant-filter" aria-label="Filter by tenant">'+tenantOptions.map(t=>'<option>'+esc(t)+'</option>').join("")+'</select><button class="secondary-btn" id="module-export">↓ Export CSV</button></div><div class="module-summary" id="module-summary"></div><section class="panel module-table-panel"><div class="module-table-heading"><div><h3>'+esc(section)+' register</h3><small id="result-count"></small></div><button class="secondary-btn" id="module-refresh">↻ Refresh view</button></div><div id="module-table"></div></section><div class="module-footnote">O3I is currently in demonstration mode. No client tenant has been synchronized in this module.</div>';
 applyModuleFilters();
 document.getElementById("module-search").addEventListener("input",e=>{currentSearch=e.target.value;applyModuleFilters();});
 document.getElementById("module-tenant-filter").addEventListener("change",e=>{currentTenant=e.target.value;applyModuleFilters();});
 document.getElementById("module-export").addEventListener("click",exportCurrent);
 document.getElementById("module-refresh").addEventListener("click",()=>{currentSearch="";document.getElementById("module-search").value="";applyModuleFilters();});
}
function applyModuleFilters(){
 const q=currentSearch.toLowerCase();
 const filtered=currentRows.filter(r=>{
  const tenant=r.tenant||r.name||"";
  const matchesTenant=currentTenant==="All tenants"||tenant===currentTenant;
  const matchesSearch=Object.values(r).some(v=>String(v).toLowerCase().includes(q));
  return matchesTenant&&matchesSearch;
 });
 document.getElementById("result-count").textContent=filtered.length+" records shown";
 document.getElementById("module-table").innerHTML=filtered.length?tableMarkup(filtered,currentColumns):'<div class="empty-state">No records match your search or selected tenant.</div>';
 document.getElementById("module-summary").innerHTML='<div class="summary-tile"><small>Records</small><b>'+filtered.length+'</b></div><div class="summary-tile"><small>Module</small><b>'+esc(currentSection)+'</b></div><div class="summary-tile"><small>Data status</small><b><span class="badge warning">Demo data</span></b></div>';
}
function exportCurrent(){
 const q=currentSearch.toLowerCase();
 const filtered=currentRows.filter(r=>(currentTenant==="All tenants"||(r.tenant||r.name)===currentTenant)&&Object.values(r).some(v=>String(v).toLowerCase().includes(q)));
 const keys=currentColumns.map(c=>c.key);
 const csv=[currentColumns.map(c=>c.label),...filtered.map(r=>keys.map(k=>r[k]??""))].map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(",")).join("\n");
 downloadCsv("O3I-"+currentSection.toLowerCase().replace(/[^a-z0-9]+/g,"-")+".csv",csv);
}
function downloadCsv(name,csv){const blob=new Blob([csv],{type:"text/csv;charset=utf-8"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=name;a.click();URL.revokeObjectURL(url);}
function renderReports(){
 moduleView.classList.remove("hidden");
 moduleView.innerHTML='<div class="module-banner"><b>Demonstration mode</b><span>Report exports currently use sample records. PDF and scheduled reporting will be enabled after backend integration.</span></div><div class="report-grid">'+reports.map((r,i)=>'<article class="panel report-card"><div class="report-icon">▤</div><h3>'+esc(r.name)+'</h3><p>'+esc(r.description)+'</p><div class="report-meta"><span>'+esc(r.format)+'</span><span>'+esc(r.frequency)+'</span></div><button class="secondary-btn report-export" data-report="'+i+'">Export sample CSV</button></article>').join("")+'</div><section class="panel snapshots"><h3>Monthly snapshots</h3><p>Historical tenant snapshots will appear here once scheduled data collection is configured.</p><span class="badge warning">Not connected</span></section>';
 moduleView.querySelectorAll(".report-export").forEach(b=>b.addEventListener("click",()=>{const i=Number(b.dataset.report);const r=reports[i];downloadCsv("O3I-"+r.name.toLowerCase().replace(/[^a-z0-9]+/g,"-")+".csv",'"Report","Description","Status"\n"'+r.name+'","'+r.description+'","Sample export — live data not connected"');}));
}
function renderSettings(){
 moduleView.classList.remove("hidden");
 moduleView.innerHTML='<div class="module-banner"><b>Configuration</b><span>These settings describe the current prototype environment. Authentication and persistence are part of the backend sprint.</span></div><div class="settings-grid"><section class="panel settings-card"><h3>Application</h3><label>Product name<input value="Osprey 365 Intelligence" disabled></label><label>Short name<input value="O3I" disabled></label><label>Environment<input value="Demonstration / frontend only" disabled></label></section><section class="panel settings-card"><h3>Tenant synchronization</h3><p>Microsoft Graph authorization has not yet been configured.</p><span class="badge warning">Not connected</span><p>Admin consent, token storage and scheduled synchronization will be configured in the integration sprint.</p></section><section class="panel settings-card"><h3>Security principles</h3><ul><li>Read-only tenant visibility by default</li><li>Least-privilege Graph permissions</li><li>Tenant data isolation</li><li>Auditable staff access</li><li>No storage of Microsoft admin passwords</li></ul></section></div>';
}
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-section]");if(!b)return;
 const section=b.dataset.section;
 document.querySelectorAll("#nav button").forEach(x=>x.classList.toggle("active",x.dataset.section===section));
 renderModule(section);
 document.querySelector(".sidebar").classList.remove("open");
});
document.getElementById("search").addEventListener("input",e=>{
 if(currentSection==="Dashboard"){renderRows(e.target.value);return;}
 const input=document.getElementById("module-search");if(input){input.value=e.target.value;currentSearch=e.target.value;applyModuleFilters();}
});
document.getElementById("sync").addEventListener("click",()=>{
 const n=document.getElementById("notice");n.textContent="Synchronization is not connected yet. This deployment is displaying demonstration data only.";n.classList.remove("hidden");
});
document.getElementById("export").addEventListener("click",()=>{
 const csv=[["Tenant","Users","Licenses","MFA %","Storage %","Health"],...tenants.map(t=>[t.name,t.users,t.licenses,t.mfa,t.storage,t.health])].map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(",")).join("\n");
 downloadCsv("O3I-tenant-overview.csv",csv);
});
document.getElementById("mobile-menu").addEventListener("click",()=>document.querySelector(".sidebar").classList.toggle("open"));
document.getElementById("tenant-select").addEventListener("change",e=>{if(currentSection==="Dashboard")renderRows(e.target.value.startsWith("All")?"":e.target.value);});
renderModule("Dashboard");
