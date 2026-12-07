/* O3I module-specific workspaces and workflows. Keeps the original dashboard exclusive to Dashboard. */
(function(){
 const original=window.renderModule;
 const dashboardSelectors=['.kpis','.middle','.lower','.bottom','footer'];
 const moduleView=document.getElementById('module-view');
 const standardStats={
 'Tenants':[['12','Managed tenants'],['9','Healthy'],['2','Warnings'],['1','Critical']],
 'Users & Accounts':[['684','Total accounts'],['26','Inactive'],['41','Guest accounts'],['94.6%','MFA coverage']],
 'License Intelligence':[['612','Assigned seats'],['91.5%','Utilization'],['52','Available seats'],['6','Products tracked']],
 'Groups & Memberships':[['86','Groups'],['14','Microsoft 365 groups'],['51','Security groups'],['21','Distribution lists']],
 'Storage & Services':[['13.1 TB','Storage used'],['16.8 TB','Total capacity'],['3','Near capacity'],['3','Services monitored']],
 'Security & Identity':[['19','Open findings'],['94.6%','MFA coverage'],['18','Privileged accounts'],['26','Stale accounts']],
 'Applications & Permissions':[['42','Enterprise apps'],['4','High-risk reviews'],['6','Apps without owners'],['3','Credentials expiring']],
 'Reports':[['6','Report templates'],['5','Tenants covered'],['Monthly','Snapshot schedule'],['Demo','Data source']],
 'Settings':[['Demo','Environment'],['0','Connected providers'],['2','Admin roles'],['On','Audit design']]
 };
 const moduleInfo={
 'Exchange & Mailboxes':{stats:[['126','Mailboxes'],['18','Shared mailboxes'],['7','Above 80% quota'],['3','Review needed']],actions:['Mailbox administration','Message trace','Mail flow rules','PST import / export']},
 'Email Security / SpamTitan':{stats:[['23','Quarantined messages'],['4','Phishing detections'],['17','Spam blocked'],['2','Release requests']],actions:['Quarantine review','Release / reject message','Allow / block sender','Message investigation']},
 'Endpoint Protection':{stats:[['214','Managed endpoints'],['206','Protected'],['5','Needs attention'],['3','Offline devices']],actions:['Device inventory','Defender incidents','Protection status','Isolate / remediate device']},
 'Backup & Recovery':{stats:[['98.4%','Backup success'],['4','Providers / workloads'],['2','Warnings'],['3','Restore points to review']],actions:['Backup job monitoring','Mailbox recovery','OneDrive / SharePoint recovery','Server / VM recovery']},
 'Migration Centre':{stats:[['3','Migration projects'],['47','Mailboxes in scope'],['82%','Average progress'],['1','Needs attention']],actions:['Email migration project','PST import / export','Mailbox mapping','Migration validation']},
 'AI & SaaS Intelligence':{stats:[['42','Enterprise applications'],['7','AI-related apps'],['4','Permission reviews'],['3','Unknown publishers']],actions:['SaaS application inventory','AI application review','OAuth permission audit','Sign-in activity review']},
 'Automation Centre':{stats:[['8','Workflows'],['5','Active schedules'],['2','Awaiting approval'],['1','Failed run']],actions:['New starter onboarding','Leaver offboarding','License optimization','Security remediation','Scheduled reporting']},
 'Platform Administration':{stats:[['4','Technicians'],['2','Platform admins'],['12','Tenant scopes'],['100%','Audit coverage target']],actions:['Technician access','Tenant access policy','Approval rules','Provider connections']}
 };
 const descriptions={
 'Tenants':'A dedicated overview of managed customer environments, connection health, synchronization and tenant-level risk.',
 'Users & Accounts':'Account lifecycle, sign-in activity, MFA registration, guest users and license assignment.',
 'License Intelligence':'Subscription inventory, purchased versus assigned seats, utilization, renewal and optimization opportunities.',
 'Groups & Memberships':'Group inventory, owners, membership, dynamic rules and access review.',
 'Storage & Services':'Exchange, OneDrive and SharePoint capacity, quotas, sites and growth indicators.',
 'Security & Identity':'Identity posture, risky sign-ins, MFA, privileged roles, stale accounts and remediation.',
 'Applications & Permissions':'Enterprise applications, service principals, OAuth consent, credentials and AI/SaaS exposure.',
 'Reports':'Report catalogue, export history, monthly snapshots and scheduled delivery.'
 };
 const css=document.createElement('style');
 css.textContent='.module-overview{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:11px;margin:0 0 13px}.module-overview-card{background:#fff;border:1px solid #e4e8ed;border-radius:10px;padding:13px 15px;min-width:0}.module-overview-card small{display:block;color:#69747d;font-size:11px;margin-bottom:7px}.module-overview-card strong{font-size:22px;color:#20252b}.module-overview-card em{display:block;font-style:normal;color:#7b858e;font-size:10px;margin-top:4px}.module-actions-panel{background:#fff;border:1px solid #e4e8ed;border-radius:11px;padding:14px;margin:0 0 13px}.module-actions-panel h3{font-size:15px;margin:0 0 4px}.module-actions-panel>p{font-size:11px;color:#77818a;margin:0 0 12px}.module-action-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.module-action{border:1px solid #e0e5ea;background:#fff;border-radius:8px;padding:11px;text-align:left;cursor:pointer;font-weight:700;color:#34404a}.module-action:hover{border-color:#ed3027;background:#fffafa}.module-action span{display:block;font-size:10px;font-weight:400;color:#7b858e;margin-top:5px}.workflow-form{display:grid;grid-template-columns:1fr 1fr;gap:10px}.workflow-form label{display:block;font-size:11px;font-weight:700;color:#45515c}.workflow-form input,.workflow-form select,.workflow-form textarea{display:block;width:100%;margin-top:5px;padding:10px;border:1px solid #dce2e8;border-radius:7px;font:inherit;background:white}.workflow-form .wide{grid-column:1/-1}.workflow-form textarea{min-height:68px}.workflow-help{background:#fff8e8;border:1px solid #f2d59a;border-radius:8px;padding:10px;color:#76530c;font-size:11px;margin:10px 0}.workflow-footer{display:flex;justify-content:flex-end;gap:8px;margin-top:14px}.workflow-modal{position:fixed;inset:0;background:#0006;z-index:150;display:none;align-items:center;justify-content:center;padding:18px}.workflow-modal-card{width:min(680px,100%);max-height:92vh;overflow:auto;background:#fff;border-radius:13px;padding:22px;box-shadow:0 15px 50px #0003}.workflow-modal-card h2{font-size:20px;margin:0 0 5px}.workflow-modal-card>p{color:#6c7780;font-size:12px;margin:0 0 14px}.workflow-modal-card .close{float:right}.workflow-modal-card .primary{background:#ed3027;color:#fff;border:1px solid #ed3027}.workflow-modal-card button{border:1px solid #dce2e8;background:white;border-radius:7px;padding:9px 13px;cursor:pointer;font-weight:700}.workflow-toast{position:fixed;bottom:20px;right:20px;z-index:160;background:#252b31;color:white;border-radius:8px;padding:12px 16px;display:none}@media(max-width:1000px){.module-overview{grid-template-columns:repeat(2,minmax(0,1fr))}.module-action-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:600px){.module-overview{grid-template-columns:1fr 1fr}.module-action-grid,.workflow-form{grid-template-columns:1fr}.workflow-form .wide{grid-column:auto}}';
 document.head.appendChild(css);
 const modal=document.createElement('div');modal.className='workflow-modal';modal.innerHTML='<div class="workflow-modal-card"><button class="close">✕</button><div class="workflow-body"></div></div>';document.body.appendChild(modal);
 const toast=document.createElement('div');toast.className='workflow-toast';document.body.appendChild(toast);let toastTimer;
 function notify(m){toast.textContent=m;toast.style.display='block';clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.style.display='none',3200);}
 function close(){modal.style.display='none';}
 modal.addEventListener('click',e=>{if(e.target===modal||e.target.classList.contains('close'))close();});
 function field(label,name,type='text',options=null,wide=false){let control=options?'<select name="'+name+'">'+options.map(o=>'<option>'+o+'</option>').join('')+'</select>':'<input name="'+name+'" type="'+type+'" '+(type==='file'?'':'placeholder="Enter '+label.toLowerCase()+'"')+'>';return '<label class="'+(wide?'wide':'')+'">'+label+control+'</label>';}
 const tenantOptions=['Foodserv','BJP Chartered Accountants','UPPE Marketing','ILA','Milson','Osprey Systems'];
 const mailboxOptions={
 'Foodserv':['amanda.dube@foodserv.co.za','info@foodserv.co.za','finance@foodserv.co.za','sales@foodserv.co.za','it@foodserv.co.za'],
 'BJP Chartered Accountants':['sarah@bjp.co.za','accounts@bjp.co.za','audit@bjp.co.za','it@bjp.co.za'],
 'UPPE Marketing':['sales@uppe.co.za','marketing@uppe.co.za','admin@uppe.co.za'],
 'ILA':['thabo@ila.co.za','support@ila.co.za','admin@ila.co.za'],
 'Milson':['dirk@milson.co.za','board@milson.co.za'],
 'Osprey Systems':['admin@osprey.co.za','support@osprey.co.za','fraymond@osprey.co.za']
 };
 function tenantField(){return field('Customer tenant','tenant','text',tenantOptions);}
 function mailboxField(){return '<label class="wide">Mailbox / email address<select name="mailbox">'+mailboxOptions.Foodserv.map(x=>'<option>'+x+'</option>').join('')+'</select></label>';}
 function openWorkflow(module,action){
  let form='',help='This is a demonstration workflow. No live tenant action is performed until provider integration, permissions and approval controls are connected.';
  if(action==='Mailbox administration'){
   form=tenantField()+mailboxField()+field('Operation','operation','text',['View mailbox','Update display name','Set mailbox delegation','Enable / disable archive','Review quota'])+field('Delegate email (if applicable)','delegate')+field('Mailbox quota','quota','text',['No change','50 GB','100 GB','Custom'])+field('Reason / ticket reference','reason','text',null,true);
  }else if(action==='PST import / export'){
   form=tenantField()+'<label>Operation<select name="pst-mode" id="pst-mode"><option>Export PST</option><option>Import PST</option></select></label>'+mailboxField()+'<label class="wide">PST file (required for import)<input type="file" name="pst-file" accept=".pst"></label>'+field('Export destination / import target','pst-target','text',['Secure export repository','Exchange Online mailbox'])+field('Date range start','date-start','date',null)+field('Date range end','date-end','date',null)+field('Request / approval reference','reason','text',null,true);
  }else if(action==='Message trace'){
   form=tenantField()+field('Sender address','sender')+field('Recipient address','recipient')+field('Start date','start','date')+field('End date','end','date')+field('Delivery status','delivery','text',['All','Delivered','Failed','Quarantined'])+field('Subject contains','subject','text',null,true);
  }else if(action==='Backup job monitoring'){
   form=tenantField()+field('Backup provider','provider','text',['Redstor','Vembu'])+field('Workload','workload','text',['Exchange Online','OneDrive','SharePoint','Hyper-V virtual machine','File server'])+field('Period','period','text',['Last 24 hours','Last 7 days','Last 30 days'])+field('Job status','job-status','text',['All','Success','Warning','Failed']);
  }else if(action.includes('recovery')){
   form=tenantField()+field('Backup provider','provider','text',['Redstor','Vembu'])+field('Workload to restore','workload','text',['Exchange mailbox','OneDrive user','SharePoint site','Hyper-V virtual machine','File server'])+field('Recovery target','recovery-target','text',['Original location','Alternate location','Download recovery package'])+field('Restore point','restore-point','text',['Latest successful','Yesterday','Choose date'])+field('Reason / approval reference','reason','text',null,true);
  }else if(action==='New starter onboarding'){
   form=tenantField()+field('First name','first')+field('Last name','last')+field('User email / UPN','upn','email')+field('Department','department')+field('Job title','job')+field('Manager','manager','text',mailboxOptions.Foodserv)+field('License','license','text',['Business Basic','Business Standard','Business Premium','Exchange Online Plan 1','No license yet'])+field('Groups to add','groups','text',['Default staff groups','Finance','Sales','Operations','Select later'],true)+field('Start date','start','date')+field('Create mailbox','mailbox','text',['Yes','No']);
  }else if(action==='Leaver offboarding'){
   form=tenantField()+mailboxField()+field('Last working day','last-day','date')+field('Account action','account-action','text',['Block sign-in','Block sign-in and revoke sessions','Disable account after approval'])+field('Mailbox handling','mailbox-action','text',['Convert to shared mailbox','Grant manager access','Preserve mailbox only'])+field('OneDrive handling','onedrive-action','text',['Transfer to manager','Preserve data','No action'])+field('Approval reference','reason','text',null,true);
  }else if(action.includes('PST')||action.toLowerCase().includes('migration')){
   form=tenantField()+field('Migration type','migration-type','text',['IMAP to Microsoft 365','Hosted Exchange to Microsoft 365','Microsoft 365 tenant-to-tenant','PST import','PST export'])+field('Source email / mailbox','source')+field('Destination email / mailbox','destination')+field('Batch name','batch')+field('Planned date','planned','date')+field('Notes','notes','text',null,true);
  }else if(action==='Quarantine review'||action==='Release / reject message'){
   form=tenantField()+field('Recipient email','recipient','text',null,true)+field('Sender address','sender')+field('Subject / message ID','message')+field('Decision','decision','text',['Review only','Request release','Reject / keep quarantined','Submit for approval'])+field('Reason','reason','text',null,true);
  }else if(action==='Allow / block sender'){
   form=tenantField()+field('Sender email or domain','sender')+field('List action','list-action','text',['Allow sender','Block sender','Allow domain','Block domain'])+field('Expiry','expiry','text',['Permanent','7 days','30 days','90 days'])+field('Reason','reason','text',null,true);
  }else if(action==='Device inventory'||action==='Defender incidents'||action==='Protection status'||action==='Isolate / remediate device'){
   form=tenantField()+field('Device name / ID','device','text',['FOOD-LT-014','BJP-WS-02','ILA-LAP-08','OSP-HV-01'])+field('Action','device-action','text',['View device','Run security scan','Request isolation','Review incident','Submit remediation for approval'])+field('Incident reference','incident')+field('Reason','reason','text',null,true);
  }else if(action==='Storage capacity review'||action==='Storage report'||action==='Storage & Services'){
   form=tenantField()+field('Service','service','text',['Exchange mailbox','OneDrive account','SharePoint site'])+field('Mailbox / user / site','target')+field('Operation','operation','text',['View usage','Review quota','Export usage report','Identify large files'])+field('Threshold','threshold','text',['75%','85%','90%','95%']);
  }else if(action==='Tenant access policy'||action==='Technician access'||action==='Approval rules'||action==='Provider connections'){
   form=field('Configuration area','area','text',[action])+field('Role / provider','role','text',['Platform Administrator','Technician','Approver','Microsoft Graph','SpamTitan','Redstor','Vembu'])+field('Scope','scope','text',['All tenants','Selected tenants','Selected module'])+field('Policy details','details','text',null,true);
  }else{
   form=tenantField()+field('Target record','target','text',['Select from tenant inventory','All records','Requires selection'])+field('Action','operation','text',['Review','Export','Request approval','Schedule review'])+field('Reason / notes','reason','text',null,true);
  }
  modal.querySelector('.workflow-body').innerHTML='<h2>'+action+'</h2><p>'+module+' · Configure the specific target and operation.</p><div class="workflow-help">'+help+'</div><form class="workflow-form">'+form+'</form><div class="workflow-footer"><button type="button" class="cancel">Cancel</button><button type="button" class="primary save">Save preview</button></div>';
  const tenant=modal.querySelector('[name="tenant"]'),mb=modal.querySelector('[name="mailbox"]');
  if(tenant&&mb){tenant.addEventListener('change',()=>{mb.innerHTML=(mailboxOptions[tenant.value]||[]).map(x=>'<option>'+x+'</option>').join('');});}
  modal.querySelector('.cancel').onclick=close;
  modal.querySelector('.save').onclick=()=>{const data=Object.fromEntries(new FormData(modal.querySelector('form')).entries());if(action==='PST import / export'&&data['pst-mode']==='Import PST'&&!data['pst-file']?.name){notify('Choose a PST file for import in this preview.');return;}close();notify('Workflow saved as a preview only. No live tenant action was executed.');};
  modal.style.display='flex';
 }
 function decorate(section){
  const stats=standardStats[section]||moduleInfo[section]?.stats;
  if(stats){
   const wrap=document.createElement('div');wrap.className='module-overview';
   wrap.innerHTML=stats.map(([v,l])=>'<div class="module-overview-card"><small>'+l+'</small><strong>'+v+'</strong><em>Demonstration data</em></div>').join('');
   moduleView.prepend(wrap);
  }
  if(moduleInfo[section]){
   const info=moduleInfo[section];
   const panel=document.createElement('section');panel.className='module-actions-panel';
   panel.innerHTML='<h3>'+section+' workspace</h3><p>Choose a task to open its dedicated workflow. The original tenant-wide dashboard is only shown on Dashboard.</p><div class="module-action-grid">'+info.actions.map(a=>'<button class="module-action" data-module-action="'+a+'">'+a+'<span>Open dedicated workflow</span></button>').join('')+'</div>';
   moduleView.prepend(panel);
   moduleView.querySelectorAll('.extra-actions').forEach(el=>el.remove());
   moduleView.querySelectorAll('[data-workflow]').forEach(el=>el.remove());
   panel.querySelectorAll('[data-module-action]').forEach(b=>b.addEventListener('click',()=>openWorkflow(section,b.dataset.moduleAction)));
  }
  if(section==='Storage & Services'){
   const panel=document.createElement('section');panel.className='module-actions-panel';
   panel.innerHTML='<h3>Storage operations</h3><p>Choose a tenant and service before reviewing storage or capacity actions.</p><div class="module-action-grid"><button class="module-action" data-module-action="Storage capacity review">Review capacity<span>Mailbox, OneDrive or SharePoint</span></button><button class="module-action" data-module-action="Storage report">Export storage report<span>Tenant or service report</span></button><button class="module-action" data-module-action="Storage capacity review">Find large content<span>Choose user, mailbox or site</span></button></div>';
   moduleView.prepend(panel);panel.querySelectorAll('[data-module-action]').forEach(b=>b.onclick=()=>openWorkflow(section,b.dataset.moduleAction));
  }
  if(section==='Groups & Memberships'){
   const panel=document.createElement('section');panel.className='module-actions-panel';panel.innerHTML='<h3>Group management</h3><p>Select a tenant and a group before making membership or ownership changes.</p><div class="module-action-grid">'+['Create group','Add members','Remove members','Assign group owner','Review membership'].map(a=>'<button class="module-action" data-group-action="'+a+'">'+a+'<span>Dedicated group workflow</span></button>').join('')+'</div>';moduleView.prepend(panel);
   panel.querySelectorAll('button').forEach(b=>b.onclick=()=>openWorkflow(section,b.dataset.groupAction));
  }
 }
 window.renderModule=function(section){
  dashboardSelectors.forEach(sel=>document.querySelectorAll(sel).forEach(el=>el.classList.toggle('hidden',section!=='Dashboard')));
  document.getElementById('notice').classList.add('hidden');
  original(section);
  if(section!=='Dashboard'){
   dashboardSelectors.forEach(sel=>document.querySelectorAll(sel).forEach(el=>el.classList.add('hidden')));
   moduleView.classList.remove('hidden');
   decorate(section);
  }
 };
 // Ensure the header bell and the tenant search do not masquerade as dashboard navigation.
 const bell=document.querySelector('.iconbtn');if(bell)bell.setAttribute('aria-label','Notifications');
})();