/* O3I focused workspace layer — module dashboards and task-specific operations. */
(()=> {
 const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
 const view=$('#module-view'), nav=$('#nav');
 const sections=[
  ['Tenants','Tenant register, connection health, sync history and client configuration'],
  ['Users & Accounts','User lifecycle, sign-in, MFA, account state and offboarding'],
  ['License Intelligence','SKU inventory, seat allocation, renewals and license optimization'],
  ['Groups & Memberships','Group inventory, membership audit, bulk changes, ownership and access'],
  ['Storage & Services','Exchange, OneDrive and SharePoint usage, quotas and capacity actions'],
  ['Security & Identity','Identity posture, risky sign-ins, privileged roles and remediation'],
  ['Applications & Permissions','Enterprise apps, OAuth grants, app owners and credential expiry'],
  ['Exchange & Mailboxes','Mailbox selection, delegation, quota, archive and message trace'],
  ['Email Security / SpamTitan','Quarantine-first mail review, release, allow-list and block decisions'],
  ['Endpoint Protection','Endpoint inventory, Defender alerts and controlled response'],
  ['Backup & Recovery','Backup jobs, restore points and workload-specific recovery'],
  ['Migration Centre','Email migration projects, mailbox mapping and PST import/export'],
  ['AI & SaaS Intelligence','SaaS discovery, AI app exposure and consent review'],
  ['Automation Centre','Onboarding, offboarding, license and security workflows'],
  ['Reports & Compliance','Tenant reports, audit evidence and scheduled snapshots'],
  ['Platform Administration','Technician roles, tenant scopes, approvals and integrations']
 ];
 const stats={
 'Tenants':[['12','Managed tenants'],['9','Healthy'],['2','Warnings'],['1','Critical']],
 'Users & Accounts':[['684','User accounts'],['26','Inactive ≥30 days'],['41','Guest accounts'],['94.6%','MFA coverage']],
 'License Intelligence':[['612','Assigned seats'],['91.5%','Seat utilization'],['52','Available seats'],['6','Products tracked']],
 'Groups & Memberships':[['86','Groups'],['14','Microsoft 365 groups'],['51','Security groups'],['21','Distribution lists']],
 'Storage & Services':[['13.1 TB','Storage used'],['16.8 TB','Total capacity'],['3','Near capacity'],['3','Services monitored']],
 'Security & Identity':[['19','Open findings'],['94.6%','MFA coverage'],['18','Privileged accounts'],['26','Stale accounts']],
 'Applications & Permissions':[['42','Enterprise apps'],['4','High-risk reviews'],['6','Apps without owners'],['3','Credentials expiring']],
 'Exchange & Mailboxes':[['126','Mailboxes'],['18','Shared mailboxes'],['7','Above 80% quota'],['3','Review needed']],
 'Email Security / SpamTitan':[['23','Quarantined'],['17','Spam quarantined'],['4','Phishing review'],['2','Release requests']],
 'Endpoint Protection':[['214','Managed endpoints'],['206','Protected'],['5','Needs attention'],['3','Offline']],
 'Backup & Recovery':[['98.4%','Backup success'],['4','Workloads'],['2','Warnings'],['3','Restore reviews']],
 'Migration Centre':[['3','Projects'],['47','Mailboxes in scope'],['82%','Average progress'],['1','Needs attention']],
 'AI & SaaS Intelligence':[['42','Enterprise apps'],['7','AI-related apps'],['4','Permission reviews'],['3','Unknown publishers']],
 'Automation Centre':[['8','Workflows'],['5','Scheduled'],['2','Awaiting approval'],['1','Failed run']],
 'Reports & Compliance':[['6','Report templates'],['5','Tenants covered'],['Monthly','Snapshot cadence'],['Demo','Data source']],
 'Platform Administration':[['4','Technicians'],['2','Platform admins'],['12','Tenant scopes'],['100%','Audit target']]
 };
 const data={
 tenants:[['BJP Chartered Accountants','bjp.co.za',48,43,'100%','76%','Healthy'],['Foodserv','foodserv.co.za',126,120,'96%','88%','Warning'],['UPPE Marketing','uppe.co.za',32,30,'91%','64%','Healthy'],['ILA','ila.co.za',24,22,'100%','92%','Critical'],['Milson','milson.co.za',18,17,'94%','58%','Healthy']],
 users:[['Amanda Dube','amanda.dube@foodserv.co.za','Foodserv','Operations','Business Premium','Active','MFA registered'],['Dirk Botha','dirk@milson.co.za','Milson','Finance','Business Standard','Active','MFA registered'],['Thabo Ndlovu','thabo@ila.co.za','ILA','Sales','Exchange Online P1','Active','MFA missing'],['Sarah Moyo','sarah@bjp.co.za','BJP Chartered Accountants','Audit','Business Premium','Active','MFA registered'],['Old Account','old.account@uppe.co.za','UPPE Marketing','—','Business Standard','Disabled','Unknown']],
 licenses:[['Foodserv','Microsoft 365 Business Premium',130,120,10],['Foodserv','Exchange Online Plan 2',20,18,2],['BJP Chartered Accountants','Business Standard',45,43,2],['UPPE Marketing','Business Premium',32,30,2],['ILA','Business Standard',24,22,2],['Milson','Business Standard',20,17,3]],
 groups:[['Foodserv','All Staff','Microsoft 365','allstaff@foodserv.co.za',118,'2'],['Foodserv','Finance Team','Security','—',12,'1'],['BJP Chartered Accountants','Audit Distribution','Distribution','audit@bjp.co.za',19,'2'],['UPPE Marketing','Marketing Team','Microsoft 365','marketing@uppe.co.za',14,'1'],['ILA','Sales Security','Security','—',0,'No owner'],['Milson','Board Members','Distribution','board@milson.co.za',7,'1']],
 storage:[['Foodserv','Exchange Mailboxes','2.3 TB','2.8 TB',82,'Warning'],['Foodserv','OneDrive','6.7 TB','8.0 TB',84,'Warning'],['ILA','SharePoint Sites','5.5 TB','6.0 TB',92,'Critical'],['BJP Chartered Accountants','Exchange Mailboxes','1.1 TB','2.0 TB',55,'Healthy'],['Milson','OneDrive','1.8 TB','3.0 TB',60,'Healthy']],
 spam:[['billing@unknown.co','finance@foodserv.co.za','Updated invoice','Phishing','Quarantined','Today 08:14'],['promo@bulk-mail.net','sales@uppe.co.za','Special offer','Spam','Quarantined','Today 07:42'],['alerts@vendor.co.za','it@bjp.co.za','Account notice','Clean','Delivered','Yesterday'],['payroll@lookalike-domain.com','hr@ila.co.za','Urgent payroll change','Suspicious','Quarantined','Yesterday']],
 mailboxes:[['info@foodserv.co.za','Foodserv','Shared','18.2 GB','Healthy'],['accounts@bjp.co.za','BJP Chartered Accountants','User','42.8 GB','Healthy'],['sales@uppe.co.za','UPPE Marketing','Shared','8.4 GB','Healthy'],['admin@osprey.co.za','Osprey Systems','User','12.1 GB','Healthy']]
 };
 const groupMembers={
 'All Staff':['amanda.dube@foodserv.co.za','finance@foodserv.co.za','sales@foodserv.co.za','it@foodserv.co.za','hr@foodserv.co.za'],
 'Finance Team':['finance@foodserv.co.za','accounts@foodserv.co.za','payroll@foodserv.co.za'],
 'Audit Distribution':['sarah@bjp.co.za','audit@bjp.co.za','accounts@bjp.co.za'],
 'Marketing Team':['sales@uppe.co.za','marketing@uppe.co.za','admin@uppe.co.za'],
 'Sales Security':['thabo@ila.co.za','support@ila.co.za'],
 'Board Members':['dirk@milson.co.za','board@milson.co.za']
 };
 const tenants=['Foodserv','BJP Chartered Accountants','UPPE Marketing','ILA','Milson','Osprey Systems'];
 const emails={
 'Foodserv':['amanda.dube@foodserv.co.za','finance@foodserv.co.za','sales@foodserv.co.za','it@foodserv.co.za','hr@foodserv.co.za','accounts@foodserv.co.za','payroll@foodserv.co.za'],
 'BJP Chartered Accountants':['sarah@bjp.co.za','audit@bjp.co.za','accounts@bjp.co.za','it@bjp.co.za'],
 'UPPE Marketing':['sales@uppe.co.za','marketing@uppe.co.za','admin@uppe.co.za'],
 'ILA':['thabo@ila.co.za','support@ila.co.za','admin@ila.co.za'],
 'Milson':['dirk@milson.co.za','board@milson.co.za'],
 'Osprey Systems':['admin@osprey.co.za','support@osprey.co.za','fraymond@osprey.co.za']
 };
 const columns={
 'Tenants':['Tenant','Primary domain','Users','Licenses','MFA','Storage','Health'],
 'Users & Accounts':['Name','User principal name','Tenant','Department','License','Status','Identity'],
 'License Intelligence':['Tenant','Product / SKU','Purchased','Assigned','Available'],
 'Groups & Memberships':['Tenant','Group name','Type','Group email','Members','Owners'],
 'Storage & Services':['Tenant','Service','Used','Capacity','Usage','Status'],
 'Exchange & Mailboxes':['Mailbox address','Tenant','Type','Storage used','Status'],
 'Email Security / SpamTitan':['Sender','Recipient','Subject','Detection','Disposition','Received'],
 };
 const source={'Tenants':data.tenants,'Users & Accounts':data.users,'License Intelligence':data.licenses,'Groups & Memberships':data.groups,'Storage & Services':data.storage,'Exchange & Mailboxes':data.mailboxes,'Email Security / SpamTitan':data.spam};
 let active='Dashboard';
 const style=document.createElement('style');style.textContent=`
 .kpis.hidden,.middle.hidden,.lower.hidden,.bottom.hidden,footer.hidden{display:none!important}
 #module-view.hidden{display:none!important}
 .o3i-workspace{display:block}.o3i-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:11px;margin-bottom:13px}.o3i-stat,.o3i-panel{background:#fff;border:1px solid #e2e7eb;border-radius:10px;padding:14px}.o3i-stat small{display:block;color:#6d7881;font-size:11px;margin-bottom:7px}.o3i-stat strong{font-size:21px}.o3i-stat em{display:block;color:#8a939b;font-size:10px;font-style:normal;margin-top:4px}.o3i-banner{padding:10px 13px;border-radius:8px;background:#fff8e8;border:1px solid #f0d9a6;color:#77550e;font-size:11px;margin-bottom:12px}.o3i-toolbar{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}.o3i-toolbar input,.o3i-toolbar select,.o3i-field input,.o3i-field select,.o3i-field textarea{padding:10px;border:1px solid #dce2e8;border-radius:7px;background:#fff;font:inherit}.o3i-toolbar input{flex:1;min-width:200px}.o3i-btn{padding:9px 12px;border:1px solid #d9e0e6;background:#fff;border-radius:7px;cursor:pointer;font-weight:650;color:#35414a}.o3i-btn.primary{background:#ed3027;color:white;border-color:#ed3027}.o3i-btn:hover{border-color:#ed3027}.o3i-table-wrap{overflow:auto}.o3i-table{width:100%;border-collapse:collapse;min-width:680px;font-size:12px}.o3i-table th{background:#f3f5f7;text-align:left;padding:11px;white-space:nowrap}.o3i-table td{padding:11px;border-bottom:1px solid #edf0f2}.o3i-table tr:hover td{background:#fafbfc}.o3i-chip{display:inline-block;border-radius:20px;padding:4px 8px;background:#e6f6eb;color:#16843a;font-size:10px;font-weight:700}.o3i-chip.warn{background:#fff1d6;color:#9b6700}.o3i-chip.bad{background:#ffe5e6;color:#bf2630}.o3i-panel{margin-bottom:12px}.o3i-panel h3{margin:0 0 4px;font-size:15px}.o3i-muted{color:#78838c;font-size:11px}.o3i-actions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin-top:12px}.o3i-action{border:1px solid #e0e5e9;background:white;border-radius:8px;text-align:left;padding:12px;cursor:pointer;font-weight:700}.o3i-action small{display:block;color:#7c8790;font-weight:400;margin-top:5px}.o3i-action:hover{border-color:#ed3027}.o3i-modal{position:fixed;inset:0;background:#0006;z-index:999;display:none;align-items:center;justify-content:center;padding:16px}.o3i-dialog{background:white;border-radius:12px;padding:21px;width:min(720px,100%);max-height:92vh;overflow:auto}.o3i-dialog h2{font-size:19px;margin:0 0 5px}.o3i-form{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}.o3i-field{font-size:11px;font-weight:700;color:#4a5660}.o3i-field input,.o3i-field select,.o3i-field textarea{display:block;width:100%;margin-top:5px}.o3i-field.wide{grid-column:1/-1}.o3i-field textarea{min-height:70px}.o3i-dialog-foot{display:flex;justify-content:flex-end;gap:8px;margin-top:15px}.o3i-toast{position:fixed;bottom:20px;right:20px;background:#252c32;color:#fff;padding:12px 16px;border-radius:8px;z-index:1000;display:none}.o3i-filterline{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.o3i-member{display:flex;align-items:center;gap:9px;padding:8px;border-bottom:1px solid #eee}.o3i-member input{width:auto}.o3i-member span{flex:1}.o3i-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}.o3i-tabs button{border:1px solid #dce2e8;background:#fff;padding:8px 10px;border-radius:7px;cursor:pointer}.o3i-tabs button.active{background:#ed3027;color:#fff;border-color:#ed3027}@media(max-width:900px){.o3i-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.o3i-actions{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:580px){.o3i-actions,.o3i-form{grid-template-columns:1fr}.o3i-field.wide{grid-column:auto}}`;
 document.head.append(style);
 // Remove previous extension's duplicate navigation and keep one concise menu entry per module.
 const already=new Set($$('#nav button').map(b=>b.dataset.section));
 sections.forEach(([name])=>{if(!already.has(name)){const b=document.createElement('button');b.dataset.section=name;b.innerHTML='<span>▦</span>'+name;nav.append(b);}});
 const modal=document.createElement('div');modal.className='o3i-modal';modal.innerHTML='<div class="o3i-dialog"><button class="o3i-btn" id="o3i-close" style="float:right">✕</button><div id="o3i-dialog-content"></div></div>';document.body.append(modal);
 const toast=document.createElement('div');toast.className='o3i-toast';document.body.append(toast);let toastTimer;
 function note(t){toast.textContent=t;toast.style.display='block';clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.style.display='none',3000)}
 function close(){modal.style.display='none'}
 function open(title,desc,fields,done){$('#o3i-dialog-content').innerHTML='<h2>'+title+'</h2><p class="o3i-muted">'+desc+'</p><form class="o3i-form">'+fields+'</form><div class="o3i-dialog-foot"><button class="o3i-btn" id="o3i-cancel">Cancel</button><button class="o3i-btn primary" id="o3i-save">Save preview</button></div>';modal.style.display='flex';$('#o3i-cancel').onclick=close;$('#o3i-save').onclick=()=>{const f=$('#o3i-dialog-content form');const result=done?done(new FormData(f)):true;if(result!==false){close();note('Saved in preview only. No live tenant changes were made.')}}}
 modal.addEventListener('click',e=>{if(e.target===modal)close()});$('#o3i-close').onclick=close;
 const field=(label,name,opts=null,wide=false,type='text')=>'<label class="o3i-field '+(wide?'wide':'')+'">'+label+(opts?'<select name="'+name+'">'+opts.map(x=>'<option>'+x+'</option>').join('')+'</select>':'<input name="'+name+'" type="'+type+'" placeholder="Enter '+label.toLowerCase()+'">')+'</label>';
 const tenantField=()=>field('Tenant','tenant',tenants);
 const emailField=()=>'<label class="o3i-field wide">Select user / mailbox<select name="email" id="o3i-email">'+(emails.Foodserv||[]).map(x=>'<option>'+x+'</option>').join('')+'</select></label>';
 function bindTenantEmail(){const t=$('#o3i-dialog-content [name=tenant]'),e=$('#o3i-email');if(t&&e)t.onchange=()=>e.innerHTML=(emails[t.value]||[]).map(x=>'<option>'+x+'</option>').join('')}
 function chip(v){const bad=['Critical','Blocked','Phishing','High risk','Disabled','Failed'];const warn=['Warning','Quarantined','Pending','Review','Suspicious','MFA missing'];return '<span class="o3i-chip '+(bad.includes(v)?'bad':warn.includes(v)?'warn':'')+'">'+v+'</span>'}
 function renderTable(section,rows){const cols=columns[section]||[];return '<div class="o3i-table-wrap"><table class="o3i-table"><thead><tr>'+cols.map(c=>'<th>'+c+'</th>').join('')+'<th>Action</th></tr></thead><tbody>'+rows.map((r,i)=>'<tr>'+r.map((v,j)=>'<td>'+(typeof v==='string'&&['Healthy','Warning','Critical','Active','Disabled','MFA registered','MFA missing','Quarantined','Delivered','Blocked','Suspicious'].includes(v)?chip(v):v)+'</td>').join('')+'<td><button class="o3i-btn" data-row="'+i+'">View</button></td></tr>').join('')+'</tbody></table></div>'}
 function actionCard(title,sub){return '<button class="o3i-action" data-task="'+title+'">'+title+'<small>'+sub+'</small></button>'}
 function workspace(section){
  active=section;
  const dashboard=section==='Dashboard';
  ['.kpis','.middle','.lower','.bottom','footer'].forEach(s=>$$ (s).forEach(el=>{el.style.setProperty('display',dashboard?'':'none','important');}));
  $('#module-view').classList.toggle('hidden',dashboard);if(dashboard){$('#page-title').textContent='Tenant Overview';$('#page-subtitle').textContent='Your Microsoft 365 environments at a glance';return}
  $('#module-view').classList.remove('hidden');
  const intro=sections.find(x=>x[0]===section)?.[1]||'Manage this O3I capability.';
  $('#page-title').textContent=section;$('#page-subtitle').textContent=intro;
  const st=stats[section]||[['—','Records'],['Demo','Data status'],['—','Pending'],['Not connected','Integration']];
  const rows=(source[section]||[]);
  const banner='<div class="o3i-banner"><b>Demonstration data</b> · Sample records only. Connect the relevant provider to replace these with verified tenant data. No live tenant changes are made.</div>';
  let body='';
  if(section==='Groups & Memberships') body=groupWorkspace();
  else if(section==='Email Security / SpamTitan') body=spamWorkspace();
  else if(section==='Users & Accounts') body=userWorkspace();
  else if(section==='Backup & Recovery') body=backupWorkspace();
  else if(section==='Migration Centre') body=migrationWorkspace();
  else if(section==='Exchange & Mailboxes') body=exchangeWorkspace();
  else if(section==='License Intelligence') body=licenseWorkspace();
  else if(section==='Tenants') body=tenantWorkspace();
  else if(section==='Storage & Services') body=storageWorkspace();
  else body=genericWorkspace(section);
  view.innerHTML=banner+'<div class="o3i-stats">'+st.map(x=>'<div class="o3i-stat"><small>'+x[1]+'</small><strong>'+x[0]+'</strong><em>Illustrative data</em></div>').join('')+'</div>'+body;
  view.querySelectorAll('[data-task]').forEach(b=>b.onclick=()=>task(section,b.dataset.task));
  view.querySelectorAll('[data-row]').forEach(b=>b.onclick=()=>note('Record details are sample-only in this preview.'));
  const search=$('#o3i-search');if(search)search.oninput=()=>{const q=search.value.toLowerCase();view.querySelectorAll('tbody tr').forEach(tr=>tr.style.display=tr.textContent.toLowerCase().includes(q)?'':'none')};
  const tf=$('#o3i-tenant-filter');if(tf)tf.onchange=()=>{view.querySelectorAll('tbody tr').forEach(tr=>tr.style.display=(tf.value==='All tenants'||tr.textContent.includes(tf.value))?'':'none')};
 }
 function tableToolbar(placeholder='Search records...'){return '<div class="o3i-toolbar"><input id="o3i-search" placeholder="'+placeholder+'"><select id="o3i-tenant-filter"><option>All tenants</option>'+tenants.map(t=>'<option>'+t+'</option>').join('')+'</select><button class="o3i-btn" id="o3i-export">Export CSV</button></div>'}
 function tenantWorkspace(){return '<section class="o3i-panel"><h3>Managed tenant register</h3><p class="o3i-muted">Connection state, primary domain, user count, license allocation and tenant health.</p>'+tableToolbar('Search tenant or domain...')+renderTable('Tenants',data.tenants)+'</section><section class="o3i-panel"><h3>Tenant operations</h3><div class="o3i-actions">'+actionCard('Register tenant','Add a Microsoft 365 customer tenant')+actionCard('Connect Microsoft Graph','Start tenant admin-consent setup')+actionCard('Run tenant sync','Queue a read-only synchronization')+actionCard('View sync history','Inspect sync attempts and errors')+'</div></section>'}
 function userWorkspace(){return '<section class="o3i-panel"><h3>Account directory</h3><p class="o3i-muted">Search by display name or email address, filter by tenant and inspect account state.</p>'+tableToolbar('Search name or email address...')+renderTable('Users & Accounts',data.users)+'</section><section class="o3i-panel"><h3>User lifecycle actions</h3><div class="o3i-actions">'+actionCard('Create user','Create a new account with identity and license details')+actionCard('Update user','Edit profile, department and manager')+actionCard('Reset sign-in access','Revoke sessions or request password reset')+actionCard('Offboard user','Coordinated account, group, license and data handover')+'</div></section>'}
 function licenseWorkspace(){return '<section class="o3i-panel"><h3>Subscription inventory</h3><p class="o3i-muted">Purchased, assigned and available seats per tenant and product.</p>'+tableToolbar('Search SKU or tenant...')+renderTable('License Intelligence',data.licenses)+'</section><section class="o3i-panel"><h3>License operations</h3><div class="o3i-actions">'+actionCard('Assign license','Choose tenant, user and SKU')+actionCard('Remove license','Select a user and review service impact')+actionCard('Bulk license assignment','Apply a SKU to selected users')+actionCard('License optimization','Identify unused and underused seats')+'</div></section>'}
 function groupWorkspace(){return '<section class="o3i-panel"><h3>Group register</h3><p class="o3i-muted">Select a tenant and group to inspect membership, owners and group type.</p>'+tableToolbar('Search group name or email...')+renderTable('Groups & Memberships',data.groups)+'</section><section class="o3i-panel"><h3>Membership management</h3><div class="o3i-actions">'+actionCard('Review group members','Choose tenant, then group and inspect every member')+actionCard('Add users to group','Select one or many users from tenant directory')+actionCard('Remove users from group','Select memberships to remove')+actionCard('Bulk add / remove','Upload or paste a list of email addresses')+actionCard('Move users between groups','Choose source group, users and destination group')+actionCard('Create or delete group','Create group or review deletion impact')+actionCard('Group ownership audit','Find ownerless groups and assign owners')+actionCard('Export membership audit','Export tenant group membership evidence')+'</div></section>'}
 function spamWorkspace(){return '<section class="o3i-panel"><h3>Message disposition queue</h3><p class="o3i-muted">Default response is quarantine and review. Blocking is a separate, deliberate decision for confirmed threats.</p><div class="o3i-tabs"><button class="active" data-spam-filter="All">All</button><button data-spam-filter="Quarantined">Quarantined</button><button data-spam-filter="Delivered">Delivered</button><button data-spam-filter="Blocked">Blocked</button><button data-spam-filter="Phishing">Phishing review</button></div>'+tableToolbar('Search sender, recipient or subject...')+'<div id="spam-table">'+renderTable('Email Security / SpamTitan',data.spam)+'</div><div class="o3i-actions">'+actionCard('Review quarantine','Inspect held messages and message details')+actionCard('Release selected message','Release a reviewed legitimate email')+actionCard('Keep in quarantine','Retain message without permanent block')+actionCard('Allow sender / domain','Add sender or domain to allow list')+actionCard('Block sender / domain','Block only after confirmed malicious classification')+actionCard('Remove block / allow entry','Edit or remove existing list entries')+'</div></section>'}
 function storageWorkspace(){return '<section class="o3i-panel"><h3>Storage capacity register</h3><p class="o3i-muted">Review usage at tenant and workload level before selecting any change.</p>'+tableToolbar('Search user, site or service...')+renderTable('Storage & Services',data.storage)+'</section><section class="o3i-panel"><h3>Storage tools</h3><div class="o3i-actions">'+actionCard('Review mailbox usage','Choose tenant and mailbox')+actionCard('Review OneDrive usage','Choose tenant and user')+actionCard('Review SharePoint site','Choose tenant and site')+actionCard('Export storage report','Export tenant or workload utilization')+actionCard('Quota review','Inspect current limits and recommendations')+'</div></section>'}
 function exchangeWorkspace(){return '<section class="o3i-panel"><h3>Mailbox directory</h3>'+tableToolbar('Search mailbox email address...')+renderTable('Exchange & Mailboxes',data.mailboxes)+'</section><section class="o3i-panel"><h3>Mailbox operations</h3><div class="o3i-actions">'+actionCard('Mailbox administration','Select tenant and mailbox from directory')+actionCard('Message trace','Search sender, recipient, subject and date range')+actionCard('Mailbox delegation','Grant or review mailbox access')+actionCard('Archive and quota','Inspect archive state and mailbox limits')+actionCard('PST import / export','Choose direction, mailbox and PST file or destination')+'</div></section>'}
 function backupWorkspace(){return '<section class="o3i-panel"><h3>Protection overview</h3><div class="o3i-actions">'+actionCard('Backup job monitoring','Choose tenant, provider and workload')+actionCard('Exchange mailbox recovery','Select mailbox and restore point')+actionCard('OneDrive recovery','Select user, files and recovery point')+actionCard('SharePoint recovery','Select site and restore target')+actionCard('Server / VM recovery','Select protected machine and restore point')+actionCard('Backup history and alerts','Review failures, warnings and retention')+'</div></section>'}
 function migrationWorkspace(){return '<section class="o3i-panel"><h3>Migration workbench</h3><div class="o3i-actions">'+actionCard('Create email migration','Select source, destination and migration method')+actionCard('Mailbox mapping','Map source email addresses to destination users')+actionCard('PST import / export','Select import or export, mailbox and PST handling')+actionCard('Migration batch monitor','Review progress, failures and retries')+actionCard('Migration validation','Compare item counts and completion status')+'</div></section>'}
 function genericWorkspace(s){return '<section class="o3i-panel"><h3>'+s+' workspace</h3><p class="o3i-muted">This module has its own indicators and task menu. Choose a task to open its dedicated form.</p><div class="o3i-actions">'+(s==='Security & Identity'?['MFA registration review','Privileged role audit','Risky sign-in investigation','Stale account review','Security remediation']:s==='Applications & Permissions'?['Enterprise app inventory','OAuth permission review','App owner assignment','Credential expiry review','AI application assessment']:s==='Endpoint Protection'?['Device inventory','Defender incident review','Protection status','Ransomware investigation','Device response request']:s==='AI & SaaS Intelligence'?['SaaS inventory','AI app review','OAuth consent review','Sign-in activity review']:s==='Automation Centre'?['New starter onboarding','Leaver offboarding','License optimization','Security remediation','Scheduled reports']:s==='Reports & Compliance'?['Tenant health report','User access review','License report','Group membership audit','Storage report','Security compliance evidence']:['Review records','Export report','Configure module','Run assessment']).map(a=>actionCard(a,'Open '+a.toLowerCase()+' workflow')).join('')+'</div></section>'}
 function task(section,action){
  let f=tenantField(),done=null;
  if(action==='Review group members'||action==='Add users to group'||action==='Remove users from group'||action==='Bulk add / remove'||action==='Move users between groups'||action==='Create or delete group'||action==='Group ownership audit'||action==='Export membership audit'){
   f+=field('Group','group',Object.keys(groupMembers))+ (action==='Create or delete group'?field('Group action','group-action',['Create new group','Delete selected group']):'');
   if(action==='Review group members'||action==='Remove users from group'||action==='Move users between groups')f+='<label class="o3i-field wide">Members<select name="members" id="o3i-members" multiple size="6">'+groupMembers['All Staff'].map(e=>'<option>'+e+'</option>').join('')+'</select></label>';
   if(action==='Add users to group'||action==='Bulk add / remove')f+='<label class="o3i-field wide">Select users<select name="users" multiple size="6">'+(emails.Foodserv).map(e=>'<option>'+e+'</option>').join('')+'</select></label>';
   if(action==='Move users between groups')f+=field('Destination group','destination',Object.keys(groupMembers));
   if(action==='Bulk add / remove')f+='<label class="o3i-field wide">Paste email addresses (one per line)<textarea name="bulk"></textarea></label>'+field('Bulk operation','bulk-action',['Add members','Remove members']);
   if(action==='Create or delete group')f+=field('Group name','group-name')+field('Group type','group-type',['Microsoft 365','Security','Distribution']);
   f+=field('Reason / ticket reference','reason',null,true);
   done=(fd)=>{if(action==='Review group members'){const g=fd.get('group');const m=groupMembers[g]||[];open('Members: '+g,'Illustrative membership register', '<div>'+m.map(x=>'<p>• '+x+'</p>').join('')+'</div>');return false;}return true};
  }else if(action==='Offboard user'||action==='Leaver offboarding'){
   f+=field('User account','upn',emails.Foodserv)+field('Last working day','date',null,false,'date')+field('Offboarding plan','plan',['Block sign-in and revoke sessions','Remove group memberships','Remove assigned licenses after data review','Convert mailbox to shared','Transfer OneDrive to manager','Full coordinated offboarding'])+field('Mailbox handling','mailbox',['Convert to shared mailbox','Grant manager access','Preserve mailbox'])+field('OneDrive handling','onedrive',['Transfer to manager','Preserve data','No action'])+field('Manager / data custodian','manager',emails.Foodserv)+field('Approval reference','approval',null,true)+field('Reason','reason',null,true);
   f+='<div class="o3i-field wide"><b>Coordinated offboarding checklist</b><p class="o3i-muted">Block sign-in → revoke sessions → capture required data → transfer OneDrive/mailbox → remove group memberships → remove licenses → verify completion. Each stage will be permission-checked and audited.</p></div>';
  }else if(action==='Mailbox administration'){
   f+=field('Mailbox','mailbox',emails.Foodserv)+field('Operation','operation',['View mailbox','Update display name','Set delegation','Enable archive','Review quota'])+field('Delegate','delegate',emails.Foodserv)+field('Reason','reason',null,true);
  }else if(action==='PST import / export'){
   f+=field('Direction','direction',['Import PST','Export PST'])+field('Mailbox','mailbox',emails.Foodserv)+'<label class="o3i-field wide">PST file (required for import)<input name="pst" type="file" accept=".pst"></label>'+field('Export destination','destination',['Secure backup repository','Approved admin storage'])+field('Date range start','start',null,false,'date')+field('Date range end','end',null,false,'date')+field('Approval / ticket','approval',null,true);
  }else if(action==='Quarantine review'||action==='Review quarantine'||action==='Release selected message'||action==='Keep in quarantine'){
   f+=field('Message','message',['Select quarantined message','billing@unknown.co → finance@foodserv.co.za','promo@bulk-mail.net → sales@uppe.co.za','payroll@lookalike-domain.com → hr@ila.co.za'])+field('Decision','decision',['Keep quarantined','Release message','Request approval to release','Mark as confirmed spam'])+field('Reason','reason',null,true);
  }else if(action==='Allow sender / domain'||action==='Block sender / domain'||action==='Remove block / allow entry'){
   f+=field('Sender / domain','sender')+field('List operation','operation',action==='Remove block / allow entry'?['Remove from allow list','Remove from block list']:action==='Allow sender / domain'?['Allow sender','Allow domain']:['Block sender','Block domain'])+field('Expiry','expiry',['Permanent','7 days','30 days','90 days'])+field('Reason','reason',null,true);
  }else if(action==='New starter onboarding'||action==='Create user'){
   f+=field('First name','first')+field('Last name','last')+field('User email / UPN','upn',null,false,'email')+field('Department','department')+field('Job title','job')+field('Manager','manager',emails.Foodserv)+field('License','license',['Business Basic','Business Standard','Business Premium','Exchange Online Plan 1','No license yet'])+field('Groups','groups',Object.keys(groupMembers),true)+field('Start date','start',null,false,'date');
  }else if(action==='Message trace'){
   f+=field('Sender email','sender')+field('Recipient email','recipient')+field('Start date','start',null,false,'date')+field('End date','end',null,false,'date')+field('Delivery status','status',['All','Delivered','Failed','Quarantined','Blocked'])+field('Subject contains','subject',null,true);
  }else if(action==='Backup job monitoring'||action.toLowerCase().includes('recovery')){
   f+=field('Provider','provider',['Redstor','Vembu'])+field('Workload','workload',['Exchange mailbox','OneDrive user','SharePoint site','Hyper-V virtual machine','File server'])+field('Target mailbox / user / site','target',emails.Foodserv)+field('Restore point','restore',['Latest successful','Yesterday','Choose date'])+field('Restore destination','destination',['Original location','Alternate location','Download recovery package'])+field('Approval / ticket','approval',null,true);
  }else if(action==='Assign license'||action==='Remove license'||action==='Bulk license assignment'){
   f+=field('User account','user',emails.Foodserv)+field('License SKU','sku',['Business Basic','Business Standard','Business Premium','Exchange Online Plan 1','Exchange Online Plan 2'])+field('Action','operation',['Assign','Remove','Review impact'])+field('Reason / approval','reason',null,true);
  }else if(action==='Storage capacity review'||action==='Review mailbox usage'||action==='Review OneDrive usage'||action==='Review SharePoint site'||action==='Quota review'){
   f+=field('Service','service',['Exchange mailbox','OneDrive account','SharePoint site'])+field('Mailbox / user / site','target',emails.Foodserv)+field('Operation','operation',['View usage','Review quota','Export report','Identify large files'])+field('Threshold','threshold',['75%','85%','90%','95%']);
  }else{
   f+=field('Target user / object','target',emails.Foodserv)+field('Operation','operation',['Review','Export','Request approval','Schedule review'])+field('Reason / ticket','reason',null,true);
  }
  open(action,section+' · Choose the tenant and specific record, then complete this operation.',f,done);bindTenantEmail();
  const g=$('#o3i-dialog-content [name=group]'),m=$('#o3i-members');if(g&&m)g.onchange=()=>m.innerHTML=(groupMembers[g.value]||[]).map(e=>'<option>'+e+'</option>').join('');
 }
 // Dedicated spam disposition filter buttons
 view.addEventListener('click',e=>{const b=e.target.closest('[data-spam-filter]');if(!b)return;view.querySelectorAll('[data-spam-filter]').forEach(x=>x.classList.toggle('active',x===b));const v=b.dataset.spamFilter;const rows=data.spam.filter(r=>v==='All'||(v==='Phishing'?r[3]==='Phishing':r[4]===v));$('#spam-table').innerHTML=renderTable('Email Security / SpamTitan',rows)});
 // Navigation is now single-source; clicking always replaces the module workspace.
 document.addEventListener('click',e=>{const b=e.target.closest('#nav [data-section],.settings[data-section],.tenantpanel [data-section],.storage [data-section]');if(!b)return;const section=b.dataset.section;$$('[data-section]').forEach(x=>x.classList.toggle('active',x===b));workspace(section);$('.sidebar')?.classList.remove('open')});
 // Export currently visible module data.
 view.addEventListener('click',e=>{if(e.target.id!=='o3i-export')return;const rows=source[active]||[];const csv=[columns[active]||[],...rows].map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='O3I-'+active.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.csv';a.click();});
 // Keep search at the topbar contextual, not global dashboard content.
 $('#search').placeholder='Search current module...';
 // Re-run dashboard once, then use the custom workspaces for all other navigation.
 workspace('Dashboard');
})();