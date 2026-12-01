/**
 * JANNATUL BAQI MOHILA MADRASA & EATIMKHANA
 * DIGITAL PLATFORM 2026
 * NEW BUILD — Code.gs
 *
 * This build is written from the supplied requirements document.
 * It does not depend on previous project/library code.
 */
const APP = {
  nameBn: 'ইসলামিক কিন্ডার গার্টেন',
  nameAr: 'روضة الأطفال الإسلامية',
  nameEn: 'Islamic Kindergarten',
  address: 'উপজেলা মডেল টাউন কোনাখোলা কেরানীগঞ্জ ঢাকা-১৩১০',
  hotline1: '01717339288',
  hotline2: '01717339288',
  email1: 'hmatik90@gmail.com',
  email2: 'hmatik90@gmail.com',
  timezone: Session.getScriptTimeZone() || 'Asia/Dhaka',
  otpMinutes: 10
};

const SHEETS = {
  ADMINS:'ADMINS', STUDENTS:'STUDENTS', TEACHERS:'TEACHERS', DONORS:'DONORS',
  ADMISSIONS:'ADMISSIONS', EXAM_REG:'EXAM_REG', PAYMENTS:'PAYMENTS',
  EXPENSES:'EXPENSES', INCOME:'INCOME', RESULTS:'RESULTS', NOTICES:'NOTICES', ATTENDANCE:'ATTENDANCE',
  MEDIA:'MEDIA', FILES:'FILES', SMS_QUEUE:'SMS_QUEUE', CONTACTS:'CONTACTS',
  CONFIG:'CONFIG', AUDIT:'AUDIT', OTP_LOG:'OTP_LOG', EXECUTIVES:'EXECUTIVES',
  ADVISERS:'ADVISERS', FOUNDERS:'FOUNDERS', LOCATION_MASTER:'LOCATION_MASTER',
  MADRASAS:'MADRASAS', SALARY:'SALARY', CERTIFICATES:'CERTIFICATES',
  ID_CARDS:'ID_CARDS', ADMIT_CARDS:'ADMIT_CARDS', RECEIPTS:'RECEIPTS', ONLINE_SERVICES:'ONLINE_SERVICES'
};

const HEADERS = {
  ADMINS:['Serial','AdminID','NameBN','NameAR','NameEN','Username','PasswordHash','Email','Mobile','WhatsApp','Address','Photo','BirthReg','NID','ApprovalID','Role','Status','CreatedAt','Password','Permissions','ApprovedBy','ApprovedAt','TenantSpreadsheetId','TenantDatabaseStatus'],
  STUDENTS:['Serial','StudentID','FormID','MobileID','EmailID','NameBN','NameAR','NameEN','FatherBN','FatherAR','FatherEN','MotherBN','MotherAR','MotherEN','DOB','Gender','Class','Department','Branch','Residence','Mobile','WhatsApp','Email','Address','Photo','BirthReg','NID','Documents','CreatedAt','ApprovalStatus','SourceType','SourceAccount','ApprovedBy','ApprovedAt','AcademicYear'],
  TEACHERS:['Serial','TeacherID','NameBN','NameAR','NameEN','FatherBN','FatherAR','FatherEN','Mobile','WhatsApp','Email','Department','Branch','Gender','Address','Photo','BirthReg','NID','Documents','CreatedAt','FormID','ApplicationType','ApplicationStatus','ReviewedBy','ReviewedAt','RejectionReason'],
  DONORS:['Serial','DonorID','NameBN','NameAR','NameEN','Mobile','WhatsApp','Email','Address','Amount','Fund','Photo','CreatedAt'],
  ADMISSIONS:['Serial','AdmissionID','StudentID','Session','Class','Branch','Status','FormData','CreatedAt'],
  EXAM_REG:['Serial','ExamRegID','StudentID','Exam','Class','Branch','SubjectData','Status','FormData','CreatedAt'],
  PAYMENTS:['Serial','PaymentID','StudentID','Name','Month','Category','Amount','Method','Reference','Date','Note','CreatedAt'],
  EXPENSES:['Serial','ExpenseID','Category','Amount','Method','Date','Note','CreatedAt'],
  INCOME:['Serial','IncomeID','Category','Amount','Method','Date','Note','CreatedAt'],
  RESULTS:['Serial','ResultID','StudentID','Name','Class','Exam','RollNo','AcademicYear','SubjectData','Total','GPA','Grade','Published','Date','CreatedAt'],
  NOTICES:['Serial','NoticeID','TitleBN','TitleAR','TitleEN','BodyBN','BodyAR','BodyEN','Date','Status','CreatedAt'],
  ATTENDANCE:['Serial','AttendanceID','StudentID','Date','Status','Class','Branch','Note','CreatedAt'],
  MEDIA:['Serial','MediaID','Type','Name','DataURL','MimeType','Size','Sort','Status','CreatedAt'],
  FILES:['Serial','FileID','Name','Type','MimeType','DataURL','Size','Folder','Status','CreatedAt'],
  SMS_QUEUE:['Serial','QueueID','Mobile','Message','Status','Provider','SentAt','CreatedAt'],
  CONTACTS:['Serial','ContactID','Name','Mobile','WhatsApp','Email','Role','Note','CreatedAt'],
  CONFIG:['Key','Value','UpdatedAt'],
  AUDIT:['Serial','Time','Username','Action','Target','Details'],
  OTP_LOG:['Serial','Time','Username','Channel','CodeHash','ExpiresAt','Status'],
  EXECUTIVES:['Serial','MemberID','NameBN','NameAR','NameEN','Role','Mobile','Email','Photo'],
  ADVISERS:['Serial','MemberID','NameBN','NameAR','NameEN','Role','Mobile','Email','Photo'],
  FOUNDERS:['Serial','MemberID','NameBN','NameAR','NameEN','Role','Mobile','Email','Photo'],
  LOCATION_MASTER:['Division','District','Upazila','Union','Ward','Post','Village'],
  MADRASAS:['Serial','MadrasaID','GenderType','Name','FoundedYear','Founder','Muhtamim','Address','Mobile','StaffCount','StudentCount','Level','Status','CreatedAt','Username','Password','PasswordHash','ActiveDepartments','OtherDepartment','Ownership','ApprovedBy','ApprovedAt','Permissions','TenantSpreadsheetId','TenantDatabaseStatus'],
  SALARY:['Serial','SalaryID','EmployeeID','Name','Month','Amount','Method','Date','Note','CreatedAt'],
  CERTIFICATES:['Serial','CertificateID','StudentID','Type','IssueDate','Data'],
  ID_CARDS:['Serial','CardID','StudentID','IssueDate','Data'],
  ADMIT_CARDS:['Serial','AdmitID','StudentID','Exam','IssueDate','Data'],
  RECEIPTS:['Serial','ReceiptID','RefID','Type','Amount','Date','Data'],
  ONLINE_SERVICES:['Serial','ServiceID','ServiceCode','DocKey','PersonID','Name','Title','IssueDate','PdfFileId','PdfUrl','Data','HTML','Status','CreatedAt']
};

function doGet(e) {
  var p = (e && e.parameter) || {};
  if (String(p.admission || '') === '1') {
    return HtmlService.createHtmlOutput(buildPublicOnlineAdmissionHtml2026_())
      .setTitle(APP.nameEn + ' | Online Admission')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  }
  if (String(p.payment || '') === '1') {
    return HtmlService.createHtmlOutput(buildPublicOnlinePaymentHtml_())
      .setTitle(APP.nameEn + ' | Online Payment')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  }
  if (String(p.result || '') === '1') {
    return HtmlService.createHtmlOutput(buildPublicExamResultPageHtml_())
      .setTitle(APP.nameEn + ' | Online Exam Result')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  }
  if (String(p.online || '') === '1') {
    var code=String(p.code||'').trim().toUpperCase();
    var personId=String(p.id||'').trim();
    var onlineResult=null;
    try {
      if(code && personId) onlineResult=getOnlineServicePublic_(code,personId);
    } catch(err) {
      onlineResult={ok:false,message:'অনলাইন সেবা লোড করার সময় সার্ভার ত্রুটি হয়েছে।'};
    }
    var onlineHtml='';
    try {
      onlineHtml=buildPublicOnlineServiceHtml_(code,personId,onlineResult);
    } catch(renderErr) {
      onlineHtml=buildPublicOnlineServiceFallbackHtml_(code,personId,
        'অনলাইন সেবা পেজ তৈরি করতে সমস্যা হয়েছে। আবার চেষ্টা করুন অথবা প্রশাসকের সঙ্গে যোগাযোগ করুন।');
    }
    if(!onlineHtml || !String(onlineHtml).trim()) onlineHtml=buildPublicOnlineServiceFallbackHtml_(code,personId,'সার্চ পেজ তৈরি হয়নি। আবার চেষ্টা করুন।');
    return HtmlService.createHtmlOutput(onlineHtml)
      .setTitle(APP.nameEn + ' | Online Service')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  }
  if (String(p.verify || '') === '1' && String(p.doc || '').trim() && String(p.id || '').trim()) {
    var verifyKey=String(p.doc).trim(), verifyId=String(p.id).trim(), verifyResult;
    try {
      verifyResult=getDocumentVerification('',verifyKey,verifyId);
    } catch(err) {
      verifyResult={ok:false,verified:false,message:'ডকুমেন্ট যাচাইয়ের সময় সার্ভার ত্রুটি হয়েছে।'};
    }
    return HtmlService.createHtmlOutput(buildPublicVerificationHtml_(verifyKey,verifyId,verifyResult))
      .setTitle(APP.nameEn + ' | Document Verification')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  }
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle(APP.nameEn + ' | Digital Platform 2026')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}


function buildPublicOnlineAdmissionHtml2026_() {
  return `<!doctype html>
<html lang="bn"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>অনলাইন ভর্তি আবেদন</title>
<style>
*{box-sizing:border-box}body{margin:0;padding:18px;background:#f2f5f1;color:#173b2b;font-family:"Noto Sans Bengali",Arial,sans-serif}
.wrap{max-width:1100px;margin:auto;background:#fff;border:3px solid #176b45;border-radius:18px;box-shadow:0 12px 35px #0002;overflow:hidden}
.head{padding:20px;text-align:center;background:linear-gradient(135deg,#145c3d,#24885b);color:#fff}
.head h1{margin:0 0 6px;font-size:clamp(22px,3vw,32px)}.head p{margin:4px 0}
.note{margin:14px;padding:12px;border:1px solid #d8bd68;border-radius:10px;background:#fff9e7;line-height:1.6}
form{padding:14px}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
label{display:flex;flex-direction:column;gap:6px;font-weight:800;color:#174d36}
input,select,textarea{width:100%;min-height:43px;padding:9px 11px;border:1.5px solid #bfd0c2;border-radius:8px;background:#fff;color:#17251c;font:inherit}
textarea{min-height:76px;resize:vertical}.full{grid-column:1/-1}
button{display:block;margin:18px auto 8px;min-width:220px;padding:12px 24px;border:0;border-radius:999px;background:#176b45;color:#fff;font:inherit;font-weight:900;cursor:pointer}
button:disabled{opacity:.6;cursor:wait}.status{display:none;margin:14px;padding:15px;border:2px solid #176b45;border-radius:12px;background:#f0fff5;line-height:1.8}.status.show{display:block}
@media(max-width:800px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:560px){body{padding:7px}.grid{grid-template-columns:1fr}.full{grid-column:auto}}
@media print{body{background:#fff;padding:0}.wrap{border:0;box-shadow:none}.head{background:#fff;color:#000;border-bottom:2px solid #176b45}button{display:none!important}}
</style></head><body><main class="wrap">
<header class="head"><h1>ইসলামিক কিন্ডার গার্টেন</h1><p>অনলাইন ভর্তি আবেদন ফর্ম</p><p>উপজেলা মডেল টাউন কোনাখোলা কেরানীগঞ্জ ঢাকা-১৩১০ · 01717339288</p></header>
<div class="note">নিচের তথ্যগুলো সঠিকভাবে পূরণ করে আবেদন জমা দিন। আবেদন জমা হলে শিক্ষার্থী রেকর্ড <b>PENDING</b> অবস্থায় থাকবে; কর্তৃপক্ষ যাচাই করে পরবর্তী অনুমোদন দেবেন। <b>* চিহ্নিত ঘরগুলো আবশ্যক।</b></div>
<form id="publicAdmissionForm"><div class="grid">
<label>শিক্ষার্থীর নাম (বাংলা) *<input name="NameBN" required maxlength="150"></label>
<label>اسم الطالب (العربية)<input name="NameAR" dir="rtl"></label>
<label>Student Name (English)<input name="NameEN"></label>
<label>পিতার নাম (বাংলা) *<input name="FatherBN" required></label>
<label>اسم الأب (العربية)<input name="FatherAR" dir="rtl"></label>
<label>Father's Name (English)<input name="FatherEN"></label>
<label>মাতার নাম (বাংলা)<input name="MotherBN"></label>
<label>اسم الأم (العربية)<input name="MotherAR" dir="rtl"></label>
<label>Mother's Name (English)<input name="MotherEN"></label>
<label>জন্ম তারিখ *<input name="DOB" type="date" required></label>
<label>লিঙ্গ<select name="Gender"><option value="">নির্বাচন করুন</option><option>ছাত্রী</option><option>ছাত্র</option></select></label>
<label>মোবাইল নম্বর *<input name="Mobile" type="tel" required></label>
<label>WhatsApp<input name="WhatsApp" type="tel"></label>
<label>ইমেইল<input name="Email" type="email"></label>
<label>শ্রেণি/জামাত *<select name="Class" required><option value="">নির্বাচন করুন</option><option>প্লে শ্রেনি</option><option>শিশু শ্রেনি</option><option>আউয়াল জামাত</option><option>ছানী জামাত</option><option>ছালেছ জামাত</option><option>রাবে জামাত</option><option>পঞ্চম জামাত</option><option>মিজান জামাত</option><option>নাহবেমীর জামাত</option><option>কুদুরী জামাত</option><option>শরহে বেকায়া জামাত</option><option>হেদায়া জামাত</option><option>মিশকাত জামাত</option><option>দাওরায়ে হাদিস (মাস্টার্স-তাকমিল)</option></select></label>
<label>বিভাগ<select name="Department"><option>কিতাব বিভাগ</option><option>হিফজুল কুরআন বিভাগ</option><option>নুরানী বিভাগ</option><option>অন্যান্য</option></select></label>
<label>শাখা<select name="Branch"><option>প্রধান শাখা</option><option>২য় শাখা</option><option>৩য় শাখা</option><option>বালিকা শাখা</option></select></label>
<label>আবাসিক<select name="Residence"><option value="">নির্বাচন করুন</option><option>আবাসিক</option><option>অনাবাসিক</option></select></label>
<label>জন্ম নিবন্ধন নম্বর<input name="BirthReg"></label>
<label>জাতীয় পরিচয়পত্র নম্বর<input name="NID"></label>
<label class="full">পূর্ণ ঠিকানা *<textarea name="Address" required></textarea></label>
</div><button id="submitAdmissionBtn" type="submit">ভর্তি আবেদন জমা দিন</button></form>
<div id="admissionStatus" class="status" role="status"></div></main>
<script>
(function(){
 var form=document.getElementById('publicAdmissionForm'),btn=document.getElementById('submitAdmissionBtn'),box=document.getElementById('admissionStatus');
 function show(msg){box.innerHTML=msg;box.classList.add('show');box.scrollIntoView({behavior:'smooth',block:'center'});}
 form.addEventListener('submit',function(ev){
  ev.preventDefault();if(!form.reportValidity())return;
  var values={};new FormData(form).forEach(function(v,k){values[k]=String(v||'').trim();});
  var id='JB-ADM-'+new Date().toISOString().slice(0,10).replace(/-/g,'')+'-'+Math.floor(100000+Math.random()*900000);
  btn.disabled=true;btn.textContent='আবেদন জমা হচ্ছে…';box.classList.remove('show');
  var payload={AdmissionID:id,FormID:id,Status:'PENDING',FormData:JSON.stringify(values)};
  Object.keys(values).forEach(function(k){payload[k]=values[k];});
  google.script.run.withSuccessHandler(function(r){
   btn.disabled=false;btn.textContent='ভর্তি আবেদন জমা দিন';
   if(r&&r.ok){form.style.display='none';show('<h2>আবেদন সফলভাবে জমা হয়েছে</h2><b>আবেদন ID:</b> '+id+'<br><b>Student ID:</b> '+(r.studentId||'')+'<br><b>অবস্থা:</b> PENDING<br>শিক্ষার্থী অনুমোদনের অপেক্ষায় থাকবে। এই ID সংরক্ষণ করুন।');}
   else show('<b>আবেদন জমা হয়নি:</b> '+((r&&r.message)||'সার্ভার থেকে উত্তর পাওয়া যায়নি।'));
  }).withFailureHandler(function(err){
   btn.disabled=false;btn.textContent='ভর্তি আবেদন জমা দিন';show('<b>সার্ভার সংযোগে সমস্যা:</b> '+(err&&err.message?err.message:'আবার চেষ্টা করুন।'));
  }).savePublicAdmissionApplication2026(payload);
 });
})();
</script></body></html>`;
}
function buildPublicOnlineServiceFallbackHtml_(code, personId, message) {
  var esc=function(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');};
  var choices=[['MS','মার্কশিট'],['RS','রেজাল্ট / মার্কশিট'],['ID','আইডি কার্ড'],['AC','অ্যাডমিট কার্ড'],['CT','সার্টিফিকেট'],['RC','মানি রিসিট'],['TI','শিক্ষক/শিক্ষিকা আইডি'],['AF','ভর্তি আবেদন ফর্ম'],['LF','ছুটির আবেদন ফর্ম'],['ER','পরীক্ষার রুটিন'],['TC','টিসি / ছাড়পত্র'],['AP','প্রত্যয়ন পত্র'],['LM','আজীবন সদস্য ফর্ম'],['LC','আজীবন সদস্য সনদ'],['TR','শিক্ষক/শিক্ষিকা নিয়োগ আবেদন'],['TA','শিক্ষক/শিক্ষিকা নিয়োগ পত্র'],['EF','নির্বাহী পরিষদ ফর্ম'],['EI','নির্বাহী পরিষদ সদস্য আইডি কার্ড']];
  var options=choices.map(function(x){return '<option value="'+x[0]+'"'+(String(code||'').toUpperCase()===x[0]?' selected':'')+'>'+x[0]+' — '+x[1]+'</option>';}).join('');
  return '<!doctype html><html lang="bn"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>অনলাইন সেবা</title><style>body{font-family:Arial,sans-serif;background:#f5f0df;margin:0;padding:18px;color:#222}.panel{max-width:850px;margin:20px auto;background:white;border:3px solid #8b5e00;border-radius:16px;padding:20px;box-sizing:border-box}.head{text-align:center;border-bottom:2px solid #8b5e00;padding-bottom:14px}.head h2{margin:0 0 8px;color:#8b5e00}.search{display:grid;grid-template-columns:1fr 1fr auto;gap:8px;margin:18px 0}.search select,.search input,.search button{box-sizing:border-box;min-width:0;padding:12px;border:2px solid #777;border-radius:8px;font-weight:bold}.search button{background:#8b5e00;color:white;cursor:pointer}.error{padding:14px;background:#fff3cd;border:1px solid #d6a500;border-radius:8px;font-weight:bold}@media(max-width:650px){.search{grid-template-columns:1fr}}</style></head><body><main class="panel"><header class="head"><h2>ইসলামিক কিন্ডার গার্টেন</h2><div>অনলাইন সেবা অনুসন্ধান</div><div>হটলাইন: 01717339288</div></header><form class="search" method="get"><input type="hidden" name="online" value="1"><select name="code">'+options+'</select><input name="id" value="'+esc(personId||'')+'" placeholder="অভিন্ন ব্যক্তি ID" required><button type="submit">🔎 খুঁজুন</button></form><div class="error">'+esc(message||'অনলাইন সেবা পেজে সমস্যা হয়েছে। আবার চেষ্টা করুন।')+'</div></main></body></html>';
}

function buildPublicVerificationHtml_(docKey, recordId, verifyResult) {
  var esc = function(v) {
    return String(v == null ? '' : v)
      .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
      .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  };
  var r=verifyResult||{ok:false,verified:false,message:'রেকর্ড পাওয়া যায়নি।'};
  var ok=!!r.verified;
  var rows='';
  if(ok){
    var data=[
      ['Document ID',r.recordId],['Student ID',r.studentId],['নাম',r.name],
      ['শ্রেণি',r.className],['পরীক্ষা',r.exam],['ধরন',r.type],
      ['পরিমাণ',r.amount],['ইস্যু তারিখ',r.issueDate]
    ];
    rows=data.filter(function(x){return String(x[1]||'').trim()!=='';}).map(function(x){
      return '<div class="row"><b>'+esc(x[0])+'</b>'+esc(x[1])+'</div>';
    }).join('');
  }
  var status=ok?'✅ ডকুমেন্ট যাচাই সফল':'❌ ডকুমেন্ট যাচাই ব্যর্থ';
  var message=String(r.message||(ok?'ডকুমেন্টটি যাচাই করা হয়েছে।':'রেকর্ড পাওয়া যায়নি।'));
  return '<!doctype html><html lang="bn"><head><meta charset="UTF-8">'+
    '<meta name="viewport" content="width=device-width,initial-scale=1">'+
    '<title>Document Verification</title>'+
    '<style>body{margin:0;background:#f4f1e8;font-family:Arial,"Noto Sans Bengali",sans-serif;color:#171717}.card{width:min(560px,92vw);margin:8vh auto;padding:22px;background:#fff;border:4px solid #8b5e00;border-radius:18px;box-shadow:0 12px 35px #0003;text-align:center;box-sizing:border-box}.brand{font-size:22px;font-weight:900;border-bottom:2px solid #222;padding-bottom:12px}.status{font-size:25px;font-weight:900;margin:16px 0}.grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;text-align:left}.row{border:1px solid #777;border-radius:9px;padding:9px}.row b{display:block;font-size:12px;color:#555;margin-bottom:3px}.msg{margin:14px 0;font-weight:700}.foot{margin-top:14px;font-size:13px;color:#555}.btn{margin-top:12px;padding:10px 16px;border:2px solid #222;border-radius:10px;background:#fff;cursor:pointer}@media(max-width:520px){.grid{grid-template-columns:1fr}}</style></head><body>'+
    '<div class="card"><div class="brand">ইসলামিক কিন্ডার গার্টেন</div>'+
    '<div class="status">'+status+'</div>'+
    (rows?'<div class="grid">'+rows+'</div>':'')+
    '<div class="msg">'+esc(message)+'</div>'+
    '<div class="foot">হটলাইন: 01717339288<br>Jannatul Baqi Digital Platform 2026</div>'+
    '<button class="btn" onclick="window.print()">🖨️ প্রিন্ট</button></div></body></html>';
}
function getMainWebAppUrl() {
  try {
    var url = ScriptApp.getService().getUrl();
    url = String(url || '').trim();
    if (!url) return {ok:false,url:'',message:'Web App URL পাওয়া যায়নি'};
    return {ok:true,url:url};
  } catch(e) {
    return {ok:false,url:'',message:String(e && e.message ? e.message : e)};
  }
}

function create28SignalDropdownSheet2026() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheetName = '২৮ সংকেতের শিট';
  let sh = ss.getSheetByName(sheetName);
  const isNew = !sh;
  if (!sh) sh = ss.insertSheet(sheetName);

  const signalCodes = [
    'STD','THR','OLP','MRS','RJT','ADM','NPN','NPT','NMT','OFD','CFT','IDC',
    'ADC','RCT','TCP','SJS','TID','AFM','LAF','EXR','TCC','APC','LMF','LMC',
    'TRA','TAP','EXF','EID'
  ];

  if (isNew) {
    sh.getRange('A1').setValue('২৮ সংকেতের শিট');
    sh.getRange('A2').setValue('সংকেত নির্বাচন করুন');
    sh.setFrozenRows(2);
    sh.setColumnWidth(1, 220);
    sh.setColumnWidth(2, 220);
  }

  const rule = SpreadsheetApp.newDataValidation()
    .requireValueInList(signalCodes, true)
    .setAllowInvalid(false)
    .build();
  sh.getRange('B2').setDataValidation(rule);
  if (isNew) sh.getRange('B2').setValue('STD');

  // Keep this tab in the second position without deleting or changing other tabs.
  sh.setIndex(2);
  render28SignalRecords_(sh, String(sh.getRange('B2').getDisplayValue()||'STD').trim().toUpperCase());
  return {ok:true, sheetName:sheetName, position:2, signalCount:signalCodes.length};
}


/* ===== 28-SIGNAL SHEET: SHOW MATCHING RECORDS ON SELECTION ===== */
function onEdit(e) {
  // Preserve the existing Super Admin direct-edit security notification.
  try { superAdminSecurityOnEdit_(e); } catch(ignore) {}
  try {
    if (!e || !e.range) return;
    const sh=e.range.getSheet();
    if (sh.getName()!=='২৮ সংকেতের শিট' || e.range.getA1Notation()!=='B2') return;
    render28SignalRecords_(sh,String(e.range.getDisplayValue()||'').trim().toUpperCase());
  } catch(err) {
    try {
      const target=e&&e.range?e.range.getSheet():null;
      if(target && target.getName()==='২৮ সংকেতের শিট') {
        target.getRange('A4').setValue('রেকর্ড দেখাতে সমস্যা হয়েছে: '+String(err&&err.message||err));
      }
    } catch(ignore) {}
  }
}

function render28SignalRecords_(viewSheet,signalCode) {
  const ss=SpreadsheetApp.getActiveSpreadsheet();
  const map={
    STD:'STUDENTS',THR:'TEACHERS',OLP:'PAYMENTS',MRS:'RESULTS',RJT:'RESULTS',
    ADM:'ADMINS',NPN:'EXAM_REG',NPT:'MADRASAS',NMT:'MADRASAS',OFD:'RESULTS',
    CFT:'CERTIFICATES',IDC:'ID_CARDS',ADC:'ADMIT_CARDS',RCT:'RECEIPTS',
    TCP:'STUDENTS',SJS:'STUDENTS',TID:'ONLINE_SERVICES',AFM:'ONLINE_SERVICES',
    LAF:'ONLINE_SERVICES',EXR:'ONLINE_SERVICES',TCC:'ONLINE_SERVICES',
    APC:'ONLINE_SERVICES',LMF:'ONLINE_SERVICES',LMC:'ONLINE_SERVICES',
    TRA:'ONLINE_SERVICES',TAP:'ONLINE_SERVICES',EXF:'ONLINE_SERVICES',EID:'EXECUTIVES'
  };
  const sourceName=map[signalCode];
  const startRow=4;
  const maxCols=Math.max(viewSheet.getMaxColumns(),1);
  const clearRows=Math.max(viewSheet.getMaxRows()-startRow+1,1);
  viewSheet.getRange(startRow,1,clearRows,maxCols).clearContent();
  if(!sourceName) {
    viewSheet.getRange('A4').setValue('অনুগ্রহ করে B2 থেকে ২৮টি সংকেতের একটি নির্বাচন করুন।');
    return;
  }
  const source=ss.getSheetByName(sourceName);
  if(!source || source.getLastRow()<2) {
    viewSheet.getRange('A4').setValue(signalCode+' সংকেতের জন্য কোনো রেকর্ড পাওয়া যায়নি।');
    return;
  }
  const values=source.getDataRange().getDisplayValues();
  const headers=values[0].map(function(h){return String(h||'').trim();});
  const hidden=/^(password|passwordhash|data|html|photo|documents|pdfurl|pdffileid|otp|codehash)$/i;
  const keep=[];
  headers.forEach(function(h,i){if(h && !hidden.test(h.replace(/[_\s-]/g,''))) keep.push(i);});
  let rows=values.slice(1).filter(function(row){return row.some(function(v){return String(v||'').trim()!=='';});});
  if(signalCode==='NPT') rows=rows.filter(function(r){const i=headers.indexOf('GenderType');return /পুরুষ|male/i.test(String(i>=0?r[i]:''));});
  if(signalCode==='NMT') rows=rows.filter(function(r){const i=headers.indexOf('GenderType');return /মহিলা|female/i.test(String(i>=0?r[i]:''));});
  const displayHeaders=keep.map(function(i){return headers[i];});
  const displayRows=rows.slice(0,5000).map(function(r){return keep.map(function(i){return r[i]||'';});});
  viewSheet.getRange('A4').setValue('সংকেত: '+signalCode+' | উৎস: '+sourceName+' | মোট রেকর্ড: '+rows.length+(rows.length>5000?' | প্রথম ৫০০০টি দেখানো হয়েছে':''));
  if(!displayRows.length) {
    viewSheet.getRange('A5').setValue('এই সংকেতের জন্য কোনো রেকর্ড পাওয়া যায়নি।');
    return;
  }
  viewSheet.getRange(5,1,1,displayHeaders.length).setValues([displayHeaders]).setFontWeight('bold');
  viewSheet.getRange(6,1,displayRows.length,displayHeaders.length).setValues(displayRows);
  viewSheet.setFrozenRows(5);
  viewSheet.getRange(5,1,displayRows.length+1,displayHeaders.length).setWrap(true);
}

/**
 * Create a dedicated operational workbook for one account.
 * The master workbook remains the only account registry.
 * NOTE: data-routing is deliberately separate; do not mark this database active
 * until every operational read/write path has been routed and verified.
 */
function provisionNewAccountTenant2026_(accountType, account) {
  try {
    const created=createTenantDatabase2026_(accountType,account||{});
    if(!created||!created.id)throw new Error('Tenant spreadsheet ID পাওয়া যায়নি।');
    return {ok:true,id:created.id,status:'PREPARED'};
  } catch(e) {
    return {ok:false,message:String(e&&e.message||e)};
  }
}
function createTenantDatabase2026_(accountType, account) {
  account = account || {};
  const label = String(account.NameBN || account.Name || account.Username || 'Account').trim();
  const ss = SpreadsheetApp.create('Jannatul Baqi | ' + label + ' | ' + String(account.AdminID || account.MadrasaID || 'TENANT'));
  try {
    const sheets = ss.getSheets();
    if (sheets.length) sheets[0].setName(SHEETS.ADMINS);
    Object.keys(SHEETS).forEach(function(key) {
      ensureSheet_(ss, SHEETS[key], HEADERS[SHEETS[key]] || ['Value']);
    });
    const config = ss.getSheetByName(SHEETS.CONFIG);
    const values = [
      ['ACCOUNT_TYPE', String(accountType || ''), now_()],
      ['ACCOUNT_ID', String(account.AdminID || account.MadrasaID || ''), now_()],
      ['ACCOUNT_USERNAME', String(account.Username || ''), now_()],
      ['INSTITUTION_BN', label, now_()],
      ['INSTITUTION_AR', String(account.NameAR || ''), now_()],
      ['INSTITUTION_EN', String(account.NameEN || label), now_()],
      ['ADDRESS', String(account.Address || ''), now_()],
      ['HOTLINE1', String(account.Mobile || ''), now_()],
      ['EMAIL1', String(account.Email || ''), now_()],
      ['LOGO_DATA', String(account.Photo || ''), now_()]
    ];
    if (config.getLastRow() <= 1) config.getRange(2, 1, values.length, 3).setValues(values);
    return {id:ss.getId(), url:ss.getUrl()};
  } catch (err) {
    try { DriveApp.getFileById(ss.getId()).setTrashed(true); } catch (cleanupError) {}
    throw err;
  }
}

/* ===== VERIFIED TENANT DATABASE RESOLUTION — 2026-11-29 =====
 * Master registry is always read from the bound master workbook.
 * A tenant workbook is selected only from the authenticated account row;
 * browser-supplied spreadsheet IDs are never accepted.
 */
function masterSpreadsheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('MASTER_DATABASE_UNAVAILABLE');
  return ss;
}
function isRootSession_(session, account) {
  const role = String(account && account.Role || '').toUpperCase().replace(/\s+/g,'_');
  return String(session && session.accountType || 'admin') !== 'madrasa' &&
    (role === 'SUPER_ADMIN' || role === 'SUPERADMIN' ||
     String(session && session.username || '').toLowerCase() === 'superadmin');
}
function tenantSpreadsheetForToken_(token) {
  const session = auth_(token);
  const type = String(session.accountType || 'admin');
  const username = String(session.username || '').trim();
  const registrySheet = type === 'madrasa' ? SHEETS.MADRASAS : SHEETS.ADMINS;
  const account = findBy_(registrySheet, 'Username', username);
  if (!account) throw new Error('TENANT_ACCOUNT_NOT_FOUND');
  if (isRootSession_(session, account)) return masterSpreadsheet_();
  const databaseId = String(account.TenantSpreadsheetId || '').trim();
  const databaseStatus = String(account.TenantDatabaseStatus || '').trim().toUpperCase();
  if (!databaseId || databaseStatus !== 'ACTIVE') {
    throw new Error('TENANT_DATABASE_NOT_READY');
  }
  // The ID comes only from the authenticated account's master-registry row.
  return SpreadsheetApp.openById(databaseId);
}
function accountSpreadsheetForToken_(token) {
  const session = auth_(token);
  const type = String(session.accountType || 'admin');
  const username = String(session.username || '').trim();
  const registrySheet = type === 'madrasa' ? SHEETS.MADRASAS : SHEETS.ADMINS;
  const account = findBy_(registrySheet, 'Username', username);
  if (!account) throw new Error('TENANT_ACCOUNT_NOT_FOUND');
  return isRootSession_(session, account) ? masterSpreadsheet_() : tenantSpreadsheetForToken_(token);
}
function findByInSpreadsheet_(ss, sheet, key, value) {
  if (!ss) throw new Error('DATABASE_CONTEXT_REQUIRED');
  const sh = ss.getSheetByName(sheet);
  if (!sh || sh.getLastRow() < 2) return null;
  const values = sh.getDataRange().getValues(), headers = values[0], index = headers.indexOf(key);
  if (index < 0) return null;
  for (let i = 1; i < values.length; i++) {
    if (String(values[i][index]).trim() === String(value).trim()) return objectFrom_(headers, values[i]);
  }
  return null;
}
function appendToSpreadsheet_(ss, sheet, row) {
  if (!ss) throw new Error('DATABASE_CONTEXT_REQUIRED');
  const sh = ss.getSheetByName(sheet);
  if (!sh) throw new Error('SHEET_NOT_FOUND: ' + sheet);
  sh.appendRow(row);
  return sh.getLastRow();
}
function listRowsFromSpreadsheet_(ss, sheet, limit) {
  if (!ss) throw new Error('DATABASE_CONTEXT_REQUIRED');
  const sh = ss.getSheetByName(sheet);
  if (!sh || sh.getLastRow() < 2) return [];
  const values = sh.getDataRange().getValues(), headers = values[0].map(String);
  return values.slice(1).map(row => objectFrom_(headers, row)).slice(0, limit || 1000);
}

function inspectTenantDatabase2026_(token, accountType, username) {
  if (!isSuperAdmin_(token)) return {ok:false,message:'শুধু Super Admin tenant database যাচাই করতে পারবেন।'};
  const type=String(accountType||'').trim().toLowerCase();
  const user=String(username||'').trim();
  if (!user || (type!=='admin' && type!=='madrasa')) return {ok:false,message:'সঠিক account type ও username দিন।'};
  const registryName=type==='madrasa'?SHEETS.MADRASAS:SHEETS.ADMINS;
  const account=findBy_(registryName,'Username',user);
  if(!account)return {ok:false,message:'Master registry-তে account পাওয়া যায়নি।'};
  const databaseId=String(account.TenantSpreadsheetId||'').trim();
  const status=String(account.TenantDatabaseStatus||'NOT_CREATED').trim().toUpperCase();
  if(!databaseId)return {ok:true,ready:false,status:status,username:user,missingDatabase:true,missingSheets:Object.keys(SHEETS).map(function(k){return SHEETS[k];}),message:'এই account-এর জন্য tenant database ID সংরক্ষিত নেই।'};
  let tenant;
  try{tenant=SpreadsheetApp.openById(databaseId);}
  catch(e){return {ok:false,ready:false,status:status,username:user,message:'Tenant database খোলা যায়নি: '+String(e&&e.message||e)};}
  const missingSheets=[], headerIssues=[];
  Object.keys(SHEETS).forEach(function(k){
    const name=SHEETS[k], expected=HEADERS[name]||['Value'], sh=tenant.getSheetByName(name);
    if(!sh){missingSheets.push(name);return;}
    if(sh.getLastRow()<1){headerIssues.push({sheet:name,issue:'HEADER_MISSING'});return;}
    const actual=sh.getRange(1,1,1,Math.max(1,sh.getLastColumn())).getValues()[0].map(function(v){return String(v||'').trim();});
    const missing=expected.filter(function(h){return actual.indexOf(h)<0;});
    if(missing.length)headerIssues.push({sheet:name,missingHeaders:missing});
  });
  const ready=missingSheets.length===0&&headerIssues.length===0;
  return {ok:true,ready:ready,status:status,username:user,spreadsheetId:databaseId,spreadsheetName:tenant.getName(),sheetCount:Object.keys(SHEETS).length,missingSheets:missingSheets,headerIssues:headerIssues,message:ready?'Tenant database-এর সব নির্ধারিত sheet ও header পাওয়া গেছে।':'Tenant database-এ sheet/header ঘাটতি আছে; ACTIVE করার আগে সংশোধন প্রয়োজন।'};
}

function repairTenantDatabaseStructure2026_(token, accountType, username) {
  if (!isSuperAdmin_(token)) return {ok:false,message:'শুধু Super Admin tenant database-এর কাঠামো মেরামত করতে পারবেন।'};
  const type=String(accountType||'').trim().toLowerCase();
  const user=String(username||'').trim();
  if (!user || (type!=='admin' && type!=='madrasa')) return {ok:false,message:'সঠিক account type ও username দিন।'};
  const registryName=type==='madrasa'?SHEETS.MADRASAS:SHEETS.ADMINS;
  const account=findBy_(registryName,'Username',user);
  if(!account)return {ok:false,message:'Master registry-তে account পাওয়া যায়নি।'};
  const databaseId=String(account.TenantSpreadsheetId||'').trim();
  if(!databaseId)return {ok:false,message:'এই account-এর Tenant Spreadsheet ID নেই; কোনো পরিবর্তন করা হয়নি।'};
  let tenant;
  try { tenant=SpreadsheetApp.openById(databaseId); }
  catch(e) { return {ok:false,message:'Tenant database খোলা যায়নি: '+String(e&&e.message||e)}; }
  const repairedSheets=[], repairedHeaders=[];
  try {
    Object.keys(SHEETS).forEach(function(k){
      const name=SHEETS[k], expected=HEADERS[name]||['Value'];
      const existed=!!tenant.getSheetByName(name);
      const sh=ensureSheet_(tenant,name,expected);
      if(!existed)repairedSheets.push(name);
      const actual=sh.getRange(1,1,1,Math.max(1,sh.getLastColumn())).getValues()[0].map(function(v){return String(v||'').trim();});
      const added=expected.filter(function(h){return actual.indexOf(h)<0;});
      if(added.length)repairedHeaders.push({sheet:name,headers:added});
    });
    const verification=inspectTenantDatabase2026_(token,type,user);
    return {ok:true,ready:!!verification.ready,status:String(account.TenantDatabaseStatus||'').toUpperCase(),username:user,repairedSheets:repairedSheets,repairedHeaders:repairedHeaders,verification:verification,message:verification.ready?'Tenant database কাঠামো মেরামত ও পুনরায় যাচাই সম্পন্ন। Account status পরিবর্তন করা হয়নি।':'কিছু ঘাটতি রয়ে গেছে; verification ফলাফল দেখুন। Account status পরিবর্তন করা হয়নি।'};
  } catch(e) {
    return {ok:false,message:'কাঠামো মেরামতের সময় ত্রুটি: '+String(e&&e.message||e),repairedSheets:repairedSheets,repairedHeaders:repairedHeaders};
  }
}

/* ===== END VERIFIED TENANT DATABASE RESOLUTION ===== */

function setupSystem() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(SHEETS).forEach(k => ensureSheet_(ss, SHEETS[k], HEADERS[SHEETS[k]] || ['Value']));
  ensureTenantColumns_();
  ensureAccountAppearanceColumns_();
  seedConfig_(ss);
  const initialAdmin = seedAdmin_(ss);
  seedLocation_(ss);
  return {
    ok:true,
    message:'ইসলামিক কিন্ডার গার্টেনের স্বতন্ত্র সিস্টেম সেটআপ সম্পন্ন।',
    initialAdmin: initialAdmin || 'আগে থেকেই প্রশাসক অ্যাকাউন্ট রয়েছে; নতুন পাসওয়ার্ড তৈরি হয়নি।'
  };
}

function seedConfig_(ss) {
  const sh = ss.getSheetByName(SHEETS.CONFIG);
  const values = [
    ['INSTITUTION_BN',APP.nameBn,now_()],
    ['INSTITUTION_AR',APP.nameAr,now_()],
    ['INSTITUTION_EN',APP.nameEn,now_()],
    ['ADDRESS',APP.address,now_()],
    ['HOTLINE1',APP.hotline1,now_()],
    ['HOTLINE2',APP.hotline2,now_()],
    ['EMAIL1',APP.email1,now_()],
    ['EMAIL2',APP.email2,now_()],
    ['SMS_API_URL','',now_()],
    ['SMS_API_TOKEN','',now_()],
    ['LOGO_DATA','',now_()],
    ['RUNNING_NEWS','ইসলামিক কিন্ডার গার্টেনে আপনাকে স্বাগতম',now_()],
    ['TENANT_MODE','ISOLATED',now_()],
    ['TENANT_ID','IKG-2026',now_()]
  ];
  if (sh.getLastRow() <= 1) sh.getRange(2,1,values.length,3).setValues(values);
}

function seedAdmin_(ss) {
  const sh = ss.getSheetByName(SHEETS.ADMINS);
  if (sh.getLastRow() > 1) return null;

  // A unique first-login password is generated for this tenant database.
  const initialPassword = Utilities.getUuid().replace(/-/g, '').slice(0, 18);
  const username = 'tenantadmin';

  sh.appendRow([
    1, 'IKG-ADMIN-0001', 'প্রতিষ্ঠান প্রশাসক', '', '',
    username, hash_(initialPassword), APP.email1, APP.hotline1,
    APP.hotline1, APP.address, '', '', '', 'IKG-ADMIN-0001',
    'SUPER_ADMIN', 'ACTIVE', now_()
  ]);

  PropertiesService.getScriptProperties()
    .setProperty('INITIAL_TENANT_ADMIN_PASSWORD_ONCE', initialPassword);

  log_('SYSTEM','setup','ADMINS','Initial tenant administrator created');
  return {username: username, password: initialPassword, note:'পাসওয়ার্ডটি নিরাপদ স্থানে সংরক্ষণ করুন।'};
}

/**
 * Run once after setupSystem() to reveal the generated initial password.
 * The password is removed from Script Properties immediately after display.
 */
function showInitialTenantAdminCredentials2026() {
  const props = PropertiesService.getScriptProperties();
  const password = props.getProperty('INITIAL_TENANT_ADMIN_PASSWORD_ONCE');
  if (!password) {
    Logger.log('প্রাথমিক পাসওয়ার্ড পাওয়া যায়নি। setupSystem() নতুন প্রশাসক তৈরি করেছে কি না যাচাই করুন।');
    return {ok:false, message:'একবারের পাসওয়ার্ড আর সংরক্ষিত নেই।'};
  }
  props.deleteProperty('INITIAL_TENANT_ADMIN_PASSWORD_ONCE');
  Logger.log('ইউজারনেম: tenantadmin');
  Logger.log('প্রাথমিক পাসওয়ার্ড: ' + password);
  Logger.log('পাসওয়ার্ডটি সংরক্ষণ করে নিরাপদ স্থানে রাখুন।');
  return {ok:true, username:'tenantadmin', password:password};
}

function seedPeople_(ss) {
  const f = ss.getSheetByName(SHEETS.FOUNDERS);
  if (f.getLastRow() <= 1) {
    [
      ['F-001','হাফেজ মাওলানা মু. আতিকুক রহমান (ফরিদপুরী)','','','প্রতিষ্ঠাতা'],
      ['F-002','হাফেজ মাওলানা হেদায়েত উল্লাহ (মানিকগঞ্জি)','','','প্রতিষ্ঠাতা'],
      ['F-003','আলেমা মোসা: মুসলিমা আক্তার শাহিনুর','','','প্রতিষ্ঠাতা'],
      ['F-004','আলেমা মোসা: তাসলিমা আক্তার','','','প্রতিষ্ঠাতা']
    ].forEach(x=>f.appendRow([x[0],x[1],x[1],x[1],x[4],'','','','']));
  }
  const a = ss.getSheetByName(SHEETS.ADVISERS);
  if (a.getLastRow() <= 1) {
    [
      'মুজাহিদে মিল্লাত আলহাজ্ব হাফেজ মাওলানা আল্লামা মুফতি ফজলুল হক আমিনি দা:বা:',
      'নিরব বযুর্গ আলহাজ হযরত মাওলানা আব্দুর রব(মদিনা হুজুর)',
      'আলহাজ্ব হযরত মাওলানা আব্দুল গফুর (ফরিদপুরী)',
      'আলহাজ্ব হাফেজ হযরত মাওলানা সানাউল্লাহ সাহেব'
    ].forEach((n,i)=>a.appendRow(['A-00'+(i+1),n,n,n,'উপদেষ্টা','','','','']));
  }
}

/**
 * Ensure the tenant's LOCATION_MASTER sheet exists with the agreed
 * Division > District > Upazila > Union > Ward and Post > Village columns.
 * Existing location rows are preserved; no sample or fabricated locations
 * are inserted.
 */
function installLocationRegistry_(ss) {
  const book = ss || SpreadsheetApp.getActiveSpreadsheet();
  if (!book) throw new Error('Tenant spreadsheet পাওয়া যায়নি।');

  const sheetName = SHEETS.LOCATION_MASTER || 'LOCATION_MASTER';
  const headers = HEADERS[sheetName] || [
    'Division', 'District', 'Upazila', 'Union', 'Ward', 'Post', 'Village'
  ];

  let sh = book.getSheetByName(sheetName);
  if (!sh) sh = book.insertSheet(sheetName);

  const firstRow = sh.getLastColumn()
    ? sh.getRange(1, 1, 1, Math.max(sh.getLastColumn(), headers.length)).getValues()[0]
    : [];
  const hasHeader = firstRow.some(function(value) {
    return String(value || '').trim() !== '';
  });

  if (!hasHeader) {
    sh.getRange(1, 1, 1, headers.length).setValues([headers]);
    sh.setFrozenRows(1);
  }
  return sh;
}

function seedLocation_(ss) {
  installLocationRegistry_(ss);
}

function reserveOtpSend2026_(username){
  const lock=LockService.getScriptLock();
  if(!lock.tryLock(10000))return {ok:false,message:'OTP অনুরোধ যাচাই ব্যস্ত আছে; আবার চেষ্টা করুন।'};
  try{
    const props=PropertiesService.getScriptProperties(),rateKey='OTP_RESEND:'+hash_(String(username||'').trim().toLowerCase()),now=Date.now();
    let history=[];
    try{history=JSON.parse(props.getProperty(rateKey)||'[]');}catch(e){history=[];}
    if(!Array.isArray(history))history=[];
    history=history.map(Number).filter(function(t){return Number.isFinite(t)&&t>now-900000&&t<=now;});
    if(history.length&&now-history[history.length-1]<60000)return {ok:false,message:'নিরাপত্তার জন্য OTP পুনরায় পাঠাতে ১ মিনিট অপেক্ষা করুন।'};
    if(history.length>=5)return {ok:false,message:'১৫ মিনিটে সর্বোচ্চ ৫ বার OTP পাঠানো যাবে। পরে আবার চেষ্টা করুন।'};
    history.push(now);props.setProperty(rateKey,JSON.stringify(history));
    return {ok:true};
  }finally{lock.releaseLock();}
}

function issueLoginOtp2026_(username,email,status,passwordHash){
  const otp=generateOtp_(),otpHash=hash_(otp),expires=new Date(Date.now()+APP.otpMinutes*60000),token=Utilities.getUuid();
  const cache=CacheService.getScriptCache(),otpKey='OTP:'+token,currentKey='OTP_CURRENT:'+hash_(String(username||'').trim().toLowerCase());
  const lock=LockService.getScriptLock();
  if(!lock.tryLock(10000))throw new Error('OTP তৈরি ব্যস্ত আছে; আবার চেষ্টা করুন।');
  try{
    const previous=cache.get(currentKey);
    if(previous){cache.remove('OTP:'+previous);cache.remove('OTP_FAIL:'+hash_(previous));}
    cache.put(otpKey,JSON.stringify({username:username,otpHash:otpHash,passwordHash:String(passwordHash||''),expires:expires.getTime()}),APP.otpMinutes*60);
    cache.put(currentKey,token,APP.otpMinutes*60);
  }finally{lock.releaseLock();}
  try{
    sendOtpEmail_(email||APP.email1,otp,username);
  }catch(e){
    const cleanupLock=LockService.getScriptLock();
    if(cleanupLock.tryLock(10000)){
      try{if(cache.get(currentKey)===token){cache.remove(otpKey);cache.remove(currentKey);}}finally{cleanupLock.releaseLock();}
    }
    throw e;
  }
  try{append_(SHEETS.OTP_LOG,[null,now_(),username,'EMAIL',otpHash,expires,status]);}catch(logError){}
  return {ok:true,requiresOtp:true,token:String(token),message:status==='RESENT'?'নতুন OTP পাঠানো হয়েছে।':'OTP ইমেইলে পাঠানো হয়েছে।',emailMask:maskEmail_(email||APP.email1)};
}

function login(username,password) {
  try {
    const loginSS=masterSpreadsheet_();
    if(!loginSS.getSheetByName(SHEETS.ADMINS)||!loginSS.getSheetByName(SHEETS.OTP_LOG))setupSystem();
    username=String(username||'').trim();
    password=String(password||'');
    if(!username||!password)return {ok:false,message:'ইউজার নেম ও পাসওয়ার্ড দিন।'};
    const row=findAdminLogin_(username);
    if(!row)return {ok:false,message:'ইউজার নেম পাওয়া যায়নি অথবা Username একাধিকবার আছে।'};
    const role=String(row.role||'').toUpperCase().replace(/ /g,'_');
    const status=String(row.status||'').trim().toUpperCase();
    if(status!=='ACTIVE')return {ok:false,message:'এই অ্যাকাউন্টটি সক্রিয় নয়। Super Admin-এর অনুমোদন প্রয়োজন।'};
    if(row.passwordHash!==hash_(password))return {ok:false,message:'পাসওয়ার্ড সঠিক নয়।'};
    const isSuperAdmin=role==='SUPER_ADMIN'||role==='SUPERADMIN';
    if(isSuperAdmin){
      const rate=reserveOtpSend2026_(username);
      if(!rate.ok)return {ok:false,message:rate.message};
      return issueLoginOtp2026_(username,row.email||APP.email1,'SENT',row.passwordHash);
    }
    return createDirectSession_(username,'admin',row.passwordHash);
  } catch(e) {
    return {ok:false,message:'সার্ভার ত্রুটি: '+e.message};
  }
}
function verifyLoginOtp(token,username,code) {
  token=String(token||'').trim();username=String(username||'').trim();
  if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(token)||!username||username.length>150)return {ok:false,message:'OTP অনুরোধটি সঠিক নয়। নতুন করে লগইন করুন।'};
  const lock=LockService.getScriptLock();
  if(!lock.tryLock(10000))return {ok:false,message:'লগইন যাচাই ব্যস্ত আছে। আবার চেষ্টা করুন।'};
  try {
    const cache=CacheService.getScriptCache(),otpToken=token,otpKey='OTP:'+otpToken,failKey='OTP_FAIL:'+hash_(otpToken),currentKey='OTP_CURRENT:'+hash_(username.toLowerCase()),raw=cache.get(otpKey);
    if(!raw||cache.get(currentKey)!==otpToken)return {ok:false,message:'এই OTP বাতিল হয়েছে বা সময় শেষ। সর্বশেষ OTP ব্যবহার করুন।'};
    let d,user=String(username||'').trim();
    try{d=JSON.parse(raw);}catch(parseError){
      cache.remove(otpKey);cache.remove(failKey);
      if(cache.get(currentKey)===otpToken)cache.remove(currentKey);
      return {ok:false,message:'OTP তথ্য নষ্ট হয়েছে। নতুন করে লগইন করুন।'};
    }
    if(!d||typeof d!=='object'||String(d.username||'').trim().toLowerCase()!==user.toLowerCase())return {ok:false,message:'OTP অবৈধ।'};
    const expiresAt=Number(d.expires||0);
    if(!Number.isFinite(expiresAt)||expiresAt<=Date.now()){
      cache.remove(otpKey);cache.remove(failKey);
      if(cache.get(currentKey)===otpToken)cache.remove(currentKey);
      return {ok:false,message:'OTP-এর মেয়াদ শেষ। নতুন করে লগইন করুন।'};
    }
    if(!/^[a-f0-9]{64}$/i.test(String(d.otpHash||''))||!d.passwordHash){
      cache.remove(otpKey);cache.remove(failKey);
      if(cache.get(currentKey)===otpToken)cache.remove(currentKey);
      return {ok:false,message:'OTP যাচাইয়ের তথ্য অসম্পূর্ণ। নতুন করে লগইন করুন।'};
    }
    const normalizedCode=normalizeOtpDigits2026_(code);
    if(!/^[0-9]{6}$/.test(normalizedCode))return {ok:false,message:'৬ সংখ্যার সঠিক OTP লিখুন।'};
    const submitted=hash_(normalizedCode);
    if(submitted!==d.otpHash){
      const attempts=Number(cache.get(failKey)||0)+1;
      if(attempts>=5){
        cache.remove(otpKey);cache.remove(failKey);
        if(cache.get(currentKey)===otpToken)cache.remove(currentKey);
        return {ok:false,message:'৫ বার ভুল OTP দেওয়ায় এই OTP বাতিল হয়েছে। নতুন করে লগইন করুন।'};
      }
      cache.put(failKey,String(attempts),Math.max(1,Math.ceil((Number(d.expires)-Date.now())/1000)));
      return {ok:false,message:'OTP সঠিক নয়। আরও '+(5-attempts)+' বার চেষ্টা করা যাবে।'};
    }
    const account=findAdminLogin_(user);
    if(!account||String(account.status||'').trim().toUpperCase()!=='ACTIVE'||!d.passwordHash||String(account.passwordHash||'')!==String(d.passwordHash)){
      cache.remove(otpKey);cache.remove(failKey);
      if(cache.get(currentKey)===otpToken)cache.remove(currentKey);
      return {ok:false,message:'অ্যাকাউন্টের পাসওয়ার্ড পরিবর্তিত হয়েছে বা অ্যাকাউন্ট নিষ্ক্রিয়। নতুন করে লগইন করুন।'};
    }
    const session=Utilities.getUuid();
    registerActiveSession_(session,user,'admin');
    cache.remove(otpKey);cache.remove(failKey);cache.remove(currentKey);
    log_(user,'login','SESSION','Login successful');
    return {ok:true,token:session,user:getAdminSafe_(user)};
  } catch(e) {
    return {ok:false,message:e.message};
  } finally {
    lock.releaseLock();
  }
}

function requestOtp(username,password) {
  username=String(username||'').trim();password=String(password||'');
  if(!username||!password)return {ok:false,message:'Username ও Password দিন।'};
  const account=findAdminLogin_(username);
  if(!account||String(account.status||'').trim().toUpperCase()!=='ACTIVE'||String(account.passwordHash||'')!==hash_(password)){
    return {ok:false,message:'Login তথ্য সঠিক নয় অথবা Account সক্রিয় নয়।'};
  }
  const rate=reserveOtpSend2026_(username);
  if(!rate.ok)return {ok:false,message:rate.message};
  try{return issueLoginOtp2026_(username,account.email||APP.email1,'RESENT',account.passwordHash);}
  catch(e){return {ok:false,message:'OTP পাঠানো যায়নি; কিছুক্ষণ পর আবার চেষ্টা করুন।'};}
}


function registerNewAdmin(data){
  setupSystem();
  ensureAccountReviewColumns_();
  ensureAccountAppearanceColumns_();
  data=data||{};
  const name=String(data.name||'').trim(), mobile=String(data.mobile||'').trim(), username=String(data.username||'').trim(), password=String(data.password||''), address=String(data.address||'').trim(), photo=String(data.photo||'');
  if(!name||!mobile||!username||!password||!address||!photo) return {ok:false,message:'নাম, ঠিকানা, ফটো, মোবাইল, Username ও Password বাধ্যতামূলক।'};
  if(hasMasterUsername2026_(username)) return {ok:false,message:'এই Username আগে থেকেই ব্যবহার হচ্ছে।'};
  const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.ADMINS), n=nextSerial_(sh), id='M-1/'+String(n).padStart(4,'0');
  const headers=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(function(x){return String(x||'').trim();});
  const rowData={Serial:n,AdminID:id,NameBN:name,NameAR:String(data.nameAR||''),NameEN:String(data.nameEN||''),Username:username,PasswordHash:hash_(password),Email:String(data.email||''),Mobile:mobile,Address:address,Photo:storeAccountImage_(photo,username,'logo'),HeaderPhoto:storeAccountImage_(data.headerPhoto,username,'header'),Wallpaper:storeAccountImage_(data.wallpaper,username,'wallpaper'),HeaderTextColor:String(data.headerTextColor||'#ffffff'),Role:'ADMIN',Status:'PENDING',CreatedAt:now_(),Password:'',Permissions:'',ApprovedBy:'',ApprovedAt:''};
  const tenant=provisionNewAccountTenant2026_('admin',rowData);
  if(!tenant.ok)return {ok:false,message:'অ্যাকাউন্টের আলাদা ডেটাবেস তৈরি করা যায়নি: '+tenant.message};
  rowData.TenantSpreadsheetId=tenant.id; rowData.TenantDatabaseStatus=tenant.status;
  sh.getRange(sh.getLastRow()+1,1,1,headers.length).setValues([headers.map(function(k){return rowData[k]!==undefined?rowData[k]:'';})]);
  log_('PUBLIC','register','ADMIN',id);
  return {ok:true,adminId:id,message:'নতুন অ্যাডমিন নিবন্ধন হয়েছে। Username + Password দিয়ে এখনই লগইন করতে পারবেন; মডিউল ব্যবহারে Super Admin-এর অনুমতি প্রয়োজন।'};
}

function getNextMadrasaRegistrationId(){
  setupSystem();
  const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.MADRASAS);
  const n=nextSerial_(sh);
  return {ok:true,id:'MR-'+String(n).padStart(4,'0')};
}

function lookupMadrasaRegistrationByOldId(value){
  setupSystem();
  const key=String(value||'').trim().toLowerCase();
  if(!key)return {ok:false,message:'পুরাতন ইলহাক/আইডি লিখুন।'};
  const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.MADRASAS);
  if(!sh||sh.getLastRow()<2)return {ok:false,message:'মাদ্রাসার কোনো পুরাতন তথ্য পাওয়া যায়নি।'};
  const headers=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(function(v){return String(v||'').trim();});
  const values=sh.getRange(2,1,sh.getLastRow()-1,sh.getLastColumn()).getValues();
  const keys=['MadrasaID','BoardRegistration','OldID','IlhaqID','RegistrationID','ID'];
  const indexes=keys.map(function(k){return headers.indexOf(k);}).filter(function(i){return i>=0;});
  for(var i=0;i<values.length;i++){
    var row=values[i],matched=indexes.some(function(ix){return String(row[ix]||'').trim().toLowerCase()===key;});
    if(!matched)continue;
    var d={};
    ['MadrasaID','BoardRegistration','GenderType','Name','NameAR','NameEN','FoundedYear','Founder','Muhtamim','Address','Mobile','StaffCount','StudentCount'].forEach(function(k){var ix=headers.indexOf(k);if(ix>=0)d[k]=row[ix];});
    return {ok:true,madrasa:d};
  }
  return {ok:false,message:'এই ইলহাক/আইডির সঙ্গে মিলে এমন মাদ্রাসা পাওয়া যায়নি।'};
}

function registerMadrasa(data){
  setupSystem();
  data=data||{};
  // Normalize incoming values defensively; public login-page registration and
  // dashboard registration must be treated identically for every account.
  const pick=function(){for(let i=0;i<arguments.length;i++){const v=data[arguments[i]];if(v!==undefined&&v!==null&&String(v).trim()!=='')return v;}return '';};
  const name=String(pick('name','Name','NameBN')).trim(), year=String(pick('foundedYear','FoundedYear','year')).trim(), username=String(pick('username','Username')).trim(), password=String(data.password!==undefined?data.password:(data.Password||'')), address=String(pick('address','Address')).trim(), email=String(pick('email','Email')).trim(), mobile=String(pick('mobile','Mobile')).trim(), photo=String(pick('photo','Photo'));
  const missing=[];
  if(!username)missing.push('Username');
  if(!password)missing.push('Password');
  if(!email)missing.push('Email');
  if(!mobile)missing.push('মোবাইল নম্বর');
  if(!name)missing.push('বাংলা মাদ্রাসার নাম');
  if(!year)missing.push('প্রতিষ্ঠা সন');
  if(!address)missing.push('ঠিকানা');
  if(missing.length)return {ok:false,message:'নিচের বাধ্যতামূলক ঘরগুলো পূরণ করুন: '+missing.join(', ')};
  if(hasMasterUsername2026_(username)) return {ok:false,message:'এই Username আগে থেকেই ব্যবহার হচ্ছে।'};
  const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.MADRASAS), n=nextSerial_(sh), id='MR-'+String(n).padStart(4,'0');
  let hdr=sh.getRange(1,1,1,Math.max(sh.getLastColumn(),1)).getValues()[0];
  ['BoardRegistration','GenderType','Founder','Muhtamim','NameAR','NameEN','HeaderPhoto','Wallpaper','HeaderTextColor','HeaderBackgroundColor'].forEach(function(k){if(hdr.indexOf(k)<0){sh.getRange(1,sh.getLastColumn()+1).setValue(k);hdr.push(k);}});
  hdr=sh.getRange(1,1,1,Math.max(sh.getLastColumn(),1)).getValues()[0];
  if(hdr.indexOf('Email')<0) sh.getRange(1,hdr.length+1).setValue('Email');
  const hdr2=sh.getRange(1,1,1,Math.max(sh.getLastColumn(),1)).getValues()[0];
  if(hdr2.indexOf('Photo')<0) sh.getRange(1,hdr2.length+1).setValue('Photo');
  const deps=Array.isArray(data.departments)?data.departments.filter(Boolean).join(', '):String(data.departments||'');
  /* Add review columns only after the legacy Email/Photo columns exist; write by header name to avoid column shifts. */
  ensureAccountReviewColumns_();
  ensureAccountAppearanceColumns_();
  const rowData={Serial:n,MadrasaID:id,GenderType:String(data.genderType||''),BoardRegistration:String(data.boardRegistration||''),Name:name,NameAR:String(data.nameAR||''),NameEN:String(data.nameEN||''),FoundedYear:year,Founder:String(data.founder||''),Muhtamim:String(data.muhtamim||''),Address:address,Mobile:mobile,StaffCount:Number(data.staffCount||0),StudentCount:Number(data.studentCount||0),Level:'',Status:'PENDING',CreatedAt:now_(),Username:username,Password:'',PasswordHash:hash_(password),ActiveDepartments:deps,OtherDepartment:String(data.otherDepartment||''),Ownership:String(data.ownership||''),ApprovedBy:'',ApprovedAt:'',Permissions:'',Email:email,Photo:storeAccountImage_(photo,username,'logo'),HeaderPhoto:storeAccountImage_(data.headerPhoto,username,'header'),Wallpaper:storeAccountImage_(data.wallpaper,username,'wallpaper'),HeaderTextColor:String(data.headerTextColor||'#ffffff'),HeaderBackgroundColor:String(data.headerBackgroundColor||'#1e3a8a'),ReviewStatus:'',ReviewedBy:'',ReviewedAt:'',ReviewNote:''};
  const tenant=provisionNewAccountTenant2026_('madrasa',rowData);
  if(!tenant.ok)return {ok:false,message:'মাদ্রাসার আলাদা ডেটাবেস তৈরি করা যায়নি: '+tenant.message};
  rowData.TenantSpreadsheetId=tenant.id; rowData.TenantDatabaseStatus=tenant.status;
  const finalHeaders=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(function(x){return String(x||'').trim()});
  const row=finalHeaders.map(function(k){return rowData[k]!==undefined?rowData[k]:''});
  sh.getRange(sh.getLastRow()+1,1,1,row.length).setValues([row]);
  log_('PUBLIC','register','MADRASA',id);
  return {ok:true,madrasaId:id,message:'নতুন মাদ্রাসা নিবন্ধন হয়েছে। Username + Password দিয়ে এখনই লগইন করতে পারবেন; মডিউল ব্যবহারে Super Admin-এর অনুমতি প্রয়োজন।'};
}

function loginNewAdmin(username,password){
  setupSystem(); username=String(username||'').trim(); password=String(password||'');
  const row=findBy_(SHEETS.ADMINS,'Username',username);
  if(!row) return {ok:false,message:'এই Admin Username পাওয়া যায়নি।'};

  if(String(row.PasswordHash||'')!==hash_(password)) return {ok:false,message:'Password সঠিক নয়।'};
  return createDirectSession_(username,'admin',row.PasswordHash);
}

function loginMadrasa(username,password){
  username=String(username||'').trim();password=String(password||'');
  if(!username||!password)return {ok:false,message:'Username ও Password দিন।'};
  const ss=masterSpreadsheet_(),sh=ss.getSheetByName(SHEETS.MADRASAS);
  if(!sh||sh.getLastRow()<2)return {ok:false,message:'এই Madrasa Username পাওয়া যায়নি।'};
  const values=sh.getDataRange().getValues(),headers=values[0].map(function(x){return String(x||'').trim();}),ui=headers.indexOf('Username');
  if(ui<0)return {ok:false,message:'Madrasa Account যাচাই করা যাচ্ছে না।'};
  const matches=values.slice(1).filter(function(row){return String(row[ui]||'').trim().toLowerCase()===username.toLowerCase();});
  if(matches.length!==1)return {ok:false,message:'একক Madrasa Account পাওয়া যায়নি।'};
  const account=objectFrom_(headers,matches[0]);
  if(String(account.Status||'').trim().toUpperCase()!=='ACTIVE')return {ok:false,message:'এই Madrasa Account এখনো সক্রিয়/অনুমোদিত নয়।'};
  if(String(account.PasswordHash||'')!==hash_(password))return {ok:false,message:'Password সঠিক নয়।'};
  return createDirectSession_(username,'madrasa',account.PasswordHash);
}

function createDirectSession_(username,type,expectedPasswordHash){
  type=String(type||'admin').trim().toLowerCase();
  username=String(username||'').trim();
  if(!['admin','madrasa'].includes(type)||!username)return {ok:false,message:'Account type বা Username সঠিক নয়।'};
  const lock=LockService.getScriptLock();
  if(!lock.tryLock(10000))return {ok:false,message:'Login Session তৈরি ব্যস্ত আছে; আবার চেষ্টা করুন।'};
  try{
    const ss=masterSpreadsheet_(),sheet=type==='admin'?SHEETS.ADMINS:SHEETS.MADRASAS,sh=ss.getSheetByName(sheet);
    if(!sh||sh.getLastRow()<2)return {ok:false,message:'Account পাওয়া যায়নি।'};
    const values=sh.getDataRange().getValues(),headers=values[0].map(function(x){return String(x||'').trim();}),ui=headers.indexOf('Username'),si=headers.indexOf('Status');
    if(ui<0||si<0)return {ok:false,message:'Account যাচাই করা যাচ্ছে না।'};
    const matches=values.slice(1).filter(function(row){return String(row[ui]||'').trim().toLowerCase()===username.toLowerCase();});
    if(matches.length!==1)return {ok:false,message:'একক Account পাওয়া যায়নি।'};
    const account=objectFrom_(headers,matches[0]);
    if(String(account.Status||'').trim().toUpperCase()!=='ACTIVE')return {ok:false,message:'এই account এখনো সক্রিয়/অনুমোদিত নয়।'};
    if(!expectedPasswordHash||String(account.PasswordHash||'')!==String(expectedPasswordHash))return {ok:false,message:'Password পরিবর্তিত হয়েছে; নতুন Password দিয়ে আবার লগইন করুন।'};
    const role=String(account.Role||'').toUpperCase().replace(/ /g,'_');
    if(type==='madrasa'&&(role==='SUPER_ADMIN'||role==='SUPERADMIN'))return {ok:false,message:'Madrasa account-এর Super Admin Role গ্রহণযোগ্য নয়।'};
    const canonicalUsername=String(account.Username||'').trim(),session=Utilities.getUuid();
    registerActiveSession_(session,canonicalUsername,type);
    log_(canonicalUsername,'login','SESSION',type+' login successful');
    const user=type==='admin'?getAdminSafe_(canonicalUsername):stripAccountSecrets2026_(account);
    user.accountType=type;
    return {ok:true,token:session,user:user,message:'লগইন সফল হয়েছে।'};
  }catch(e){return {ok:false,message:String(e&&e.message||e)};}
  finally{lock.releaseLock();}
}

function getModulesForSession_(token){
  const s = auth_(token);
  // Role check is intentionally first so Super Admin always receives the
  // complete feature list even if the ADMIN row has incomplete Permissions.
  if(s.accountType !== 'madrasa'){
    const a = findBy_(SHEETS.ADMINS,'Username',s.username)||{};
    const role = String(a.Role||'').toUpperCase().replace(/\s+/g,'_');
    if(role==='SUPER_ADMIN' || role==='SUPERADMIN') return getModules_();
  }
  const all = getModules_();
  if(s.accountType==='madrasa'){
    const m=findBy_(SHEETS.MADRASAS,'Username',s.username)||{};
    if(['SUSPENDED','DISABLED','BLOCKED','REJECTED'].includes(String(m.Status||'PENDING').toUpperCase())) return [];
    const allowed=String(m.Permissions||'').split(',').map(x=>x.trim()).filter(Boolean);
    return all.filter(x=>allowed.includes(x[0]));
  }
  const a=findBy_(SHEETS.ADMINS,'Username',s.username)||{};
  if(['SUSPENDED','DISABLED','BLOCKED','REJECTED'].includes(String(a.Status||'PENDING').toUpperCase())) return [];
  const allowed=String(a.Permissions||'').split(',').map(x=>x.trim()).filter(Boolean);
  return all.filter(x=>allowed.includes(x[0]));
}
function listTenantAwareRows2026_(token,sheet,limit) {
  const session=auth_(token);
  const type=String(session.accountType||'admin');
  const username=String(session.username||'').trim();
  const registrySheet=type==='madrasa'?SHEETS.MADRASAS:SHEETS.ADMINS;
  const account=findBy_(registrySheet,'Username',username);
  if(!account) throw new Error('TENANT_ACCOUNT_NOT_FOUND');
  if(isRootSession_(session,account)) return listRows_(sheet,token,limit);
  const status=String(account.TenantDatabaseStatus||'').trim().toUpperCase();
  if(status!=='ACTIVE') return listRows_(sheet,token,limit);
  const ss=tenantSpreadsheetForToken_(token);
  ensureSheet_(ss,sheet,HEADERS[sheet]);
  if(sheet===SHEETS.STUDENTS) ensureStudentWorkflowColumns_(ss);
  return listRowsFromSpreadsheet_(ss,sheet,limit);
}
function getModuleList(token,key){
  auth_(token); requireFeature_(token,'allLists');
  const map={
    students:[SHEETS.STUDENTS,'student'],
    mobileNumbers:[SHEETS.STUDENTS,'student'],
    teachers:[SHEETS.TEACHERS,'teacher'],
    donors:[SHEETS.DONORS,'donor'],
    executives:[SHEETS.EXECUTIVES,'institution'],
    exams:[SHEETS.EXAM_REG,'exam'],
    admins:[SHEETS.ADMINS,'admin'],
    madrasas:[SHEETS.MADRASAS,'madrasa'],
    femaleMadrasas:[SHEETS.MADRASAS,'femaleMadrasa'],
    maleMadrasas:[SHEETS.MADRASAS,'maleMadrasa'],
    admissions:[SHEETS.ADMISSIONS,'admission'],
    results:[SHEETS.RESULTS,'marks'],
    sms:[SHEETS.SMS_QUEUE,'sms']
  };
  const item=map[String(key||'')];
  if(!item) return {ok:false,message:'তালিকা ফিচার পাওয়া যায়নি।'};
  requireFeature_(token,item[1]);
  return {ok:true,key:String(key),rows:(['students','mobileNumbers'].includes(String(key))?listTenantAwareRows2026_(token,item[0],5000):listRows_(item[0],token,5000))};
}

function isSuperAdmin_(token){
  const session=auth_(token);
  if(String(session.accountType||'admin').trim().toLowerCase()==='madrasa')return false;
  const username=String(session.username||'').trim().toLowerCase();
  if(!username)return false;
  const master=masterSpreadsheet_(),sh=master.getSheetByName(SHEETS.ADMINS);
  if(!sh)return false;
  const rows=sh.getDataRange().getValues();
  if(!rows.length)return false;
  const headers=rows[0].map(function(x){return String(x||'').trim();});
  const userCol=headers.indexOf('Username'),roleCol=headers.indexOf('Role');
  if(userCol<0||roleCol<0)return false;
  const matches=rows.slice(1).filter(function(row){return String(row[userCol]||'').trim().toLowerCase()===username;});
  if(matches.length!==1)return false;
  const role=String(matches[0][roleCol]||'').trim().toUpperCase().replace(/\s+/g,'_');
  return role==='SUPER_ADMIN'||role==='SUPERADMIN';
}
function ensureTeacherApprovalColumns_(spreadsheet){
  const ss=spreadsheet||SpreadsheetApp.getActiveSpreadsheet();
  const sh=ss.getSheetByName(SHEETS.TEACHERS)||ensureSheet_(ss,SHEETS.TEACHERS,HEADERS.TEACHERS);
  if(!sh)return null;
  const required=['ApplicationType','ApplicationStatus','ReviewedBy','ReviewedAt','RejectionReason'];
  let headers=sh.getRange(1,1,1,Math.max(1,sh.getLastColumn())).getValues()[0].map(function(x){return String(x||'').trim();});
  required.forEach(function(key){if(headers.indexOf(key)<0){const col=sh.getLastColumn()+1;sh.getRange(1,col).setValue(key);headers.push(key);}});
  return sh;
}
function getPendingTeacherApplications(token){
  if(!isSuperAdmin_(token))return {ok:false,message:'শুধু Super Admin শিক্ষক/শিক্ষিকা ও স্টাফ আবেদন অনুমোদন করতে পারবেন।'};
  const master=masterSpreadsheet_(),sources=[{ss:master,key:'MASTER'}];
  [SHEETS.ADMINS,SHEETS.MADRASAS].forEach(function(name){
    const registry=master.getSheetByName(name);
    if(!registry||registry.getLastRow()<2)return;
    const values=registry.getDataRange().getValues(),headers=values[0].map(function(x){return String(x||'').trim();});
    const dbCol=headers.indexOf('TenantSpreadsheetId'),statusCol=headers.indexOf('TenantDatabaseStatus');
    for(let i=1;i<values.length;i++){
      const dbId=dbCol>=0?String(values[i][dbCol]||'').trim():'';
      const dbStatus=statusCol>=0?String(values[i][statusCol]||'').trim().toUpperCase():'';
      if(dbId&&dbStatus==='ACTIVE')sources.push({ss:SpreadsheetApp.openById(dbId),key:dbId});
    }
  });
  const rows=[];
  sources.forEach(function(source){
    const sh=ensureTeacherApprovalColumns_(source.ss);
    if(!sh||sh.getLastRow()<2)return;
    const values=sh.getDataRange().getValues(),headers=values[0].map(function(x){return String(x||'').trim();});
    for(let i=1;i<values.length;i++){
      const row={};headers.forEach(function(k,j){row[k]=values[i][j] instanceof Date?Utilities.formatDate(values[i][j],APP.timezone,'yyyy-MM-dd HH:mm:ss'):values[i][j];});
      let doc={};try{doc=typeof row.Documents==='string'?JSON.parse(row.Documents||'{}'):(row.Documents||{});}catch(e){doc={};}
      const type=String(row.ApplicationType||doc.ApplicationType||doc.applicationType||'').toUpperCase();
      const status=String(row.ApplicationStatus||doc.ApplicationStatus||doc.applicationStatus||'').toUpperCase();
      if(/(TEACHER|STAFF|RECRUIT)/.test(type)&&status==='PENDING'){
        row.Serial=source.key+'::'+String(row.Serial||i+1);
        row.ApplicationType=type;row.ApplicationStatus=status;rows.push(row);
      }
    }
  });
  rows.reverse();return {ok:true,rows:rows,count:rows.length};
}
function setTeacherApplicationStatus(token,serial,status,reason){
  if(!isSuperAdmin_(token))return {ok:false,message:'শুধু Super Admin শিক্ষক/শিক্ষিকা ও স্টাফ আবেদন অনুমোদন করতে পারবেন।'};
  const finalStatus=String(status||'').trim().toUpperCase();
  if(['ACTIVE','APPROVED','REJECTED'].indexOf(finalStatus)<0)return {ok:false,message:'অনুমোদনের অবস্থা সঠিক নয়।'};
  const key=String(serial||'').trim(),split=key.indexOf('::');
  if(split<1)return {ok:false,message:'আবেদনের Database পরিচয় পাওয়া যায়নি; তালিকা নতুন করে খুলুন।'};
  const sourceKey=key.slice(0,split),sourceSerial=key.slice(split+2);
  const lock=LockService.getScriptLock();
  if(!lock.tryLock(10000))return {ok:false,message:'অন্য একটি অনুমোদন প্রক্রিয়া চলছে; কিছুক্ষণ পর আবার চেষ্টা করুন।'};
  try {
    let ss;
    if(sourceKey==='MASTER')ss=masterSpreadsheet_();
    else {
      const master=masterSpreadsheet_(),matches=[];
      [SHEETS.ADMINS,SHEETS.MADRASAS].forEach(function(name){
        const registry=master.getSheetByName(name);
        if(!registry||registry.getLastRow()<2)return;
        const values=registry.getDataRange().getValues(),headers=values[0].map(function(x){return String(x||'').trim();});
        const dbCol=headers.indexOf('TenantSpreadsheetId'),statusCol=headers.indexOf('TenantDatabaseStatus');
        if(dbCol<0||statusCol<0)return;
        for(let i=1;i<values.length;i++)if(String(values[i][dbCol]||'').trim()===sourceKey){
          matches.push(String(values[i][statusCol]||'').trim().toUpperCase());
        }
      });
      if(matches.length!==1||matches[0]!=='ACTIVE')return {ok:false,message:'এই Tenant Database বর্তমানে ACTIVE নয় বা Registry-তে পরিচয়টি অনন্য নয়; আবেদন অনুমোদন করা যাবে না।'};
      ss=SpreadsheetApp.openById(sourceKey);
    }
    const sh=ensureTeacherApprovalColumns_(ss);
    if(!sh||sh.getLastRow()<2)return {ok:false,message:'TEACHERS শিটে কোনো আবেদন পাওয়া যায়নি।'};
    const values=sh.getDataRange().getValues(),headers=values[0].map(function(x){return String(x||'').trim();}),serialCol=headers.indexOf('Serial'),typeCol=headers.indexOf('ApplicationType');
    let rowNo=-1;for(let i=1;i<values.length;i++){if(String(values[i][serialCol>=0?serialCol:0]).trim()===sourceSerial){rowNo=i+1;break;}}
    if(rowNo<2)return {ok:false,message:'আবেদনটি TEACHERS শিটে পাওয়া যায়নি।'};
    const current=sh.getRange(rowNo,1,1,headers.length).getValues()[0],docCol=headers.indexOf('Documents');let doc={};
    if(docCol>=0){try{doc=typeof current[docCol]==='string'?JSON.parse(current[docCol]||'{}'):(current[docCol]||{});}catch(e){doc={};}}
    const type=String((typeCol>=0?current[typeCol]:'')||doc.ApplicationType||doc.applicationType||doc.Type||'').trim().toUpperCase();
    if(!/(TEACHER|STAFF|RECRUIT)/.test(type))return {ok:false,message:'এটি শিক্ষক/স্টাফ নিয়োগ আবেদন হিসেবে চিহ্নিত নয়।'};
    const statusCol=headers.indexOf('ApplicationStatus'),currentStatus=statusCol>=0?String(current[statusCol]||'').toUpperCase():'';
    if(currentStatus!=='PENDING')return {ok:false,message:'আবেদনটি ইতিমধ্যে পর্যালোচনা করা হয়েছে; তালিকা রিফ্রেশ করুন।'};
    const savedStatus=finalStatus==='APPROVED'?'ACTIVE':finalStatus,actor=sessionUser_(token),reviewedAt=now_();
    const set=function(name,value){const col=headers.indexOf(name);if(col>=0)sh.getRange(rowNo,col+1).setValue(value);};
    set('ApplicationType',type);set('ApplicationStatus',savedStatus);set('ReviewedBy',actor);set('ReviewedAt',reviewedAt);set('RejectionReason',savedStatus==='REJECTED'?String(reason||'').trim():'');
    if(docCol>=0){doc.ApplicationType=type;doc.ApplicationStatus=savedStatus;doc.ReviewedBy=actor;doc.ReviewedAt=reviewedAt;if(savedStatus==='REJECTED')doc.RejectionReason=String(reason||'').trim();sh.getRange(rowNo,docCol+1).setValue(JSON.stringify(doc));}
    SpreadsheetApp.flush();log_(actor,'teacher_application_'+savedStatus.toLowerCase(),'TEACHERS',sourceSerial);
    return {ok:true,serial:key,status:savedStatus,message:savedStatus==='REJECTED'?'আবেদনটি বাতিল করা হয়েছে।':'আবেদনটি অনুমোদিত হয়েছে।'};
  } finally {
    lock.releaseLock();
  }
}
/* ===== END TEACHER / STAFF APPLICATION APPROVAL ===== */

function requireFeature_(token,feature){
  const s=auth_(token); const a=findBy_(SHEETS.ADMINS,'Username',s.username)||{};
  const role=String(a.Role||'').toUpperCase(); if(role==='SUPER_ADMIN'||role==='SUPERADMIN') return true;
  const source=s.accountType==='madrasa'?findBy_(SHEETS.MADRASAS,'Username',s.username):a;
  if(['SUSPENDED','DISABLED','BLOCKED','REJECTED'].includes(String(source.Status||'PENDING').toUpperCase())) throw new Error('এই অ্যাকাউন্টটি স্থগিত/বাতিল করা হয়েছে। Super Admin-এর সঙ্গে যোগাযোগ করুন।');
  const allowed=String(source.Permissions||'').split(',').map(x=>x.trim());
  if(!allowed.includes(feature)) throw new Error('এই মডিউল ব্যবহারের অনুমতি এখনো দেওয়া হয়নি। Super Admin-এর অনুমোদন প্রয়োজন।');
  return true;
}

/* ===== TWO-STAGE ADMIN / MADRASA ACCOUNT REVIEW ===== */
function ensureAccountReviewColumns_(){
  const ss=masterSpreadsheet_();
  [SHEETS.ADMINS,SHEETS.MADRASAS].forEach(function(name){
    const sh=ss.getSheetByName(name);
    if(!sh)return;
    const last=Math.max(sh.getLastColumn(),1);
    let headers=sh.getRange(1,1,1,last).getValues()[0].map(function(x){return String(x||'').trim()});
    ['ReviewStatus','ReviewedBy','ReviewedAt','ReviewNote'].forEach(function(key){
      if(headers.indexOf(key)<0){
        sh.getRange(1,sh.getLastColumn()+1).setValue(key);
        headers.push(key);
      }
    });
  });
}
function accountAssetsFolder_(username){
  const owner=String(username||'').trim().toLowerCase();
  if(!owner)throw new Error('অ্যাকাউন্টের পরিচয় ছাড়া ছবি সংরক্ষণ করা যাবে না।');
  const digest=Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,owner);
  const folderKey=digest.map(function(b){return ('0'+((b+256)%256).toString(16)).slice(-2);}).join('').slice(0,24);
  const props=PropertiesService.getScriptProperties(),key='ACCOUNT_ASSETS_FOLDER_2026_'+folderKey;
  let folder=null,folderId=props.getProperty(key);
  if(folderId){try{folder=DriveApp.getFolderById(folderId);}catch(e){folder=null;}}
  if(!folder){
    const name='Jannatul Baqi Account Assets - '+folderKey;
    const it=DriveApp.getFoldersByName(name);
    folder=it.hasNext()?it.next():DriveApp.createFolder(name);
    props.setProperty(key,folder.getId());
  }
  return folder;
}
function storeAccountImage_(dataUrl,username,kind){
  const raw=String(dataUrl||'').trim();
  if(!raw||raw.indexOf('DRIVE:')===0)return raw;
  const match=raw.match(/^data:([^;,]+);base64,([A-Za-z0-9+/=\r\n]+)$/);
  if(!match)throw new Error('অ্যাকাউন্টের '+kind+' ছবির ফাইল ডাটা সঠিক নয়।');
  const bytes=Utilities.base64Decode(match[2].replace(/\s/g,''));
  if(!bytes.length||bytes.length>20*1024*1024)throw new Error('অ্যাকাউন্টের ছবি 20 MB-এর বেশি হতে পারবে না।');
  const safe=String(username||'account').replace(/[^a-zA-Z0-9_-]/g,'_');
  const ext=(match[1].split('/')[1]||'jpg').replace(/[^a-zA-Z0-9]/g,'').slice(0,8)||'jpg';
  const file=accountAssetsFolder_(username).createFile(Utilities.newBlob(bytes,match[1],safe+'-'+kind+'-'+Date.now()+'.'+ext));
  try{file.setSharing(DriveApp.Access.ANYONE_WITH_LINK,DriveApp.Permission.VIEW);}catch(e){}
  return 'DRIVE:'+file.getId();
}
function accountImageUrl_(value){
  const raw=String(value||'').trim();
  if(raw.indexOf('DRIVE:')!==0)return raw;
  const id=raw.slice(6);
  try{
    const f=DriveApp.getFileById(id);
    try{f.setSharing(DriveApp.Access.ANYONE_WITH_LINK,DriveApp.Permission.VIEW);}catch(e){}
    let rk='';try{rk=String(f.getResourceKey()||'');}catch(e){}
    return mediaDriveUrl_(id,rk);
  }catch(e){return '';}
}
function ensureAccountAppearanceColumns_(){
  const ss=SpreadsheetApp.getActiveSpreadsheet();
  [SHEETS.ADMINS,SHEETS.MADRASAS].forEach(function(name){
    const sh=ss.getSheetByName(name); if(!sh)return;
    let headers=sh.getRange(1,1,1,Math.max(sh.getLastColumn(),1)).getValues()[0].map(function(x){return String(x||'').trim();});
    ['Photo','HeaderPhoto','Wallpaper','HeaderTextColor','HeaderBackgroundColor','NameAR','NameEN','Email'].forEach(function(key){
      if(headers.indexOf(key)<0){sh.getRange(1,sh.getLastColumn()+1).setValue(key);headers.push(key);}
    });
  });
}
function getOwnAccountReviewStatus(token){
  try{
    const session=auth_(token);
    if(!session||!session.username||!['admin','madrasa'].includes(String(session.accountType||'').toLowerCase()))return {ok:false,message:'সঠিক Account Session পাওয়া যায়নি।'};
    const type=String(session.accountType).toLowerCase();
    const sheetName=type==='madrasa'?SHEETS.MADRASAS:SHEETS.ADMINS;
    const key=type==='madrasa'?'MadrasaID':'AdminID';
    ensureAccountReviewColumns_();
    const sh=masterSpreadsheet_().getSheetByName(sheetName);
    if(!sh||sh.getLastRow()<2)return {ok:false,message:'নিজের Account তথ্য পাওয়া যায়নি।'};
    const vals=sh.getDataRange().getValues(),heads=vals[0].map(function(x){return String(x||'').trim();});
    const usernameCol=heads.indexOf('Username'),idCol=heads.indexOf(key);
    if(usernameCol<0||idCol<0)return {ok:false,message:'Account পরিচয় কলাম পাওয়া যায়নি।'};
    const username=String(session.username).trim();
    let row=null,matchCount=0;
    for(let i=1;i<vals.length;i++)if(String(vals[i][usernameCol]||'').trim()===username){row=vals[i];matchCount++;}
    if(matchCount!==1||!row)return {ok:false,message:matchCount>1?'একই Username একাধিক Account-এ আছে; অবস্থা দেখানো বন্ধ রাখা হয়েছে।':'নিজের Account তথ্য পাওয়া যায়নি।'};
    const accountId=String(row[idCol]||'').trim();
    let idCount=0;
    for(let i=1;i<vals.length;i++)if(accountId&&String(vals[i][idCol]||'').trim()===accountId)idCount++;
    if(!accountId||idCount!==1)return {ok:false,message:'Account ID অনুপস্থিত বা একাধিক; নিরাপত্তার জন্য অবস্থা দেখানো বন্ধ রাখা হয়েছে।'};
    const value=function(name){const c=heads.indexOf(name);return c>=0?row[c]:'';};
    return {ok:true,type:type,id:accountId,name:value('Name')||value('NameBN')||'',status:String(value('Status')||'PENDING').toUpperCase(),reviewStatus:String(value('ReviewStatus')||''),reviewNote:String(value('ReviewNote')||''),mobile:value('Mobile')||'',address:value('Address')||'',username:username};
  }catch(e){return {ok:false,message:'নিজের Account অবস্থা পাওয়া যায়নি: '+String(e&&e.message||e)};}
}
function submitOwnAccountForApproval(token,note){
  const lock=LockService.getScriptLock();
  if(!lock.tryLock(10000))return {ok:false,message:'অন্য একটি যাচাই কার্যক্রম চলছে। কিছুক্ষণ পর আবার চেষ্টা করুন।'};
  try{
    const session=auth_(token);
    if(!session||!session.username||!['admin','madrasa'].includes(String(session.accountType||'').toLowerCase()))return {ok:false,message:'সঠিক Account Session পাওয়া যায়নি।'};
    const type=String(session.accountType).toLowerCase();
    const sheetName=type==='madrasa'?SHEETS.MADRASAS:SHEETS.ADMINS;
    const key=type==='madrasa'?'MadrasaID':'AdminID';
    ensureAccountReviewColumns_();
    const sh=masterSpreadsheet_().getSheetByName(sheetName);
    if(!sh||sh.getLastRow()<2)return {ok:false,message:'নিজের Account পাওয়া যায়নি।'};
    const vals=sh.getDataRange().getValues(),heads=vals[0].map(function(x){return String(x||'').trim()});
    const usernameCol=heads.indexOf('Username'),idCol=heads.indexOf(key),statusCol=heads.indexOf('Status'),reviewCol=heads.indexOf('ReviewStatus');
    const by=heads.indexOf('ReviewedBy'),at=heads.indexOf('ReviewedAt'),nc=heads.indexOf('ReviewNote');
    if([usernameCol,idCol,statusCol,reviewCol,by,at,nc].some(function(c){return c<0;}))return {ok:false,message:'Account যাচাইয়ের প্রয়োজনীয় কলাম পাওয়া যায়নি।'};
    const wanted=String(session.username).trim();
    let rowNo=-1,row=null,matches=0;
    for(let i=1;i<vals.length;i++)if(String(vals[i][usernameCol]||'').trim()===wanted){matches++;rowNo=i+1;row=vals[i];}
    if(matches!==1||!row)return {ok:false,message:matches>1?'একই Username একাধিক Account-এ আছে; নিরাপত্তার জন্য আবেদন বন্ধ রাখা হয়েছে।':'নিজের Account পাওয়া যায়নি।'};
    const accountId=String(row[idCol]||'').trim();
    if(!accountId)return {ok:false,message:'নিজের Account ID পাওয়া যায়নি।'};
    let idMatches=0;
    for(let i=1;i<vals.length;i++)if(String(vals[i][idCol]||'').trim()===accountId)idMatches++;
    if(idMatches!==1)return {ok:false,message:'একই Account ID একাধিকবার আছে; নিরাপত্তার জন্য আবেদন বন্ধ রাখা হয়েছে।'};
    const status=String(row[statusCol]||'PENDING').toUpperCase();
    if(status==='ACTIVE')return {ok:false,message:'আপনার Account ইতিমধ্যে চূড়ান্তভাবে অনুমোদিত।'};
    if(!['PENDING','REVIEW_PENDING'].includes(status))return {ok:false,message:'এই Account অবস্থায় আবেদন পাঠানো যাবে না।'};
    if(String(row[reviewCol]||'').toUpperCase()==='SUBMITTED_TO_SUPER_ADMIN')return {ok:false,message:'আপনার আবেদন ইতিমধ্যে Super Admin-এর কাছে পাঠানো হয়েছে।'};
    sh.getRange(rowNo,reviewCol+1).setValue('SUBMITTED_TO_SUPER_ADMIN');
    sh.getRange(rowNo,by+1).setValue(wanted);
    sh.getRange(rowNo,at+1).setValue(now_());
    sh.getRange(rowNo,nc+1).setValue(String(note||'').trim().slice(0,1000));
    SpreadsheetApp.flush();
    log_(wanted,'submit-own-account-for-approval',type,accountId);
    return {ok:true,message:'আপনার তথ্য যাচাই করে চূড়ান্ত অনুমোদনের জন্য Super Admin-এর কাছে পাঠানো হয়েছে। অনুমোদন না হওয়া পর্যন্ত পূর্ণ সিস্টেম ব্যবহার করা যাবে না.'};
  }catch(e){return {ok:false,message:'আবেদন পাঠাতে ত্রুটি: '+String(e&&e.message||e)};}
  finally{lock.releaseLock();}
}
function getAccountReviewQueue(token){
  try{
    const session=auth_(token);
    if(!session||String(session.accountType||'').toLowerCase()!=='admin')return {ok:false,message:'প্রাথমিক যাচাইয়ের জন্য Admin অ্যাকাউন্ট প্রয়োজন।'};
    const ss=masterSpreadsheet_(),adminSheet=ss.getSheetByName(SHEETS.ADMINS);
    if(!adminSheet||adminSheet.getLastRow()<2)return {ok:false,message:'Admin Registry পাওয়া যায়নি।'};
    const av=adminSheet.getDataRange().getValues(),ah=av[0].map(function(x){return String(x||'').trim();});
    const au=ah.indexOf('Username'),ar=ah.indexOf('Role'),as=ah.indexOf('Status'),aid=ah.indexOf('AdminID');
    if([au,ar,as,aid].some(function(c){return c<0;}))return {ok:false,message:'Admin Registry-এর প্রয়োজনীয় কলাম পাওয়া যায়নি।'};
    const username=String(session.username||'').trim();
    let actor=null,actorCount=0;
    for(let i=1;i<av.length;i++)if(String(av[i][au]||'').trim()===username){actor=av[i];actorCount++;}
    if(actorCount!==1||!actor)return {ok:false,message:'Admin পরিচয় অনন্য নয় বা পাওয়া যায়নি।'};
    const role=String(actor[ar]||'').toUpperCase().replace(/\s+/g,'_');
    if(role==='SUPER_ADMIN'||role==='SUPERADMIN')return {ok:false,message:'প্রাথমিক যাচাই অন্য Admin করবেন; চূড়ান্ত অনুমোদন Super Admin দেবেন।'};
    if(String(actor[as]||'PENDING').toUpperCase()!=='ACTIVE')return {ok:false,message:'আপনার Admin অ্যাকাউন্ট এখনো সক্রিয় নয়।'};
    ensureAccountReviewColumns_();
    const rows=[];
    [{name:SHEETS.ADMINS,type:'admin',id:'AdminID'},{name:SHEETS.MADRASAS,type:'madrasa',id:'MadrasaID'}].forEach(function(source){
      const sh=ss.getSheetByName(source.name);
      if(!sh||sh.getLastRow()<2)return;
      const values=sh.getDataRange().getValues(),heads=values[0].map(function(x){return String(x||'').trim();});
      const idCol=heads.indexOf(source.id),statusCol=heads.indexOf('Status'),reviewCol=heads.indexOf('ReviewStatus'),userCol=heads.indexOf('Username');
      if([idCol,statusCol,reviewCol].some(function(c){return c<0;}))return;
      const counts={};
      for(let i=1;i<values.length;i++){const id=String(values[i][idCol]||'').trim();if(id)counts[id]=(counts[id]||0)+1;}
      for(let i=1;i<values.length;i++){
        const row=values[i],id=String(row[idCol]||'').trim(),status=String(row[statusCol]||'PENDING').toUpperCase(),review=String(row[reviewCol]||'').toUpperCase();
        if(!id||counts[id]!==1||!['PENDING','REVIEW_PENDING'].includes(status)||review==='SUBMITTED_TO_SUPER_ADMIN')continue;
        if(source.type==='admin'&&userCol>=0&&String(row[userCol]||'').trim()===username)continue;
        const item={_type:source.type};heads.forEach(function(k,j){item[k]=row[j] instanceof Date?Utilities.formatDate(row[j],APP.timezone,'yyyy-MM-dd HH:mm:ss'):row[j];});
        rows.push(item);
      }
    });
    return {ok:true,rows:rows};
  }catch(e){return {ok:false,message:'প্রাথমিক যাচাইয়ের তালিকা পাওয়া যায়নি: '+String(e&&e.message||e)};}
}
function submitAccountReview(token,type,id,note){
  const lock=LockService.getScriptLock();
  if(!lock.tryLock(10000))return {ok:false,message:'অন্য একটি Account Review কাজ চলছে; কিছুক্ষণ পর আবার চেষ্টা করুন।'};
  try{
    const session=auth_(token);
    if(!session||String(session.accountType||'').toLowerCase()!=='admin')return {ok:false,message:'প্রাথমিক যাচাইয়ের জন্য Admin অ্যাকাউন্ট প্রয়োজন।'};
    const ss=masterSpreadsheet_(),adminSheet=ss.getSheetByName(SHEETS.ADMINS);
    if(!adminSheet||adminSheet.getLastRow()<2)return {ok:false,message:'Admin Registry পাওয়া যায়নি।'};
    const av=adminSheet.getDataRange().getValues(),ah=av[0].map(function(x){return String(x||'').trim();});
    const au=ah.indexOf('Username'),ar=ah.indexOf('Role'),as=ah.indexOf('Status');
    if([au,ar,as].some(function(c){return c<0;}))return {ok:false,message:'Admin Registry-এর প্রয়োজনীয় কলাম পাওয়া যায়নি।'};
    const username=String(session.username||'').trim();
    let actor=null,actorCount=0;
    for(let i=1;i<av.length;i++)if(String(av[i][au]||'').trim()===username){actor=av[i];actorCount++;}
    if(actorCount!==1||!actor)return {ok:false,message:'Admin পরিচয় অনন্য নয় বা পাওয়া যায়নি।'};
    const role=String(actor[ar]||'').toUpperCase().replace(/\s+/g,'_');
    if(role==='SUPER_ADMIN'||role==='SUPERADMIN')return {ok:false,message:'চূড়ান্ত অনুমোদন Super Admin দেবেন; প্রাথমিক যাচাই অন্য Admin করবেন।'};
    if(String(actor[as]||'PENDING').toUpperCase()!=='ACTIVE')return {ok:false,message:'আপনার Admin অ্যাকাউন্ট সক্রিয় নয়।'};
    type=String(type||'').toLowerCase();id=String(id||'').trim();
    if(type!=='admin'&&type!=='madrasa')return {ok:false,message:'Account type সঠিক নয়।'};
    if(!id)return {ok:false,message:'Account ID প্রয়োজন।'};
    ensureAccountReviewColumns_();
    const sheetName=type==='admin'?SHEETS.ADMINS:SHEETS.MADRASAS,idField=type==='admin'?'AdminID':'MadrasaID',sh=ss.getSheetByName(sheetName);
    if(!sh)return {ok:false,message:'Account sheet পাওয়া যায়নি।'};
    const values=sh.getDataRange().getValues();
    if(!values.length)return {ok:false,message:'Account sheet খালি।'};
    const heads=values[0].map(function(x){return String(x||'').trim();}),idCol=heads.indexOf(idField),statusCol=heads.indexOf('Status'),reviewCol=heads.indexOf('ReviewStatus');
    if(idCol<0||statusCol<0||reviewCol<0)return {ok:false,message:'Account ID/Status/ReviewStatus কলাম পাওয়া যায়নি।'};
    const matches=[];
    for(let i=1;i<values.length;i++)if(String(values[i][idCol]||'').trim()===id)matches.push(i);
    if(matches.length!==1)return {ok:false,message:matches.length?'একই Account ID একাধিকবার পাওয়া গেছে; যাচাই জমা বন্ধ করা হয়েছে।':'এই Account পাওয়া যায়নি।'};
    const index=matches[0],row=values[index],rowNo=index+1,userCol=heads.indexOf('Username');
    if(type==='admin'&&userCol>=0&&String(row[userCol]||'').trim().toLowerCase()===username.toLowerCase())return {ok:false,message:'নিজের Admin Account নিজে যাচাই করতে পারবেন না।'};
    if(!['PENDING','REVIEW_PENDING'].includes(String(row[statusCol]||'PENDING').toUpperCase()))return {ok:false,message:'এই Account প্রাথমিক যাচাইয়ের উপযুক্ত Pending অবস্থায় নেই।'};
    if(String(row[reviewCol]||'').toUpperCase()==='SUBMITTED_TO_SUPER_ADMIN')return {ok:false,message:'এই Account ইতিমধ্যে Super Admin-এর কাছে পাঠানো হয়েছে।'};
    const by=heads.indexOf('ReviewedBy'),at=heads.indexOf('ReviewedAt'),nc=heads.indexOf('ReviewNote');
    sh.getRange(rowNo,reviewCol+1).setValue('SUBMITTED_TO_SUPER_ADMIN');
    if(by>=0)sh.getRange(rowNo,by+1).setValue(username);
    if(at>=0)sh.getRange(rowNo,at+1).setValue(now_());
    if(nc>=0)sh.getRange(rowNo,nc+1).setValue(String(note||'').trim().slice(0,1000));
    SpreadsheetApp.flush();
    log_(username,'submit-account-review',type,id+' → SUPER_ADMIN');
    return {ok:true,id:id,status:'PENDING',reviewStatus:'SUBMITTED_TO_SUPER_ADMIN',message:'প্রাথমিক যাচাই সম্পন্ন। চূড়ান্ত অনুমোদনের জন্য Super Admin-এর কাছে পাঠানো হয়েছে। অ্যাকাউন্ট এখনো সক্রিয় হয়নি।'};
  }catch(e){return {ok:false,message:'প্রাথমিক যাচাইয়ে ত্রুটি: '+String(e&&e.message||e)};}
  finally{lock.releaseLock();}
}
/* ===== END TWO-STAGE ACCOUNT REVIEW ===== */

function getAccountControlData(token){
  try{
    const session=auth_(token),actor=String(session.username||'').trim().toLowerCase();
    const verifyMasterSuperAdmin=function(){
      if(!actor||String(session.accountType||'admin').toLowerCase()==='madrasa')return false;
      const master=masterSpreadsheet_(),sh=master.getSheetByName(SHEETS.ADMINS);
      if(!sh)return false;
      const rows=sh.getDataRange().getValues();if(!rows.length)return false;
      const h=rows[0].map(function(x){return String(x||'').trim();}),uc=h.indexOf('Username'),rc=h.indexOf('Role');
      if(uc<0||rc<0)return false;
      const matches=rows.slice(1).filter(function(row){return String(row[uc]||'').trim().toLowerCase()===actor;});
      if(matches.length!==1)return false;
      const role=String(matches[0][rc]||'').trim().toUpperCase().replace(/\s+/g,'_');
      return role==='SUPER_ADMIN'||role==='SUPERADMIN';
    };
    if(!verifyMasterSuperAdmin())return {ok:false,message:'শুধু Super Admin অনুমোদন ও পারমিশন পরিবর্তন করতে পারবেন।'};
    ensureAccountReviewColumns_();
    auth_(token);
    if(!verifyMasterSuperAdmin())return {ok:false,message:'Master Registry-তে Super Admin Session যাচাই করা যায়নি।'};
    const master=masterSpreadsheet_();
    const safeAccounts=function(sheetName,limit){
      const sh=master.getSheetByName(sheetName);
      if(!sh)return [];
      const values=sh.getDataRange().getValues();if(values.length<2)return [];
      const headers=values[0].map(function(x){return String(x||'').trim();});
      return values.slice(1,Math.min(values.length,limit+1)).map(function(row){
        const item=objectFrom_(headers,row);
        const u=String(item.Username||'').trim().toLowerCase(),role=String(item.Role||'').trim().toUpperCase().replace(/\s+/g,'_');
        if(u==='superadmin'||role==='SUPER_ADMIN'||role==='SUPERADMIN')return null;
        delete item.Password;delete item.PasswordHash;delete item.password;delete item.passwordHash;
        return item;
      }).filter(Boolean);
    };
    const admissionSheet=master.getSheetByName(SHEETS.ADMISSIONS);
    let admissions=[];
    if(admissionSheet){
      const values=admissionSheet.getDataRange().getValues();
      if(values.length>1){
        const headers=values[0].map(function(x){return String(x||'').trim();});
        admissions=values.slice(1).map(function(row){
          return objectFrom_(headers,row);
        }).filter(function(item){
          return ['PENDING','SUBMITTED','SUBMITTED_TO_SUPER_ADMIN','PENDING_PAYMENT'].indexOf(String(item.Status||item.ApprovalStatus||'').trim().toUpperCase())>=0;
        }).slice(0,500);
      }
    }
    return {ok:true,admins:safeAccounts(SHEETS.ADMINS,500),madrasas:safeAccounts(SHEETS.MADRASAS,500),admissions:admissions,modules:getModules_()};
  }catch(e){return {ok:false,message:'Account Control তথ্য আনতে ত্রুটি: '+String(e&&e.message||e)};}
}
function getActiveLoginControlData(token){
  if(!isSuperAdmin_(token))return {ok:false,message:'শুধু Super Admin All Account Control ব্যবহার করতে পারবেন।'};
  const lock=LockService.getScriptLock();
  if(!lock.tryLock(10000))return {ok:false,message:'Session তালিকা আপডেট হচ্ছে; আবার চেষ্টা করুন।'};
  try{
    auth_(token);
    if(!isSuperAdmin_(token))return {ok:false,message:'Super Admin অনুমোদন যাচাই করা যায়নি।'};
    const props=PropertiesService.getScriptProperties(),all=props.getProperties(),now=Date.now(),sessionMap={};
    Object.keys(all).forEach(function(k){
      if(k.indexOf('ACTIVE_SESSION:')!==0)return;
      try{
        const s=JSON.parse(all[k]),type=String(s.accountType||'').trim().toLowerCase(),username=String(s.username||'').trim(),createdAt=Number(s.createdAt);
        if(!username||!['admin','madrasa'].includes(type)||!Number.isFinite(createdAt)||createdAt<=0||createdAt>now||now-createdAt>21600000){props.deleteProperty(k);return;}
        const key=type+':'+username.toLowerCase();
        if(!sessionMap[key])sessionMap[key]=[];
        sessionMap[key].push({createdAt:createdAt,deviceInfo:s.deviceInfo&&typeof s.deviceInfo==='object'?s.deviceInfo:{}});
      }catch(e){props.deleteProperty(k);}
    });
    const safe=function(sheet,type,idKey){
      return listRows_(sheet,token,500).map(function(r){
        const username=String(r.Username||'').trim(),role=String(r.Role||'').trim().toUpperCase().replace(/\s+/g,'_');
        const isRoot=type==='admin'&&(username.toLowerCase()==='superadmin'||role==='SUPER_ADMIN'||role==='SUPERADMIN');
        const sessions=sessionMap[type+':'+username.toLowerCase()]||[];
        const email=String(r.Email||r.EmailAddress||r.email||r.EmailID||'');
        return {type:type,id:String(r[idKey]||''),name:String(r.NameBN||r.Name||r.InstitutionName||username||'Super Admin'),
          username:username,email:email,status:String(r.Status||(isRoot?'ACTIVE':'UNKNOWN')),
          isRoot:isRoot,activeSessions:sessions.length,lastLogin:sessions.length?Math.max.apply(null,sessions.map(function(x){return x.createdAt;})):0,
          sessions:sessions.map(function(x){return {createdAt:x.createdAt,deviceInfo:x.deviceInfo};})};
      });
    };
    const accounts=safe(SHEETS.ADMINS,'admin','AdminID').concat(safe(SHEETS.MADRASAS,'madrasa','MadrasaID'));
    return {ok:true,accounts:accounts};
  }catch(e){return {ok:false,message:String(e&&e.message||e)};}
  finally{lock.releaseLock();}
}
/**
 * Dashboard live totals. Returns aggregate counts only; never exposes account/session details.
 */
function getDashboardLiveStats(){
  try{
    setupSystem();
    const ss=SpreadsheetApp.getActiveSpreadsheet();
    const countAccounts=function(sheetName,idHeader){
      const sh=ss.getSheetByName(sheetName);
      if(!sh||sh.getLastRow()<2)return 0;
      const values=sh.getDataRange().getValues();
      const headers=values[0].map(function(v){return String(v||'').trim();});
      let idx=headers.indexOf('Username');
      if(idx<0)idx=headers.indexOf(idHeader);
      if(idx<0)return 0;
      return values.slice(1).filter(function(row){return String(row[idx]||'').trim()!=='';}).length;
    };
    const registeredAdmins=countAccounts(SHEETS.ADMINS,'AdminID');
    const registeredMadrasas=countAccounts(SHEETS.MADRASAS,'MadrasaID');
    const props=PropertiesService.getScriptProperties();
    const all=props.getProperties(),now=Date.now(),online={};
    let devices=0;
    Object.keys(all).forEach(function(key){
      if(key.indexOf('ACTIVE_SESSION:')!==0)return;
      try{
        const session=JSON.parse(all[key]||'{}');
        const created=Number(session.createdAt||0);
        if(!session.username||!created||now-created>21600000)return;
        online[String(session.accountType||'admin')+':'+String(session.username)]=true;
        devices++;
      }catch(e){}
    });
    return {
      ok:true,
      registeredAdmins:registeredAdmins,
      registeredMadrasas:registeredMadrasas,
      registeredTotal:registeredAdmins+registeredMadrasas,
      onlineAccounts:Object.keys(online).length,
      activeDevices:devices,
      updatedAt:now
    };
  }catch(e){
    return {ok:false,message:String(e&&e.message||e)};
  }
}

function forceLogoutAccount(token,type,username){
  let lock=null;
  try{
    const session=auth_(token),actor=String(session.username||'').trim().toLowerCase();
    const verifyMasterSuperAdmin=function(){
      if(!actor||String(session.accountType||'admin').toLowerCase()==='madrasa')return false;
      const master=masterSpreadsheet_(),sh=master.getSheetByName(SHEETS.ADMINS);
      if(!sh)return false;
      const rows=sh.getDataRange().getValues();if(!rows.length)return false;
      const h=rows[0].map(function(x){return String(x||'').trim();}),uc=h.indexOf('Username'),rc=h.indexOf('Role');
      if(uc<0||rc<0)return false;
      const matches=rows.slice(1).filter(function(row){return String(row[uc]||'').trim().toLowerCase()===actor;});
      if(matches.length!==1)return false;
      const role=String(matches[0][rc]||'').trim().toUpperCase().replace(/ /g,'_');
      return role==='SUPER_ADMIN'||role==='SUPERADMIN';
    };
    if(!verifyMasterSuperAdmin())return {ok:false,message:'শুধু Super Admin Force Logout করতে পারবেন।'};
    type=String(type||'').trim().toLowerCase();username=String(username||'').trim();
    if(!['admin','madrasa'].includes(type)||!username)return {ok:false,message:'Account তথ্য সঠিক নয়।'};
    lock=LockService.getScriptLock();
    if(!lock.tryLock(10000))return {ok:false,message:'অন্য একটি Account Control কাজ চলছে; কিছুক্ষণ পর আবার চেষ্টা করুন।'};
    auth_(token);
    if(!verifyMasterSuperAdmin())return {ok:false,message:'Master Registry-তে Super Admin Session যাচাই করা যায়নি।'};
    const sheetName=type==='admin'?SHEETS.ADMINS:SHEETS.MADRASAS,sh=masterSpreadsheet_().getSheetByName(sheetName);
    if(!sh)return {ok:false,message:'Master Account sheet পাওয়া যায়নি।'};
    const rows=sh.getDataRange().getValues();if(!rows.length)return {ok:false,message:'Account sheet খালি।'};
    const h=rows[0].map(function(x){return String(x||'').trim();}),uc=h.indexOf('Username');
    if(uc<0)return {ok:false,message:'Username কলাম পাওয়া যায়নি।'};
    const matches=[];
    for(let i=1;i<rows.length;i++)if(String(rows[i][uc]||'').trim().toLowerCase()===username.toLowerCase())matches.push(i);
    if(matches.length!==1)return {ok:false,message:matches.length?'একই Username একাধিকবার পাওয়া গেছে; Force Logout বন্ধ করা হয়েছে।':'Account পাওয়া যায়নি।'};
    const idx=matches[0],rc=h.indexOf('Role'),role=rc>=0?String(rows[idx][rc]||'').trim().toUpperCase().replace(/ /g,'_'):'';
    if(type==='admin'&&(username.toLowerCase()==='superadmin'||role==='SUPER_ADMIN'||role==='SUPERADMIN')){
      log_(sessionUser_(token),'force-logout-blocked','admin','Primary Super Admin protection');
      return {ok:false,message:'নিরাপত্তার জন্য মূল Super Admin-কে Force Logout করা যাবে না।'};
    }
    const canonicalUsername=String(rows[idx][uc]||'').trim();
    invalidateUserSessions_(type,canonicalUsername);
    log_(sessionUser_(token),'force-logout',type,canonicalUsername+' | all sessions revoked');
    return {ok:true,message:canonicalUsername+' Account-এর সব Login Session Force Logout করা হয়েছে।'};
  }catch(e){return {ok:false,message:'Force Logout ব্যর্থ: '+String(e&&e.message||e)};}
  finally{if(lock)try{lock.releaseLock();}catch(e){}}
}
function approveAccount(token,type,id,status,permissions){
  let lock=null;
  try{
    const session=auth_(token),actor=String(session.username||'');
    const verifyMasterSuperAdmin=function(){
      const username=String(session.username||'').trim().toLowerCase();
      if(!username)return false;
      const master=masterSpreadsheet_(),adminSheet=master.getSheetByName(SHEETS.ADMINS);
      if(!adminSheet)return false;
      const rows=adminSheet.getDataRange().getValues();
      if(!rows.length)return false;
      const headers=rows[0].map(function(x){return String(x||'').trim();});
      const userCol=headers.indexOf('Username'),roleCol=headers.indexOf('Role');
      if(userCol<0||roleCol<0)return false;
      const matches=rows.slice(1).filter(function(row){return String(row[userCol]||'').trim().toLowerCase()===username;});
      if(matches.length!==1)return false;
      const role=String(matches[0][roleCol]||'').trim().toUpperCase().replace(/\s+/g,'_');
      return role==='SUPER_ADMIN'||role==='SUPERADMIN';
    };
    if(!verifyMasterSuperAdmin())return {ok:false,message:'শুধু Super Admin অনুমোদন করতে পারবেন।'};
    lock=LockService.getScriptLock();
    if(!lock.tryLock(10000))return {ok:false,message:'অন্য একটি Account Control কাজ চলছে; কিছুক্ষণ পর আবার চেষ্টা করুন।'};
    auth_(token);
    if(!verifyMasterSuperAdmin())return {ok:false,message:'Master Registry-তে Super Admin Session যাচাই করা যায়নি।'};
    ensureAccountReviewColumns_();
    type=String(type||'').toLowerCase();id=String(id||'').trim();
    if(type!=='admin'&&type!=='madrasa')return {ok:false,message:'Account type সঠিক নয়।'};
    if(!id)return {ok:false,message:'Account ID পাওয়া যায়নি।'};
    const ss=masterSpreadsheet_(),sheetName=type==='admin'?SHEETS.ADMINS:SHEETS.MADRASAS,key=type==='admin'?'AdminID':'MadrasaID';
    const required=HEADERS[sheetName]||[],sh=ensureSheet_(ss,sheetName,required),vals=sh.getDataRange().getValues();
    if(!vals.length)return {ok:false,message:'Account sheet পাওয়া যায়নি।'};
    const h=vals[0].map(function(x){return String(x||'').trim();}),keyCol=h.indexOf(key);
    if(keyCol<0)return {ok:false,message:key+' কলাম পাওয়া যায়নি। setupSystem আবার চালান।'};
    const matches=[];
    for(let i=1;i<vals.length;i++)if(String(vals[i][keyCol]||'').trim()===id)matches.push(i);
    if(matches.length!==1)return {ok:false,message:matches.length?'একই Account ID একাধিকবার পাওয়া গেছে; নিরাপত্তার জন্য অনুমোদন বন্ধ করা হয়েছে।':'Account পাওয়া যায়নি: '+id};
    const rowIndex=matches[0]+1,targetRow=vals[matches[0]],usernameCol=h.indexOf('Username'),roleCol=h.indexOf('Role');
    const targetUsername=usernameCol>=0?String(targetRow[usernameCol]||'').trim().toLowerCase():'';
    const targetRole=roleCol>=0?String(targetRow[roleCol]||'').trim().toUpperCase().replace(/\s+/g,'_'):'';
    if(type==='admin'&&(targetUsername==='superadmin'||targetRole==='SUPER_ADMIN'||targetRole==='SUPERADMIN')){
      notifySuperAdminSecurity_(actor,'Blocked approval/permission change attempt',targetUsername||id,'Attempt to change primary Super Admin status/permissions was blocked.');
      log_(actor,'security-blocked-approval-change','admin',id+' | primary Super Admin protected');
      return {ok:false,message:'নিরাপত্তার জন্য মূল Super Admin অ্যাকাউন্টের Status/Permission এই তালিকা থেকে পরিবর্তন করা যাবে না।'};
    }
    const safePermissions=Array.isArray(permissions)?permissions.map(function(x){return String(x).trim();}).filter(Boolean):String(permissions||'').split(',').map(function(x){return x.trim();}).filter(Boolean);
    const finalStatus=String(status||'ACTIVE').toUpperCase();
    if(!['ACTIVE','PENDING','SUSPENDED','DISABLED','BLOCKED','REJECTED'].includes(finalStatus))return {ok:false,message:'Account Status গ্রহণযোগ্য নয়।'};
    const statusCol=h.indexOf('Status'),reviewCol=h.indexOf('ReviewStatus'),currentStatus=statusCol>=0?String(targetRow[statusCol]||'PENDING').toUpperCase():'PENDING',currentReview=reviewCol>=0?String(targetRow[reviewCol]||'').toUpperCase():'';
    if(finalStatus==='ACTIVE'&&currentStatus!=='ACTIVE'&&reviewCol>=0&&currentReview!=='SUBMITTED_TO_SUPER_ADMIN')return {ok:false,message:'চূড়ান্ত অনুমোদনের আগে অন্য Admin-এর প্রাথমিক যাচাই সম্পন্ন করে Super Admin-এর কাছে পাঠাতে হবে।'};
    const permCol=h.indexOf('Permissions'),byCol=h.indexOf('ApprovedBy'),atCol=h.indexOf('ApprovedAt');
    if(statusCol>=0)sh.getRange(rowIndex,statusCol+1).setValue(finalStatus);
    if(permCol>=0)sh.getRange(rowIndex,permCol+1).setValue(safePermissions.join(','));
    if(byCol>=0)sh.getRange(rowIndex,byCol+1).setValue(actor);
    if(atCol>=0)sh.getRange(rowIndex,atCol+1).setValue(now_());
    SpreadsheetApp.flush();
    log_(actor,'approve',type,id+' | '+finalStatus+' | '+safePermissions.join(','));
    return {ok:true,message:'✅ অনুমোদন সফল হয়েছে। '+id+' এখন '+finalStatus+' এবং নির্বাচিত Permission সংরক্ষিত হয়েছে।',id:id,status:finalStatus,permissions:safePermissions};
  }catch(e){
    return {ok:false,message:'Approval সার্ভার ত্রুটি: '+(e&&e.message?e.message:e)};
  }finally{
    if(lock)try{lock.releaseLock();}catch(e){}
  }
}
function approveAccountDirect(token,type,id,status,permissions){
  return approveAccount(token,type,id,status,permissions);
}
function setAccountStatus(token,type,id,status){
  let lock=null;
  try{
    const session=auth_(token),actor=String(session.username||'').trim().toLowerCase();
    const verifyMasterSuperAdmin=function(){
      if(!actor)return false;
      const master=masterSpreadsheet_(),adminSheet=master.getSheetByName(SHEETS.ADMINS);
      if(!adminSheet)return false;
      const rows=adminSheet.getDataRange().getValues();
      if(!rows.length)return false;
      const headers=rows[0].map(function(x){return String(x||'').trim();});
      const userCol=headers.indexOf('Username'),roleCol=headers.indexOf('Role');
      if(userCol<0||roleCol<0)return false;
      const matches=rows.slice(1).filter(function(row){return String(row[userCol]||'').trim().toLowerCase()===actor;});
      if(matches.length!==1)return false;
      const role=String(matches[0][roleCol]||'').trim().toUpperCase().replace(/\s+/g,'_');
      return role==='SUPER_ADMIN'||role==='SUPERADMIN';
    };
    if(!verifyMasterSuperAdmin())return {ok:false,message:'শুধু Super Admin status পরিবর্তন করতে পারবেন।'};
    type=String(type||'').toLowerCase();id=String(id||'').trim();status=String(status||'').trim().toUpperCase();
    if(type!=='admin'&&type!=='madrasa')return {ok:false,message:'Account type সঠিক নয়।'};
    if(!['ACTIVE','PENDING','SUSPENDED','DISABLED','BLOCKED','REJECTED'].includes(status))return {ok:false,message:'Account Status গ্রহণযোগ্য নয়।'};
    lock=LockService.getScriptLock();
    if(!lock.tryLock(10000))return {ok:false,message:'অন্য একটি Account Control কাজ চলছে; কিছুক্ষণ পর আবার চেষ্টা করুন।'};
    auth_(token);
    if(!verifyMasterSuperAdmin())return {ok:false,message:'Master Registry-তে Super Admin Session যাচাই করা যায়নি।'};
    const sheet=type==='admin'?SHEETS.ADMINS:SHEETS.MADRASAS,key=type==='admin'?'AdminID':'MadrasaID',sh=masterSpreadsheet_().getSheetByName(sheet);
    if(!sh)return {ok:false,message:'Account sheet পাওয়া যায়নি।'};
    const vals=sh.getDataRange().getValues();if(!vals.length)return {ok:false,message:'Account sheet খালি।'};
    const h=vals[0].map(function(x){return String(x||'').trim();}),keyCol=h.indexOf(key),statusCol=h.indexOf('Status');
    if(keyCol<0||statusCol<0)return {ok:false,message:'Account ID/Status কলাম পাওয়া যায়নি।'};
    const matches=[];
    for(let i=1;i<vals.length;i++)if(String(vals[i][keyCol]||'').trim()===id)matches.push(i);
    if(matches.length!==1)return {ok:false,message:matches.length?'একই Account ID একাধিকবার পাওয়া গেছে; Status পরিবর্তন বন্ধ করা হয়েছে।':'Account পাওয়া যায়নি।'};
    const idx=matches[0];
    if(type==='admin'){
      const username=h.indexOf('Username')>=0?String(vals[idx][h.indexOf('Username')]||'').trim().toLowerCase():'';
      const role=h.indexOf('Role')>=0?String(vals[idx][h.indexOf('Role')]||'').trim().toUpperCase().replace(/\s+/g,'_'):'';
      if(username==='superadmin'||role==='SUPER_ADMIN'||role==='SUPERADMIN'){
        notifySuperAdminSecurity_(sessionUser_(token),'Blocked Status change attempt',username||id,'Attempted Status: '+status+'; change was blocked.');
        log_(sessionUser_(token),'security-blocked-status-change','admin',id+' | attempted '+status);
        return {ok:false,message:'নিরাপত্তার জন্য মূল Super Admin অ্যাকাউন্টের Status এই তালিকা থেকে পরিবর্তন করা যাবে না।'};
      }
    }
    const previous=String(vals[idx][statusCol]||'').trim().toUpperCase();
    if(previous===status)return {ok:true,message:'Account Status আগে থেকেই '+status+' আছে।'};
    sh.getRange(idx+1,statusCol+1).setValue(status);SpreadsheetApp.flush();
    const usernameCol=h.indexOf('Username'),targetUsername=usernameCol>=0?String(vals[idx][usernameCol]||'').trim():'';
    invalidateUserSessions_(type==='admin'?'admin':'madrasa',targetUsername);
    log_(sessionUser_(token),'status',type,id+' | '+previous+' → '+status);
    notifySuperAdminSecurity_(sessionUser_(token),'Account status changed',type+':'+id,'Previous='+previous+'; new='+status+'; target username='+targetUsername);
    return {ok:true,message:'Account status '+status+' করা হয়েছে।'};
  }catch(e){return {ok:false,message:'Account Status পরিবর্তনে ত্রুটি: '+String(e&&e.message||e)};}
  finally{if(lock)try{lock.releaseLock();}catch(e){}}
}
function resetAccountPassword(token,type,id,newPassword){
  let lock=null;
  try{
    const session=auth_(token),actor=String(session.username||'').trim().toLowerCase();
    const verifyMasterSuperAdmin=function(){
      if(!actor)return false;
      const master=masterSpreadsheet_(),adminSheet=master.getSheetByName(SHEETS.ADMINS);
      if(!adminSheet)return false;
      const rows=adminSheet.getDataRange().getValues();
      if(!rows.length)return false;
      const headers=rows[0].map(function(x){return String(x||'').trim();});
      const userCol=headers.indexOf('Username'),roleCol=headers.indexOf('Role');
      if(userCol<0||roleCol<0)return false;
      const matches=rows.slice(1).filter(function(row){return String(row[userCol]||'').trim().toLowerCase()===actor;});
      if(matches.length!==1)return false;
      const role=String(matches[0][roleCol]||'').trim().toUpperCase().replace(/\s+/g,'_');
      return role==='SUPER_ADMIN'||role==='SUPERADMIN';
    };
    if(!verifyMasterSuperAdmin())return {ok:false,message:'শুধু Super Admin Password reset করতে পারবেন।'};
    newPassword=String(newPassword||'');
    if(newPassword.length<4)return {ok:false,message:'Password কমপক্ষে ৪ অক্ষরের দিন।'};
    type=String(type||'').toLowerCase();id=String(id||'').trim();
    if(type!=='admin'&&type!=='madrasa')return {ok:false,message:'Account type সঠিক নয়।'};
    if(!id)return {ok:false,message:'Account ID পাওয়া যায়নি।'};
    lock=LockService.getScriptLock();
    if(!lock.tryLock(10000))return {ok:false,message:'অন্য একটি Account Control কাজ চলছে; কিছুক্ষণ পর আবার চেষ্টা করুন।'};
    auth_(token);
    if(!verifyMasterSuperAdmin())return {ok:false,message:'Master Registry-তে Super Admin Session যাচাই করা যায়নি।'};
    const sheet=type==='admin'?SHEETS.ADMINS:SHEETS.MADRASAS,key=type==='admin'?'AdminID':'MadrasaID',sh=masterSpreadsheet_().getSheetByName(sheet);
    if(!sh)return {ok:false,message:'Account sheet পাওয়া যায়নি।'};
    const vals=sh.getDataRange().getValues();if(!vals.length)return {ok:false,message:'Account sheet খালি।'};
    const h=vals[0].map(function(x){return String(x||'').trim();}),keyCol=h.indexOf(key);
    if(keyCol<0)return {ok:false,message:'Account ID কলাম পাওয়া যায়নি।'};
    const matches=[];
    for(let i=1;i<vals.length;i++)if(String(vals[i][keyCol]||'').trim()===id)matches.push(i);
    if(matches.length!==1)return {ok:false,message:matches.length?'একই Account ID একাধিকবার পাওয়া গেছে; Password reset বন্ধ করা হয়েছে।':'Account পাওয়া যায়নি।'};
    const idx=matches[0];
    if(type==='admin'){
      const username=h.indexOf('Username')>=0?String(vals[idx][h.indexOf('Username')]||'').trim().toLowerCase():'';
      const role=h.indexOf('Role')>=0?String(vals[idx][h.indexOf('Role')]||'').trim().toUpperCase().replace(/\s+/g,'_'):'';
      if(username==='superadmin'||role==='SUPER_ADMIN'||role==='SUPERADMIN'){
        notifySuperAdminSecurity_(sessionUser_(token),'Blocked password reset attempt',username||id,'Attempt to reset the primary Super Admin password from account control was blocked. Password value was not recorded or emailed.');
        log_(sessionUser_(token),'security-blocked-password-reset','admin',id+' | primary Super Admin protected');
        return {ok:false,message:'নিরাপত্তার জন্য মূল Super Admin-এর Password এই তালিকা থেকে পরিবর্তন করা যাবে না।'};
      }
    }
    const hashCol=h.indexOf('PasswordHash'),plainCol=h.indexOf('Password');
    if(hashCol<0)return {ok:false,message:'PasswordHash কলাম পাওয়া যায়নি; নিরাপদে Password পরিবর্তন করা সম্ভব হয়নি।'};
    sh.getRange(idx+1,hashCol+1).setValue(hash_(newPassword));
    if(plainCol>=0)sh.getRange(idx+1,plainCol+1).clearContent();
    SpreadsheetApp.flush();
    const usernameCol=h.indexOf('Username'),targetUsername=usernameCol>=0?String(vals[idx][usernameCol]||'').trim():'';
    invalidateUserSessions_(type==='admin'?'admin':'madrasa',targetUsername);
    log_(sessionUser_(token),'password_reset',type,id+' | all target sessions revoked');
    return {ok:true,message:'Password reset হয়েছে এবং সংশ্লিষ্ট Account-এর সব Login Session বাতিল করা হয়েছে।'};
  }catch(e){return {ok:false,message:'Password reset-এ ত্রুটি: '+String(e&&e.message||e)};}
  finally{if(lock)try{lock.releaseLock();}catch(e){}}
}
function checkSession(token){try{auth_(token);return {ok:true};}catch(e){var m=String(e&&e.message||e||'');if(m.indexOf('SESSION_EXPIRED')!==-1)return {ok:false,message:'SESSION_EXPIRED'};throw e;}}

function logout(token) {
  token=String(token||'').trim();
  if(!token)return {ok:true};
  const lock=LockService.getScriptLock();
  if(!lock.tryLock(10000))return {ok:false,message:'Logout প্রক্রিয়া ব্যস্ত আছে; আবার চেষ্টা করুন।'};
  try{
    const cache=CacheService.getScriptCache(),props=PropertiesService.getScriptProperties(),key='SESSION:'+token,raw=cache.get(key);
    if(raw){
      try{
        const s=JSON.parse(raw);
        log_(String(s.username||''),'logout',String(s.accountType||''),'Logout successful');
      }catch(e){}
    }
    cache.remove(key);
    props.deleteProperty('ACTIVE_SESSION:'+token);
    return {ok:true};
  }catch(e){return {ok:false,message:String(e&&e.message||e)};}
  finally{lock.releaseLock();}
}

function getBootstrap(token) {
  auth_(token);
  // Return only the data required to show the dashboard shell immediately.
  // Large optional dashboard datasets are loaded by getDashboardExtras().
  return {
    ok:true,
    institution:getInstitutionForSession_(token),
    modules:getModulesForSession_(token),
    classes:getClasses_()
  };
}

function getDashboardExtras(token) {
  auth_(token);
  let stats = {income:0,expense:0,cash:0,due:0,students:0,teachers:0,executives:0,femaleMadrasa:0,maleMadrasa:0,attendanceToday:{present:0,absent:0}};
  let media = [];
  let notices = [];
  try { stats = getStats(token); } catch(e) {}
  try { media = listMedia(token); } catch(e) {}
  try { notices = listRows_(SHEETS.NOTICES,token,20); } catch(e) {}
  return {ok:true,stats:stats,media:media,notices:notices};
}

function countTeacherStaffByType_(token){
  const rows=listRows_(SHEETS.TEACHERS,token,10000)||[];
  const staffWords=['অফিস সহকারী','অন্যান্য স্টাফ','হিসাব সহকারী','কম্পিউটার অপারেটর','আয়া','নিরাপত্তা কর্মী','পরিচ্ছন্নতা কর্মী'];
  let teachers=0,staff=0;
  rows.forEach(function(r){
    let pos=String(r.Department||r.Position||'').trim();
    try{const d=typeof r.Documents==='string'?JSON.parse(r.Documents||'{}'):(r.Documents||{});pos=String(d.Position||pos).trim();}catch(e){}
    if(staffWords.some(function(w){return pos.indexOf(w)>=0;}))staff++;else teachers++;
  });
  return {teachers:teachers,staff:staff};
}
function getStats(token) {
  auth_(token);
  const income=sumCol_(SHEETS.PAYMENTS,'Amount',token), expense=sumCol_(SHEETS.EXPENSES,'Amount',token);
  const students=countData_(SHEETS.STUDENTS,token), teacherStaff=countTeacherStaffByType_(token), teachers=teacherStaff.teachers, staff=teacherStaff.staff, executives=countData_(SHEETS.EXECUTIVES,token);
  const female=countMadrasa_('মহিলা',token), male=countMadrasa_('পুরুষ',token);
  return {income,expense,cash:income-expense,due:0,students,teachers,staff,executives,femaleMadrasa:female,maleMadrasa:male,attendanceToday:attendanceToday_(token)};
}function getStats(token) {
  auth_(token);
  const income=sumCol_(SHEETS.PAYMENTS,'Amount',token), expense=sumCol_(SHEETS.EXPENSES,'Amount',token);
  const students=countData_(SHEETS.STUDENTS,token), teacherStaff=countTeacherStaffByType_(token), teachers=teacherStaff.teachers, staff=teacherStaff.staff, executives=countData_(SHEETS.EXECUTIVES,token);
  const female=countMadrasa_('মহিলা',token), male=countMadrasa_('পুরুষ',token);
  return {income,expense,cash:income-expense,due:0,students,teachers,staff,executives,femaleMadrasa:female,maleMadrasa:male,attendanceToday:attendanceToday_(token)};
}

/* ===== DASHBOARD LIVE ACCOUNT / DEVICE COUNTS — 2026-10-31 ===== */
function getDashboardLiveCounts(token) {
  auth_(token);
  const identity=tenantIdentity_(token);
  const admins = listRows_(SHEETS.ADMINS, token, 5000);
  const madrasas = listRows_(SHEETS.MADRASAS, token, 5000);
  const registeredAdmins = admins.filter(function(r){return String(r.AdminID||r.Username||'').trim();}).length;
  const registeredMadrasas = madrasas.filter(function(r){return String(r.MadrasaID||r.Username||'').trim();}).length;
  const props = PropertiesService.getScriptProperties();
  const all = props.getProperties();
  const now = Date.now();
  const online = {};
  let activeDevices = 0;
  Object.keys(all).forEach(function(key){
    if(key.indexOf('ACTIVE_SESSION:') !== 0) return;
    try {
      const rec = JSON.parse(all[key]);
      const age = now - Number(rec.createdAt||0);
      const sessionToken = key.substring('ACTIVE_SESSION:'.length);
      const cached = CacheService.getScriptCache().get('SESSION:'+sessionToken);
      if(age > 21600000 || !rec.username || !cached) {
        props.deleteProperty(key);
        return;
      }
      const accountKey = String(rec.accountType||'admin')+':'+String(rec.username);
      online[accountKey] = true;
      activeDevices++;
    } catch(e) {
      props.deleteProperty(key);
    }
  });
  if(!identity.root){
    const ownKey=identity.type+':'+identity.username;
    const ownDevices=Object.keys(all).filter(function(key){if(key.indexOf('ACTIVE_SESSION:')!==0)return false;try{const rec=JSON.parse(all[key]||'{}');return String(rec.accountType||'admin')+':'+String(rec.username||'')===ownKey && now-Number(rec.createdAt||0)<=21600000;}catch(e){return false;}}).length;
    return {ok:true,registeredAccounts:registeredAdmins+registeredMadrasas,onlineAccounts:ownDevices?1:0,activeDevices:ownDevices};
  }
  return {ok:true,registeredAccounts:registeredAdmins+registeredMadrasas,onlineAccounts:Object.keys(online).length,activeDevices:activeDevices};
}

function normalizeSignalCode_(value){
  const code=String(value||'').trim().toUpperCase();
  const aliases={TID:'ti',AFM:'af',LAF:'lf',EXR:'er',TCC:'tc',APC:'ap',LMF:'lm',LMC:'lc',TRA:'tr',TAP:'ta',EXF:'ef',EID:'ei'};
  return aliases[code]||code.toLowerCase();
}

function searchAll(token,signal,query) {
  const signalCode=String(signal||'').trim().toUpperCase();
  signal=normalizeSignalCode_(signalCode);
  query=String(query||'').trim();
  if(!query) return {ok:false,message:'সার্চ ID দিন।'};
  const rules={
    std:{sheet:SHEETS.STUDENTS,keys:['StudentID'],ids:['StudentID']},
    thr:{sheet:SHEETS.TEACHERS,keys:['TeacherID','FormID','Mobile','Phone','WhatsApp','Email','NameBN','NameAR','NameEN','Name'],ids:['TeacherID']},
    olp:{sheet:SHEETS.PAYMENTS,keys:['PaymentID','StudentID','Name','Mobile','Reference','TransactionID'],ids:['PaymentID','StudentID','Reference','TransactionID']},
    mrs:{sheet:SHEETS.RESULTS,keys:['ResultID','StudentID','Name','Class','Exam'],ids:['ResultID','StudentID'],docs:['marks','result']},
    rjt:{sheet:SHEETS.RESULTS,keys:['ResultID','StudentID','Name','Class','Exam'],ids:['ResultID','StudentID'],docs:['marks','result']},
    adm:{sheet:SHEETS.ADMINS,keys:['AdminID','Username','Name','Mobile','Email'],ids:['AdminID','Username']},
    npn:{sheet:SHEETS.EXAM_REG,keys:['ExamRegID','StudentID','Exam','Class','Branch'],ids:['ExamRegID','StudentID']},
    npt:{sheet:SHEETS.MADRASAS,keys:['MadrasaID','Name','NameBN','NameEN','Mobile','Email','Username'],ids:['MadrasaID','Username']},
    nmt:{sheet:SHEETS.MADRASAS,keys:['MadrasaID','Name','NameBN','NameEN','Mobile','Email','Username'],ids:['MadrasaID','Username']},
    ofd:{sheet:SHEETS.RESULTS,keys:['ResultID','StudentID','Name','Class','Exam'],ids:['ResultID','StudentID'],docs:['marks','result']},
    cft:{sheet:SHEETS.CERTIFICATES,keys:['CertificateID','StudentID','RefID','Type','Name','Mobile'],ids:['CertificateID','StudentID','RefID'],docs:['certificates']},
    idc:{sheet:SHEETS.ID_CARDS,keys:['CardID','StudentID','TeacherID','DonorID','MemberID','PersonID','Name','Mobile'],ids:['CardID','StudentID','TeacherID','DonorID','MemberID','PersonID'],docs:['id_cards']},
    adc:{sheet:SHEETS.ADMIT_CARDS,keys:['AdmitID','StudentID','Exam','Name','Mobile'],ids:['AdmitID','StudentID'],docs:['admit_cards']},
    rct:{sheet:SHEETS.RECEIPTS,keys:['ReceiptID','RefID','StudentID','Name','Mobile','Type','Amount'],ids:['ReceiptID','RefID','StudentID']},
    tcp:{sheet:SHEETS.STUDENTS,keys:['StudentID','NameBN','NameEN','Mobile','Email'],ids:['StudentID'],docs:['tc','transfer_certificate','certificates']},
    sjs:{sheet:SHEETS.STUDENTS,keys:['StudentID','Class','NameBN','NameEN'],ids:['StudentID']},
    ti:{sheet:SHEETS.TEACHERS,keys:['TeacherID','NameBN','NameEN','Mobile','Email'],ids:['TeacherID'],docs:['teacher_id']},
    af:{sheet:SHEETS.ONLINE_SERVICES,keys:['ServiceID','PersonID','StudentID','Mobile','Email','Code','ServiceType','Name'],ids:['ServiceID','PersonID','StudentID','Code']},
    lf:{sheet:SHEETS.ONLINE_SERVICES,keys:['ServiceID','PersonID','StudentID','Mobile','Email','Code','ServiceType','Name'],ids:['ServiceID','PersonID','StudentID','Code']},
    er:{sheet:SHEETS.ONLINE_SERVICES,keys:['ServiceID','PersonID','StudentID','Mobile','Email','Code','ServiceType','Name'],ids:['ServiceID','PersonID','StudentID','Code']},
    tc:{sheet:SHEETS.ONLINE_SERVICES,keys:['ServiceID','PersonID','StudentID','Mobile','Email','Code','ServiceType','Name'],ids:['ServiceID','PersonID','StudentID','Code'],docs:['tc','transfer_certificate']},
    ap:{sheet:SHEETS.ONLINE_SERVICES,keys:['ServiceID','PersonID','StudentID','Mobile','Email','Code','ServiceType','Name'],ids:['ServiceID','PersonID','StudentID','Code']},
    lm:{sheet:SHEETS.ONLINE_SERVICES,keys:['ServiceID','PersonID','StudentID','Mobile','Email','Code','ServiceType','Name'],ids:['ServiceID','PersonID','StudentID','Code']},
    lc:{sheet:SHEETS.ONLINE_SERVICES,keys:['ServiceID','PersonID','StudentID','Mobile','Email','Code','ServiceType','Name'],ids:['ServiceID','PersonID','StudentID','Code']},
    tr:{sheet:SHEETS.ONLINE_SERVICES,keys:['ServiceID','PersonID','TeacherID','Mobile','Email','Code','ServiceType','Name'],ids:['ServiceID','PersonID','TeacherID','Code']},
    ta:{sheet:SHEETS.ONLINE_SERVICES,keys:['ServiceID','PersonID','TeacherID','Mobile','Email','Code','ServiceType','Name'],ids:['ServiceID','PersonID','TeacherID','Code']},
    ef:{sheet:SHEETS.ONLINE_SERVICES,keys:['ServiceID','PersonID','MemberID','Mobile','Email','Code','ServiceType','Name'],ids:['ServiceID','PersonID','MemberID','Code']},
    ei:{sheet:SHEETS.EXECUTIVES,keys:['MemberID','NameBN','NameEN','Mobile','Email'],ids:['MemberID'],docs:['executive_id']}
  };
  const rule=rules[signal];
  if(!rule) return {ok:false,message:'সংকেত সঠিক নয়।'};
  if(['std','thr'].includes(signal)) ensureSheet_(SpreadsheetApp.getActiveSpreadsheet(),rule.sheet,HEADERS[rule.sheet]);
  const q=query.toLowerCase();
  const matches=[];
  const seen={};
  function add(row,kind){
    row=row||{};
    const fields=kind==='document'?['DocumentID','CardID','AdmitID','CertificateID','ResultID','ReceiptID','ServiceID']:
      (rule.ids||[]).concat(['DocumentID','CardID','AdmitID','CertificateID','ResultID','ReceiptID','ExamRegID','StudentID','TeacherID','DonorID','MemberID','PersonID','MadrasaID','AdminID']);
    const exact=fields.some(function(k){return String(row[k]??'').trim().toLowerCase()===q;});
    // All Search accepts record IDs only; names, mobile numbers and email addresses are not unique.
    if(!exact) return;
    let key='';
    if(kind==='document'){
      key='doc|'+String(row.DocumentID||'')+'|'+String(row.DocKey||'')+'|'+String(row.StudentID||row.PersonID||row.TeacherID||row.MemberID||'')+'|'+String(row.Exam||row.IssueDate||'');
    }else{
      const primary=(rule.ids||[]).map(function(k){return String(row[k]??'').trim();}).find(Boolean)||'';
      key=signal+'|'+primary+'|'+String(row.Exam||row.Month||row.Type||'')+'|'+String(row.Date||row.IssueDate||'');
    }
    if(!key||key===signal+'|||') key=signal+'|'+JSON.stringify(row);
    if(seen[key]) return;
    seen[key]=true;
    matches.push(Object.assign({},row,{_searchExact:exact?1:0}));
  }
  listRows_(rule.sheet,token,5000).forEach(function(row){add(row,'sheet');});
  // Include the identifiers entered on the original admission form in All Search,
  // even when the application is still only an ADMISSIONS draft.
  if(signal==='std'){
    const admissionSheet=ss.getSheetByName(SHEETS.ADMISSIONS);
    if(admissionSheet && admissionSheet.getLastRow()>1){
      const admissionValues=admissionSheet.getDataRange().getValues();
      const admissionHeaders=admissionValues[0].map(String);
      const admissionFormCol=admissionHeaders.indexOf('FormData');
      const admissionIdCol=admissionHeaders.indexOf('AdmissionID');
      const admissionStudentCol=admissionHeaders.indexOf('StudentID');
      const admissionClassCol=admissionHeaders.indexOf('Class');
      const admissionStatusCol=admissionHeaders.indexOf('Status');
      admissionValues.slice(1).forEach(function(raw){
        let payload={};
        if(admissionFormCol>=0 && raw[admissionFormCol]){
          try{payload=typeof raw[admissionFormCol]==='string'?JSON.parse(raw[admissionFormCol]):raw[admissionFormCol];}catch(e){payload={};}
        }
        payload=payload&&typeof payload==='object'?payload:{};
        const merged=Object.assign({},payload,{
          StudentID:String(payload.StudentID||raw[admissionStudentCol]||'').trim(),
          FormID:String(payload.FormID||payload.HandwrittenID||payload.AdmissionFormID||raw[admissionIdCol]||'').trim(),
          Mobile:String(payload.Mobile||payload.Phone||payload.GuardianMobile||'').trim(),
          WhatsApp:String(payload.WhatsApp||'').trim(),
          Email:String(payload.Email||payload.GuardianEmail||'').trim(),
          MobileID:String(payload.MobileID||payload.Mobile||payload.Phone||'').trim(),
          EmailID:String(payload.EmailID||payload.Email||payload.GuardianEmail||'').trim(),
          AdmissionID:String(raw[admissionIdCol]||'').trim(),
          Class:String(payload.Class||raw[admissionClassCol]||'').trim(),
          AdmissionStatus:String(raw[admissionStatusCol]||'').trim(),
          RecordSource:'ADMISSIONS'
        });
        add(merged,'sheet');
      });
    }
  }
  if(rule.docs&&rule.docs.length){
    const gh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName('DOCUMENT_BUILDER_HISTORY');
    if(gh&&gh.getLastRow()>1){
      const gv=gh.getDataRange().getValues(),heads=gv[0].map(String);
      gv.slice(1).forEach(function(raw){
        const item=objectFrom_(heads,raw);
        if(!rule.docs.includes(String(item.DocKey||''))) return;
        let payload={};try{payload=JSON.parse(item.Data||'{}')}catch(e){}
        const fields=payload.fields||{};
        const merged=Object.assign({},fields,item,{DocumentID:item.DocumentID,DocKey:item.DocKey,AutoGenerated:payload.autoGenerated?'YES':''});
        add(merged,'document');
      });
    }
  }
  matches.sort(function(a,b){return Number(b._searchExact||0)-Number(a._searchExact||0);});
  matches.forEach(function(x){delete x._searchExact;});
  return {ok:true,signal:signal,signalCode:signalCode,query:query,matches:matches.slice(0,100),count:Math.min(matches.length,100)};
}

function listSignalRecords(token,signal,className) {
  auth_(token);
  const signalCode=String(signal||'').trim().toUpperCase();
  signal=normalizeSignalCode_(signalCode);
  className=String(className||'').trim();
  const map={
    std:SHEETS.STUDENTS,thr:SHEETS.TEACHERS,olp:SHEETS.PAYMENTS,mrs:SHEETS.RESULTS,rjt:SHEETS.RESULTS,
    adm:SHEETS.ADMINS,npn:SHEETS.EXAM_REG,npt:SHEETS.MADRASAS,nmt:SHEETS.MADRASAS,
    ofd:SHEETS.RESULTS,cft:SHEETS.CERTIFICATES,idc:SHEETS.ID_CARDS,adc:SHEETS.ADMIT_CARDS,
    rct:SHEETS.RECEIPTS,tcp:SHEETS.STUDENTS,sjs:SHEETS.STUDENTS,
    ti:SHEETS.ONLINE_SERVICES,af:SHEETS.ONLINE_SERVICES,lf:SHEETS.ONLINE_SERVICES,er:SHEETS.ONLINE_SERVICES,
    tc:SHEETS.ONLINE_SERVICES,ap:SHEETS.ONLINE_SERVICES,lm:SHEETS.ONLINE_SERVICES,lc:SHEETS.ONLINE_SERVICES,
    tr:SHEETS.ONLINE_SERVICES,ta:SHEETS.ONLINE_SERVICES,ef:SHEETS.ONLINE_SERVICES,ei:SHEETS.ONLINE_SERVICES
  };
  const sheet=map[signal];
  if(!sheet) return {ok:false,message:'তালিকার সংকেত সঠিক নয়।'};
  let rows=listRows_(sheet,token,5000);
  if(signal==='npt') rows=rows.filter(r=>/পুরুষ|male/i.test(String(r.GenderType||r.Gender||'')));
  if(signal==='nmt') rows=rows.filter(r=>/মহিলা|female/i.test(String(r.GenderType||r.Gender||'')));
  if(className && ['std','rjt','mrs','ofd','tcp'].includes(signal)){
    rows=rows.filter(r=>String(r.Class||r.শ্রেণি||r['শ্রেনি/জামাত']||'').trim()===className);
  }
  return {ok:true,signal,signalCode,className,rows:rows.slice(0,5000),count:rows.length};
}


/* ===== STUDENT MASTER WORKFLOW — AUTO LIST / PENDING APPROVAL — 2026-10-08 ===== */
function ensureStudentWorkflowColumns_(spreadsheet) {
  const ss=spreadsheet||SpreadsheetApp.getActiveSpreadsheet();
  const sh=ss.getSheetByName(SHEETS.STUDENTS);
  if(!sh) return null;
  ['ApprovalStatus','SourceType','SourceAccount','ApprovedBy','ApprovedAt','AcademicYear'].forEach(function(h){
    if(sh.getRange(1,1,1,Math.max(1,sh.getLastColumn())).getValues()[0].indexOf(h)<0){
      sh.getRange(1,sh.getLastColumn()+1).setValue(h);
    }
  });
  return sh;
}
function isSuperAdminSession_(token) {
  try { return isSuperAdmin_(token); } catch(e) { return false; }
}
function studentSourceInfo_(token) {
  const s=auth_(token);
  const superAdmin=isSuperAdminSession_(token);
  if(superAdmin) return {status:'ACTIVE',sourceType:'SUPER_ADMIN',sourceAccount:s.username};
  return {status:'PENDING',sourceType:String(s.accountType||'ADMIN').toUpperCase(),sourceAccount:String(s.username||'')};
}
function getStudentField_(d,keys) {
  d=d||{};
  for(let i=0;i<keys.length;i++) {
    const k=keys[i];
    if(d[k]!==undefined && d[k]!==null && String(d[k]).trim()!=='') return d[k];
  }
  return '';
}
function buildStudentFromAdmission_(data,form) {
  const d=Object.assign({},form||{},data||{});
  return {
    StudentID:getStudentField_(d,['StudentID','studentId','ID']),
    FormID:getStudentField_(d,['FormID','formId','AdmissionID','admissionId']),
    MobileID:getStudentField_(d,['MobileID','Mobile','mobile']),
    EmailID:getStudentField_(d,['EmailID','Email','email']),
    NameBN:getStudentField_(d,['NameBN','nameBn','Name','name','StudentNameBN']),
    NameAR:getStudentField_(d,['NameAR','nameAr']),
    NameEN:getStudentField_(d,['NameEN','nameEn']),
    FatherBN:getStudentField_(d,['FatherBN','fatherBn','FatherName']),
    FatherAR:getStudentField_(d,['FatherAR','fatherAr']),
    FatherEN:getStudentField_(d,['FatherEN','fatherEn']),
    MotherBN:getStudentField_(d,['MotherBN','motherBn','MotherName']),
    MotherAR:getStudentField_(d,['MotherAR','motherAr']),
    MotherEN:getStudentField_(d,['MotherEN','motherEn']),
    DOB:getStudentField_(d,['DOB','dob','BirthDate']),
    Gender:getStudentField_(d,['Gender','gender']),
    Class:getStudentField_(d,['Class','class','ClassName']),
    Department:getStudentField_(d,['Department','department']),
    Branch:getStudentField_(d,['Branch','branch']),
    Residence:getStudentField_(d,['Residence','residence']),
    Mobile:getStudentField_(d,['Mobile','mobile','GuardianMobile','guardianMobile']),
    WhatsApp:getStudentField_(d,['WhatsApp','whatsapp']),
    Email:getStudentField_(d,['Email','email']),
    Address:getStudentField_(d,['Address','address']),
    Photo:getStudentField_(d,['Photo','photo']),
    BirthReg:getStudentField_(d,['BirthReg','birthReg']),
    NID:getStudentField_(d,['NID','nid']),
    Documents:getStudentField_(d,['Documents','documents'])
  };
}
function withStudentIdentityLock_(work) {
  const lock=LockService.getScriptLock();
  if(!lock.tryLock(15000)) return {ok:false,message:'একই সময়ে অন্য শিক্ষার্থীর তথ্য সংরক্ষণ হচ্ছে। কিছুক্ষণ পর আবার চেষ্টা করুন।'};
  try { return work(); } finally { lock.releaseLock(); }
}
function withExamRegistrationLock_(work) {
  const lock=LockService.getScriptLock();
  if(!lock.tryLock(15000)) return {ok:false,message:'পরীক্ষার্থী নিবন্ধন প্রক্রিয়া চলছে। কিছুক্ষণ পর আবার চেষ্টা করুন।'};
  try { return work(); } finally { lock.releaseLock(); }
}
function generateAdmissionStudentId2026_(spreadsheet) {
  // Optional explicit workbook keeps legacy callers on the master sheet while
  // allowing tenant-aware admission workflows to generate IDs in their own DB.
  const ss=spreadsheet||SpreadsheetApp.getActiveSpreadsheet();
  const tz=Session.getScriptTimeZone()||'Asia/Dhaka';
  const day=Utilities.formatDate(new Date(),tz,'yyyyMMdd');
  const used={};
  [SHEETS.STUDENTS,SHEETS.ADMISSIONS].forEach(function(name){
    const sh=ss.getSheetByName(name);if(!sh||sh.getLastRow()<2)return;
    const values=sh.getDataRange().getDisplayValues();
    const headers=values[0].map(String),col=headers.indexOf('StudentID'),formCol=headers.indexOf('FormData');
    if(col<0)return;
    for(let i=1;i<values.length;i++){
      const id=String(values[i][col]||'').trim();if(id)used[id]=true;
      if(name===SHEETS.ADMISSIONS && formCol>=0 && values[i][formCol]){
        let payload=values[i][formCol];
        if(typeof payload==='string'){try{payload=JSON.parse(payload);}catch(e){payload={};}}
        if(payload&&typeof payload==='object'){
          const savedId=String(payload.StudentID||payload.studentId||'').trim();
          if(savedId)used[savedId]=true;
        }
      }
    }
  });
  for(let attempt=0;attempt<100;attempt++){
    const suffix=String(Math.floor(Math.random()*1000000)).padStart(6,'0');
    const id='STD-'+day+'-'+suffix;
    if(!used[id])return id;
  }
  throw new Error('নতুন StudentID তৈরি করা যায়নি; আবার চেষ্টা করুন।');
}
function syncAdmissionToStudent_(token,data,spreadsheet) {
  if(!data) return {ok:true,skipped:true,message:'ভর্তি রেকর্ড পাওয়া যায়নি।'};
  // Optional explicit workbook lets the admission workflow operate on one
  // tenant database end-to-end; existing callers retain master-workbook behavior.
  const ss=spreadsheet||SpreadsheetApp.getActiveSpreadsheet();
  let form=data && data.FormData;
  if(typeof form==='string'){try{form=JSON.parse(form);}catch(e){form={};}}
  const src=buildStudentFromAdmission_(data,form);
  if(!String(src.StudentID||'').trim()) src.StudentID=generateAdmissionStudentId2026_(ss);
  if(!src.NameBN && !src.StudentID) return {ok:true,skipped:true,message:'ভর্তি রেকর্ডে Student তথ্য পাওয়া যায়নি।'};
  const sh=ensureSheet_(ss,SHEETS.STUDENTS,HEADERS[SHEETS.STUDENTS]);
  ensureTenantSheetColumn_(sh);
  // Ensure workflow columns only after the STUDENTS sheet exists (it may be created above).
  ensureStudentWorkflowColumns_(ss);
  const h=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(String);
  if(h.indexOf('StudentID')<0) return {ok:false,message:'STUDENTS শিটে StudentID কলাম পাওয়া যায়নি; রেকর্ড লেখা হয়নি।'};
  const vals=sh.getDataRange().getValues();
  const tenant=tenantIdentity_(token);
  const idCol=h.indexOf('StudentID'), birthCol=h.indexOf('BirthReg'), nidCol=h.indexOf('NID'), tenantCol=h.indexOf('TenantAccount');
  let existing=-1;
  if(idCol>=0 && src.StudentID){
    const sourceCol=h.indexOf('SourceAccount');
    for(let i=1;i<vals.length;i++){
      if(String(vals[i][idCol]||'').trim()!==String(src.StudentID).trim()) continue;
      const sameTenant=tenant.root || (tenantCol>=0 && String(vals[i][tenantCol]||'')===tenant.key) || (sourceCol>=0 && String(vals[i][sourceCol]||'')===tenant.username);
      if(!sameTenant) return {ok:false,duplicate:true,message:'এই Student ID অন্য প্রতিষ্ঠানে আগে থেকেই ব্যবহৃত হয়েছে। নতুন শিক্ষার্থী তৈরি করা যাবে না।'};
      existing=i+1;break;
    }
  }
  if(existing<0 && src.StudentID){
    const admissionSheet=ss.getSheetByName(SHEETS.ADMISSIONS);
    if(admissionSheet && admissionSheet.getLastRow()>1){
      const admissionValues=admissionSheet.getDataRange().getValues(), admissionHeaders=admissionValues[0].map(String);
      const admissionIdCol=admissionHeaders.indexOf('AdmissionID'), admissionStudentCol=admissionHeaders.indexOf('StudentID'), admissionFormCol=admissionHeaders.indexOf('FormData');
      const ownAdmissionId=String(data.AdmissionID||'').trim();
      for(let i=1;i<admissionValues.length;i++){
        const otherAdmissionId=admissionIdCol>=0?String(admissionValues[i][admissionIdCol]||'').trim():'';
        if(ownAdmissionId && otherAdmissionId===ownAdmissionId) continue;
        let otherStudentId=admissionStudentCol>=0?String(admissionValues[i][admissionStudentCol]||'').trim():'';
        if(!otherStudentId && admissionFormCol>=0 && admissionValues[i][admissionFormCol]){
          let payload=admissionValues[i][admissionFormCol];
          if(typeof payload==='string'){try{payload=JSON.parse(payload);}catch(e){payload={};}}
          otherStudentId=String(payload&&payload.StudentID||'').trim();
        }
        if(otherStudentId===String(src.StudentID).trim()) return {ok:false,duplicate:true,message:'এই Student ID অন্য ভর্তি আবেদনে আগে থেকেই ব্যবহৃত হয়েছে।'};
      }
    }
  }
  if(existing<0 && birthCol>=0 && src.BirthReg) for(let i=1;i<vals.length;i++) if(String(vals[i][birthCol]).trim()===String(src.BirthReg).trim() && (tenant.root || (tenantCol>=0 && String(vals[i][tenantCol]||'')===tenant.key) || (h.indexOf('SourceAccount')>=0 && String(vals[i][h.indexOf('SourceAccount')]||'')===tenant.username))){existing=i+1;break;}
  if(existing<0 && nidCol>=0 && src.NID) for(let i=1;i<vals.length;i++) if(String(vals[i][nidCol]).trim()===String(src.NID).trim() && (tenant.root || (tenantCol>=0 && String(vals[i][tenantCol]||'')===tenant.key) || (h.indexOf('SourceAccount')>=0 && String(vals[i][h.indexOf('SourceAccount')]||'')===tenant.username))){existing=i+1;break;}
  // Match legacy records by their saved form/system IDs before appending any row.
  const formLookupKeys=['FormID','HandwrittenID','handwrittenId','AdmissionFormID','SystemID','AutoID','ID'];
  const formLookupCandidates=[src.FormID,data.AdmissionID,data.FormID,data.HandwrittenID,data.SystemID,data.AutoID]
    .filter(function(v){return String(v==null?'':v).trim()!=='';})
    .map(function(v){return String(v).trim().toLowerCase().replace(/[\s().-]/g,'');});
  if(existing<0 && formLookupCandidates.length){
    for(let i=1;i<vals.length && existing<0;i++){
      const rowTenant=tenantCol>=0?String(vals[i][tenantCol]||''):'';
      const rowSource=h.indexOf('SourceAccount')>=0?String(vals[i][h.indexOf('SourceAccount')]||''):'';
      if(!tenant.root && rowTenant!==tenant.key && rowSource!==tenant.username)continue;
      const matches=formLookupKeys.some(function(key){
        const col=h.indexOf(key);
        if(col<0)return false;
        const saved=String(vals[i][col]||'').trim().toLowerCase().replace(/[\s().-]/g,'');
        return saved!=='' && formLookupCandidates.indexOf(saved)>=0;
      });
      if(matches)existing=i+1;
    }
  }
  if(existing>1 && idCol>=0) src.StudentID=String(vals[existing-1][idCol]||'').trim();
  // FormID uniqueness was validated before the ADMISSIONS row was saved. Do not re-check here:
  // this sync runs after that row exists and must not reject its own linked admission.
  const info=studentSourceInfo_(token);
  const admissionStatus=String(data.Status||'PENDING').trim().toUpperCase();
  const admissionApproved=['APPROVED','ACTIVE','ADMITTED','CONFIRMED'].includes(admissionStatus);
  if(!admissionApproved) info.status='PENDING';
  if(existing>1){
    h.forEach(function(k,j){if(Object.prototype.hasOwnProperty.call(src,k) && String(src[k]??'').trim()!=='') sh.getRange(existing,j+1).setValue(src[k]);});
    const currentStatus=h.indexOf('ApprovalStatus')>=0?String(sh.getRange(existing,h.indexOf('ApprovalStatus')+1).getValue()||'').toUpperCase():'';
    const finalExistingStatus=(currentStatus==='ACTIVE' && info.status==='PENDING')?'ACTIVE':info.status;
    if(h.indexOf('ApprovalStatus')>=0) sh.getRange(existing,h.indexOf('ApprovalStatus')+1).setValue(finalExistingStatus);
    if(h.indexOf('SourceType')>=0) sh.getRange(existing,h.indexOf('SourceType')+1).setValue(info.sourceType);
    if(h.indexOf('SourceAccount')>=0) sh.getRange(existing,h.indexOf('SourceAccount')+1).setValue(info.sourceAccount);
    if(tenantCol>=0) sh.getRange(existing,tenantCol+1).setValue(tenant.key);
    SpreadsheetApp.flush();
    const existingId=String(sh.getRange(existing,idCol+1).getValue());
    let autoDocuments=null;
    try{autoDocuments=ensureAutoPersonDocuments_('STUDENTS',src,existingId,ss)}catch(e){autoDocuments={ok:false,message:String(e&&e.message||e)}}
    return {ok:true,studentId:existingId,created:false,status:info.status,autoDocuments:autoDocuments};
  }
  const serial=nextSerial_(sh), sid=String(src.StudentID||generateAdmissionStudentId2026_(ss));
  const row=h.map(function(k){return k==='Serial'?serial:k==='StudentID'?sid:k==='CreatedAt'?now_():k==='ApprovalStatus'?info.status:k==='SourceType'?info.sourceType:k==='SourceAccount'?info.sourceAccount:k==='TenantAccount'?tenant.key:k==='ApprovedBy'?(info.status==='ACTIVE'?info.sourceAccount:''):k==='ApprovedAt'?(info.status==='ACTIVE'?now_():''):(src[k]??'');});
  sh.appendRow(row);
  SpreadsheetApp.flush();
  let autoDocuments=null;
  try{autoDocuments=ensureAutoPersonDocuments_('STUDENTS',src,String(sid),ss)}catch(e){autoDocuments={ok:false,message:String(e&&e.message||e)}}
  return {ok:true,studentId:String(sid),created:true,status:info.status,autoDocuments:autoDocuments};
}

/**
 * Public login-page admission submit. Public entries remain PENDING.
 * Kept separate from authenticated dashboard admission drafts.
 */
function savePublicAdmissionApplication2026(data) {
  data=data||{};
  let form=data.FormData;
  if(typeof form==='string'){try{form=JSON.parse(form);}catch(e){form={};}}
  if(!form || typeof form!=='object' || Array.isArray(form)) form={};
  const src=buildStudentFromAdmission_(data,form);
  const admissionId=String(data.AdmissionID||data.FormID||'').trim();
  const name=String(src.NameBN||'').trim(), father=String(src.FatherBN||'').trim();
  const dob=String(src.DOB||'').trim(), mobile=String(src.Mobile||src.MobileID||'').trim();
  const studentClass=String(src.Class||'').trim(), address=String(src.Address||'').trim();
  if(!admissionId) return {ok:false,message:'আবেদন নম্বর পাওয়া যায়নি।'};
  if(!name||!father||!dob||!mobile||!studentClass||!address) return {ok:false,message:'নাম, পিতার নাম, জন্মতারিখ, মোবাইল, শ্রেণি ও ঠিকানা পূরণ করুন।'};
  if(admissionId.length>80||name.length>150||mobile.length>30) return {ok:false,message:'প্রদত্ত তথ্যের দৈর্ঘ্য সঠিক নয়।'};
  const lock=LockService.getScriptLock();
  if(!lock.tryLock(15000)) return {ok:false,message:'একই সময়ে অন্য আবেদন জমা হচ্ছে। কিছুক্ষণ পর আবার চেষ্টা করুন।'};
  try {
    const ss=SpreadsheetApp.getActiveSpreadsheet();
    const admissionSheet=ss.getSheetByName(SHEETS.ADMISSIONS)||ensureSheet_(ss,SHEETS.ADMISSIONS,HEADERS[SHEETS.ADMISSIONS]);
    const studentSheet=ss.getSheetByName(SHEETS.STUDENTS)||ensureSheet_(ss,SHEETS.STUDENTS,HEADERS[SHEETS.STUDENTS]);
    ensureTenantSheetColumn_(admissionSheet); ensureTenantSheetColumn_(studentSheet); ensureStudentWorkflowColumns_();
    const ah=admissionSheet.getRange(1,1,1,admissionSheet.getLastColumn()).getValues()[0].map(String);
    const av=admissionSheet.getDataRange().getDisplayValues(), aidCol=ah.indexOf('AdmissionID');
    if(aidCol>=0&&av.slice(1).some(function(row){return String(row[aidCol]||'').trim().toLowerCase()===admissionId.toLowerCase();}))
      return {ok:false,duplicate:true,message:'এই আবেদন নম্বরটি ইতিমধ্যে ব্যবহৃত হয়েছে। নতুন হাতে লেখা আইডি নম্বর দিন।'};
    src.StudentID=generateAdmissionStudentId2026_();
    src.FormID=String(src.FormID||admissionId);
    data.AdmissionID=admissionId; data.StudentID=src.StudentID; data.Status='PENDING'; data.TenantAccount='PUBLIC_LOGIN';
    data.FormData=JSON.stringify(Object.assign({},form,{StudentID:src.StudentID}));
    const admissionSerial=nextSerial_(admissionSheet);
    admissionSheet.appendRow(ah.map(function(key){
      if(key==='Serial')return admissionSerial;
      if(key==='CreatedAt')return now_();
      if(key==='TenantAccount')return 'PUBLIC_LOGIN';
      if(key==='Status')return 'PENDING';
      if(key==='AdmissionID')return admissionId;
      if(key==='StudentID')return src.StudentID;
      if(key==='FormData')return data.FormData;
      return data[key]!==undefined?data[key]:'';
    }));
    const sh=studentSheet, shHeaders=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(String), serial=nextSerial_(sh);
    sh.appendRow(shHeaders.map(function(key){
      if(key==='Serial')return serial;
      if(key==='StudentID')return src.StudentID;
      if(key==='CreatedAt')return now_();
      if(key==='ApprovalStatus')return 'PENDING';
      if(key==='SourceType')return 'PUBLIC_ADMISSION';
      if(key==='SourceAccount'||key==='TenantAccount')return 'PUBLIC_LOGIN';
      if(key==='ApprovedBy'||key==='ApprovedAt')return '';
      if(key==='AcademicYear')return String(data.Session||new Date().getFullYear());
      return src[key]!==undefined?src[key]:'';
    }));
    SpreadsheetApp.flush();
    let autoDocuments=null;
    try{autoDocuments=ensureAutoPersonDocuments_('STUDENTS',src,src.StudentID);}catch(e){autoDocuments={ok:false,message:String(e&&e.message||e)};}
    return {ok:true,row:{AdmissionID:admissionId,StudentID:src.StudentID},studentWorkflow:{studentId:src.StudentID,created:true,status:'PENDING'},admissionId:admissionId,studentId:src.StudentID,status:'PENDING',autoDocuments:autoDocuments,message:'ভর্তি আবেদন সফলভাবে সংরক্ষিত হয়েছে।'};
  } catch(err) {
    return {ok:false,message:'ভর্তি আবেদন সংরক্ষণ করা যায়নি: '+String(err&&err.message||err)};
  } finally { lock.releaseLock(); }
}

function saveAdmissionDraft2026(token,data,action) {
  return withStudentIdentityLock_(function(){return saveAdmissionDraft2026Unlocked_(token,data,action);});
}
function saveAdmissionDraft2026Unlocked_(token,data,action) {
  auth_(token);
  requireFeature_(token,'admission');
  data=data||{};
  action=String(action||'SAVE').toUpperCase();
  const ss=mediaSpreadsheetForToken2026_(token);
  const sh=ss.getSheetByName(SHEETS.ADMISSIONS)||ensureSheet_(ss,SHEETS.ADMISSIONS,HEADERS.ADMISSIONS);
  ensureTenantSheetColumn_(sh);
  const tenant=tenantIdentity_(token);
  const admissionId=String(data.AdmissionID||data.FormID||'').trim();
  if(!admissionId)return {ok:false,message:'আবেদন ID তৈরি হয়নি।'};
  const headers=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(String);
  const values=sh.getDataRange().getValues();
  const displayValues=sh.getDataRange().getDisplayValues();
  const idCol=headers.indexOf('AdmissionID'),statusCol=headers.indexOf('Status');
  let rowNum=-1;
  const normAdmissionLookup_=function(v){return String(v==null?'':v).trim().toLowerCase();};
  const wantedAdmissionLookup_=normAdmissionLookup_(admissionId);
  for(let i=1;i<values.length;i++){
    const rowTenant=headers.indexOf('TenantAccount')>=0?String(values[i][headers.indexOf('TenantAccount')]||''):'';
    if(!tenant.root && rowTenant!==tenant.key)continue;
    if(idCol>=0&&normAdmissionLookup_(displayValues[i][idCol])===wantedAdmissionLookup_){rowNum=i+1;break;}
    if(action==='LOAD'){
      const directIdKeys=['StudentID','FormID','HandwrittenID','handwrittenId','AdmissionFormID','SystemID','AutoID','ID'];
      if(directIdKeys.some(function(key){const col=headers.indexOf(key);return col>=0&&normAdmissionLookup_(displayValues[i][col])===wantedAdmissionLookup_;})){rowNum=i+1;break;}

      const fdCol=headers.indexOf('FormData');
      let payload={};
      if(fdCol>=0&&values[i][fdCol]){try{payload=typeof values[i][fdCol]==='string'?JSON.parse(values[i][fdCol]):values[i][fdCol];}catch(e){payload={};}}
      const flat={};
      const mergeLookup_=function(o){Object.keys(o||{}).forEach(function(k){const v=o[k];if(v&&typeof v==='object'&&!Array.isArray(v))mergeLookup_(v);else if(v!==''&&v!=null)flat[k]=v;});};
      if(payload&&typeof payload==='object')mergeLookup_(payload);
      const idKeys=['StudentID','studentId','FormID','formId','HandwrittenID','handwrittenId','AdmissionFormID','SystemID','systemId','AutoID','autoId','ID'];
      if(idKeys.some(function(k){return normAdmissionLookup_(flat[k])===wantedAdmissionLookup_;})){rowNum=i+1;break;}
    }
  }
  // A matching AdmissionID can be an existing incomplete draft being edited,
  // but must not silently overwrite an already submitted/cancelled application.
  if(rowNum>1 && action!=='LOAD' && action!=='CANCEL' && data.EditExisting!==true){
    const duplicateMessage='এই আইডিটি ইতিপূর্বে ব্যবহার হয়েছে। অনুগ্রহ করে নতুন আইডি লিখুন।';
    const existingStatus=statusCol>=0?String(values[rowNum-1][statusCol]||'INCOMPLETE').trim().toUpperCase():'INCOMPLETE';
    if(existingStatus!=='INCOMPLETE') return {ok:false,duplicate:true,message:duplicateMessage,duplicateIn:SHEETS.ADMISSIONS};
    const formColForDuplicate=headers.indexOf('FormData');
    let existingForm={};
    if(formColForDuplicate>=0 && values[rowNum-1][formColForDuplicate]){
      const oldPayload=values[rowNum-1][formColForDuplicate];
      try{existingForm=typeof oldPayload==='string'?JSON.parse(oldPayload):oldPayload;}catch(e){existingForm={};}
    }
    let incomingForm={};
    if(data.FormData){
      try{incomingForm=typeof data.FormData==='string'?JSON.parse(data.FormData):data.FormData;}catch(e){incomingForm={};}
    }
    const identityKeys=['NameBN','DOB','Mobile','Email'];
    const changedIdentity=identityKeys.some(function(key){
      const oldValue=String(existingForm[key]||'').trim().toLowerCase();
      const newValue=String(incomingForm[key]||'').trim().toLowerCase();
      return oldValue && newValue && oldValue!==newValue;
    });
    if(changedIdentity) return {ok:false,duplicate:true,message:duplicateMessage,duplicateIn:SHEETS.ADMISSIONS};
  }
  if(action==='LOAD'){
    if(rowNum<2){
      // Fall back to the existing student master so an old StudentID/FormID can load for editing.
      const studentSheet=ss.getSheetByName(SHEETS.STUDENTS);
      if(studentSheet && studentSheet.getLastRow()>1){
        const studentValues=studentSheet.getDataRange().getValues();
        const studentDisplayValues=studentSheet.getDataRange().getDisplayValues();
        const studentHeaders=studentValues[0].map(String);
        const studentLookupKeys=['StudentID','studentId','FormID','formId','HandwrittenID','handwrittenId','AdmissionFormID','SystemID','systemId','AutoID','autoId','ID'];
        for(let si=1;si<studentValues.length;si++){
          const studentRow=studentValues[si];
          const studentDisplayRow=studentDisplayValues[si];
          const matched=studentLookupKeys.some(function(key){
            const col=studentHeaders.indexOf(key);
            return col>=0 && normAdmissionLookup_(studentDisplayRow[col])===wantedAdmissionLookup_;
          });
          if(matched){
            const studentData={};
            studentHeaders.forEach(function(key,col){studentData[key]=studentRow[col];});
            const normalizedStudentData=buildStudentFromAdmission_({},studentData);
            Object.keys(normalizedStudentData).forEach(function(key){if(normalizedStudentData[key]!==''&&normalizedStudentData[key]!=null)studentData[key]=normalizedStudentData[key];});
            const hasStudentDetails=['NameBN','StudentNameBN','Name','DOB','BirthDate','FatherBN','FatherName','Mobile','Class','Address'].some(function(key){return String(studentData[key]||'').trim()!=='';});
            if(!hasStudentDetails)return {ok:false,found:false,message:'আইডি দিয়ে STUDENTS রেকর্ড পাওয়া গেছে, কিন্তু নাম/জন্মতারিখ/অভিভাবক/যোগাযোগ/শ্রেণির তথ্য ফাঁকা। সংশ্লিষ্ট রেকর্ডের কলাম যাচাই করতে হবে।'};
            return {ok:true,found:true,admissionId:String(studentData.FormID||studentData.StudentID||admissionId),status:String(studentData.ApprovalStatus||'EXISTING'),formData:studentData,source:'STUDENTS',message:'পুরাতন শিক্ষার্থী রেকর্ড লোড হয়েছে। সম্পাদনা করে সংরক্ষণ করুন।'};
          }
        }
      }
      return {ok:false,found:false,message:'এই আইডি দিয়ে ADMISSIONS ও STUDENTS—দুই জায়গাতেই রেকর্ড মেলেনি। আইডির বানান/সংখ্যা ঠিক আছে কি না দেখুন; পুরোনো রেকর্ড অন্য শিটে বা অন্য কলামে থাকলে সেই কলামের নামসহ জানাতে হবে।'};
    }
    const formCol=headers.indexOf('FormData');
    let formData={};
    if(formCol>=0){const raw=values[rowNum-1][formCol];if(raw){try{formData=typeof raw==='string'?JSON.parse(raw):raw;}catch(parseError){return {ok:false,found:false,message:'সংরক্ষিত ফর্মের তথ্য পড়া যায়নি; প্রশাসকের সহায়তা নিন।'};}}}
    if(!formData || typeof formData!=='object' || Array.isArray(formData)) formData={};
    // Merge the student master with the admission form so a partial/empty old FormData
    // cannot cause the search window to open an otherwise blank form.
    let mergedFormData={};
    const studentSheetForMerge=ss.getSheetByName(SHEETS.STUDENTS);
    let mergedStudentFound=false;
    if(studentSheetForMerge && studentSheetForMerge.getLastRow()>1){
      const sv=studentSheetForMerge.getDataRange().getValues();
      const sdv=studentSheetForMerge.getDataRange().getDisplayValues();
      const shd=sv[0].map(String);
      const directStudentCol=headers.indexOf('StudentID');
      const directFormCol=headers.indexOf('FormID');
      const idCandidates=[admissionId,
        directStudentCol>=0?values[rowNum-1][directStudentCol]:'',
        directFormCol>=0?values[rowNum-1][directFormCol]:'',
        formData.StudentID,formData.studentId,formData.FormID,formData.formId,
        formData.HandwrittenID,formData.handwrittenId,formData.AdmissionFormID,
        formData.SystemID,formData.AutoID,formData.ID]
        .filter(function(v){return String(v==null?'':v).trim()!=='';})
        .map(normAdmissionLookup_);
      const studentKeys=['StudentID','studentId','FormID','formId','HandwrittenID','handwrittenId','AdmissionFormID','SystemID','AutoID','ID'];
      for(let si=1;si<sv.length && !mergedStudentFound;si++){
        const sr=sv[si];
        const sdr=sdv[si];
        const matched=studentKeys.some(function(key){
          const col=shd.indexOf(key);
          return col>=0 && normAdmissionLookup_(sdr[col])!=='' && idCandidates.indexOf(normAdmissionLookup_(sdr[col]))>=0;
        });
        if(matched){
          shd.forEach(function(key,col){mergedFormData[key]=sr[col];});
          const normalizedStudentFields=buildStudentFromAdmission_({},mergedFormData);
          Object.keys(normalizedStudentFields).forEach(function(key){if(normalizedStudentFields[key]!==''&&normalizedStudentFields[key]!=null)mergedFormData[key]=normalizedStudentFields[key];});
          mergedStudentFound=true;
        }
      }
    }
    Object.keys(formData).forEach(function(key){if(formData[key]!==''&&formData[key]!=null)mergedFormData[key]=formData[key];});
    if(!Object.keys(mergedFormData).length) mergedFormData=formData;
    const hasAdmissionDetails=['NameBN','StudentNameBN','Name','DOB','BirthDate','FatherBN','FatherName','Mobile','Class','Address'].some(function(key){return String(mergedFormData[key]||'').trim()!=='';});
    if(!hasAdmissionDetails)return {ok:false,found:false,message:'আইডি মিলে একটি ভর্তি রেকর্ড পাওয়া গেছে, কিন্তু তাতে ব্যবহারযোগ্য শিক্ষার্থী তথ্য নেই এবং STUDENTS তালিকাতেও মেলানো যায়নি। রেকর্ডের FormData/আইডি কলাম যাচাই করতে হবে।'};
    return {ok:true,found:true,admissionId:String(idCol>=0?values[rowNum-1][idCol]:admissionId),status:statusCol>=0?String(values[rowNum-1][statusCol]||'INCOMPLETE'):'INCOMPLETE',formData:mergedFormData,source:mergedStudentFound?'ADMISSIONS+STUDENTS':'ADMISSIONS',message:mergedStudentFound?'ভর্তি ও শিক্ষার্থী মাস্টারের তথ্য মিলিয়ে ফর্ম লোড হয়েছে।':'সংরক্ষিত ভর্তি ফর্ম লোড হয়েছে।'};
  }
  if(action==='CANCEL'){
    if(rowNum<2)return {ok:true,cancelled:true,message:'আবেদন বাতিল করা হয়েছে।'};
    if(statusCol>=0)sh.getRange(rowNum,statusCol+1).setValue('CANCELLED');
    SpreadsheetApp.flush();
    return {ok:true,cancelled:true,admissionId:admissionId,message:'আবেদন বাতিল করা হয়েছে।'};
  }
  // If an old STUDENTS record was loaded by StudentID/handwritten ID and there is no
  // corresponding ADMISSIONS row, update that exact student instead of appending a duplicate.
  let incomingFormForExisting=data.FormData;
  if(typeof incomingFormForExisting==='string'){try{incomingFormForExisting=JSON.parse(incomingFormForExisting);}catch(e){incomingFormForExisting={};}}
  if(!incomingFormForExisting || typeof incomingFormForExisting!=='object') incomingFormForExisting={};
  const editCandidates=[admissionId,data.StudentID,data.FormID,data.HandwrittenID,data.handwrittenId,data.AutoID,data.SystemID,
    incomingFormForExisting.StudentID,incomingFormForExisting.studentId,incomingFormForExisting.FormID,incomingFormForExisting.formId,
    incomingFormForExisting.HandwrittenID,incomingFormForExisting.handwrittenId,incomingFormForExisting.AdmissionFormID,
    incomingFormForExisting.AutoID,incomingFormForExisting.SystemID].filter(function(v){return String(v==null?'':v).trim()!=='';})
    .map(normAdmissionLookup_);
  let existingStudentRow=-1, existingStudentHeaders=[], existingStudentValues=[], existingStudentId='';
  const existingStudentSheet=ss.getSheetByName(SHEETS.STUDENTS);
  if(existingStudentSheet && existingStudentSheet.getLastRow()>1 && rowNum<2){
    existingStudentValues=existingStudentSheet.getDataRange().getValues();
    var existingStudentDisplayValues=existingStudentSheet.getDataRange().getDisplayValues();
    existingStudentHeaders=existingStudentValues[0].map(String);
    const studentLookupColumns=['StudentID','FormID','HandwrittenID','handwrittenId','AdmissionFormID','SystemID','AutoID','ID'];
    for(let si=1;si<existingStudentValues.length && existingStudentRow<0;si++){
      const sr=existingStudentValues[si];
      const sdr=existingStudentDisplayValues[si];
      const hit=studentLookupColumns.some(function(key){
        const col=existingStudentHeaders.indexOf(key);
        return col>=0 && editCandidates.indexOf(normAdmissionLookup_(sdr[col]))>=0 && normAdmissionLookup_(sdr[col])!=='';
      });
      if(hit){existingStudentRow=si+1;const sidCol=existingStudentHeaders.indexOf('StudentID');existingStudentId=sidCol>=0?String(sr[sidCol]||'').trim():'';}
    }
  }
  if(rowNum<2 && existingStudentRow>1 && (data.EditExisting===true || action!=='LOAD')){
    if(existingStudentId) data.StudentID=existingStudentId;
    if(!data.FormID) data.FormID=String(incomingFormForExisting.FormID||incomingFormForExisting.HandwrittenID||admissionId).trim();
    if(!data.AdmissionID) data.AdmissionID=admissionId;
    incomingFormForExisting.StudentID=existingStudentId||incomingFormForExisting.StudentID||'';
    if(!incomingFormForExisting.FormID) incomingFormForExisting.FormID=data.FormID;
    data.FormData=incomingFormForExisting;
    const existingIdentity=buildStudentFromAdmission_(data,incomingFormForExisting);
    const existingFormCheck=checkUniqueHandwrittenFormId_(existingIdentity.FormID,SHEETS.STUDENTS,
      existingStudentValues[existingStudentRow-1][existingStudentHeaders.indexOf('Serial')>=0?existingStudentHeaders.indexOf('Serial'):0],
      existingIdentity,admissionId,ss);
    if(!existingFormCheck.ok) return existingFormCheck;
    const updateResult=syncAdmissionToStudent_(token,data,ss);
    if(!updateResult || updateResult.ok!==true || updateResult.created===true){
      return {ok:false,message:'পুরাতন শিক্ষার্থীর রেকর্ড আপডেট করা যায়নি; নতুন ডুপ্লিকেট তৈরি করা হয়নি।',details:updateResult||null};
    }
    return {ok:true,updatedExistingStudent:true,created:false,studentId:String(updateResult.studentId||existingStudentId),
      admissionId:admissionId,message:'পুরাতন শিক্ষার্থীর একই রেকর্ডে পরিবর্তিত তথ্য সংরক্ষিত হয়েছে; নতুন ডুপ্লিকেট তৈরি হয়নি।'};
  }
  const finalizing=action==='FINALIZE';
  let admissionFormData=data.FormData;
  if(typeof admissionFormData==='string'){try{admissionFormData=JSON.parse(admissionFormData);}catch(e){admissionFormData={};}}
  const admissionPerson=buildStudentFromAdmission_(data,admissionFormData);
  const admissionFormCheck=checkUniqueHandwrittenFormId_(admissionPerson.FormID,'','',admissionPerson,admissionId,ss);
  if(!admissionFormCheck.ok) return admissionFormCheck;
  data.Status=finalizing?'PENDING':'INCOMPLETE';
  data.AdmissionID=admissionId;
  data.TenantAccount=tenant.key;
  const row=headers.map(function(h){return h==='Serial'?(rowNum>1?values[rowNum-1][0]:nextSerial_(sh)):h==='CreatedAt'?(rowNum>1?values[rowNum-1][headers.indexOf('CreatedAt')]:now_()):(data[h]!==undefined?data[h]:'');});
  const previousAdmissionRow=rowNum>1?values[rowNum-1].slice():null;
  if(rowNum>1)sh.getRange(rowNum,1,1,headers.length).setValues([row]);else{sh.appendRow(row);rowNum=sh.getLastRow();}
  SpreadsheetApp.flush();
  if(!finalizing)return {ok:true,draft:true,admissionId:admissionId,status:'INCOMPLETE',message:'অসম্পূর্ণ আবেদন খসড়া হিসেবে সংরক্ষিত হয়েছে; পরে সম্পাদনা বা বাতিল করা যাবে।'};
  const workflow=syncAdmissionToStudent_(token,data,ss);
  if(!workflow || workflow.ok!==true){
    if(previousAdmissionRow) sh.getRange(rowNum,1,1,headers.length).setValues([previousAdmissionRow]);
    else sh.deleteRow(rowNum);
    SpreadsheetApp.flush();
    return {ok:false,message:(workflow&&workflow.message)||'ভর্তি আবেদন থেকে শিক্ষার্থী তৈরি/সমন্বয় করা যায়নি।',details:workflow||null};
  }
  const sid=String((workflow&&workflow.studentId)||data.StudentID||'').trim();
  if(sid&&headers.indexOf('StudentID')>=0)sh.getRange(rowNum,headers.indexOf('StudentID')+1).setValue(sid);
  SpreadsheetApp.flush();
  return {ok:true,row:{AdmissionID:admissionId,StudentID:sid},studentWorkflow:workflow,status:'PENDING',message:'ভর্তি আবেদন সংরক্ষিত হয়েছে; প্রশাসনিক অনুমোদন ও পেমেন্ট যাচাই প্রযোজ্য।'};
}

function listAllTenantStudentsForSuperAdmin2026_() {
  const master=masterSpreadsheet_(), rows=[];
  const append=function(ss,source){
    ensureStudentWorkflowColumns_(ss);
    const items=listRowsFromSpreadsheet_(ss,SHEETS.STUDENTS,10000);
    items.forEach(function(item){item.ApprovalDatabaseSource=source;rows.push(item);});
  };
  append(master,'MASTER');
  [SHEETS.ADMINS,SHEETS.MADRASAS].forEach(function(name){
    const registry=master.getSheetByName(name);
    if(!registry||registry.getLastRow()<2)return;
    const values=registry.getDataRange().getValues(),headers=values[0].map(function(x){return String(x||'').trim();});
    const dbCol=headers.indexOf('TenantSpreadsheetId'),statusCol=headers.indexOf('TenantDatabaseStatus');
    for(let i=1;i<values.length;i++){
      const dbId=dbCol>=0?String(values[i][dbCol]||'').trim():'';
      const dbStatus=statusCol>=0?String(values[i][statusCol]||'').trim().toUpperCase():'';
      if(!dbId||dbStatus!=='ACTIVE')continue;
      const tenant=SpreadsheetApp.openById(dbId);
      append(tenant,name+':'+String(values[i][headers.indexOf('Username')]||''));
    }
  });
  return rows;
}
function getStudentMasterList(token,status) {
  const session=auth_(token);
  const root=isSuperAdminSession_(token);
  let rows=root?listAllTenantStudentsForSuperAdmin2026_():listRows_(SHEETS.STUDENTS,token,10000);
  // Admin/Madrasa শুধু নিজের SourceAccount-এর রেকর্ড দেখবে।
  if(!root) {
    const account=String(session.username||'').trim();
    rows=rows.filter(function(r){return String(r.SourceAccount||'').trim()===account;});
  }
  if(status) rows=rows.filter(function(r){return String(r.ApprovalStatus||'ACTIVE').toUpperCase()===String(status).toUpperCase();});
  return {ok:true,rows:rows,count:rows.length};
}
function getPendingStudents(token) {
  if(!isSuperAdmin_(token)) return {ok:false,message:'শুধু Super Admin Pending Student অনুমোদন করতে পারবেন।'};
  return getStudentMasterList(token,'PENDING');
}
function findStudentApprovalSpreadsheet2026_(studentId) {
  const master=masterSpreadsheet_(), requested=String(studentId||'').trim(), targets=[];
  const matches=function(ss){
    const sh=ss.getSheetByName(SHEETS.STUDENTS);
    if(!sh||sh.getLastRow()<2)return false;
    const values=sh.getDataRange().getValues(),headers=values[0].map(function(x){return String(x||'').trim();});
    const idCol=headers.indexOf('StudentID'),signalCol=headers.indexOf('STD-সংকেত');
    return values.some(function(row,i){return i>0&&((idCol>=0&&String(row[idCol]||'').trim()===requested)||(signalCol>=0&&String(row[signalCol]||'').trim()===requested));});
  };
  if(matches(master))targets.push(master);
  [SHEETS.ADMINS,SHEETS.MADRASAS].forEach(function(name){
    const registry=master.getSheetByName(name);
    if(!registry||registry.getLastRow()<2)return;
    const values=registry.getDataRange().getValues(),headers=values[0].map(function(x){return String(x||'').trim();});
    const dbCol=headers.indexOf('TenantSpreadsheetId'),statusCol=headers.indexOf('TenantDatabaseStatus');
    for(let i=1;i<values.length;i++){
      const dbId=dbCol>=0?String(values[i][dbCol]||'').trim():'';
      const dbStatus=statusCol>=0?String(values[i][statusCol]||'').trim().toUpperCase():'';
      if(!dbId||dbStatus!=='ACTIVE')continue;
      const tenant=SpreadsheetApp.openById(dbId);
      if(matches(tenant))targets.push(tenant);
    }
  });
  if(targets.length>1)throw new Error('STUDENT_ID_AMBIGUOUS_ACROSS_DATABASES');
  return targets.length?targets[0]:null;
}
function approveStudent(token,studentId,status,spreadsheet) {
  if(!isSuperAdmin_(token)) return {ok:false,message:'শুধু Super Admin Student অনুমোদন করতে পারবেন।'};
  let approvalSs=spreadsheet;
  if(!approvalSs){
    try{approvalSs=findStudentApprovalSpreadsheet2026_(studentId);}
    catch(e){return {ok:false,message:'Student-এর Database নির্ধারণ করা যায়নি। '+String(e&&e.message||e)};}
  }
  if(!approvalSs)return {ok:false,message:'মাস্টার বা ACTIVE Tenant Database-এ Student পাওয়া যায়নি।'};
  ensureStudentWorkflowColumns_(approvalSs);
  const sh=approvalSs.getSheetByName(SHEETS.STUDENTS);
  const vals=sh.getDataRange().getValues(), h=vals[0].map(String), idCol=h.indexOf('StudentID'), stdCol=h.indexOf('STD-সংকেত');
  const idx=vals.findIndex(function(r,i){return i>0 && ((idCol>=0 && String(r[idCol]||'').trim()===String(studentId).trim()) || (stdCol>=0 && String(r[stdCol]||'').trim()===String(studentId).trim()));});
  if(idx<1) return {ok:false,message:'Student পাওয়া যায়নি।'};
  const finalStatus=String(status||'ACTIVE').toUpperCase();
  if(h.indexOf('ApprovalStatus')>=0) sh.getRange(idx+1,h.indexOf('ApprovalStatus')+1).setValue(finalStatus);
  if(h.indexOf('ApprovedBy')>=0) sh.getRange(idx+1,h.indexOf('ApprovedBy')+1).setValue(sessionUser_(token));
  if(h.indexOf('ApprovedAt')>=0) sh.getRange(idx+1,h.indexOf('ApprovedAt')+1).setValue(now_());
  SpreadsheetApp.flush();
  let autoDocuments=null;
  try{
    const approvedPerson=objectFrom_(h,sh.getRange(idx+1,1,1,h.length).getValues()[0]);
    autoDocuments=ensureAutoPersonDocuments_('STUDENTS',approvedPerson,String(studentId),approvalSs);
  }catch(e){autoDocuments={ok:false,message:String(e&&e.message||e)};}
  log_(sessionUser_(token),'approve','STUDENT',String(studentId)+' | '+finalStatus);
  return {ok:true,message:'Student '+studentId+' '+finalStatus+' করা হয়েছে।',studentId:String(studentId),status:finalStatus,autoDocuments:autoDocuments};
}
function approveStudentAdmission(token,admissionOrStudentId) {
  return withStudentIdentityLock_(function(){return approveStudentAdmissionUnlocked_(token,admissionOrStudentId);});
}
function findStudentAdmissionApprovalTarget2026_(requestedId) {
  const master=masterSpreadsheet_();
  const masterAdmission=findByInSpreadsheet_(master,SHEETS.ADMISSIONS,'AdmissionID',requestedId) ||
    findByInSpreadsheet_(master,SHEETS.ADMISSIONS,'StudentID',requestedId);
  if(masterAdmission) return {spreadsheet:master,admission:masterAdmission,source:'MASTER'};
  const targets=[];
  [SHEETS.ADMINS,SHEETS.MADRASAS].forEach(function(registryName){
    const registry=master.getSheetByName(registryName);
    if(!registry||registry.getLastRow()<2)return;
    const values=registry.getDataRange().getValues(),headers=values[0].map(function(v){return String(v||'').trim();});
    const idCol=headers.indexOf('TenantSpreadsheetId'),statusCol=headers.indexOf('TenantDatabaseStatus');
    for(let i=1;i<values.length;i++){
      const databaseId=idCol>=0?String(values[i][idCol]||'').trim():'';
      const databaseStatus=statusCol>=0?String(values[i][statusCol]||'').trim().toUpperCase():'';
      if(!databaseId||databaseStatus!=='ACTIVE')continue;
      const tenantSs=SpreadsheetApp.openById(databaseId);
      const admission=findByInSpreadsheet_(tenantSs,SHEETS.ADMISSIONS,'AdmissionID',requestedId) ||
        findByInSpreadsheet_(tenantSs,SHEETS.ADMISSIONS,'StudentID',requestedId);
      if(admission)targets.push({spreadsheet:tenantSs,admission:admission,source:registryName});
    }
  });
  if(targets.length>1) throw new Error('ADMISSION_ID_AMBIGUOUS_ACROSS_TENANTS');
  return targets.length?targets[0]:null;
}

function approveStudentAdmissionUnlocked_(token,admissionOrStudentId) {
  if(!isSuperAdmin_(token)) return {ok:false,message:'শুধু Super Admin Student অনুমোদন করতে পারবেন।'};
  const requestedId=String(admissionOrStudentId||'').trim();
  if(!requestedId) return {ok:false,message:'ভর্তি/শিক্ষার্থী ID পাওয়া যায়নি।'};
  let target=null;
  try{target=findStudentAdmissionApprovalTarget2026_(requestedId);}
  catch(e){return {ok:false,message:'ভর্তি আবেদন কোন প্রতিষ্ঠানের তা নির্দিষ্ট করা যায়নি। '+String(e&&e.message||e)};}
  const ss=target?target.spreadsheet:masterSpreadsheet_();
  const admissionSheet=ss.getSheetByName(SHEETS.ADMISSIONS);
  let admissionRow=-1,admissionHeaders=[],admissionData=null,studentId='';
  if(target&&admissionSheet&&admissionSheet.getLastRow()>1){
    const values=admissionSheet.getDataRange().getValues();
    admissionHeaders=values[0].map(function(x){return String(x||'').trim();});
    const admissionIdCol=admissionHeaders.indexOf('AdmissionID'),studentCol=admissionHeaders.indexOf('StudentID');
    admissionRow=values.findIndex(function(row,i){return i>0&&((admissionIdCol>=0&&String(row[admissionIdCol]||'').trim()===requestedId)||(studentCol>=0&&String(row[studentCol]||'').trim()===requestedId));});
    if(admissionRow>0)admissionData=objectFrom_(admissionHeaders,values[admissionRow]);
    studentId=admissionData&&studentCol>=0?String(admissionData.StudentID||'').trim():'';
  }
  if(!target){
    studentId=requestedId;
    const masterStudent=findByInSpreadsheet_(ss,SHEETS.STUDENTS,'StudentID',studentId);
    if(!masterStudent)return {ok:false,message:'মাস্টার বা ACTIVE Tenant Database-এ ভর্তি আবেদন পাওয়া যায়নি।'};
  } else if(!studentId) {
    return {ok:false,message:'Tenant Database-এ ভর্তি আবেদনের StudentID নেই। নিরাপত্তার জন্য Super Admin অনুমোদনের সময় নতুন ID তৈরি করা হয়নি।'};
  }
  let student=findByInSpreadsheet_(ss,SHEETS.STUDENTS,'StudentID',studentId);
  if(!student && target && target.source==='MASTER' && admissionData) {
    const synced=syncAdmissionToStudent_(token,admissionData,ss);
    if(!synced||synced.ok!==true)return {ok:false,message:(synced&&synced.message)||'মাস্টার ভর্তি আবেদন থেকে Student সমন্বয় করা যায়নি।',details:synced||null};
    studentId=String(synced.studentId||studentId).trim();
    student=findByInSpreadsheet_(ss,SHEETS.STUDENTS,'StudentID',studentId);
  }
  if(!student)return {ok:false,message:'একই প্রতিষ্ঠানের STUDENTS শিটে StudentID পাওয়া যায়নি: '+studentId};
  const result=approveStudent(token,studentId,'ACTIVE',ss);
  if(result&&result.ok&&admissionRow>0){
    const statusCol=admissionHeaders.indexOf('Status'),studentCol=admissionHeaders.indexOf('StudentID');
    if(studentCol>=0)admissionSheet.getRange(admissionRow+1,studentCol+1).setValue(studentId);
    if(statusCol>=0)admissionSheet.getRange(admissionRow+1,statusCol+1).setValue('APPROVED');
    SpreadsheetApp.flush();
    result.admissionId=requestedId;
    result.studentId=studentId;
    result.message='✅ ভর্তি অনুমোদন সফল। সংশ্লিষ্ট প্রতিষ্ঠানের ADMISSIONS ও STUDENTS—উভয় শিটে StudentID: '+studentId;
    result.database=target.source;
  }
  return result;
}

function getExamCandidateList(token,exam,className) {
  auth_(token); ensureStudentWorkflowColumns_();
  let students=listRows_(SHEETS.STUDENTS,token,10000).filter(function(s){return String(s.ApprovalStatus||'ACTIVE').toUpperCase()==='ACTIVE';});
  if(className) students=students.filter(function(s){return String(s.Class||'').trim()===String(className).trim();});
  const regs=listRows_(SHEETS.EXAM_REG,token,10000).filter(function(r){return !exam||String(r.Exam||'').trim()===String(exam).trim();});
  const registered={}; regs.forEach(function(r){registered[String(r.StudentID||'')]=r;});
  return {ok:true,exam:String(exam||''),className:String(className||''),rows:students.map(function(s){return {student:s,registered:!!registered[String(s.StudentID||'')],registration:registered[String(s.StudentID||'')]||null};}),count:students.length};
}
function registerExamCandidate(token,studentId,exam,className,branch) {
  return withExamRegistrationLock_(function(){
    return registerExamCandidateUnlocked_(token,studentId,exam,className,branch);
  });
}
function registerExamCandidateUnlocked_(token,studentId,exam,className,branch) {
  auth_(token); requireFeature_(token,'exam');
  const inputId=String(studentId||'').trim(), ex=String(exam||'').trim();
  if(!inputId||!ex) return {ok:false,message:'ভর্তি ফর্মের যেকোনো ID, মোবাইল/ইমেইল ও পরীক্ষা আবশ্যক।'};
  const resolved=resolveAdmissionIdentifier_(inputId);
  const id=String(resolved.studentId||inputId).trim();
  const student=(listRows_(SHEETS.STUDENTS,token,10000).find(function(r){return String(r.StudentID||'').trim()===id;})||null);
  if(!student) return {ok:false,message:'এই Student ID-তে আপনার প্রতিষ্ঠানের অনুমোদিত শিক্ষার্থী পাওয়া যায়নি।'};

  if(String(student.ApprovalStatus||'ACTIVE').toUpperCase()!=='ACTIVE') return {ok:false,message:'Student এখনো Super Admin অনুমোদন পায়নি।'};
  const old=listRows_(SHEETS.EXAM_REG,token,10000).find(function(r){return String(r.StudentID)===id&&String(r.Exam)===ex;});
  if(old) return {ok:true,duplicate:true,examRegId:old.ExamRegID,message:'এই Student ইতিমধ্যে পরীক্ষায় যুক্ত আছে।'};
  const ss=mediaSpreadsheetForToken2026_(token);
  const sh=ss.getSheetByName(SHEETS.EXAM_REG);
  const serial=nextSerial_(sh), regId='EX-'+String(serial).padStart(4,'0');
  ensureTenantSheetColumn_(sh);
  const h=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(String);
  const rowData={Serial:serial,ExamRegID:regId,StudentID:id,Exam:ex,Class:className||student.Class||'',Branch:branch||student.Branch||'',Status:'ACTIVE',FormData:'',CreatedAt:now_(),TenantAccount:tenantIdentity_(token).key};
  sh.appendRow(h.map(function(k){return rowData[k]===undefined?'':rowData[k];}));
  return {ok:true,examRegId:regId,studentId:id,message:'পরীক্ষার্থী হিসেবে যুক্ত হয়েছে।'};
}
function createAdmitCardFromCandidate(token,studentId,exam) {
  auth_(token); requireFeature_(token,'admit');
  const id=String(studentId||'').trim(), ex=String(exam||'').trim();
  if(!id||!ex) return {ok:false,message:'Student ID ও পরীক্ষা আবশ্যক।'};
  const student=listRows_(SHEETS.STUDENTS,token,10000).find(function(r){return String(r.StudentID||'').trim()===id;});
  if(!student) return {ok:false,message:'আপনার প্রতিষ্ঠানের Student পাওয়া যায়নি।'};
  const reg=listRows_(SHEETS.EXAM_REG,token,10000).find(function(r){return String(r.StudentID)===id&&String(r.Exam)===ex;});
  if(!reg) return {ok:false,message:'আগে পরীক্ষার্থী হিসেবে যুক্ত করুন।'};
  return withExamRegistrationLock_(function(){
  const ss=mediaSpreadsheetForToken2026_(token);
  const sh=ss.getSheetByName(SHEETS.ADMIT_CARDS);
  ensureTenantSheetColumn_(sh);
  const existing=listRows_(SHEETS.ADMIT_CARDS,token,10000).find(function(r){return String(r.StudentID)===id&&String(r.Exam)===ex;});
  if(existing) return {ok:true,duplicate:true,admitId:existing.AdmitID,message:'Admit Card আগে থেকেই তৈরি আছে।'};
  const serial=nextSerial_(sh), aid='ADM-'+String(serial).padStart(4,'0');
  const data={studentId:id,exam:ex,name:student.NameBN||'',className:student.Class||'',branch:student.Branch||'',mobile:student.Mobile||'',createdAt:now_()};
  const h=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(String);
  const rowData={Serial:serial,AdmitID:aid,StudentID:id,Exam:ex,IssueDate:now_(),Data:JSON.stringify(data),TenantAccount:tenantIdentity_(token).key};
  sh.appendRow(h.map(function(k){return rowData[k]===undefined?'':rowData[k];}));
  return {ok:true,admitId:aid,studentId:id,message:'Admit Card তৈরি হয়েছে।'};
  });
}
function getStudent360(token,studentId) {
  auth_(token);
  const ss=mediaSpreadsheetForToken2026_(token);
  ensureStudentWorkflowColumns_(ss);
  const inputId=String(studentId||'').trim();
  const resolved=resolveAdmissionIdentifier_(inputId,ss);
  const id=String(resolved.studentId||inputId).trim();
  const student=listRows_(SHEETS.STUDENTS,token,10000).find(function(r){return String(r.StudentID||'').trim()===id;})||null;
  if(!student) return {ok:false,message:'এই Student ID-তে আপনার প্রতিষ্ঠানের শিক্ষার্থী পাওয়া যায়নি।'};
  const merged=Object.assign({},resolved.formData||{},student||{});
  if(!merged.StudentID)merged.StudentID=id;
  if(resolved.admission){merged.AdmissionID=resolved.admission.AdmissionID||'';merged.FormID=merged.FormID||resolved.admission.AdmissionID||inputId;merged.AdmissionStatus=resolved.admission.Status||'';}
  const pick=function(sheet,key){return listRows_(sheet,token,10000).filter(function(r){return String(r[key]||'').trim()===id||String(r[key]||'').trim()===inputId;});};
  return {ok:true,student:merged,admissions:pick(SHEETS.ADMISSIONS,'StudentID'),exams:pick(SHEETS.EXAM_REG,'StudentID'),payments:pick(SHEETS.PAYMENTS,'StudentID'),results:pick(SHEETS.RESULTS,'StudentID'),attendance:pick(SHEETS.ATTENDANCE,'StudentID'),admitCards:pick(SHEETS.ADMIT_CARDS,'StudentID')};
}
function syncExistingAdmissionsToStudents(token) {
  return withStudentIdentityLock_(function(){return syncExistingAdmissionsToStudentsUnlocked_(token);});
}
function syncExistingAdmissionsToStudentsUnlocked_(token) {
  if(!isSuperAdmin_(token)) return {ok:false,message:'শুধু Super Admin পুরোনো ভর্তি রেকর্ড Master Student তালিকায় যুক্ত করতে পারবেন।'};
  ensureStudentWorkflowColumns_();
  const rows=listRows_(SHEETS.ADMISSIONS,token,10000);
  let created=0,updated=0,skipped=0;
  rows.forEach(function(r){
    try{
      const x=syncAdmissionToStudent_(token,r);
      if(x && x.skipped) skipped++;
      else if(x && x.created) created++;
      else if(x && x.ok) updated++;
    }catch(e){ skipped++; }
  });
  return {ok:true,created:created,updated:updated,skipped:skipped,message:'পুরোনো ভর্তি রেকর্ড থেকে Master Student তালিকা সমন্বয় সম্পন্ন হয়েছে।'};
}
function getStudentLinkedLists(token,studentId) {
  return getStudent360(token,studentId);
}
/* ===== END STUDENT MASTER WORKFLOW ===== */


/* ===== AUTO DOCUMENT DRAFTS + UNIVERSAL PERSON ID — 2026-10-09 ===== */
function ensureAutoPersonDocuments_(personSheet, person, personId, spreadsheet) {
  person = person || {};
  const idField = {STUDENTS:'StudentID',TEACHERS:'TeacherID',DONORS:'DonorID',EXECUTIVES:'MemberID',ADVISERS:'MemberID',FOUNDERS:'MemberID'}[personSheet];
  const id = String(personId || (idField && person[idField]) || '').trim();
  if (!id || !idField) return {ok:false, skipped:true, message:'ব্যক্তির ID পাওয়া যায়নি।'};
  const docKeys = {
    STUDENTS:['marks','id_cards','admit_cards','certificates'],
    TEACHERS:['teacher_id','certificates'],
    DONORS:['id_cards','certificates'],
    EXECUTIVES:['executive_id','certificates'],
    ADVISERS:['id_cards','certificates'],
    FOUNDERS:['id_cards','certificates']
  }[personSheet] || [];
  if (!docKeys.length) return {ok:true, skipped:true};
  const sh = documentBuilderGenericSheet_(spreadsheet);
  const vals = sh.getDataRange().getValues();
  const heads = (vals[0] || []).map(String);
  const ix = key => heads.indexOf(key);
  const safeId = id.replace(/[^A-Za-z0-9_-]/g,'_').slice(0,80) || 'PERSON';
  const fields = {};
  ['StudentID','TeacherID','DonorID','MemberID','PersonID','NameBN','NameAR','NameEN',
   'FatherBN','FatherAR','FatherEN','MotherBN','MotherAR','MotherEN','DOB','Gender',
   'Class','Department','Branch','Residence','Mobile','WhatsApp','Email','Address',
   'Division','District','Upazila','Union','Post','PostOffice','PostCode','Ward','Village',
   'Roll','BirthReg','NID','Role','Designation','Photo','PhotoURL'].forEach(function(k) {
     if(person[k]!==undefined && person[k]!==null && String(person[k]).trim()!=='') fields[k]=person[k];
   });
  const photo=String(fields.Photo||fields.PhotoURL||'');
  if(/^data:image\//i.test(photo) || photo.length>40000) { fields.Photo=''; if(fields.PhotoURL && String(fields.PhotoURL).length>40000) fields.PhotoURL=''; }
  Object.assign(fields, {
    StudentID:id, PersonID:id, PersonType:personSheet,
    NameBN:person.NameBN || person.Name || '',
    NameAR:person.NameAR || '',
    NameEN:person.NameEN || '',
    Mobile:person.Mobile || person.Phone || APP.hotline1,
    WhatsApp:person.WhatsApp || person.Mobile || person.Phone || APP.hotline1,
    Address:person.Address || '',
    IssueDate:now_(), Date:now_(),
    AutoGenerated:'YES',
    DraftStatus:'স্বয়ংক্রিয় খসড়া—প্রয়োজনীয় পরীক্ষা/নম্বর/তারিখ থাকলে পূরণ করুন'
  });
  if (personSheet === 'TEACHERS') fields.TeacherID = id;
  if (['DONORS','EXECUTIVES','ADVISERS','FOUNDERS'].includes(personSheet)) fields.MemberID = id;
  let created = 0;
  docKeys.forEach(function(key) {
    const docId = 'AUTO-' + key + '-' + safeId;
    const exists = vals.slice(1).some(function(row) {
      return String(row[ix('DocumentID')] || '') === docId ||
        (String(row[ix('DocKey')] || '') === key && String(row[ix('StudentID')] || '') === id &&
         String(row[ix('Data')] || '').indexOf('"autoGenerated":true') >= 0);
    });
    if (exists) return;
    const payload = {docKey:key, studentId:id, fields:Object.assign({}, fields, {DocumentType:key}), html:autoDocumentPublicHtml_(key,id,Object.assign({},fields,{DocumentType:key})), autoGenerated:true, status:'DRAFT'};
    sh.appendRow([docId,key,id,now_(),JSON.stringify(payload)]);
    created++;
  });
  return {ok:true, personId:id, created:created, docKeys:docKeys};
}
/* ===== END AUTO DOCUMENT DRAFTS ===== */


/* ===== UNIQUE HANDWRITTEN FORM ID — STUDENTS + STAFF ===== */
function checkUniqueHandwrittenFormId_(formId, excludeSheet, excludeSerial, identity, excludeAdmissionId, spreadsheet) {
  const candidate=String(formId||'').trim().toLowerCase();
  if(!candidate) return {ok:true};
  // Optional explicit workbook supports isolated tenant checks without
  // changing the existing master-workbook behavior of current callers.
  const ss=spreadsheet||SpreadsheetApp.getActiveSpreadsheet();
  const targets=[
    {sheet:SHEETS.STUDENTS,label:'স্টুডেন্ট'},
    {sheet:SHEETS.TEACHERS,label:'স্টাফ'}
  ];
  identity=identity||{};
  for(let t=0;t<targets.length;t++){
    const target=targets[t];
    const sh=ensureSheet_(ss,target.sheet,HEADERS[target.sheet]||[]);
    if(!sh||sh.getLastRow()<2) continue;
    const values=sh.getDataRange().getValues();
    const headers=values[0].map(String);
    const formCol=headers.indexOf('FormID');
    if(formCol<0) continue;
    const serialCol=headers.indexOf('Serial');
    const studentIdCol=headers.indexOf('StudentID');
    const birthCol=headers.indexOf('BirthReg');
    const nidCol=headers.indexOf('NID');
    for(let i=1;i<values.length;i++){
      const row=values[i];
      if(target.sheet===excludeSheet && excludeSerial!==undefined && excludeSerial!==null && String(row[serialCol>=0?serialCol:0])===String(excludeSerial)) continue;
      if(target.sheet===SHEETS.STUDENTS){
        const sameStudent=(identity.StudentID&&studentIdCol>=0&&String(row[studentIdCol]||'').trim()===String(identity.StudentID).trim()) ||
          (identity.BirthReg&&birthCol>=0&&String(row[birthCol]||'').trim()===String(identity.BirthReg).trim()) ||
          (identity.NID&&nidCol>=0&&String(row[nidCol]||'').trim()===String(identity.NID).trim());
        if(sameStudent) continue;
      }
      if(String(row[formCol]||'').trim().toLowerCase()===candidate){
        return {ok:false,duplicate:true,message:'এই আইডিটি ইতিপূর্বে ব্যবহার হয়েছে। অনুগ্রহ করে নতুন আইডি লিখুন।',duplicateIn:target.sheet};
      }
    }
  }
  const admissions=ss.getSheetByName(SHEETS.ADMISSIONS);
  if(admissions&&admissions.getLastRow()>1){
    const values=admissions.getDataRange().getValues(), headers=values[0].map(String);
    const admissionIdCol=headers.indexOf('AdmissionID'), formDataCol=headers.indexOf('FormData'), directFormCol=headers.indexOf('FormID');
    for(let i=1;i<values.length;i++){
      const row=values[i];
      if(excludeAdmissionId&&admissionIdCol>=0&&String(row[admissionIdCol]||'').trim()===String(excludeAdmissionId).trim()) continue;
      let savedFormId=directFormCol>=0?String(row[directFormCol]||'').trim():'';
      if(formDataCol>=0&&row[formDataCol]){
        let payload=row[formDataCol];
        if(typeof payload==='string'){try{payload=JSON.parse(payload);}catch(e){payload={};}}
        if(payload&&typeof payload==='object'){
          savedFormId=savedFormId||String(payload.FormID||payload.formId||payload.HandwrittenID||payload.handwrittenId||payload.AdmissionFormID||'').trim();
        }
      }
      if(savedFormId&&savedFormId.toLowerCase()===candidate){
        return {ok:false,duplicate:true,message:'এই আইডিটি ইতিপূর্বে ব্যবহার হয়েছে। অনুগ্রহ করে নতুন আইডি লিখুন।',duplicateIn:SHEETS.ADMISSIONS};
      }
    }
  }
  return {ok:true};
}
/* ===== END UNIQUE HANDWRITTEN FORM ID ===== */

function saveRecord(token,sheetName,data) {
  if(sheetName==='STUDENTS'||sheetName==='ADMISSIONS')
    return withStudentIdentityLock_(function(){return saveRecordUnlocked_(token,sheetName,data);});
  if(sheetName==='EXAM_REG')
    return withExamRegistrationLock_(function(){return saveRecordUnlocked_(token,sheetName,data);});
  return saveRecordUnlocked_(token,sheetName,data);
}
function saveRecordUnlocked_(token,sheetName,data) {
  auth_(token);
  const featureMap={STUDENTS:'student',TEACHERS:'teacher',DONORS:'donor',PAYMENTS:'payment',EXPENSES:'finance',RESULTS:'result',EXAM_REG:'exam',ATTENDANCE:'attendance',NOTICES:'notice',SALARY:'salary',EXECUTIVES:'institution',ADVISERS:'institution',FOUNDERS:'institution',CERTIFICATES:'certificate',ID_CARDS:'idcard',ADMIT_CARDS:'admit',RECEIPTS:'receipt',ADMISSIONS:'admission'}; if(featureMap[sheetName]) requireFeature_(token,featureMap[sheetName]);
  if(!HEADERS[sheetName]) throw new Error('Invalid sheet');
  // Every tenant-scoped record is saved to the authenticated account's workbook.
  // PREPARED accounts retain master storage with TenantAccount filtering.
  const ss=isTenantScopedSheet_(sheetName)
    ? mediaSpreadsheetForToken2026_(token)
    : SpreadsheetApp.getActiveSpreadsheet();
  if(['STUDENTS','TEACHERS','ADMISSIONS'].includes(sheetName)) {
    ensureSheet_(ss,sheetName,HEADERS[sheetName]);
    if(sheetName==='STUDENTS') ensureStudentWorkflowColumns_(ss);
    if(sheetName==='TEACHERS') ensureTeacherApprovalColumns_(ss);
  }
  const sh=ss.getSheetByName(sheetName);
  if(isTenantScopedSheet_(sheetName)) ensureTenantSheetColumn_(sh);
  data=normalizeMobileFields_(data);
  if(sheetName==='PAYMENTS'&&String(data.StudentID||'').trim()){
    const resolvedPaymentPerson=resolveAdmissionIdentifier_(data.StudentID,ss);
    if(resolvedPaymentPerson.studentId)data.StudentID=resolvedPaymentPerson.studentId;
    const person=Object.assign({},resolvedPaymentPerson.formData||{},resolvedPaymentPerson.student||{});
    if(!isSuperAdmin_(token)){
      const paymentStudentId=String(data.StudentID||'').trim();
      const ownedStudent=listRowsFromSpreadsheet_(ss,SHEETS.STUDENTS,10000).some(function(x){return String(x.StudentID||'').trim()===paymentStudentId;});
      const ownedAdmission=listRowsFromSpreadsheet_(ss,SHEETS.ADMISSIONS,10000).some(function(x){return String(x.StudentID||x.AdmissionID||'').trim()===paymentStudentId || String(x.AdmissionID||'').trim()===String(data.StudentID||'').trim();});
      if(!ownedStudent&&!ownedAdmission)return {ok:false,message:'এই শিক্ষার্থী আপনার প্রতিষ্ঠানের নয়; পেমেন্ট সংরক্ষণ করা যাবে না।'};
    }
    if(!data.Name)data.Name=person.NameBN||person.NameEN||person.Name||'';
  }
  const headers=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(String);
  if(sheetName==='EXAM_REG') {
    const candidateId=String(data.StudentID||'').trim(), candidateExam=String(data.Exam||'').trim();
    if(candidateId&&candidateExam) {
      const duplicate=listRows_(SHEETS.EXAM_REG,token,10000).find(function(r){
        return String(r.StudentID||'').trim()===candidateId &&
          String(r.Exam||'').trim()===candidateExam;
      });
      if(duplicate) return {ok:true,duplicate:true,row:duplicate,message:'এই শিক্ষার্থী এই পরীক্ষায় আগে থেকেই নিবন্ধিত; নতুন ডুপ্লিকেট রেকর্ড যোগ করা হয়নি।'};
    }
  }
  const row=headers.map(h=>data[h] ?? '');
  row[0]=nextSerial_(sh);
  if(headers.includes('CreatedAt')) row[headers.indexOf('CreatedAt')]=now_();
  if(headers.includes('TenantAccount')) row[headers.indexOf('TenantAccount')]=tenantIdentity_(token).key;
  if(headers.includes('StudentID') && sheetName==='STUDENTS') {
    const s=Number(row[0])||1;
    const sidCol=headers.indexOf('StudentID'), formCol=headers.indexOf('FormID'), mobileIdCol=headers.indexOf('MobileID'), emailIdCol=headers.indexOf('EmailID');
    if(sidCol>=0) row[sidCol]=String(row[sidCol]||'').trim()||generateAdmissionStudentId2026_(ss);
    if(formCol>=0) row[formCol]=String(data.FormID||'').trim()||('F-'+String(s).padStart(4,'0'));
    if(mobileIdCol>=0) row[mobileIdCol]=data.MobileID||data.Mobile||'';
    if(emailIdCol>=0) row[emailIdCol]=data.EmailID||data.Email||'';
  }
  if(['STUDENTS','TEACHERS'].includes(sheetName)) {
    const formCol=headers.indexOf('FormID');
    const formId=formCol>=0?row[formCol]:data.FormID;
    const uniqueFormId=checkUniqueHandwrittenFormId_(formId,'','',null,'',ss);
    if(!uniqueFormId.ok) return uniqueFormId;
  }
  /* Missing person IDs are generated server-side so auto-document drafts always have a stable lookup ID. */
  const personIdSpecs={
    TEACHERS:{field:'TeacherID',prefix:'T-'},DONORS:{field:'DonorID',prefix:'DNR-'},
    EXECUTIVES:{field:'MemberID',prefix:'EX-'},ADVISERS:{field:'MemberID',prefix:'ADV-'},
    FOUNDERS:{field:'MemberID',prefix:'FND-'}
  };
  const personIdSpec=personIdSpecs[sheetName];
  if(personIdSpec){
    const personIdIndex=headers.indexOf(personIdSpec.field);
    if(personIdIndex>=0&&!String(row[personIdIndex]||'').trim()){
      row[personIdIndex]=personIdSpec.prefix+String(row[0]||1).padStart(4,'0');
    }
  }
  if(sheetName==='TEACHERS'){
    const appType=headers.indexOf('ApplicationType'),appStatus=headers.indexOf('ApplicationStatus');
    if(appType>=0)row[appType]=String(data.ApplicationType||'TEACHER_STAFF_APPLICATION').toUpperCase();
    if(appStatus>=0)row[appStatus]=String(data.ApplicationStatus||'PENDING').toUpperCase();
  }
  if(sheetName==='STUDENTS'){
    ensureStudentWorkflowColumns_(ss);
    const info=studentSourceInfo_(token);
    const idxStatus=headers.indexOf('ApprovalStatus'), idxSource=headers.indexOf('SourceType'), idxAccount=headers.indexOf('SourceAccount');
    if(idxStatus>=0) row[idxStatus]=info.status;
    if(idxSource>=0) row[idxSource]=info.sourceType;
    if(idxAccount>=0) row[idxAccount]=info.sourceAccount;
    if(headers.indexOf('ApprovedBy')>=0) row[headers.indexOf('ApprovedBy')]=info.status==='ACTIVE'?info.sourceAccount:'';
    if(headers.indexOf('ApprovedAt')>=0) row[headers.indexOf('ApprovedAt')]=info.status==='ACTIVE'?now_():'';
    const sid=String(row[headers.indexOf('StudentID')]||'').trim();
    const birth=String(row[headers.indexOf('BirthReg')]||'').trim();
    const nid=String(row[headers.indexOf('NID')]||'').trim();
    const existing=ss.getSheetByName(SHEETS.STUDENTS);
    const ev=existing&&existing.getLastRow()>1?existing.getDataRange().getValues():[];
    const eh=ev.length?ev[0].map(String):[];
    for(let i=1;i<ev.length;i++){
      const sameId=sid&&eh.indexOf('StudentID')>=0&&String(ev[i][eh.indexOf('StudentID')]).trim()===sid;
      const sameBirth=birth&&eh.indexOf('BirthReg')>=0&&String(ev[i][eh.indexOf('BirthReg')]).trim()===birth;
      const sameNid=nid&&eh.indexOf('NID')>=0&&String(ev[i][eh.indexOf('NID')]).trim()===nid;
      if(sameId||sameBirth||sameNid) return {ok:false,duplicate:true,message:'এই Student-এর তথ্য আগে থেকেই Master Student তালিকায় আছে। Duplicate Student তৈরি করা যাবে না।'};
    }
    const admissionSheet=ss.getSheetByName(SHEETS.ADMISSIONS);
    if(admissionSheet&&admissionSheet.getLastRow()>1){
      const av=admissionSheet.getDataRange().getValues(), ah=av[0].map(String), ac=ah.indexOf('StudentID'), af=ah.indexOf('FormData');
      for(let i=1;i<av.length;i++){
        let reserved=ac>=0?String(av[i][ac]||'').trim():'';
        if(!reserved&&af>=0&&av[i][af]){let p=av[i][af];if(typeof p==='string'){try{p=JSON.parse(p);}catch(e){p={};}}reserved=String(p&&p.StudentID||'').trim();}
        if(sid&&reserved===sid) return {ok:false,duplicate:true,message:'এই Student ID ভর্তি আবেদনে আগে থেকেই সংরক্ষিত।'};
      }
    }
  }
  sh.appendRow(row);
  let workflow=null;
  if(sheetName==='ADMISSIONS'){
    workflow=syncAdmissionToStudent_(token,data,ss);
    if(!workflow || workflow.ok!==true){
      sh.deleteRow(sh.getLastRow());
      return {ok:false,message:(workflow&&workflow.message)||'ভর্তি আবেদন থেকে শিক্ষার্থী তৈরি/সমন্বয় করা যায়নি।',details:workflow||null};
    }
  }
  const savedPerson=objectFrom_(headers,row);
  let autoDocuments=null;
  if(['STUDENTS','TEACHERS','DONORS','EXECUTIVES','ADVISERS','FOUNDERS'].includes(sheetName)) {
    const idField={STUDENTS:'StudentID',TEACHERS:'TeacherID',DONORS:'DonorID',EXECUTIVES:'MemberID',ADVISERS:'MemberID',FOUNDERS:'MemberID'}[sheetName];
    if(idField) {
      try{autoDocuments=ensureAutoPersonDocuments_(sheetName,savedPerson,savedPerson[idField],ss)}
      catch(e){autoDocuments={ok:false,message:String(e&&e.message||e)}}
    }
  }
  log_(sessionUser_(token),'create',sheetName,JSON.stringify(data).slice(0,1000));
  return {ok:true,row:savedPerson,studentWorkflow:workflow,autoDocuments:autoDocuments};
}

function updateRecord(token,sheetName,serial,data) {
  if(sheetName==='ADMISSIONS')
    return withStudentIdentityLock_(function(){return updateRecordUnlocked_(token,sheetName,serial,data);});
  return updateRecordUnlocked_(token,sheetName,serial,data);
}
function updateRecordUnlocked_(token,sheetName,serial,data) {
  auth_(token); const featureMap={STUDENTS:'student',TEACHERS:'teacher',DONORS:'donor',PAYMENTS:'payment',EXPENSES:'finance',RESULTS:'result',EXAM_REG:'exam',ATTENDANCE:'attendance',NOTICES:'notice',SALARY:'salary',EXECUTIVES:'institution',ADVISERS:'institution',FOUNDERS:'institution',CERTIFICATES:'certificate',ID_CARDS:'idcard',ADMIT_CARDS:'admit',RECEIPTS:'receipt',ADMISSIONS:'admission'}; if(featureMap[sheetName]) requireFeature_(token,featureMap[sheetName]);
  data=normalizeMobileFields_(data);
  const ss=isTenantScopedSheet_(sheetName) ? mediaSpreadsheetForToken2026_(token) : SpreadsheetApp.getActiveSpreadsheet();
  if(['STUDENTS','TEACHERS'].includes(sheetName)) {
    ensureSheet_(ss,sheetName,HEADERS[sheetName]);
    if(sheetName==='STUDENTS') ensureStudentWorkflowColumns_(ss);
  }
  const sh=ss.getSheetByName(sheetName);
  const values=sh.getDataRange().getValues();
  if(values.length<2) throw new Error('No data');
  const headers=values[0].map(String);
  const idx=values.findIndex((r,i)=>i>0 && String(r[0])===String(serial));
  if(idx<1) throw new Error('Record not found');
  if(isTenantScopedSheet_(sheetName) && !tenantCanSeeRow_(sheetName,headers,values[idx],token)) throw new Error('এই রেকর্ডটি আপনার প্রতিষ্ঠানের নয় বা দেখার অনুমতি নেই।');
  if(sheetName==='STUDENTS'){
    const studentIdCol=headers.indexOf('StudentID');
    if(studentIdCol>=0 && Object.prototype.hasOwnProperty.call(data,'StudentID') &&
       String(data.StudentID||'').trim()!==String(values[idx][studentIdCol]||'').trim())
      return {ok:false,message:'Student ID স্থায়ী; এটি পরিবর্তন করা যাবে না।'};
  }
  if(['STUDENTS','TEACHERS'].includes(sheetName)) {
    const formCol=headers.indexOf('FormID');
    const oldFormId=formCol>=0?String(values[idx][formCol]||'').trim():'';
    const newFormId=Object.prototype.hasOwnProperty.call(data,'FormID')?String(data.FormID||'').trim():oldFormId;
    if(newFormId.toLowerCase()!==oldFormId.toLowerCase()) {
      const uniqueFormId=checkUniqueHandwrittenFormId_(newFormId,sheetName,values[idx][0],null,'',ss);
      if(!uniqueFormId.ok) return uniqueFormId;
    }
  }
  const originalRow=values[idx].slice();
  headers.forEach((h,j)=>{if(h!=='TenantAccount' && (isSuperAdmin_(token) || !['SourceAccount','SourceType'].includes(h)) && Object.prototype.hasOwnProperty.call(data,h)) sh.getRange(idx+1,j+1).setValue(data[h]);});
  SpreadsheetApp.flush();
  let workflow=null;
  if(sheetName==='ADMISSIONS'){
    const updatedRow=objectFrom_(headers,sh.getRange(idx+1,1,1,headers.length).getValues()[0]);
    workflow=syncAdmissionToStudent_(token,updatedRow,ss);
    if(!workflow || workflow.ok!==true){
      sh.getRange(idx+1,1,1,headers.length).setValues([originalRow]);
      SpreadsheetApp.flush();
      return {ok:false,message:(workflow&&workflow.message)||'ভর্তি তথ্য থেকে শিক্ষার্থী সমন্বয় করা যায়নি।',details:workflow||null};
    }
  }
  let autoDocuments=null;
  if(['STUDENTS','TEACHERS','DONORS','EXECUTIVES','ADVISERS','FOUNDERS'].includes(sheetName)){
    const updatedPerson=objectFrom_(headers,sh.getRange(idx+1,1,1,headers.length).getValues()[0]);
    const idField={STUDENTS:'StudentID',TEACHERS:'TeacherID',DONORS:'DonorID',EXECUTIVES:'MemberID',ADVISERS:'MemberID',FOUNDERS:'MemberID'}[sheetName];
    if(idField){
      try{autoDocuments=ensureAutoPersonDocuments_(sheetName,updatedPerson,updatedPerson[idField],ss);}
      catch(e){autoDocuments={ok:false,message:String(e&&e.message||e)};}
    }
  }
  log_(sessionUser_(token),'update',sheetName,String(serial));
  return {ok:true,studentWorkflow:workflow,autoDocuments:autoDocuments};
}

function deleteRecord(token,sheetName,serial) {
  auth_(token); const featureMap={STUDENTS:'student',TEACHERS:'teacher',DONORS:'donor',PAYMENTS:'payment',EXPENSES:'finance',RESULTS:'result',EXAM_REG:'exam',ATTENDANCE:'attendance',NOTICES:'notice',SALARY:'salary',EXECUTIVES:'institution',ADVISERS:'institution',FOUNDERS:'institution',CERTIFICATES:'certificate',ID_CARDS:'idcard',ADMIT_CARDS:'admit',RECEIPTS:'receipt',ADMISSIONS:'admission'}; if(featureMap[sheetName]) requireFeature_(token,featureMap[sheetName]);
  const ss=isTenantScopedSheet_(sheetName) ? mediaSpreadsheetForToken2026_(token) : SpreadsheetApp.getActiveSpreadsheet();
  const sh=ss.getSheetByName(sheetName);
  const all=sh.getDataRange().getValues(), headers=all[0].map(String);
  const idx=all.findIndex((r,i)=>i>0 && String(r[0])===String(serial));
  if(idx<1) throw new Error('Record not found');
  if(isTenantScopedSheet_(sheetName) && !tenantCanSeeRow_(sheetName,headers,all[idx],token)) throw new Error('এই রেকর্ডটি আপনার প্রতিষ্ঠানের নয় বা মুছার অনুমতি নেই।');
  sh.deleteRow(idx+1);
  return {ok:true};
}

function registerAdmin(data) {
  setupSystem();
  data=data||{};
  const name=String(data.NameBN||'').trim();
  const username=String(data.Username||'').trim();
  const password=String(data.Password||'');
  const mobile=String(data.Mobile||'').trim();
  const address=String(data.Address||'').trim();
  const photo=String(data.Photo||'');
  if(!name||!username||!password||!mobile||!photo||!address)
    return {ok:false,message:'নাম, ইউজার নেম, পাসওয়ার্ড, মোবাইল, ছবি ও ঠিকানা বাধ্যতামূলক।'};
  if(hasMasterUsername2026_(username))
    return {ok:false,message:'এই ইউজার নেম আগে থেকেই আছে।'};
  ensureAccountReviewColumns_();
  ensureAccountAppearanceColumns_();
  const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.ADMINS);
  const n=nextSerial_(sh), id='M-1/'+String(n).padStart(4,'0');
  const headers=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(function(x){return String(x||'').trim();});
  const rowData={
    Serial:n,AdminID:id,NameBN:name,NameAR:String(data.NameAR||''),NameEN:String(data.NameEN||''),
    Username:username,PasswordHash:hash_(password),Email:String(data.Email||''),Mobile:mobile,
    WhatsApp:String(data.WhatsApp||''),Address:address,
    Photo:storeAccountImage_(photo,username,'logo'),
    HeaderPhoto:storeAccountImage_(data.HeaderPhoto,username,'header'),
    Wallpaper:storeAccountImage_(data.Wallpaper,username,'wallpaper'),
    HeaderTextColor:String(data.HeaderTextColor||'#ffffff'),
    BirthReg:String(data.BirthReg||''),NID:String(data.NID||''),ApprovalID:String(data.ApprovalID||''),
    Role:'ADMIN',Status:'PENDING',CreatedAt:now_(),Password:'',
    Permissions:'',ApprovedBy:'',ApprovedAt:'',ReviewStatus:'PENDING',
    ReviewedBy:'',ReviewedAt:'',ReviewNote:''
  };
  const tenant=provisionNewAccountTenant2026_('admin',rowData);
  if(!tenant.ok)return {ok:false,message:'অ্যাডমিনের আলাদা ডেটাবেস তৈরি করা যায়নি: '+tenant.message};
  rowData.TenantSpreadsheetId=tenant.id; rowData.TenantDatabaseStatus=tenant.status;
  sh.getRange(sh.getLastRow()+1,1,headers.length).setValues([headers.map(function(k){return rowData[k]!==undefined?rowData[k]:'';})]);
  log_('PUBLIC','register','ADMIN',id);
  return {ok:true,adminId:id,message:'নতুন অ্যাডমিন নিবন্ধন জমা হয়েছে। Super Admin অনুমোদনের পর Username + Password দিয়ে লগইন করতে পারবেন।'};
}

function createAdmin(token,data) {
  auth_(token); requireFeature_(token,'admin'); data=data||{};
  if(!data.NameBN || !data.Username || !data.Password || !data.Mobile || !data.Photo || !data.Address)
    return {ok:false,message:'নাম, ইউজার নেম, পাসওয়ার্ড, মোবাইল, ছবি ও ঠিকানা বাধ্যতামূলক।'};
  if(hasMasterUsername2026_(data.Username)) return {ok:false,message:'এই ইউজার নেম আগে থেকেই আছে।'};
  ensureAccountAppearanceColumns_();
  const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.ADMINS), n=nextSerial_(sh), id='M-1/'+String(n).padStart(4,'0');
  const headers=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(function(x){return String(x||'').trim();});
  const rowData={Serial:n,AdminID:id,NameBN:data.NameBN||'',NameAR:data.NameAR||'',NameEN:data.NameEN||'',Username:data.Username,PasswordHash:hash_(data.Password),Email:data.Email||'',Mobile:data.Mobile,WhatsApp:data.WhatsApp||'',Address:data.Address,Photo:storeAccountImage_(data.Photo,data.Username,'logo'),HeaderPhoto:storeAccountImage_(data.HeaderPhoto,data.Username,'header'),Wallpaper:storeAccountImage_(data.Wallpaper,data.Username,'wallpaper'),HeaderTextColor:String(data.HeaderTextColor||'#ffffff'),BirthReg:data.BirthReg||'',NID:data.NID||'',ApprovalID:data.ApprovalID||'',Role:data.Role||'ADMIN',Status:'ACTIVE',CreatedAt:now_(),Password:data.Password,Permissions:'',ApprovedBy:'',ApprovedAt:''};
  const tenant=provisionNewAccountTenant2026_('admin',rowData);
  if(!tenant.ok)return {ok:false,message:'অ্যাডমিনের আলাদা ডেটাবেস তৈরি করা যায়নি: '+tenant.message};
  rowData.TenantSpreadsheetId=tenant.id; rowData.TenantDatabaseStatus=tenant.status;
  sh.getRange(sh.getLastRow()+1,1,1,headers.length).setValues([headers.map(function(k){return rowData[k]!==undefined?rowData[k]:'';})]);
  log_(sessionUser_(token),'create','ADMIN',id);
  return {ok:true,adminId:id};
}

function sendQuickService(token,data) {
  try {
    // Public login-page help form; authenticated dashboard use remains supported.
    if(token) auth_(token);
    data=data||{};
    const name=String(data.name||'').trim().slice(0,100);
    const mobile=String(data.mobile||'').trim().slice(0,25);
    const email=String(data.email||'').trim().slice(0,150);
    const message=String(data.message||'').trim();
    if(!message)return {ok:false,message:'মেসেজ লিখুন।'};
    if(message.length>3000)return {ok:false,message:'মেসেজ সর্বোচ্চ ৩০০০ অক্ষরের হতে পারবে।'};
    if(!name&&!mobile&&!email)return {ok:false,message:'আপনার নাম অথবা মোবাইল/ইমেইল দিন।'};
    if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return {ok:false,message:'সঠিক ইমেইল ঠিকানা দিন।'};
    if(mobile&&!/^[0-9+()\-\s]{7,25}$/.test(mobile))return {ok:false,message:'মোবাইল নম্বর সঠিক নয়।'};

    // Limit repeated public submissions from the same supplied contact.
    const senderKey=hash_((email.toLowerCase()+'|'+mobile.replace(/\D/g,'')+'|'+name.toLowerCase()));
    const cache=CacheService.getScriptCache(), lock=LockService.getScriptLock();
    lock.waitLock(5000);
    try {
      if(cache.get('QUICK_SERVICE:'+senderKey))return {ok:false,message:'এক মিনিট পর আবার মেসেজ পাঠান।'};
      cache.put('QUICK_SERVICE:'+senderKey,'1',60);
    } finally {
      lock.releaseLock();
    }

    const subject='Digital Platform Quick Service';
    const body='Name: '+name+'\nMobile: '+mobile+'\nEmail: '+email+'\n\nMessage:\n'+message;
    MailApp.sendEmail(APP.email1,subject,body,{replyTo:email||APP.email1});
    const ss=SpreadsheetApp.getActiveSpreadsheet();
    const sh=ensureSheet_(ss,SHEETS.CONTACTS,HEADERS.CONTACTS);
    sh.appendRow([nextSerial_(sh),'C-'+Date.now(),name,mobile,mobile,email,'QUICK_SERVICE',message,now_()]);
    return {ok:true,message:'মেসেজ পাঠানো হয়েছে।'};
  } catch(e) {
    return {ok:false,message:'মেসেজ পাঠানো যায়নি: '+String(e&&e.message||e)};
  }
}
function getMediaRules_(){
  // Media limits: 100 photos, 20 videos, 50 audio files.
  return {video:{maxMB:50,maxCount:20},audio:{maxMB:50,maxCount:50},image:{maxMB:20,maxCount:100}};
}
function mediaTenantDriveFolder_(token,kind) {
  const identity=tenantIdentity_(token),tenantKey=String(identity&&identity.key||'').trim();
  if(!tenantKey)throw new Error('মিডিয়া ফোল্ডার তৈরির জন্য Tenant পরিচয় পাওয়া যায়নি।');
  const digest=Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,tenantKey);
  const folderKey=digest.map(function(b){return ('0'+((b+256)%256).toString(16)).slice(-2);}).join('').slice(0,24);
  const requestedType=String(kind||'media').toLowerCase();
  const type=requestedType==='temp'?'TEMP':(requestedType==='documents'?'DOCUMENTS':'MEDIA');
  const props=PropertiesService.getScriptProperties(),propertyKey='TENANT_'+type+'_FOLDER_2026_'+folderKey;
  let folder=null,folderId=props.getProperty(propertyKey);
  if(folderId){try{folder=DriveApp.getFolderById(folderId);}catch(folderLookupError){folder=null;}}
  if(!folder){
    const folderName='Jannatul Baqi '+type+' - '+folderKey;
    const existing=DriveApp.getFoldersByName(folderName);
    folder=existing.hasNext()?existing.next():DriveApp.createFolder(folderName);
    props.setProperty(propertyKey,folder.getId());
  }
  return folder;
}
function mediaDriveUrl_(fileId,resourceKey){
  const id=encodeURIComponent(String(fileId||''));
  const rk=String(resourceKey||'').trim();
  return 'https://drive.google.com/uc?export=download&id='+id+(rk?'&resourcekey='+encodeURIComponent(rk):'');
}
function mediaPreviewUrl_(fileId,resourceKey){
  const id=encodeURIComponent(String(fileId||''));
  const rk=String(resourceKey||'').trim();
  return 'https://drive.google.com/file/d/'+id+'/preview'+(rk?'?resourcekey='+encodeURIComponent(rk):'');
}

function startMediaUpload(token,meta){
  auth_(token); requireFeature_(token,'media'); requireFeature_(token,'gallery');
  meta=meta||{};
  const type=String(meta.type||'').toLowerCase(), rules=getMediaRules_()[type];
  if(!rules)return {ok:false,message:'মিডিয়া টাইপ সঠিক নয়।'};
  const size=Number(meta.size||0);
  if(size<=0||size>rules.maxMB*1024*1024)return {ok:false,message:type==='image'?'ফটোর সর্বোচ্চ সীমা 20 MB।':'ভিডিও/অডিওর সর্বোচ্চ সীমা 50 MB।'};
  const mediaSS=mediaSpreadsheetForToken2026_(token);
  const sh=ensureSheet_(mediaSS,SHEETS.MEDIA,HEADERS[SHEETS.MEDIA]);
  const rows=mediaRowsForToken2026_(token,mediaSS).filter(x=>String(x.Status).toUpperCase()==='ACTIVE'&&String(x.Type).toLowerCase()===type);
  if(rows.length>=rules.maxCount)return {ok:false,message:type==='image'?'সর্বোচ্চ 100টি ফটো রাখা যাবে।':'সর্বোচ্চ 50টি '+(type==='video'?'ভিডিও':'অডিও')+' রাখা যাবে।'};
  const uploadId=Utilities.getUuid();
  const folder=mediaTenantDriveFolder_(token,'temp');
  folder.createFile(Utilities.newBlob(JSON.stringify({uploadId,type,name:String(meta.name||'media'),mimeType:String(meta.mimeType||'application/octet-stream'),size:size,created:Date.now()}),'application/json','META-'+uploadId+'.json'));
  return {ok:true,uploadId:uploadId};
}
function uploadMediaChunk(token,uploadId,index,base64){
  auth_(token); requireFeature_(token,'media'); requireFeature_(token,'gallery');
  uploadId=String(uploadId||''); index=Number(index);
  if(!uploadId||!isFinite(index)||index<0)return {ok:false,message:'Chunk তথ্য সঠিক নয়।'};
  const raw=String(base64||''); if(!raw)return {ok:false,message:'Chunk ডাটা পাওয়া যায়নি।'};
  const folder=mediaTenantDriveFolder_(token,'temp');
  folder.createFile(Utilities.newBlob(Utilities.base64Decode(raw),'application/octet-stream','CHUNK-'+uploadId+'-'+String(index).padStart(6,'0')));
  return {ok:true,index:index};
}
function finishMediaUpload(token,uploadId){
  auth_(token); requireFeature_(token,'media'); requireFeature_(token,'gallery');
  uploadId=String(uploadId||''); if(!uploadId)return {ok:false,message:'Upload ID পাওয়া যায়নি।'};
  const folder=mediaTenantDriveFolder_(token,'temp'), files=folder.getFiles(), chunks=[], metas=[];
  while(files.hasNext()){
    const f=files.next(), n=f.getName();
    if(n==='META-'+uploadId+'.json')metas.push(f);
    else if(n.indexOf('CHUNK-'+uploadId+'-')===0)chunks.push(f);
  }
  if(!metas.length||!chunks.length)return {ok:false,message:'আপলোডের অংশগুলো সম্পূর্ণ পাওয়া যায়নি।'};
  let meta;
  try{meta=JSON.parse(metas[0].getBlob().getDataAsString());}catch(e){return {ok:false,message:'Upload metadata নষ্ট হয়েছে।'};}
  const type=String(meta.type||'').toLowerCase(),rules=getMediaRules_()[type];
  if(!rules)return {ok:false,message:'মিডিয়া টাইপ সঠিক নয়।'};
  chunks.sort((a,b)=>a.getName().localeCompare(b.getName()));
  let total=0,bytes=[];
  chunks.forEach(function(f){const b=f.getBlob().getBytes();total+=b.length;bytes=bytes.concat(b);});
  if(total!==Number(meta.size||0))return {ok:false,message:'ফাইলের আকার মিলছে না। '+total+' / '+meta.size};
  if(total>rules.maxMB*1024*1024)return {ok:false,message:'ফাইলের আকার অনুমোদিত সীমার বেশি।'};
  const mediaSS=mediaSpreadsheetForToken2026_(token);
  const sh=ensureSheet_(mediaSS,SHEETS.MEDIA,HEADERS[SHEETS.MEDIA]);
  const rows=mediaRowsForToken2026_(token,mediaSS).filter(x=>String(x.Status).toUpperCase()==='ACTIVE'&&String(x.Type).toLowerCase()===type);
  if(rows.length>=rules.maxCount)return {ok:false,message:type==='image'?'সর্বোচ্চ 100টি ফটো রাখা যাবে।':'সর্বোচ্চ 50টি '+(type==='video'?'ভিডিও':'অডিও')+' রাখা যাবে।'};
  const file=mediaTenantDriveFolder_(token,'media').createFile(Utilities.newBlob(bytes,meta.mimeType||'application/octet-stream',meta.name||('media-'+Date.now())));
  try{file.setSharing(DriveApp.Access.ANYONE_WITH_LINK,DriveApp.Permission.VIEW);}catch(e){}
  const serial=nextSerial_(sh),mediaId='MED-'+Date.now();
  sh.appendRow([serial,mediaId,type,meta.name||'','DRIVE:'+file.getId(),meta.mimeType||'',total,0,'ACTIVE',now_()]);
  chunks.forEach(function(f){try{f.setTrashed(true);}catch(e){}}); metas.forEach(function(f){try{f.setTrashed(true);}catch(e){}});
  return {ok:true,serial:serial,mediaId:mediaId};
}
function mediaSpreadsheetForToken2026_(token) {
  try { return accountSpreadsheetForToken_(token); }
  catch(e) {
    // PREPARED accounts keep the existing tenant-filtered master storage until
    // the isolated workbook is explicitly activated after migration checks.
    if(String(e&&e.message||e)==='TENANT_DATABASE_NOT_READY') return masterSpreadsheet_();
    throw e;
  }
}
function mediaRowsForToken2026_(token,ss) {
  if(ss.getId && ss.getId()!==masterSpreadsheet_().getId())
    return listRowsFromSpreadsheet_(ss,SHEETS.MEDIA,1000);
  return listRows_(SHEETS.MEDIA,token,1000);
}
function saveMediaForm(form){
  const token=String(form&&form.token||'');
  auth_(token); requireFeature_(token,'media'); requireFeature_(token,'gallery');
  const blob=form&&form.mediaFile;
  if(!blob || typeof blob.getBytes!=='function') return {ok:false,message:'ফাইল পাওয়া যায়নি।'};
  const mime=String(blob.getContentType()||'application/octet-stream');
  const type=String(form.type||'').toLowerCase(),rules=getMediaRules_()[type];
  if(!rules)return {ok:false,message:'মিডিয়া টাইপ সঠিক নয়।'};
  const size=Number(blob.getBytes().length||0);
  if(size<=0)return {ok:false,message:'ফাইল খালি।'};
  if(size>rules.maxMB*1024*1024)return {ok:false,message:type==='image'?'ফটোর সর্বোচ্চ সীমা 20 MB।':'ভিডিও/অডিওর সর্বোচ্চ সীমা 50 MB।'};
  const mediaSS=mediaSpreadsheetForToken2026_(token);
  const sh=ensureSheet_(mediaSS,SHEETS.MEDIA,HEADERS[SHEETS.MEDIA]);
  const rows=mediaRowsForToken2026_(token,mediaSS).filter(x=>String(x.Status).toUpperCase()==='ACTIVE'&&String(x.Type).toLowerCase()===type);
  if(rows.length>=rules.maxCount)return {ok:false,message:type==='image'?'সর্বোচ্চ 100টি ফটো রাখা যাবে।':'সর্বোচ্চ 50টি '+(type==='video'?'ভিডিও':'অডিও')+' রাখা যাবে।'};
  const name=String(blob.getName()||('media-'+Date.now()));
  const file=mediaTenantDriveFolder_(token,'media').createFile(blob.setName(name));
  try{file.setSharing(DriveApp.Access.ANYONE_WITH_LINK,DriveApp.Permission.VIEW);}catch(e){}
  const serial=nextSerial_(sh),mediaId='MED-'+Date.now();
  ensureTenantSheetColumn_(sh);
  sh.appendRow([serial,mediaId,type,name,'DRIVE:'+file.getId(),mime,size,0,'ACTIVE',now_(),tenantIdentity_(token).key]);
  return {ok:true,serial:serial,mediaId:mediaId};
}
function saveMedia(token,item) {
  auth_(token); requireFeature_(token,'media'); requireFeature_(token,'gallery');
  if(!item || !item.dataUrl) return {ok:false,message:'ফাইল পাওয়া যায়নি।'};
  const type=String(item.type||'').toLowerCase(), rules=getMediaRules_()[type];
  if(!rules) return {ok:false,message:'শুধু ফটো, ভিডিও বা অডিও ফাইল অনুমোদিত।'};
  const size=Number(item.size||0);
  if(size>rules.maxMB*1024*1024) return {ok:false,message:type==='image'?'ফটোর সর্বোচ্চ সীমা 20 MB।':'ভিডিও/অডিওর সর্বোচ্চ সীমা 50 MB।'};
  const mediaSS=mediaSpreadsheetForToken2026_(token);
  const sh=ensureSheet_(mediaSS,SHEETS.MEDIA,HEADERS[SHEETS.MEDIA]);
  const rows=mediaRowsForToken2026_(token,mediaSS).filter(x=>String(x.Status).toUpperCase()==='ACTIVE'&&String(x.Type).toLowerCase()===type);
  if(rows.length>=rules.maxCount) return {ok:false,message:type==='image'?'সর্বোচ্চ 100টি ফটো রাখা যাবে।':'সর্বোচ্চ 50টি '+(type==='video'?'ভিডিও':'অডিও')+' রাখা যাবে।'};
  const raw=String(item.dataUrl).split(',')[1]||''; if(!raw)return {ok:false,message:'ফাইল ডাটা পাওয়া যায়নি।'};
  const blob=Utilities.newBlob(Utilities.base64Decode(raw),item.mimeType||'application/octet-stream',item.name||('media-'+Date.now()));
  const file=mediaTenantDriveFolder_(token,'media').createFile(blob);
  try{file.setSharing(DriveApp.Access.ANYONE_WITH_LINK,DriveApp.Permission.VIEW);}catch(e){}
  const serial=nextSerial_(sh), mediaId='MED-'+Date.now();
  ensureTenantSheetColumn_(sh);
  sh.appendRow([serial,mediaId,type,item.name||'','DRIVE:'+file.getId(),item.mimeType||'',size,item.sort||0,'ACTIVE',now_(),tenantIdentity_(token).key]);
  return {ok:true,serial:serial,mediaId:mediaId};
}
function listMedia(token) {
  auth_(token); requireFeature_(token,'media');
  const mediaSS=mediaSpreadsheetForToken2026_(token);
  return mediaRowsForToken2026_(token,mediaSS).filter(x=>String(x.Status||'').toUpperCase()==='ACTIVE').map(function(x){
    if(String(x.DataURL||'').indexOf('DRIVE:')===0){
      const id=String(x.DataURL).slice(6);
      let rk='';
      try{
        const f=DriveApp.getFileById(id);
        try{f.setSharing(DriveApp.Access.ANYONE_WITH_LINK,DriveApp.Permission.VIEW);}catch(e){}
        try{rk=String(f.getResourceKey()||'');}catch(e){}
      }catch(e){}
      x.DriveFileId=id;
      x.FileID=id;
      x.ResourceKey=rk;
      x.DataURL=mediaDriveUrl_(id,rk);
      x.DirectURL=x.DataURL;
      x.PreviewURL=mediaPreviewUrl_(id,rk);
    }
    return x;
  });
}
function deleteMedia(token,serial) {
  auth_(token); requireFeature_(token,'media'); requireFeature_(token,'gallery');
  const mediaSS=mediaSpreadsheetForToken2026_(token);
  const sh=ensureSheet_(mediaSS,SHEETS.MEDIA,HEADERS[SHEETS.MEDIA]), last=sh.getLastRow();
  if(last<2)return {ok:false,message:'মিডিয়া পাওয়া যায়নি।'};
  const headers=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(String);
  const vals=sh.getRange(2,1,last-1,sh.getLastColumn()).getValues();
  const tenantCol=headers.indexOf('TenantAccount'), ownKey=tenantIdentity_(token).key;
  const idx=vals.findIndex(function(r){return String(r[0])===String(serial) && (tenantCol<0 || mediaSS.getId()!==masterSpreadsheet_().getId() || String(r[tenantCol]||'')===ownKey);});
  if(idx<0)return {ok:false,message:'মিডিয়া পাওয়া যায়নি অথবা এটি আপনার প্রতিষ্ঠানের নয়।'};
  const dataUrl=String(vals[idx][4]||'');
  if(dataUrl.indexOf('DRIVE:')===0){try{DriveApp.getFileById(dataUrl.slice(6)).setTrashed(true);}catch(e){}}
  sh.deleteRow(idx+2); return {ok:true};
}

function allDocumentsFileFolder2026_(token){
  return mediaTenantDriveFolder_(token,'documents');
}
function allDocumentsStoreDriveFile2026_(token,dataUrl,name,mimeType){
  const raw=String(dataUrl||''),match=raw.match(/^data:([^;,]+);base64,([A-Za-z0-9+/=\r\n]+)$/);
  if(!match)return {ok:false};
  try{
    const mime=String(mimeType||match[1]||'application/octet-stream');
    const bytes=Utilities.base64Decode(match[2].replace(/\s/g,''));
    if(!bytes.length||bytes.length>20*1024*1024)return {ok:false,message:'ফাইলটি 20 MB-এর বেশি; ছোট ফাইল নির্বাচন করুন।'};
    const safe=String(name||'document').replace(/[\\/:*?"<>|]/g,'_').slice(0,100)||'document';
    const file=allDocumentsFileFolder2026_(token).createFile(Utilities.newBlob(bytes,mime,safe));
    try{file.setSharing(DriveApp.Access.ANYONE_WITH_LINK,DriveApp.Permission.VIEW);}catch(e){}
    return {ok:true,fileId:file.getId(),url:file.getUrl(),downloadUrl:file.getDownloadUrl()};
  }catch(e){return {ok:false,message:String(e&&e.message||e)};}
}
function uploadFile(token,item) {
  auth_(token); requireFeature_(token,'files'); item=item||{};
  const ss=mediaSpreadsheetForToken2026_(token);
  const sh=ensureSheet_(ss,SHEETS.FILES,HEADERS.FILES.concat(['DriveFileId','DriveUrl','DriveDownloadUrl']));
  const dataUrl=String(item.dataUrl||''),stored=allDocumentsStoreDriveFile2026_(token,dataUrl,item.name||'document',item.mimeType||'');
  if(dataUrl.indexOf('data:')===0&&!stored.ok)return {ok:false,message:stored.message||'ফাইলটি Drive-এ সংরক্ষণ করা যায়নি।'};
  const headers=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(String);
  const rowData={Serial:nextSerial_(sh),FileID:'FIL-'+Date.now(),Name:item.name||'',Type:item.type||'',MimeType:item.mimeType||'',DataURL:dataUrl.length<=40000?dataUrl:'',Size:item.size||0,Folder:item.folder||'GENERAL',Status:'ACTIVE',CreatedAt:now_(),DriveFileId:stored.fileId||'',DriveUrl:stored.url||'',DriveDownloadUrl:stored.downloadUrl||'',TenantAccount:tenantIdentity_(token).key};
  sh.appendRow(headers.map(function(h){return rowData[h]===undefined?'':rowData[h];}));
  return {ok:true,fileId:rowData.FileID,driveUrl:rowData.DriveUrl,message:rowData.DriveUrl?'ফাইল Drive-এ সংরক্ষণ হয়েছে।':'ফাইলের রেকর্ড সংরক্ষিত হয়েছে; Drive কপি তৈরি হয়নি।'};
}

function getSheetData(token,sheetName,limit) {
  auth_(token);
  if(!isSuperAdmin_(token)) return {ok:false,message:'মূল Google Sheet-এর তথ্য দেখার অনুমতি শুধু Super Admin-এর।'};
  const allowedSheets=Object.keys(SHEETS).map(function(k){return SHEETS[k];});
  if(allowedSheets.indexOf(sheetName)<0)return {ok:false,message:'অজানা Sheet নির্বাচন করা হয়েছে।'};
  const rows=listRows_(sheetName,token,limit||1000).map(function(r){delete r.Password;delete r.PasswordHash;delete r.password;delete r.passwordHash;return r;});
  const headers=(HEADERS[sheetName]||[]).filter(function(h){return !/^(password|passwordhash)$/i.test(String(h));});
  return {ok:true,headers:headers,rows:rows};
}

function getLocations() {
  const ss=SpreadsheetApp.getActiveSpreadsheet();
  try {
    if(typeof syncPostalDatabase_==='function') syncPostalDatabase_();
  } catch(e) {}
  try {
    if(typeof syncVillageDatabase_==='function') syncVillageDatabase_();
  } catch(e) {}

  const sh=ss.getSheetByName(SHEETS.LOCATION_MASTER);
  if(!sh) return [];
  const v=sh.getDataRange().getValues();
  if(v.length<2) return [];
  return v.slice(1).filter(r=>r.join('')!=='').map(r=>({
    division:r[0],district:r[1],upazila:r[2],union:r[3],
    ward:r[4],post:r[5],village:r[6]
  }));
}

function getRunningNews_(){ const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.CONFIG); if(!sh||sh.getLastRow()<2)return 'ইসলামিক কিন্ডার গার্টেনর ডিজিটাল প্লাটফর্মে আপনাকে স্বাগতম'; const v=sh.getDataRange().getValues(); for(let i=1;i<v.length;i++){ if(String(v[i][0])==='RUNNING_NEWS') return String(v[i][1]||''); } return 'ইসলামিক কিন্ডার গার্টেনর ডিজিটাল প্লাটফর্মে আপনাকে স্বাগতম'; }
function setRunningNews(token,text){ if(!isSuperAdmin_(token)) return {ok:false,message:'শুধু Super Admin চলমান নিউজ পরিবর্তন করতে পারবেন।'}; text=String(text||'').trim(); if(!text)return {ok:false,message:'নিউজ লিখুন।'}; const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.CONFIG), v=sh.getDataRange().getValues(), idx=v.findIndex((r,i)=>i>0&&String(r[0])==='RUNNING_NEWS'); if(idx<1) sh.appendRow(['RUNNING_NEWS',text,now_()]); else {sh.getRange(idx+1,2).setValue(text);sh.getRange(idx+1,3).setValue(now_());} log_(sessionUser_(token),'update','RUNNING_NEWS',text); return {ok:true,message:'চলমান নিউজ আপডেট হয়েছে।'}; }
function getDirectSheetUrl(token) {
  try {
    if (!token) return {ok:false,message:'প্রথমে Super Admin হিসেবে লগইন করুন।'};
    if (!isSuperAdmin_(token)) return {ok:false,message:'শুধু Super Admin Excel / Google শিট খুলতে পারবেন।'};
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (!ss) return {ok:false,message:'মূল Spreadsheet সংযুক্ত নেই। Apps Script-এর bound spreadsheet যাচাই করুন।'};
    const url = ss.getUrl();
    if (!url || !/^https:\/\/docs\.google\.com\/spreadsheets\//i.test(url)) {
      return {ok:false,message:'মূল শিটের সঠিক Google Sheets URL পাওয়া যায়নি।'};
    }
    return {ok:true,url:url};
  } catch(e) {
    return {ok:false,message:'শিট খোলা যায়নি: '+String(e && e.message || e)};
  }
}

function getPublicConfig() {
  return {ok:true,institution:APP,classes:getClasses_(),signals:getSignals_(),runningNews:getRunningNews_()};
}

/* ---------- helpers ---------- */

function ensureSheet_(ss,name,headers) {
  let sh=ss.getSheetByName(name);
  if(!sh) sh=ss.insertSheet(name);
  if(sh.getLastRow()===0){ sh.getRange(1,1,1,headers.length).setValues([headers]); }
  else {
    const last=Math.max(1,sh.getLastColumn());
    const existing=sh.getRange(1,1,1,last).getValues()[0].map(x=>String(x).trim());
    headers.forEach(h=>{
      if(existing.indexOf(h)<0){
        const col=sh.getLastColumn()+1;
        sh.getRange(1,col).setValue(h);
        existing.push(h);
      }
    });
  }
  sh.setFrozenRows(1);
  return sh;
}

function append_(name,row){ SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name).appendRow(row); }
function now_(){ return Utilities.formatDate(new Date(),APP.timezone,'yyyy-MM-dd HH:mm:ss'); }
function generateOtp_(){
  const seed=Utilities.getUuid(),hex=hash_(seed).slice(0,8);
  return String(100000+(parseInt(hex,16)%900000));
}
function normalizeOtpDigits2026_(value){
  return String(value==null?'':value).replace(/[০-৯٠-٩]/g,function(ch){
    const code=ch.charCodeAt(0);
    return String(code>=0x09D6&&code<=0x09DF?code-0x09D6:code-0x0660);
  });
}
function hash_(s){ return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,String(s),Utilities.Charset.UTF_8).map(b=>('0'+(b&255).toString(16)).slice(-2)).join(''); }
function maskEmail_(e){ const p=String(e).split('@'); return p.length<2?'':p[0].slice(0,2)+'***@'+p[1]; }
function sendOtpEmail_(to,otp,user){
  const subject='Login OTP | Jannatul Baqi Digital Platform';
  const plainBody='Your login OTP is: '+otp+'\nUser: '+user+'\nValid for '+APP.otpMinutes+' minutes.';
  const safeUser=String(user||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});
  const htmlBody='<div style="font-family:Arial,sans-serif;text-align:center;padding:24px;color:#333;">'
    +'<p style="font-size:18px;">Your login OTP is:</p>'
    +'<div style="display:inline-block;padding:14px 22px;border:2px solid #D4AF37;border-radius:12px;background:#FFF9E6;color:#D4AF37;font-size:42px;font-weight:800;letter-spacing:10px;line-height:1.3;">'+otp+'</div>'
    +'<p style="font-size:16px;margin-top:20px;">User: <strong>'+safeUser+'</strong></p>'
    +'<p style="font-size:14px;color:#666;">Valid for '+APP.otpMinutes+' minutes.</p></div>';
  MailApp.sendEmail({to:to,subject:subject,body:plainBody,htmlBody:htmlBody});
}
function findAdminLogin_(username){
  const sh=masterSpreadsheet_().getSheetByName(SHEETS.ADMINS);
  if(!sh||sh.getLastRow()<2)return null;
  const values=sh.getDataRange().getValues(),headers=values[0].map(function(x){return String(x||'').trim().toLowerCase().replace(/[^a-z0-9]/g,'');});
  const idx={};headers.forEach(function(x,i){idx[x]=i;});
  const ui=idx.username,pi=idx.passwordhash||idx.password_hash,si=idx.status,ei=idx.email,ri=idx.role;
  if(ui==null||pi==null||si==null)return null;
  const matches=values.slice(1).filter(function(row){return String(row[ui]||'').trim().toLowerCase()===String(username||'').trim().toLowerCase();});
  if(matches.length!==1)return null;
  const row=matches[0];
  return {status:String(row[si]||''),role:ri==null?'':String(row[ri]||''),passwordHash:String(row[pi]||''),email:ei==null?'':String(row[ei]||'')};
}

function hasMasterUsername2026_(username){
  const target=String(username||'').trim().toLowerCase();
  if(!target)return false;
  const master=masterSpreadsheet_();
  return [SHEETS.ADMINS,SHEETS.MADRASAS].some(function(sheetName){
    const sh=master.getSheetByName(sheetName);
    if(!sh||sh.getLastRow()<2)return false;
    const values=sh.getDataRange().getValues(),headers=values[0].map(function(x){return String(x||'').trim();}),userCol=headers.indexOf('Username');
    if(userCol<0)return false;
    return values.slice(1).some(function(row){return String(row[userCol]||'').trim().toLowerCase()===target;});
  });
}
function findBy_(sheet,key,value){
  const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheet); if(!sh||sh.getLastRow()<2)return null;
  const v=sh.getDataRange().getValues(), h=v[0], j=h.indexOf(key); if(j<0)return null;
  for(let i=1;i<v.length;i++) if(String(v[i][j]).trim()===String(value).trim()) return objectFrom_(h,v[i]);
  return null;
}
const TENANT_SCOPED_SHEETS_ = ['STUDENTS','TEACHERS','DONORS','ADMISSIONS','EXAM_REG','PAYMENTS','EXPENSES','INCOME','RESULTS','ATTENDANCE','MEDIA','FILES','SALARY','CERTIFICATES','ID_CARDS','ADMIT_CARDS','RECEIPTS','ONLINE_SERVICES','EXECUTIVES','ADVISERS','FOUNDERS'];
function tenantIdentity_(token) {
  const session=auth_(token), type=String(session.accountType||'admin'), username=String(session.username||'').trim();
  const root=type!=='madrasa' && isSuperAdmin_(token);
  return {type:type,username:username,key:type+':'+username,root:root};
}
function isTenantScopedSheet_(sheetName) { return TENANT_SCOPED_SHEETS_.indexOf(String(sheetName||''))>=0; }
function ensureTenantSheetColumn_(sh) {
  if(!sh)return;
  const last=Math.max(1,sh.getLastColumn()), headers=sh.getRange(1,1,1,last).getValues()[0].map(function(x){return String(x||'').trim();});
  if(headers.indexOf('TenantAccount')<0)sh.getRange(1,last+1).setValue('TenantAccount');
}
function ensureTenantColumns_() {
  TENANT_SCOPED_SHEETS_.forEach(function(name){const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);if(sh)ensureTenantSheetColumn_(sh);});
}
function tenantCanSeeRow_(sheetName,headers,row,token) {
  const identity=tenantIdentity_(token);
  if(identity.root)return true;
  const h=headers.map(function(x){return String(x||'').trim();}), tenantCol=h.indexOf('TenantAccount');
  const tenant=tenantCol>=0?String(row[tenantCol]||'').trim():'';
  if(tenant)return tenant===identity.key;
  if(sheetName==='STUDENTS') {
    const sourceCol=h.indexOf('SourceAccount');
    return sourceCol>=0 && String(row[sourceCol]||'').trim()===identity.username;
  }
  if(sheetName==='ADMINS'||sheetName==='MADRASAS') {
    const userCol=h.indexOf('Username');
    return userCol>=0 && String(row[userCol]||'').trim()===identity.username;
  }
  return false;
}
function getInstitutionForSession_(token) {
  const identity=tenantIdentity_(token);
  if(identity.root)return APP;
  const account=findBy_(identity.type==='madrasa'?SHEETS.MADRASAS:SHEETS.ADMINS,'Username',identity.username)||{};
  const name=String(account.Name||account.NameBN||account.InstitutionName||'');
  return Object.assign({},APP,{nameBn:name,nameAr:String(account.NameAR||''),nameEn:String(account.NameEN||''),address:String(account.Address||''),hotline1:String(account.Mobile||account.Hotline||''),email1:String(account.Email||''),logo:accountImageUrl_(account.Photo||account.Logo||''),headerPhoto:accountImageUrl_(account.HeaderPhoto||''),wallpaper:accountImageUrl_(account.Wallpaper||account.BackgroundPhoto||''),headerTextColor:String(account.HeaderTextColor||'')});
}
function listRows_(sheet,token,limit){
  const session=token?auth_(token):null;
  const identity=session&&isTenantScopedSheet_(sheet)?tenantIdentity_(token):null;
  const sourceSS=identity&&!identity.root?mediaSpreadsheetForToken2026_(token):SpreadsheetApp.getActiveSpreadsheet();
  const isolated=identity&&!identity.root&&sourceSS.getId()!==masterSpreadsheet_().getId();
  const sh=sourceSS.getSheetByName(sheet); if(!sh||sh.getLastRow()<2)return [];
  const v=sh.getDataRange().getValues(), h=v[0].map(String);
  let rows=v.slice(1).map(r=>objectFrom_(h,r));
  if(session) {
    if(isTenantScopedSheet_(sheet)&&!isolated)rows=rows.filter(function(row){return tenantCanSeeRow_(sheet,h,h.map(function(k){return row[k];}),token);});
    else if(sheet==='ADMINS'||sheet==='MADRASAS') {const accountIdentity=tenantIdentity_(token);if(!accountIdentity.root)rows=rows.filter(function(row){return String(row.Username||'').trim()===accountIdentity.username;});}
  }
  return rows.slice(0,limit||1000);
}
function normalizeBdMobile_(value){
  let s=String(value==null?'':value).trim();
  if(!s)return '';
  s=s.replace(/[\s().-]/g,'');
  if(s.startsWith('+8801')&&/^\+8801\d{9}$/.test(s))return '0'+s.slice(4);
  if(s.startsWith('8801')&&/^8801\d{9}$/.test(s))return '0'+s.slice(3);
  if(/^1\d{9}$/.test(s))return '0'+s;
  if(/^01\d{9}$/.test(s))return s;
  return s;
}
function normalizeMobileFields_(data){
  const o=Object.assign({},data||{});
  Object.keys(o).forEach(function(k){
    if(/mobile|phone|whatsapp|hotline|contact(?:number|no)?/i.test(String(k))) o[k]=normalizeBdMobile_(o[k]);
  });
  return o;
}
function objectFrom_(h,r){
  const o={};
  h.forEach((x,i)=>o[x]=r[i] instanceof Date?Utilities.formatDate(r[i],APP.timezone,'yyyy-MM-dd HH:mm:ss'):r[i]);
  return normalizeMobileFields_(o);
}
function nextSerial_(sh){ return Math.max(0,sh.getLastRow()); }
function countData_(s,token){ return listRows_(s,token,10000).length; }
function sumCol_(s,key,token){ return listRows_(s,token,10000).reduce(function(total,row){return total+(Number(row[key])||0);},0); }
function countMadrasa_(g,token){ return listRows_(SHEETS.MADRASAS,token,10000).filter(function(r){return String(r.GenderType||'')===g;}).length; }
function attendanceToday_(token){ const today=Utilities.formatDate(new Date(),APP.timezone,'yyyy-MM-dd'); let p=0,a=0; listRows_(SHEETS.ATTENDANCE,token,10000).forEach(function(r){if(String(r.Date||'').slice(0,10)===today){if(String(r.Status||'').toLowerCase().includes('present')||String(r.Status||'').includes('উপস্থিত'))p++;if(String(r.Status||'').toLowerCase().includes('absent')||String(r.Status||'').includes('অনুপস্থিত'))a++;}}); return {present:p,absent:a}; }
function auth_(token){
  if(!token)throw new Error('SESSION_EXPIRED');
  const cache=CacheService.getScriptCache(),props=PropertiesService.getScriptProperties(),sessionKey='SESSION:'+token,activeKey='ACTIVE_SESSION:'+token,raw=cache.get(sessionKey);
  const reject=function(){cache.remove(sessionKey);props.deleteProperty(activeKey);throw new Error('SESSION_EXPIRED');};
  if(!raw)reject();
  let s,active;
  try{s=JSON.parse(raw);active=JSON.parse(props.getProperty(activeKey)||'null');}catch(e){reject();}
  const type=String(s.accountType||'').trim().toLowerCase(),username=String(s.username||'').trim();
  if(!username||!['admin','madrasa'].includes(type)||!active)reject();
  if(String(active.accountType||'').trim().toLowerCase()!==type||String(active.username||'').trim().toLowerCase()!==username.toLowerCase())reject();
  const sessionVersion=Number(s.sessionVersion),currentVersion=getUserSessionVersion_(type,username);
  if(!Number.isSafeInteger(sessionVersion)||sessionVersion<0||!Number.isSafeInteger(currentVersion)||currentVersion<0||sessionVersion!==currentVersion)reject();
  const master=masterSpreadsheet_(),sheetName=type==='madrasa'?SHEETS.MADRASAS:SHEETS.ADMINS,sh=master.getSheetByName(sheetName);
  if(!sh||sh.getLastRow()<2)reject();
  const values=sh.getDataRange().getValues(),headers=values[0].map(function(x){return String(x||'').trim();}),userCol=headers.indexOf('Username'),statusCol=headers.indexOf('Status'),roleCol=headers.indexOf('Role');
  if(userCol<0||statusCol<0)reject();
  const matches=values.slice(1).filter(function(row){return String(row[userCol]||'').trim().toLowerCase()===username.toLowerCase();});
  if(matches.length!==1||String(matches[0][statusCol]||'').trim().toUpperCase()!=='ACTIVE')reject();
  const role=roleCol<0?'':String(matches[0][roleCol]||'').toUpperCase().replace(/\s+/g,'_');
  if(type==='madrasa'&&(role==='SUPER_ADMIN'||role==='SUPERADMIN'))reject();
  return s;
}
function authAccountBranding_(token){return auth_(token);}
function getUserSessionVersion_(type,username){
  const normalizedType=String(type||'').trim().toLowerCase(),normalizedUser=String(username||'').trim().toLowerCase();
  if(!normalizedUser||!['admin','madrasa'].includes(normalizedType))return NaN;
  const raw=PropertiesService.getScriptProperties().getProperty('SESSION_VERSION:'+normalizedType+':'+normalizedUser);
  if(raw===null)return 0;
  const version=Number(raw);
  return Number.isSafeInteger(version)&&version>=0?version:NaN;
}
function registerActiveSession_(token,username,type){
  token=String(token||'').trim();username=String(username||'').trim();type=String(type||'').trim().toLowerCase();
  if(!token||!username||!['admin','madrasa'].includes(type))throw new Error('SESSION_CREATE_INVALID');
  const version=getUserSessionVersion_(type,username);
  if(!Number.isSafeInteger(version)||version<0)throw new Error('SESSION_VERSION_INVALID');
  const props=PropertiesService.getScriptProperties(),key='ACTIVE_SESSION:'+token,cache=CacheService.getScriptCache();
  const record={username:username,accountType:type,createdAt:Date.now(),deviceInfo:{}};
  try{
    props.setProperty(key,JSON.stringify(record));
    cache.put('SESSION:'+token,JSON.stringify({username:username,accountType:type,at:Date.now(),sessionVersion:version}),21600);
    if(!cache.get('SESSION:'+token))throw new Error('SESSION_CACHE_WRITE_FAILED');
  }catch(e){props.deleteProperty(key);cache.remove('SESSION:'+token);throw e;}
}
function updateSessionDeviceInfo(token,info){
  const lock=LockService.getScriptLock();
  if(!lock.tryLock(10000))return {ok:false,message:'Session তথ্য আপডেট ব্যস্ত আছে। আবার চেষ্টা করুন।'};
  try{
    const s=auth_(token),props=PropertiesService.getScriptProperties(),key='ACTIVE_SESSION:'+String(token||''),raw=props.getProperty(key);
    if(!raw)return {ok:false,message:'সক্রিয় Session পাওয়া যায়নি।'};
    const rec=JSON.parse(raw),type=String(s.accountType||'').trim().toLowerCase(),username=String(s.username||'').trim();
    if(!username||String(rec.username||'').trim().toLowerCase()!==username.toLowerCase()||String(rec.accountType||'').trim().toLowerCase()!==type)return {ok:false,message:'Session পরিচয় মিলছে না।'};
    info=info&&typeof info==='object'?info:{};
    const clean=function(v,n){return String(v===undefined||v===null?'':v).replace(/[\x00-\x1F\x7F]/g,'').slice(0,n);};
    const num=function(v,min,max){if(v===undefined||v===null||v==='')return null;v=Number(v);return isFinite(v)&&v>=min&&v<=max?v:null;};
    rec.deviceInfo={
      deviceName:clean(info.deviceName,120),deviceType:clean(info.deviceType,40),
      operatingSystem:clean(info.operatingSystem,80),browser:clean(info.browser,80),
      ip:clean(info.ip,64),ipCity:clean(info.ipCity,100),ipRegion:clean(info.ipRegion,100),
      ipCountry:clean(info.ipCountry,100),ipLatitude:num(info.ipLatitude,-90,90),ipLongitude:num(info.ipLongitude,-180,180),
      gpsLatitude:num(info.gpsLatitude,-90,90),gpsLongitude:num(info.gpsLongitude,-180,180),
      gpsAccuracy:num(info.gpsAccuracy,0,100000),gpsStatus:clean(info.gpsStatus,80),
      updatedAt:Date.now()
    };
    auth_(token);
    const latest=props.getProperty(key);
    if(!latest||JSON.parse(latest).username.toLowerCase()!==username.toLowerCase())return {ok:false,message:'Session ইতোমধ্যে বাতিল হয়েছে।'};
    props.setProperty(key,JSON.stringify(rec));
    return {ok:true};
  }catch(e){return {ok:false,message:String(e&&e.message||e)};}
  finally{lock.releaseLock();}
}
function removeActiveSession_(token){if(token)PropertiesService.getScriptProperties().deleteProperty('ACTIVE_SESSION:'+String(token));}
function invalidateUserSessions_(type,username){
  type=String(type||'').trim().toLowerCase();username=String(username||'').trim().toLowerCase();
  if(!username||!['admin','madrasa'].includes(type))return;
  const props=PropertiesService.getScriptProperties(),key='SESSION_VERSION:'+type+':'+username,current=getUserSessionVersion_(type,username);
  props.setProperty(key,String(Number.isSafeInteger(current)&&current>=0?current+1:1));
  const all=props.getProperties();
  Object.keys(all).forEach(function(k){
    if(k.indexOf('ACTIVE_SESSION:')!==0)return;
    try{
      const s=JSON.parse(all[k]);
      if(String(s.accountType||'').trim().toLowerCase()===type&&String(s.username||'').trim().toLowerCase()===username)props.deleteProperty(k);
    }catch(e){props.deleteProperty(k);}
  });
}
function sessionUser_(token){ return auth_(token).username; }
function getAccountBranding20261104(token){
  const session=authAccountBranding_(token);
  const type=String(session.accountType||'admin');
  const username=String(session.username||'').trim();
  const sheet=type==='madrasa'?SHEETS.MADRASAS:SHEETS.ADMINS;
  const account=findBy_(sheet,'Username',username)||{};
  const role=String(account.Role||'').toUpperCase().replace(/\s+/g,'_');
  const isRoot=type!=='madrasa'&&(role==='SUPER_ADMIN'||role==='SUPERADMIN'||username.toLowerCase()==='superadmin');
  if(isRoot)return {ok:true,skip:true,accountType:type};
  return {
    ok:true,
    skip:false,
    accountType:type,
    name:String(account.NameBN||account.Name||account.InstitutionName||''),
    nameAr:String(account.NameAR||''),
    nameEn:String(account.NameEN||''),
    logo:accountImageUrl_(account.Photo||account.photo||account.Logo||account.logo||''),
    address:String(account.Address||''),
    mobile:String(account.Mobile||account.Hotline||''),
    hotline:String(account.Hotline||account.Mobile||''),
    email:String(account.Email||''),
    accountId:String(account.AdminID||account.MadrasaID||''),
    status:String(account.Status||'PENDING')
  };
}
function saveOwnAccountLogo2026(token,imageDataUrl){
  const session=authAccountBranding_(token);
  const type=String(session.accountType||'admin').trim().toLowerCase();
  if(!['admin','madrasa'].includes(type))return {ok:false,message:'এই Account-এর Logo পরিবর্তনের অনুমতি নেই।'};
  const username=String(session.username||'').trim();
  const sheetName=type==='madrasa'?SHEETS.MADRASAS:SHEETS.ADMINS;
  const sh=masterSpreadsheet_().getSheetByName(sheetName);
  if(!sh||sh.getLastRow()<2)return {ok:false,message:'নিজস্ব Account পাওয়া যায়নি।'};
  ensureAccountAppearanceColumns_();
  const values=sh.getDataRange().getValues(),headers=values[0].map(function(x){return String(x||'').trim();});
  const userCol=headers.indexOf('Username'),photoCol=headers.indexOf('Photo'),roleCol=headers.indexOf('Role');
  if(userCol<0||photoCol<0)return {ok:false,message:'Account Logo সংরক্ষণের কলাম পাওয়া যায়নি।'};
  const matches=[];
  for(let i=1;i<values.length;i++)if(String(values[i][userCol]||'').trim().toLowerCase()===username.toLowerCase())matches.push(i+1);
  if(matches.length!==1)return {ok:false,message:'একক নিজস্ব Account শনাক্ত করা যায়নি।'};
  const accountRole=roleCol>=0?String(values[matches[0]-1][roleCol]||'').trim().toUpperCase().replace(/\s+/g,'_'):'';
  // Super Admin may update only the logo on its own authenticated ADMINS row.
  const data=String(imageDataUrl||'').trim();
  const match=data.match(/^data:(image\/(?:png|jpeg|jpg|webp));base64,([A-Za-z0-9+/=\s]+)$/i);
  if(!match)return {ok:false,message:'PNG, JPG অথবা WEBP লোগো নির্বাচন করুন।'};
  if(match[2].replace(/\s/g,'').length>7*1024*1024)return {ok:false,message:'লোগোর আকার ৫ MB-এর বেশি হতে পারবে না।'};
  const stored=storeAccountImage_(data,username,'logo');
  sh.getRange(matches[0],photoCol+1).setValue(stored);
  SpreadsheetApp.flush();
  log_(username,'update_logo',sheetName,'নিজস্ব Account Logo পরিবর্তন');
  return {ok:true,logo:accountImageUrl_(stored),message:'নিজস্ব লোগো সফলভাবে পরিবর্তন হয়েছে।'};
}

function stripAccountSecrets2026_(account){
  const safe=Object.assign({},account||{});
  Object.keys(safe).forEach(function(k){
    const key=String(k||'').replace(/[^a-z0-9]/gi,'').toLowerCase();
    if(/password|otp|secret|token|apikey|privatekey/.test(key))delete safe[k];
  });
  return safe;
}

function getAdminSafe_(u){
  const sh=masterSpreadsheet_().getSheetByName(SHEETS.ADMINS);
  if(!sh||sh.getLastRow()<2)return {};
  const values=sh.getDataRange().getValues(),headers=values[0].map(function(x){return String(x||'').trim();}),ui=headers.findIndex(function(x){return x.toLowerCase()==='username';});
  if(ui<0)return {};
  const matches=values.slice(1).filter(function(row){return String(row[ui]||'').trim().toLowerCase()===String(u||'').trim().toLowerCase();});
  if(matches.length!==1)return {};
  return stripAccountSecrets2026_(objectFrom_(headers,matches[0]));
}
function log_(u,a,t,d){ const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.AUDIT); if(sh)sh.appendRow([nextSerial_(sh),now_(),u,a,t,d]); }

// Security alert: never include or email anyone's password.
function notifySuperAdminSecurity_(actor,action,target,detail){
  try{
    const recipient=String(APP.email1||'').trim();
    if(!recipient)return;
    const when=Utilities.formatDate(new Date(),APP.timezone,'yyyy-MM-dd HH:mm:ss');
    const subject='⚠️ Jannatul Baqi Security Alert: '+String(action||'Account change');
    const body=[
      'জান্নাতুল বাক্বী ডিজিটাল প্ল্যাটফর্মের নিরাপত্তা সতর্কবার্তা।',
      '',
      'ব্যবহারকারী/অভিনেতা: '+String(actor||'পরিচয় পাওয়া যায়নি'),
      'কাজ: '+String(action||'অজানা'),
      'লক্ষ্য অ্যাকাউন্ট: '+String(target||'অজানা'),
      'বিবরণ: '+String(detail||''),
      'সময়: '+when,
      '',
      'নিরাপত্তার কারণে কোনো পাসওয়ার্ড এই ইমেইলে পাঠানো হয়নি।'
    ].join('\n');
    MailApp.sendEmail({to:recipient,subject:subject,body:body});
  }catch(err){
    try{log_(String(actor||'unknown'),'security-alert-email-failed',String(target||''),String(action||'')+' | '+String(err&&err.message||err));}catch(ignore){}
  }
}

// Run once from Apps Script editor to enable alerts for direct manual edits
// to the primary Super Admin row in ADMINS.
function installSuperAdminSecurityTrigger(){
  const ss=SpreadsheetApp.getActiveSpreadsheet();
  const sh=ss.getSheetByName(SHEETS.ADMINS);
  if(!sh)throw new Error('ADMINS sheet পাওয়া যায়নি।');
  const vals=sh.getDataRange().getValues();
  const h=vals[0].map(x=>String(x||'').trim());
  const ui=h.indexOf('Username'),ri=h.indexOf('Role');
  let rootRow=0;
  for(let i=1;i<vals.length;i++){
    const username=ui>=0?String(vals[i][ui]||'').trim().toLowerCase():'';
    const role=ri>=0?String(vals[i][ri]||'').trim().toUpperCase().replace(/\s+/g,'_'):'';
    if(username==='superadmin'||role==='SUPER_ADMIN'||role==='SUPERADMIN'){rootRow=i+1;break;}
  }
  if(!rootRow)throw new Error('মূল Super Admin row পাওয়া যায়নি।');
  PropertiesService.getScriptProperties().setProperty('SUPERADMIN_PROTECTED_ROW',String(rootRow));
  ScriptApp.getProjectTriggers().filter(function(t){return t.getHandlerFunction()==='superAdminSecurityOnEdit_';}).forEach(function(t){ScriptApp.deleteTrigger(t);});
  ScriptApp.newTrigger('superAdminSecurityOnEdit_').forSpreadsheet(ss).onEdit().create();
  return 'Security alert trigger installed for ADMINS row '+rootRow;
}

function superAdminSecurityOnEdit_(e){
  try{
    if(!e||!e.range)return;
    const sh=e.range.getSheet();
    if(sh.getName()!==SHEETS.ADMINS)return;
    const row=Number(PropertiesService.getScriptProperties().getProperty('SUPERADMIN_PROTECTED_ROW')||0);
    if(!row||e.range.getRow()>row||e.range.getLastRow()<row)return;
    const actor=(e.user&&e.user.getEmail)?e.user.getEmail():'Google editor identity unavailable';
    const values=sh.getRange(row,1,1,sh.getLastColumn()).getDisplayValues()[0];
    const headers=sh.getRange(1,1,1,sh.getLastColumn()).getDisplayValues()[0].map(function(x){return String(x||'').trim();});
    const ui=headers.indexOf('Username'),ri=headers.indexOf('Role');
    const username=ui>=0?String(values[ui]||'').trim():'root Super Admin row';
    const role=ri>=0?String(values[ri]||'').trim():'';
    notifySuperAdminSecurity_(actor,'Direct sheet edit/change',username,'ADMINS row '+row+' was edited; current Role='+role+'. Alert fires after edit; use sheet protection to prevent edits beforehand.');
    try{log_(actor,'security-sheet-edit',username,'ADMINS row '+row+' edited; current Role='+role);}catch(ignore){}
  }catch(err){
    try{notifySuperAdminSecurity_('trigger error','Direct sheet edit alert failed','ADMINS','Error: '+String(err&&err.message||err));}catch(ignore){}
  }
}

function getClasses_(){
  return ['প্লে শ্রেনি','শিশু শ্রেনি','আউয়াল জামাত','ছানী জামাত','ছালেছ জামাত','রাবে জামাত','পঞ্চম জামাত','মিজান জামাত','নাহবেমীর জামাত','কুদুরী জামাত','শরহে বেকায়া জামাত','হেদায়া জামাত','মিশকাত জামাত','দাওরায়ে হাদিস (মাস্টার্স-তাকমিল)'];
}
function getSignals_(){
  // Public three-letter uppercase codes; normalizeSignalCode_ maps them to legacy internal keys.
  return [
    ['STD','ছাত্র/ছাত্রী প্রোফাইল'],['THR','শিক্ষক/শিক্ষিকা'],['OLP','অনলাইন পেমেন্ট'],['MRS','মার্কশিট'],['RJT','রেজাল্ট'],
    ['ADM','নতুন অ্যাডমিন তালিকা'],['NPN','নতুন পরীক্ষার্থী নিবন্ধন'],['NPT','নিবন্ধনকৃত পুরুষ মাদ্রাসা'],
    ['NMT','নিবন্ধনকৃত মহিলা মাদ্রাসা'],['OFD','অনলাইন/মোবাইল ফলাফল'],['CFT','সার্টিফিকেট/সনদপত্র'],
    ['IDC','আইডি কার্ড'],['ADC','এডমিট কার্ড'],['RCT','রিসিট'],['TCP','টিসি/ছাড়পত্র'],['SJS','শ্রেনি/ক্লাশ-জামাত'],
    ['TID','শিক্ষক/শিক্ষিকা আইডি কার্ড'],['AFM','ভর্তি আবেদন ফর্ম'],['LAF','ছুটির আবেদন ফর্ম'],['EXR','পরীক্ষার রুটিন'],
    ['TCC','টিসি / ছাড়পত্র'],['APC','প্রত্যয়ন পত্র'],['LMF','আজীবন সদস্য ফর্ম'],['LMC','আজীবন সদস্য সনদ'],
    ['TRA','শিক্ষক/শিক্ষিকা নিয়োগ আবেদন'],['TAP','শিক্ষক/শিক্ষিকা নিয়োগ পত্র'],['EXF','নির্বাহী পরিষদ ফর্ম'],['EID','নির্বাহী পরিষদ সদস্য আইডি কার্ড']
  ];
}


/* ===== ALL REPORTS DASHBOARD — 2026 ===== */
function getAllReports2026(token, kind, fromDate, toDate) {
  auth_(token);
  const requested=String(kind||'all').trim().toLowerCase();
  const from=String(fromDate||'').trim(), to=String(toDate||'').trim();
  if(from && to && from>to) return {ok:false,message:'শুরুর তারিখ শেষ তারিখের পরে হতে পারে না।'};
  const defs=[
    {key:'students',label:'ছাত্র/ছাত্রী',sheet:SHEETS.STUDENTS,date:['CreatedAt','Date'],amount:null,cols:[['StudentID','আইডি'],['NameBN','নাম'],['Class','শ্রেণি/জামাত'],['Mobile','মোবাইল'],['ApprovalStatus','অনুমোদন'],['CreatedAt','তারিখ']]},
    {key:'teachers',label:'শিক্ষক/শিক্ষিকা',sheet:SHEETS.TEACHERS,date:['CreatedAt','Date'],amount:null,cols:[['TeacherID','আইডি'],['NameBN','নাম'],['Department','বিভাগ'],['Mobile','মোবাইল'],['CreatedAt','তারিখ']]},
    {key:'admissions',label:'ভর্তি আবেদন',sheet:SHEETS.ADMISSIONS,date:['CreatedAt','Date'],amount:null,cols:[['AdmissionID','আবেদন আইডি'],['StudentID','শিক্ষার্থী আইডি'],['Class','শ্রেণি/জামাত'],['Status','অবস্থা'],['CreatedAt','তারিখ']]},
    {key:'examreg',label:'পরীক্ষার্থী নিবন্ধন',sheet:SHEETS.EXAM_REG,date:['CreatedAt','Date'],amount:null,cols:[['ExamRegID','নিবন্ধন আইডি'],['StudentID','শিক্ষার্থী আইডি'],['Exam','পরীক্ষা'],['Class','শ্রেণি/জামাত'],['Status','অবস্থা'],['CreatedAt','তারিখ']]},
    {key:'payments',label:'বেতন-ফি আদায়',sheet:SHEETS.PAYMENTS,date:['Date','CreatedAt'],amount:'Amount',cols:[['PaymentID','পেমেন্ট আইডি'],['StudentID','শিক্ষার্থী আইডি'],['Name','নাম'],['Category','খাত'],['Month','মাস'],['Amount','টাকা'],['Method','মাধ্যম'],['Date','তারিখ']]},
    {key:'income',label:'আয় রিপোর্ট',sheet:SHEETS.INCOME,date:['Date','CreatedAt'],amount:'Amount',cols:[['IncomeID','আয় আইডি'],['Category','আয়ের খাত'],['Amount','টাকা'],['Method','মাধ্যম'],['Date','তারিখ'],['Note','বিবরণ']]},
    {key:'expenses',label:'ব্যয় রিপোর্ট',sheet:SHEETS.EXPENSES,date:['Date','CreatedAt'],amount:'Amount',cols:[['ExpenseID','ব্যয় আইডি'],['Category','ব্যয়ের খাত'],['Amount','টাকা'],['Method','মাধ্যম'],['Date','তারিখ'],['Note','বিবরণ']]},
    {key:'results',label:'পরীক্ষার ফলাফল',sheet:SHEETS.RESULTS,date:['Date','CreatedAt'],amount:null,cols:[['ResultID','ফলাফল আইডি'],['StudentID','শিক্ষার্থী আইডি'],['Name','নাম'],['Class','শ্রেণি/জামাত'],['Exam','পরীক্ষা'],['Total','মোট নম্বর'],['GPA','GPA'],['Grade','গ্রেড'],['Published','প্রকাশিত'],['Date','তারিখ']]},
    {key:'attendance',label:'হাজিরা',sheet:SHEETS.ATTENDANCE,date:['Date','CreatedAt'],amount:null,cols:[['AttendanceID','হাজিরা আইডি'],['StudentID','শিক্ষার্থী আইডি'],['Class','শ্রেণি/জামাত'],['Status','উপস্থিতি'],['Date','তারিখ'],['Note','বিবরণ']]},
    {key:'donors',label:'দাতা সদস্য',sheet:SHEETS.DONORS,date:['CreatedAt','Date'],amount:'Amount',cols:[['DonorID','দাতা আইডি'],['NameBN','নাম'],['Mobile','মোবাইল'],['Fund','ফান্ড'],['Amount','টাকা'],['CreatedAt','তারিখ']]}
  ];
  const chosen=requested==='all'?defs:defs.filter(function(x){return x.key===requested;});
  if(!chosen.length)return {ok:false,message:'রিপোর্টের ধরন সঠিক নয়।'};
  const ss=mediaSpreadsheetForToken2026_(token);
  const reports=chosen.map(function(def){
    const sh=ss.getSheetByName(def.sheet), rows=[];
    if(sh&&sh.getLastRow()>1){
      const values=sh.getDataRange().getValues(), headers=values[0].map(String), ix={};
      headers.forEach(function(h,i){ix[h]=i;});
      values.slice(1).forEach(function(raw){
        const obj={};headers.forEach(function(h,i){const v=raw[i];obj[h]=v instanceof Date?Utilities.formatDate(v,APP.timezone,'yyyy-MM-dd HH:mm:ss'):v;});
        const dateKey=def.date.find(function(k){return ix[k]!=null;});
        const dateVal=dateKey?String(obj[dateKey]||'').slice(0,10):'';
        if(from&&(!dateVal||dateVal<from))return;
        if(to&&(!dateVal||dateVal>to))return;
        const row={};def.cols.forEach(function(c){row[c[0]]=obj[c[0]]==null?'':obj[c[0]];});
        rows.push(row);
      });
    }
    const amountTotal=def.amount?rows.reduce(function(n,row){return n+(Number(row[def.amount])||0);},0):null;
    return {key:def.key,label:def.label,columns:def.cols.map(function(c){return {key:c[0],label:c[1]};}),rows:rows,amountTotal:amountTotal};
  });
  return {ok:true,fromDate:from,toDate:to,reports:reports,generatedAt:Utilities.formatDate(new Date(),APP.timezone,'yyyy-MM-dd HH:mm:ss')};
}

function getModules_(){
  return [
    ['institution','প্রতিষ্ঠান পরিচিতি'],['student','ছাত্র/ছাত্রী অ্যাড করুন'],['teacher','শিক্ষক/শিক্ষিকা অ্যাড করুন'],['donor','দাতা সদস্য যুক্ত করুন'],
    ['exam','পরীক্ষার্থী নিবন্ধন করুন'],['examDashboard','পরীক্ষা ড্যাশবোর্ড'],['allLists','অল তালিকা'],['onlineServices','অনলাইন সেবা (সবখানে/সবসময়)'],
    ['media','মিডিয়া'],['intro','পরিচিতি'],['slides','স্লাইড'],
    ['fees','বেতন-ফি আদায়'],['salary','বেতন প্রদান'],['notice','অল নোটিশ'],['report','অল রিপোর্ট'],
    ['finance','আয়/ব্যয় ভাউচার লোড করুন'],['marks','মার্কশিট'],['idcard','আইডি কার্ড'],['admit','অ্যাডমিট কার্ড'],['entry','প্রবেশ পত্র'],
    ['result','রেজাল্ট কার্ড'],['contact','কন্টাক্ট+ইমেইল ম্যানেজ'],['tc','টিসি/ছাড়পত্র'],['admin','অ্যাডমিন নিবন্ধন+পেজ তৈরি করুন'],
    ['madrasa','মাদ্রাসা নিবন্ধন+পেজ তৈরি করুন'],['admission','অনলাইন ভর্তি+আবেদন প্যানেল'],['payment','অনলাইন পেমেন্ট'],['attendance','ডিজিটাল হাজিরা'],
    ['gallery','ফটো গ্যালারি'],['files','অল ডকুমেন্টস/ফাইল'],['excel','Excel শীট'],['sms','SMS পোর্টাল'],
    ['students','ছাত্র/ছাত্রী তালিকা'],['teachers','শিক্ষক/শিক্ষিকা তালিকা'],['exams','পরীক্ষার্থী তালিকা'],['admins','অ্যাডমিন তালিকা'],['madrasas','নতুন নিবন্ধনকৃত মাদ্রাসার তালিকা'],['certificate','সার্টিফিকেট'],
    ['receipt','মানিরিসিট'],['accountControl','অনুমোদন + ফিচার পারমিশন'],['maleMadrasa','নিবন্ধনকৃত পুরুষ মাদ্রাসা'],['femaleMadrasa','নিবন্ধনকৃত মহিলা মাদ্রাসা'],['help','পরামর্শ+যোগ+অভিযোগ']
  ];
}
/* ===== SMS PORTAL — MASTER CONTACT DIRECTORY + QUEUE — 2026-10-08 ===== */
function getSmsPortalContacts(token){
  auth_(token); requireFeature_(token,'sms');
  const ss=mediaSpreadsheetForToken2026_(token);
  const out=[];
  const addSheet=function(sheetName,type,idKeys,nameKeys){
    try{
      const sh=ss.getSheetByName(sheetName);
      if(!sh||sh.getLastRow()<2)return;
      const vals=sh.getDataRange().getValues(),h=vals[0].map(String),ix={};
      h.forEach(function(x,i){ix[x]=i;});
      const pick=function(r,keys){for(let i=0;i<keys.length;i++){if(ix[keys[i]]!=null&&String(r[ix[keys[i]]]||'').trim()!=='')return r[ix[keys[i]]];}return '';};
      vals.slice(1).forEach(function(r){
        const id=String(pick(r,idKeys)||'').trim(),name=String(pick(r,nameKeys)||'').trim();
        const mobile=normalizeBdMobile_(pick(r,['Mobile','mobile','Phone','PhoneNo','Contact','Hotline']));
        const wa=normalizeBdMobile_(pick(r,['WhatsApp','whatsapp','WA','WhatsAppNo']));
        const email=String(pick(r,['Email','email','EmailID'])||'').trim();
        if(!id&&!name)return;
        if(!mobile&&!wa&&!email)return;
        out.push({source:sheetName,type:type,id:id||('AUTO-'+sheetName+'-'+(out.length+1)),name:name||id,mobile:mobile,whatsapp:wa,email:email});
      });
    }catch(e){}
  };
  addSheet(SHEETS.STUDENTS,'স্টুডেন্ট',['StudentID','ID'],['NameBN','Name','NameEN']);
  addSheet(SHEETS.TEACHERS,'শিক্ষক/শিক্ষিকা',['TeacherID','ID'],['NameBN','Name','NameEN']);
  addSheet(SHEETS.CONTACTS,'স্টাফ/কর্মী/সদস্য',['ContactID','ID'],['Name','NameBN','NameEN']);
  addSheet(SHEETS.EXECUTIVES,'নির্বাহী পরিষদ সদস্য',['MemberID','ID'],['NameBN','Name','NameEN']);
  addSheet(SHEETS.ADVISERS,'উপদেষ্টা সদস্য',['MemberID','ID'],['NameBN','Name','NameEN']);
  addSheet(SHEETS.FOUNDERS,'প্রতিষ্ঠাতা সদস্য',['MemberID','ID'],['NameBN','Name','NameEN']);
  addSheet(SHEETS.DONORS,'দাতা সদস্য',['DonorID','ID'],['NameBN','Name','NameEN']);
  addSheet(SHEETS.ADMINS,'অ্যাডমিন',['AdminID','ID'],['NameBN','Name','NameEN','Username']);
  addSheet(SHEETS.MADRASAS,'মাদ্রাসা/প্রতিষ্ঠান',['MadrasaID','ID'],['Name','NameBN','NameEN']);
  const seen={};
  return {ok:true,rows:out.filter(function(x){const k=x.source+'|'+x.id;if(seen[k])return false;seen[k]=1;return true;})};
}
function sendSmsPortal(token,recipients,message){
  auth_(token); requireFeature_(token,'sms');
  if(!Array.isArray(recipients)||!recipients.length)return {ok:false,message:'কমপক্ষে একজন প্রাপক নির্বাচন করুন।'};
  const msg=String(message||'').trim();
  if(!msg)return {ok:false,message:'SMS মেসেজ লিখুন।'};
  if(msg.length>1000)return {ok:false,message:'মেসেজ সর্বোচ্চ ১০০০ অক্ষরের মধ্যে রাখুন।'};
  const ss=mediaSpreadsheetForToken2026_(token);
  const sh=ensureSheet_(ss,SHEETS.SMS_QUEUE,HEADERS[SHEETS.SMS_QUEUE]);
  if(!sh)return {ok:false,message:'আপনার প্রতিষ্ঠানের SMS_QUEUE শিট পাওয়া যায়নি।'};
  let queued=0,skipped=0,now=now_();
  const unique={},queueLock=LockService.getScriptLock();
  queueLock.waitLock(10000);
  try{
    recipients.forEach(function(x){
      x=x||{};
      const mobile=normalizeBdMobile_(x.mobile||x.Mobile||'');
      if(!mobile||unique[mobile]){if(!mobile)skipped++;return;}
      unique[mobile]=1;
      sh.appendRow([nextSerial_(sh),'SMS-'+Utilities.getUuid(),mobile,msg,'QUEUED','', '',now]);
      queued++;
    });
  }finally{queueLock.releaseLock();}
  return {ok:true,queued:queued,skipped:skipped,message:queued+' জনের SMS আপনার প্রতিষ্ঠানের queue-তে যোগ হয়েছে।'+(skipped?' '+skipped+' জনের বৈধ মোবাইল পাওয়া যায়নি।':'')};
}
function getSmsQueueHistory(token,limit){
  auth_(token); requireFeature_(token,'sms');
  const ss=mediaSpreadsheetForToken2026_(token);
  const rows=ss.getId&&ss.getId()!==masterSpreadsheet_().getId()?listRowsFromSpreadsheet_(ss,SHEETS.SMS_QUEUE,Math.min(Number(limit)||500,1000)):listRows_(SHEETS.SMS_QUEUE,token,Math.min(Number(limit)||500,1000));
  return {ok:true,rows:rows.reverse()};
}

/* ===== CENTRAL DOCUMENT BUILDER — ADMISSION MASTER DATA — 2026-10-06 ===== */
/* Resolve any identifier entered during admission to the canonical student/admission record. */
function resolveAdmissionIdentifier_(identifier,spreadsheet) {
  const raw=String(identifier==null?'':identifier).trim();
  if(!raw)return {student:null,admission:null,studentId:'',formData:{}};
  const norm=function(v){return String(v==null?'':v).trim().toLowerCase().replace(/[\s().-]/g,'');};
  const candidate=norm(raw);
  const ss=spreadsheet||SpreadsheetApp.getActiveSpreadsheet();
  let student=null, admission=null, formData={};
  const stSh=ss.getSheetByName(SHEETS.STUDENTS);
  if(stSh&&stSh.getLastRow()>1){
    const vals=stSh.getDataRange().getValues(),heads=vals[0].map(String);
    const idKeys=['StudentID','FormID'];
    for(let i=1;i<vals.length&&!student;i++){
      const obj=objectFrom_(heads,vals[i]);
      if(idKeys.some(k=>norm(obj[k])===candidate)){student=obj;break;}
    }
  }
  const adSh=ss.getSheetByName(SHEETS.ADMISSIONS);
  if(adSh&&adSh.getLastRow()>1){
    const vals=adSh.getDataRange().getValues(),heads=vals[0].map(String);
    for(let i=1;i<vals.length;i++){
      const obj=objectFrom_(heads,vals[i]);
      let payload=obj.FormData;
      if(typeof payload==='string'){try{payload=JSON.parse(payload);}catch(e){payload={};}}
      payload=payload&&typeof payload==='object'&&!Array.isArray(payload)?payload:{};
      const flat={};
      const merge=function(o){Object.keys(o||{}).forEach(function(k){const v=o[k];if(v&&typeof v==='object'&&!Array.isArray(v))merge(v);else if(v!==''&&v!=null)flat[k]=v;});};
      merge(payload);
      const keys=['AdmissionID','StudentID','FormID','HandwrittenID','handwrittenId','AdmissionFormID'];
      const match=keys.some(function(k){return norm(obj[k]||flat[k])===candidate;});
      if(match){admission=obj;formData=flat;break;}
    }
  }
  const studentId=String((student&&student.StudentID)||(admission&&admission.StudentID)||formData.StudentID||'').trim();
  return {student:student,admission:admission,studentId:studentId,formData:formData};
}

function getStudentDocumentData(token, studentId) {
  auth_(token);
  const id = String(studentId || '').trim();
  if (!id) return {ok:false, message:'শিক্ষার্থীর ID দিন।'};
  const ss = mediaSpreadsheetForToken2026_(token);
  const resolved=resolveAdmissionIdentifier_(id,ss);
  let student=resolved.student||null;
  let admission=resolved.admission||null;
  const studentSh=ss.getSheetByName(SHEETS.STUDENTS);
  const admissionSh=ss.getSheetByName(SHEETS.ADMISSIONS);
  if(!student && studentSh && studentSh.getLastRow()>=2){
    const vals=studentSh.getDataRange().getValues(),h=vals[0].map(String),idCol=h.indexOf('StudentID');
    if(idCol>=0)for(let i=1;i<vals.length;i++)if(String(vals[i][idCol]||'').trim()===resolved.studentId){student=objectFrom_(h,vals[i]);break;}
  }
  if(!admission && admissionSh && admissionSh.getLastRow()>=2){
    const vals=admissionSh.getDataRange().getValues(),h=vals[0].map(String),idCol=h.indexOf('StudentID'),createdCol=h.indexOf('CreatedAt');
    if(idCol>=0)for(let i=1;i<vals.length;i++)if(String(vals[i][idCol]||'').trim()===(resolved.studentId||id)){
      const c=objectFrom_(h,vals[i]);if(!admission||String(c.CreatedAt||'')>String(admission.CreatedAt||''))admission=c;
    }
  }
  let otherPerson=null, personType='';
  if(!student && !admission) {
    const people=[['TEACHERS','TeacherID','teacher'],['DONORS','DonorID','donor'],['EXECUTIVES','MemberID','member'],['ADVISERS','MemberID','member'],['FOUNDERS','MemberID','member']];
    for(const spec of people) {
      const ps=ss.getSheetByName(spec[0]);
      if(!ps || ps.getLastRow()<2) continue;
      const pv=ps.getDataRange().getValues(), ph=pv[0].map(String), pi=ph.indexOf(spec[1]);
      if(pi<0) continue;
      for(let j=1;j<pv.length;j++) if(String(pv[j][pi]||'').trim()===id) {
        otherPerson=objectFrom_(ph,pv[j]); personType=spec[2]; break;
      }
      if(otherPerson) break;
    }
  }
  if (!student && !admission && !otherPerson) return {ok:true,found:false,studentId:id,data:{StudentID:id}};
  if(otherPerson) {
    const otherData={};
    ['TeacherID','DonorID','MemberID','NameBN','NameAR','NameEN','FatherBN','FatherAR','FatherEN',
     'MotherBN','MotherAR','MotherEN','DOB','Gender','Class','Department','Branch','Residence',
     'Mobile','WhatsApp','Email','Address','Division','District','Upazila','Union','Post','PostOffice',
     'PostCode','Ward','Village','Roll','BirthReg','NID','Role','Designation','Photo','PhotoURL'].forEach(function(k){
       if(otherPerson[k]!==undefined && otherPerson[k]!==null) otherData[k]=otherPerson[k];
     });
    otherData.StudentID=id; otherData.PersonID=id; otherData.PersonType=personType;
    if(!otherData.Mobile) otherData.Mobile=APP.hotline1;
    if(!otherData.WhatsApp) otherData.WhatsApp=otherData.Mobile;
    return {ok:true,found:true,source:personType.toUpperCase(),studentFound:false,admissionFound:false,studentId:id,data:otherData};
  }
  const data={};
  if(student) Object.keys(student).forEach(k=>{if(student[k]!==''&&student[k]!=null)data[k]=student[k];});
  if(admission){
    ['StudentID','Class','Branch'].forEach(k=>{if(admission[k]!==''&&admission[k]!=null)data[k]=admission[k];});
    let form=admission.FormData;
    if(form&&typeof form==='string'){try{form=JSON.parse(form);}catch(e){form=null;}}
    if(form&&typeof form==='object'&&!Array.isArray(form)){
      const merge=src=>Object.keys(src).forEach(k=>{const v=src[k];if(v&&typeof v==='object'&&!Array.isArray(v))merge(v);else if(v!==''&&v!=null)data[k]=v;});
      merge(form);
    }
    data.StudentID=String(resolved.studentId||id);
    data.LookupID=id;
    if(!data.FormID)data.FormID=String(resolved.formData.FormID||resolved.formData.HandwrittenID||id);
    if(!data.Class&&admission.Class)data.Class=admission.Class;
    if(!data.Branch&&admission.Branch)data.Branch=admission.Branch;
  }
  const aliases={FatherNameBN:'FatherBN',FatherNameAR:'FatherAR',FatherNameEN:'FatherEN',MotherNameBN:'MotherBN',MotherNameAR:'MotherAR',MotherNameEN:'MotherEN',PostOffice:'Post',PostName:'Post',PostCodeBN:'PostCode',StudentMobile:'Mobile',Phone:'Mobile',MobileNo:'Mobile',PhotoURL:'Photo',Image:'Photo',StudentPhoto:'Photo',ClassName:'Class',Jamaat:'Class',Jamath:'Class',RollNo:'Roll',BirthRegistration:'BirthReg',BirthRegistrationNo:'BirthReg'};
  Object.keys(aliases).forEach(src=>{const dest=aliases[src];if((!data[dest]||String(data[dest]).trim()==='')&&data[src]!=null&&String(data[src]).trim()!=='')data[dest]=data[src];});
  const paymentRows=listRows_(SHEETS.PAYMENTS,token,10000).filter(function(r){return String(r.StudentID||'').trim()===String(resolved.studentId||id).trim();});
  return {ok:true,found:true,source:admission?'ADMISSIONS':'STUDENTS',admissionFound:!!admission,studentFound:!!student,studentId:String(resolved.studentId||id),lookupId:id,data:data,payments:paymentRows};
}

/* ===== CENTRAL DOCUMENT BUILDER — SAVE + HISTORY — 2026-10-06 ===== */

function documentBuilderGenericSheet_(spreadsheet) {
  // Optional explicit workbook keeps generated documents inside the owning tenant DB.
  const ss=spreadsheet||SpreadsheetApp.getActiveSpreadsheet();
  let sh=ss.getSheetByName('DOCUMENT_BUILDER_HISTORY');
  if(!sh) sh=ss.insertSheet('DOCUMENT_BUILDER_HISTORY');
  if(sh.getLastRow()===0) sh.appendRow(['DocumentID','DocKey','StudentID','IssueDate','Data']);
  return sh;
}

function saveDocumentBuilderRecord(token, docKey, studentId, data, html) {
  auth_(token);
  const key=String(docKey||'').trim();
  const sid=String(studentId||data?.StudentID||'').trim();
  if(!sid) return {ok:false,message:'Student ID আবশ্যক।'};
  if(!data || !data.Mobile) return {ok:false,message:'মোবাইল নম্বর আবশ্যক।'};
  const now=now_(), stamp=Utilities.formatDate(new Date(),APP.timezone,'yyyyMMddHHmmss');
  const payload=JSON.stringify({docKey:key,studentId:sid,fields:data,html:String(html||'')});
  let sheetName='', row={};
  if(key==='marks'||key==='result') {
    sheetName=SHEETS.RESULTS;
    row={ResultID:'RES-'+stamp+'-'+sid,StudentID:sid,Name:data.NameBN||data.NameEN||'',Class:data.Class||'',Exam:data.Exam||'',RollNo:data.RollNo||data.Roll||'',AcademicYear:data.AcademicYear||data.Year||'',SubjectData:data.SubjectData||'',Total:data.Total||'',GPA:data.GPA||'',Grade:data.Grade||'',Published:'NO',Date:data.Date||now};
  } else if(key==='id_cards') {
    sheetName=SHEETS.ID_CARDS;
    row={CardID:'IDC-'+stamp+'-'+sid,StudentID:sid,IssueDate:data.IssueDate||now,Data:payload};
  } else if(key==='admit_cards') {
    sheetName=SHEETS.ADMIT_CARDS;
    row={AdmitID:'ADC-'+stamp+'-'+sid,StudentID:sid,Exam:data.Exam||'',IssueDate:data.IssueDate||now,Data:payload};
  } else if(key==='certificates') {
    sheetName=SHEETS.CERTIFICATES;
    row={CertificateID:data.CertificateNo||('CFT-'+stamp+'-'+sid),StudentID:sid,Type:data.Type||'সার্টিফিকেট',IssueDate:data.IssueDate||now,Data:payload};
  } else if(key==='receipts') {
    sheetName=SHEETS.RECEIPTS;
    row={ReceiptID:data.ReceiptNo||('RCT-'+stamp+'-'+sid),RefID:sid,Type:data.Category||'মানি রিসিট',Amount:data.Amount||'',Date:data.Date||now,Data:payload};
  } else {
    const sh=documentBuilderGenericSheet_();
    const docId='DOC-'+key+'-'+stamp+'-'+sid;
    sh.appendRow([docId,key,sid,data.IssueDate||data.Date||now,payload]);
    if(String(html||'').trim()){try{saveAdmissionPdfArchive2026(token,key,docId,data,html);}catch(archiveError){}}
    return {ok:true,sheet:sh.getName(),record:{DocumentID:docId,DocKey:key,StudentID:sid,IssueDate:data.IssueDate||data.Date||now},documentId:docId,message:'Document + Preview History-তে সংরক্ষণ হয়েছে।'};
  }
  const saved=saveRecord(token,sheetName,row);
  const savedDocId=row.ResultID||row.CardID||row.AdmitID||row.CertificateID||row.ReceiptID;
  if(String(html||'').trim()){try{saveAdmissionPdfArchive2026(token,key,savedDocId||sid,data,html);}catch(archiveError){}}
  return {ok:true,sheet:sheetName,record:saved.row,documentId:savedDocId,message:'Document History-তে সংরক্ষণ হয়েছে।'};
}


/* ===== ONLINE SERVICE / HOME DELIVERY — 2026-10-07 ===== */
function onlineServiceCode_(key) {
  const m={
    marks:'MS',result:'RS',id_cards:'ID',admit_cards:'AC',certificates:'CT',receipts:'RC',
    teacher_id:'TI',admission_form:'AF',leave_form:'LF',exam_routine:'ER',tc:'TC',attestation:'AP',
    lifetime_member_form:'LM',lifetime_member_certificate:'LC',teacher_recruitment_form:'TR',
    teacher_appointment:'TA',executive_form:'EF',executive_id:'EI'
  };
  return m[String(key||'').trim()]||'DOC';
}
function onlineServiceTitle_(key) {
  const m={
    marks:'মার্কশিট',result:'রেজাল্ট / মার্কশিট',id_cards:'আইডি কার্ড',admit_cards:'অ্যাডমিট কার্ড',
    certificates:'সার্টিফিকেট',receipts:'মানি রিসিট',teacher_id:'শিক্ষক/শিক্ষিকা আইডি কার্ড',
    admission_form:'ভর্তি আবেদন ফর্ম',leave_form:'ছুটির আবেদন ফর্ম',exam_routine:'পরীক্ষার রুটিন',
    tc:'টিসি / ছাড়পত্র',attestation:'প্রত্যয়ন পত্র',lifetime_member_form:'আজীবন সদস্য ফর্ম',
    lifetime_member_certificate:'আজীবন সদস্য সনদ',teacher_recruitment_form:'শিক্ষক/শিক্ষিকা নিয়োগ আবেদন',
    teacher_appointment:'শিক্ষক/শিক্ষিকা নিয়োগ পত্র',executive_form:'নির্বাহী পরিষদ ফর্ম',
    executive_id:'নির্বাহী পরিষদ সদস্য আইডি কার্ড'
  };
  return m[String(key||'').trim()]||String(key||'ডকুমেন্ট');
}
function onlineServicePersonId_(data,docKey,fallback) {
  data=data||{};
  return String(data.StudentID||data.TeacherID||data.MemberID||data.ExecutiveID||data.MadrasaID||
    data.AdmissionID||data.ExamRegID||data.CertificateNo||data.ReceiptNo||fallback||'').trim();
}
function onlineServiceCleanHtml_(html) {
  let s=String(html||'');
  s=s.replace(/<script[\s\S]*?<\/script>/gi,'');
  s=s.replace(/<button\b[^>]*>[\s\S]*?<\/button>/gi,'');
  s=s.replace(/\s+on[a-z]+\s*=\s*(".*?"|'.*?'|[^\s>]+)/gi,'');
  s=s.replace(/contenteditable\s*=\s*("true"|'true'|true)/gi,'');
  s=s.replace(/<div[^>]*class=(["'])[^"']*jb-verification-qr[^"']*\1[^>]*>[\s\S]*?<\/div>/gi,'');
  return s;
}
function onlineServicePdf_(title,html,serviceId,tenantDatabaseId) {
  try {
    const databaseId=String(tenantDatabaseId||'').trim();
    if(!databaseId) throw new Error('Tenant Database ID ছাড়া PDF ফোল্ডার নির্ধারণ করা যাবে না।');
    const digest=Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,databaseId);
    const folderKey=digest.map(function(b){return ('0'+((b+256)%256).toString(16)).slice(-2);}).join('').slice(0,24);
    const props=PropertiesService.getScriptProperties(),propertyKey='ONLINE_SERVICE_PDF_FOLDER_2026_'+folderKey;
    let folder=null,folderId=props.getProperty(propertyKey);
    if(folderId){try{folder=DriveApp.getFolderById(folderId);}catch(folderLookupError){folder=null;}}
    if(!folder){
      const folderName='Jannatul Baqi Online Services - '+folderKey;
      const existing=DriveApp.getFoldersByName(folderName);
      folder=existing.hasNext()?existing.next():DriveApp.createFolder(folderName);
      props.setProperty(propertyKey,folder.getId());
    }
    const clean=onlineServiceCleanHtml_(html);
    const full='<!doctype html><html lang="bn"><head><meta charset="UTF-8"><style>'+
      '@page{size:A5 portrait;margin:5mm}body{margin:0;background:#fff;color:#111;font-family:Arial,"Noto Sans Bengali",sans-serif}'+
      '.jb-doc-actions,.jb-marksheet-back-2026{display:none!important}'+
      '.jb-doc-preview{margin:0 auto!important;box-sizing:border-box!important;box-shadow:none!important}'+
      '.jb-verification-qr{break-inside:avoid!important;page-break-inside:avoid!important}'+
      '</style></head><body>'+clean+'</body></html>';
    const blob=HtmlService.createHtmlOutput(full).getAs('application/pdf').setName(serviceId+'-'+onlineServiceCode_(title)+'.pdf');
    const file=folder.createFile(blob);
    try{file.setSharing(DriveApp.Access.ANYONE_WITH_LINK,DriveApp.Permission.VIEW)}catch(e){}
    return {fileId:file.getId(),url:file.getDownloadUrl()};
  } catch(e) {
    return {fileId:'',url:'',error:String(e&&e.message?e.message:e)};
  }
}
function saveOnlineServiceRecord(token,docKey,personId,data,html) {
  auth_(token); requireFeature_(token,'onlineServices');
  const key=String(docKey||'').trim(), title=onlineServiceTitle_(key);
  if(!key) return {ok:false,message:'Document type প্রয়োজন।'};
  data=data||{};
  if(!data.Mobile) return {ok:false,message:'মোবাইল নম্বর আবশ্যক।'};
  const pid=onlineServicePersonId_(data,key,personId);
  if(!pid) return {ok:false,message:'অনলাইন সেবার জন্য ID প্রয়োজন।'};
  const serviceSS=mediaSpreadsheetForToken2026_(token);
  const sh=ensureSheet_(serviceSS,SHEETS.ONLINE_SERVICES,HEADERS[SHEETS.ONLINE_SERVICES]);
  const identity=tenantIdentity_(token);
  ensureTenantSheetColumn_(sh);
  const stamp=Utilities.formatDate(new Date(),APP.timezone,'yyyyMMddHHmmss');
  const serviceId='ONS-'+stamp+'-'+Utilities.getUuid().slice(0,8).toUpperCase();
  const clean=onlineServiceCleanHtml_(html);
  const pdf=onlineServicePdf_(key,clean,serviceId,serviceSS.getId());
  const row=[nextSerial_(sh),serviceId,onlineServiceCode_(key),key,pid,
    data.NameBN||data.NameEN||'',title,data.IssueDate||data.Date||now_(),
    pdf.fileId||'',pdf.url||'',JSON.stringify(data),clean,'ACTIVE',now_(),identity.key];
  sh.appendRow(row);
  return {ok:true,serviceId,serviceCode:onlineServiceCode_(key),personId:pid,pdfUrl:pdf.url||'',pdfFileId:pdf.fileId||'',
    publicUrl:(getMainWebAppUrl().url||'')+'?online=1&code='+encodeURIComponent(onlineServiceCode_(key))+'&id='+encodeURIComponent(pid),
    message:pdf.url?'অনলাইন সেবা + PDF সংরক্ষণ হয়েছে।':'অনলাইন সেবা সংরক্ষণ হয়েছে; PDF লিংক তৈরি হয়নি, প্রিন্ট থেকে PDF নেওয়া যাবে।'};
}
function autoDocumentPublicHtml_(docKey,personId,fields) {
  const esc=function(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')};
  const d=fields||{};
  const titles={marks:'মার্কশিট (খসড়া)',result:'রেজাল্ট / মার্কশিট (খসড়া)',id_cards:'আইডি কার্ড (খসড়া)',admit_cards:'অ্যাডমিট কার্ড (খসড়া)',certificates:'সনদপত্র (খসড়া)',teacher_id:'শিক্ষক/শিক্ষিকা আইডি কার্ড (খসড়া)',executive_id:'নির্বাহী পরিষদ সদস্য আইডি কার্ড (খসড়া)',lifetime_member_certificate:'আজীবন সদস্য সনদ (খসড়া)'};
  const title=titles[docKey]||onlineServiceTitle_(docKey)+' (খসড়া)';
  const rows=[
    ['নাম',d.NameBN||d.NameEN||d.NameAR],['পিতার নাম',d.FatherBN||d.FatherEN||d.FatherAR],
    ['মাতার নাম',d.MotherBN||d.MotherEN||d.MotherAR],['শ্রেণি/জামাত',d.Class],
    ['বিভাগ',d.Department],['শাখা',d.Branch],['পদবি',d.Role||d.Designation],
    ['জন্ম তারিখ',d.DOB],['লিঙ্গ',d.Gender],['রোল',d.Roll],['মোবাইল',d.Mobile],
    ['ঠিকানা',d.Address],['জন্ম নিবন্ধন',d.BirthReg],['ইস্যুর তারিখ',d.IssueDate||d.Date]
  ].filter(function(x){return String(x[1]||'').trim()!=='';});
  const details=rows.map(function(x){return '<div class="field"><b>'+esc(x[0])+'</b><span>'+esc(x[1])+'</span></div>'}).join('');
  const note=(docKey==='marks'||docKey==='result')?'পরীক্ষা, বিষয়ভিত্তিক নম্বর ও ফলাফল যুক্ত হলে চূড়ান্ত মার্কশিট তৈরি হবে।':
    docKey==='admit_cards'?'পরীক্ষার নাম, রোল ও পরীক্ষার সময়সূচি যাচাই করে চূড়ান্ত অ্যাডমিট কার্ড ইস্যু করুন.':
    'এটি স্বয়ংক্রিয়ভাবে তৈরি প্রাথমিক খসড়া। তথ্য যাচাই করে প্রয়োজনীয় অতিরিক্ত তথ্য পূরণ করে চূড়ান্ত করুন।';
  return '<div class="jb-doc-preview a4 auto-person-document" style="box-sizing:border-box;width:100%;max-width:194mm;min-height:250mm;margin:0 auto;padding:12mm;border:3px double #8b5e00;background:#fff;color:#111;font-family:Arial,sans-serif">'+
    '<div style="text-align:center;border-bottom:2px solid #8b5e00;padding-bottom:8px;margin-bottom:18px"><div style="font-size:22px;font-weight:900">ইসলামিক কিন্ডার গার্টেন</div><div style="font-size:12px;margin-top:4px">উপজেলা মডেল টাউন কোনাখোলা কেরানীগঞ্জ ঢাকা-১৩১০</div><div style="font-size:11px;margin-top:3px">হটলাইন: 01717339288</div></div>'+
    '<h2 style="text-align:center;font-size:20px;margin:12px 0 18px">'+esc(title)+'</h2>'+
    '<div style="text-align:center;font-size:14px;font-weight:bold;margin-bottom:14px">অভিন্ন ID: '+esc(personId)+'</div>'+
    '<div class="auto-fields" style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'+details+'</div>'+
    (docKey==='marks'||docKey==='result'?'<table style="width:100%;border-collapse:collapse;margin-top:18px"><thead><tr><th style="border:1px solid #555;padding:7px">বিষয়</th><th style="border:1px solid #555;padding:7px">পূর্ণমান</th><th style="border:1px solid #555;padding:7px">প্রাপ্ত নম্বর</th></tr></thead><tbody>'+Array.from({length:12},function(_,i){return '<tr><td style="border:1px solid #555;padding:7px">'+(i+1)+'. __________________</td><td style="border:1px solid #555;padding:7px">&nbsp;</td><td style="border:1px solid #555;padding:7px">&nbsp;</td></tr>'}).join('')+'</tbody></table><div style="margin-top:12px">মোট নম্বর: __________ &nbsp; GPA: __________ &nbsp; গ্রেড: __________ &nbsp; মেধাস্থান: __________</div>':'')+
    '<div style="margin-top:24px;padding:10px;border:1px dashed #999;font-size:12px;line-height:1.6"><b>নোট:</b> '+esc(note)+'</div>'+
    '<div style="display:flex;justify-content:space-between;gap:20px;margin-top:55px;font-size:12px"><div style="text-align:center;min-width:130px;border-top:1px solid #555;padding-top:6px">প্রস্তুতকারীর স্বাক্ষর</div><div style="text-align:center;min-width:130px;border-top:1px solid #555;padding-top:6px">অধ্যক্ষের স্বাক্ষর</div></div></div>';
}
function getOnlineServicePublic_(code,personId) {
  const c=String(code||'').trim().toUpperCase(), pid=String(personId||'').trim();
  if(!c||!pid) return {ok:false,message:'সংকেত ও অভিন্ন ID দুটিই দিন।'};
  const master=masterSpreadsheet_(), databases=[{ss:master,key:'MASTER'}], seen={}, registryError=false;
  try{seen[String(master.getId())]=true;}catch(ignore){}
  function addDatabase_(ss,key) {
    if(!ss)return;
    const id=String(ss.getId?ss.getId():key||'').trim();
    if(id&&seen[id])return;
    if(id)seen[id]=true;
    databases.push({ss:ss,key:key||''});
  }
  [SHEETS.ADMINS,SHEETS.MADRASAS].forEach(function(registryName){
    const registry=master.getSheetByName(registryName);
    if(!registry||registry.getLastRow()<2)return;
    const values=registry.getDataRange().getValues(), headers=values[0].map(function(v){return String(v||'').trim();});
    const dbCol=headers.indexOf('TenantSpreadsheetId'),statusCol=headers.indexOf('TenantDatabaseStatus'),userCol=headers.indexOf('Username');
    if(dbCol<0||statusCol<0||userCol<0)return;
    for(let i=1;i<values.length;i++){
      const dbId=String(values[i][dbCol]||'').trim();
      if(!dbId||String(values[i][statusCol]||'').trim().toUpperCase()!=='ACTIVE')continue;
      if(seen[dbId])continue;
      try {
        const tenantSS=SpreadsheetApp.openById(dbId);
        addDatabase_(tenantSS,(registryName===SHEETS.MADRASAS?'madrasa:':'admin:')+String(values[i][userCol]||'').trim());
      } catch(openError) {
        registryError=true;
      }
    }
  });
  if(registryError)return {ok:false,message:'একটি সক্রিয় মাদ্রাসার ডেটাবেস যাচাই করা যাচ্ছে না; নিরাপত্তার জন্য অনুসন্ধান বন্ধ রাখা হয়েছে।'};
  const matches=[];
  databases.forEach(function(db){
    const ss=db.ss, sh=ss.getSheetByName(SHEETS.ONLINE_SERVICES);
    if(sh&&sh.getLastRow()>1){
      const vals=sh.getDataRange().getValues(), h=vals[0].map(String), ci=h.indexOf('ServiceCode'), pi=h.indexOf('PersonID'), si=h.indexOf('Status');
      for(let i=vals.length-1;i>0;i--){
        if(ci<0||pi<0||String(vals[i][ci]).trim().toUpperCase()!==c||String(vals[i][pi]).trim()!==pid||(si>=0&&String(vals[i][si]).toUpperCase()==='DELETED'))continue;
        const row=objectFrom_(h,vals[i]);
        matches.push({kind:'service',db:db,row:row,result:{ok:true,row:row,serviceId:row.ServiceID,serviceCode:c,personId:pid,title:row.Title||'',html:row.HTML||'',pdfUrl:row.PdfUrl||'',message:'অনলাইন সেবা পাওয়া গেছে।'}});
        break;
      }
    }
    if(matches.some(function(m){return m.db===db;}))return;
    const keys=['marks','result','id_cards','admit_cards','certificates','receipts','teacher_id','admission_form','leave_form','exam_routine','tc','attestation','lifetime_member_form','lifetime_member_certificate','teacher_recruitment_form','teacher_appointment','executive_form','executive_id'];
    const docKey=keys.find(function(k){return onlineServiceCode_(k)===c;});
    const history=ss.getSheetByName('DOCUMENT_BUILDER_HISTORY');
    if(!docKey||!history||history.getLastRow()<2)return;
    const vals=history.getDataRange().getValues(), h=vals[0].map(String), ki=h.indexOf('DocKey'), pi=h.indexOf('StudentID'), di=h.indexOf('Data'), ii=h.indexOf('DocumentID');
    for(let i=vals.length-1;i>0;i--){
      if(ki<0||pi<0||di<0||String(vals[i][ki]).trim()!==docKey||String(vals[i][pi]).trim()!==pid)continue;
      let payload={};try{payload=JSON.parse(String(vals[i][di]||'{}'))}catch(e){}
      if(!payload.autoGenerated&&!payload.fields?.AutoGenerated)continue;
      const fields=payload.fields||{}, title=onlineServiceTitle_(docKey);
      const html=payload.html||autoDocumentPublicHtml_(docKey,pid,fields);
      const serviceId='ONS-AUTO-'+String(vals[i][ii>=0?ii:0]||('ROW-'+i)).replace(/[^A-Za-z0-9_-]/g,'-').slice(0,100);
      const pdf=onlineServicePdf_(docKey,html,serviceId,db.ss.getId());
      matches.push({kind:'auto',db:db,result:{ok:true,serviceId:serviceId,serviceCode:c,personId:pid,title:title,html:html,pdfUrl:pdf.url||'',message:pdf.url?'স্বয়ংক্রিয় নথি পাওয়া গেছে; প্রিন্ট ও PDF ডাউনলোড করতে পারবেন।':'স্বয়ংক্রিয় নথি পাওয়া গেছে; প্রিন্ট থেকে PDF সংরক্ষণ করুন।',autoGenerated:true},auto:{serviceId:serviceId,docKey:docKey,fields:fields,html:html,pdf:pdf}});
      break;
    }
  });
  if(matches.length>1)return {ok:false,message:'একই সংকেত + অভিন্ন ID একাধিক Database-এ পাওয়া গেছে; নিরাপত্তার জন্য নথি দেখানো বন্ধ রাখা হয়েছে।'};
  if(!matches.length)return {ok:false,message:'এই সংকেত + অভিন্ন ID-এর কোনো নথি পাওয়া যায়নি।'};
  const found=matches[0];
  if(found.kind==='auto'){
    const ss=found.db.ss, sh=ss.getSheetByName(SHEETS.ONLINE_SERVICES);
    if(sh){
      ensureTenantSheetColumn_(sh);
      const f=found.auto.fields, pdf=found.auto.pdf;
      const out=[nextSerial_(sh),found.auto.serviceId,c,found.auto.docKey,pid,f.NameBN||f.NameEN||'',found.result.title,f.IssueDate||f.Date||now_(),pdf.fileId||'',pdf.url||'',JSON.stringify(f),found.auto.html,'ACTIVE',now_(),found.db.key||'MASTER'];
      sh.appendRow(out);
    }
  }
  return found.result;
}
function buildPublicOnlineServiceHtml_(code,personId,result) {
  const esc=function(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')};
  const r=result||{ok:false,message:'সংকেত + ID দিয়ে খুঁজুন।'};
  const codes=[['MS','মার্কশিট'],['RS','রেজাল্ট / মার্কশিট'],['ID','আইডি কার্ড'],['AC','অ্যাডমিট কার্ড'],['CT','সার্টিফিকেট'],['RC','মানি রিসিট'],['TI','শিক্ষক/শিক্ষিকা আইডি'],['AF','ভর্তি আবেদন ফর্ম'],['LF','ছুটির আবেদন ফর্ম'],['ER','পরীক্ষার রুটিন'],['TC','টিসি / ছাড়পত্র'],['AP','প্রত্যয়ন পত্র'],['LM','আজীবন সদস্য ফর্ম'],['LC','আজীবন সদস্য সনদ'],['TR','শিক্ষক/শিক্ষিকা নিয়োগ আবেদন'],['TA','শিক্ষক/শিক্ষিকা নিয়োগ পত্র'],['EF','নির্বাহী পরিষদ ফর্ম'],['EI','নির্বাহী পরিষদ সদস্য আইডি কার্ড']];
  const opts=codes.map(x=>'<option value="'+x[0]+'"'+(String(code||'').toUpperCase()===x[0]?' selected':'')+'>'+x[0]+' — '+x[1]+'</option>').join('');
  let runningNews='ইসলামিক কিন্ডার গার্টেনর ডিজিটাল প্লাটফর্মে আপনাকে স্বাগতম';
  try{runningNews=String(getRunningNews_()||runningNews)}catch(e){}
  let mainUrl='';
  try{mainUrl=String(ScriptApp.getService().getUrl()||'')}catch(e){}
  const qrSrc='https://quickchart.io/qr?size=150&text='+encodeURIComponent((mainUrl||APP.nameEn)+'?online=1');
  const logoSrc="data:image/png;base64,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";
  const body=r.ok?
    '<div class="ok">✅ অনলাইন সেবা পাওয়া গেছে</div><div class="meta"><b>সংকেত:</b> '+esc(r.serviceCode)+' &nbsp; <b>ID:</b> '+esc(r.personId)+'<br><b>সেবা:</b> '+esc(r.title)+'<br><b>Service ID:</b> '+esc(r.serviceId)+'</div>'+
    '<div class="doc">'+onlineServiceCleanHtml_(r.html)+'</div>'+
    '<div class="actions">'+(r.pdfUrl?'<a class="btn pdf" href="'+esc(r.pdfUrl)+'" target="_blank">⬇️ PDF ডাউনলোড</a>':'')+'<button class="btn print" onclick="window.print()">🖨️ প্রিন্ট / PDF</button></div>'
    :'<div class="bad">❌ '+esc(r.message||'রেকর্ড পাওয়া যায়নি।')+'</div>';
  return '<!doctype html><html lang="bn"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>অনলাইন সেবা</title><style>'+
    'body{margin:0;background:linear-gradient(135deg,#f5f0df,#eef7ff);font-family:Arial,"Noto Sans Bengali",sans-serif;color:#151515}.wrap{width:min(1100px,96vw);margin:14px auto}.panel{background:#fff;border:4px solid #8b5e00;border-radius:20px;box-shadow:0 15px 50px #0003;padding:14px}.service-head{display:grid;grid-template-columns:86px 1fr 86px;align-items:center;gap:12px;border-bottom:3px solid #8b5e00;padding:8px 8px 12px;text-align:center}.service-logo,.service-qr{width:78px;height:78px;object-fit:contain;margin:auto}.service-logo{border:0}.service-qr{border:2px solid #8b5e00;padding:3px;box-sizing:border-box}.service-name-bn{font-size:25px;font-weight:900;line-height:1.2}.service-name-ar{font-size:21px;font-weight:900;direction:rtl;margin:3px 0}.service-name-en{font-size:17px;font-weight:800}.service-address{font-size:14px;font-weight:800;margin-top:4px}.service-contact{font-size:14px;font-weight:900;margin-top:3px}.service-ticker{margin:10px 0 4px;border:2px solid #b88408;border-radius:999px;background:linear-gradient(90deg,#b77b00,#f4d56b,#b77b00);color:#201500;overflow:hidden;white-space:nowrap;padding:8px 12px;font-weight:900;position:relative}.service-ticker span{display:inline-block;min-width:100%;animation:serviceNewsRun 18s linear infinite}@keyframes serviceNewsRun{0%{transform:translateX(100%)}100%{transform:translateX(-120%)}}.search{display:grid;grid-template-columns:1fr 1fr auto;gap:9px;margin:12px 0 14px}.search select,.search input{width:100%;box-sizing:border-box;padding:12px;border:2px solid #777;border-radius:10px;font-weight:800}.btn{display:inline-flex;align-items:center;justify-content:center;padding:11px 18px;border:2px solid #222;border-radius:999px;text-decoration:none;font-weight:900;cursor:pointer;background:#fff}.go{background:#1976d2;color:#fff}.pdf{background:#087f23;color:#fff}.print{background:#c62828;color:#fff}.ok{padding:12px;background:#e8f5e9;border:2px solid #2e7d32;border-radius:12px;font-weight:900;text-align:center}.bad{padding:16px;background:#ffebee;border:2px solid #c62828;border-radius:12px;font-weight:900;text-align:center}.meta{margin:12px 0;padding:10px;background:#fff8dc;border:2px solid #b8860b;border-radius:10px}.doc{background:#fff;padding:8px;overflow:auto}.actions{display:flex;justify-content:center;gap:9px;flex-wrap:wrap;margin-top:16px;border-top:3px solid #8b5e00;padding-top:14px}@media(max-width:700px){.service-head{grid-template-columns:64px 1fr 64px;gap:6px}.service-logo,.service-qr{width:58px;height:58px}.service-name-bn{font-size:19px}.service-name-ar{font-size:17px}.service-name-en{font-size:14px}.service-address,.service-contact{font-size:11px}.search{grid-template-columns:1fr}.service-ticker{border-radius:16px}}@page{size:A4 portrait;margin:10mm}@media print{html,body{width:190mm!important;min-width:0!important;margin:0!important;padding:0!important;background:#fff!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}.wrap{width:100%!important;max-width:none!important;margin:0!important;padding:0!important}.panel{width:100%!important;max-width:none!important;box-sizing:border-box!important;border:0!important;border-radius:0!important;box-shadow:none!important;padding:0!important;margin:0!important}.service-head{display:none!important}.service-ticker,.search,.meta,.actions{display:none!important}.doc{width:100%!important;max-width:none!important;box-sizing:border-box!important;overflow:visible!important;padding:0!important;margin:0!important}.doc .jb-doc-preview{max-width:100%!important;width:100%!important;margin:0 auto!important;box-shadow:none!important}.doc .jb-doc-actions,.doc .jb-marksheet-back-2026{display:none!important}.doc .jb-verification-qr{display:none!important}.doc img[alt*="QR"],.doc img[alt*="qr"],.doc img[src*="quickchart.io/qr"]{width:16mm!important;height:16mm!important;max-width:16mm!important;max-height:16mm!important;object-fit:contain!important}}'+
    '</style></head><body><div class="wrap"><div class="panel"><div class="service-head"><img class="service-logo" src="'+logoSrc+'" alt="মাদ্রাসার লোগো"><div><div class="service-name-bn">'+esc(APP.nameBn)+'</div><div class="service-name-ar">'+esc(APP.nameAr)+'</div><div class="service-name-en">'+esc(APP.nameEn)+'</div><div class="service-address">'+esc(APP.address)+'</div><div class="service-contact">হটলাইন: '+esc(APP.hotline1)+' &nbsp; | &nbsp; '+esc(APP.hotline2)+' &nbsp; | &nbsp; ইমেইল: '+esc(APP.email1)+'</div></div><img class="service-qr" src="'+qrSrc+'" alt="QR কোড"></div><div class="service-ticker"><span>📢 '+esc(runningNews)+'</span></div>'+
    '<form class="search" method="get" action="'+esc(mainUrl)+'"><input type="hidden" name="online" value="1"><select name="code">'+opts+'</select><input name="id" value="'+esc(personId||'')+'" placeholder="অভিন্ন ব্যক্তি ID (একই ID সব সেবায়)" autocomplete="off"><button class="btn go" type="submit">🔎 সংকেত + ID দিয়ে খুঁজুন</button></form>'+
    body+'</div></div></body></html>';
}
/* ===== END ONLINE SERVICE / HOME DELIVERY ===== */

function getDocumentBuilderHistory(token, studentId, docKey) {
  auth_(token);
  const sid=String(studentId||'').trim(), key=String(docKey||'').trim();
  let sheet='', rows=[];
  if(key==='marks'||key==='result') sheet=SHEETS.RESULTS;
  else if(key==='id_cards') sheet=SHEETS.ID_CARDS;
  else if(key==='admit_cards') sheet=SHEETS.ADMIT_CARDS;
  else if(key==='certificates') sheet=SHEETS.CERTIFICATES;
  else if(key==='receipts') sheet=SHEETS.RECEIPTS;
  else {
    const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName('DOCUMENT_BUILDER_HISTORY');
    if(!sh||sh.getLastRow()<2) return {ok:true,sheet:'DOCUMENT_BUILDER_HISTORY',rows:[],count:0};
    const vals=sh.getDataRange().getValues(), heads=vals[0]||[];
    rows=vals.slice(1).map(r=>objectFrom_(heads,r)).filter(r=>String(r.DocKey||'')===key&&(!sid||String(r.StudentID||'').trim()===sid));
    rows=rows.map(r=>{let p={};try{p=JSON.parse(r.Data||'{}')}catch(e){};return Object.assign({},r,{Data:p,DocumentID:r.DocumentID,IssueDate:r.IssueDate})});
    return {ok:true,sheet:'DOCUMENT_BUILDER_HISTORY',rows:rows.reverse(),count:rows.length};
  }
  rows=listRows_(sheet,token,5000).filter(r=>!sid||String(r.StudentID||r.RefID||'').trim()===sid);
  const generic=SpreadsheetApp.getActiveSpreadsheet().getSheetByName('DOCUMENT_BUILDER_HISTORY');
  if(generic && generic.getLastRow()>1) {
    const gv=generic.getDataRange().getValues(), gh=gv[0].map(String);
    gv.slice(1).forEach(function(row) {
      const item=objectFrom_(gh,row);
      if(String(item.DocKey||'')!==key || (sid && String(item.StudentID||'').trim()!==sid)) return;
      let payload={};try{payload=JSON.parse(item.Data||'{}')}catch(e){}
      if(!payload.autoGenerated) return;
      rows.push({DocumentID:item.DocumentID,DocKey:item.DocKey,StudentID:item.StudentID,IssueDate:item.IssueDate,Data:payload,AutoGenerated:'YES'});
    });
  }
  rows.sort(function(a,b){return String(b.IssueDate||b.Date||'').localeCompare(String(a.IssueDate||a.Date||''));});
  return {ok:true,sheet,rows:rows,count:rows.length};
}

/* ===== DASHBOARD PERIOD SUMMARY — DAILY/WEEKLY/MONTHLY/YEARLY — 2026-09-22 ===== */
function getDashboardPeriodStats(token, period) {
  auth_(token);
  period = String(period || 'দৈনিক').trim();
  const tz = APP.timezone || Session.getScriptTimeZone() || 'Asia/Dhaka';
  const now = new Date();
  const todayKey = Utilities.formatDate(now, tz, 'yyyy-MM-dd');
  const start = new Date(now);
  const end = new Date(now);
  if (period === 'সাপ্তাহিক') {
    const dow = Number(Utilities.formatDate(now, tz, 'u')); // Mon=1 ... Sun=7
    start.setDate(start.getDate() - (dow - 1));
    start.setHours(0,0,0,0);
    end.setDate(start.getDate() + 6);
    end.setHours(23,59,59,999);
  } else if (period === 'মাসিক') {
    start.setDate(1);
    start.setHours(0,0,0,0);
    end.setMonth(end.getMonth() + 1, 0);
    end.setHours(23,59,59,999);
  } else if (period === 'বাৎসরিক') {
    start.setMonth(0,1);
    start.setHours(0,0,0,0);
    end.setMonth(11,31);
    end.setHours(23,59,59,999);
  } else {
    start.setHours(0,0,0,0);
    end.setHours(23,59,59,999);
    period = 'দৈনিক';
  }

  function inRange(v) {
    if (v instanceof Date && !isNaN(v.getTime())) return v >= start && v <= end;
    const s = String(v == null ? '' : v).trim();
    if (!s) return false;
    const d = new Date(s);
    if (!isNaN(d.getTime())) return d >= start && d <= end;
    return s.slice(0,10) >= Utilities.formatDate(start,tz,'yyyy-MM-dd') &&
           s.slice(0,10) <= Utilities.formatDate(end,tz,'yyyy-MM-dd');
  }
  function sumPeriod_(sheetName, amountHeader, dateHeader) {
    const rows = listRows_(sheetName,token,10000);
    let total = 0;
    rows.forEach(row => {
      if (dateHeader && !inRange(row[dateHeader])) return;
      const n = Number(String(row[amountHeader] == null ? '' : row[amountHeader]).replace(/[^0-9.-]/g,''));
      if (isFinite(n)) total += n;
    });
    return total;
  }
  function attendancePeriod_() {
    const rows = listRows_(SHEETS.ATTENDANCE,token,10000);
    let present=0, absent=0;
    rows.forEach(row => {
      if (!inRange(row.Date)) return;
      const s = String(row.Status == null ? '' : row.Status).toLowerCase();
      if (s.includes('present') || s.includes('উপস্থিত')) present++;
      else if (s.includes('absent') || s.includes('অনুপস্থিত')) absent++;
    });
    return {present,absent};
  }

  const income = sumPeriod_(SHEETS.PAYMENTS,'Amount','Date');
  const expense = sumPeriod_(SHEETS.EXPENSES,'Amount','Date');
  const att = attendancePeriod_();
  return {
    ok:true, period,
    income, expense, cash:income-expense, due:0,
    attendance:{present:att.present,absent:att.absent},
    rangeStart:Utilities.formatDate(start,tz,'yyyy-MM-dd'),
    rangeEnd:Utilities.formatDate(end,tz,'yyyy-MM-dd')
  };
}


/* ===== CENTRAL DOCUMENT BUILDER — HISTORY VIEW/EDIT/DOWNLOAD/PRINT — 2026-10-06 ===== */
function getDocumentBuilderRecord(token, docKey, recordId) {
  auth_(token);
  const key=String(docKey||'').trim(), rid=String(recordId||'').trim();
  if(!rid) return {ok:false,message:'History record ID প্রয়োজন।'};
  if(rid.indexOf('AUTO-')===0) {
    const gsh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName('DOCUMENT_BUILDER_HISTORY');
    if(!gsh || gsh.getLastRow()<2) return {ok:false,message:'Auto Document পাওয়া যায়নি।'};
    const gv=gsh.getDataRange().getValues(), gh=gv[0].map(String), gi=gh.indexOf('DocumentID');
    for(let i=1;i<gv.length;i++) if(gi>=0 && String(gv[i][gi]).trim()===rid) {
      const gr=objectFrom_(gh,gv[i]);
      if(String(gr.DocKey||'')!==key) return {ok:false,message:'Document type মেলেনি।'};
      let gp={};try{gp=JSON.parse(gr.Data||'{}')}catch(e){}
      return {ok:true,docKey:key,recordId:rid,row:gr,data:gp.fields||{},html:gp.html||'',autoGenerated:true};
    }
    return {ok:false,message:'Auto Document পাওয়া যায়নি।'};
  }
  let sheet='', idField='';
  if(key==='marks'||key==='result'){sheet=SHEETS.RESULTS;idField='ResultID';}
  else if(key==='id_cards'){sheet=SHEETS.ID_CARDS;idField='CardID';}
  else if(key==='admit_cards'){sheet=SHEETS.ADMIT_CARDS;idField='AdmitID';}
  else if(key==='certificates'){sheet=SHEETS.CERTIFICATES;idField='CertificateID';}
  else if(key==='receipts'){sheet=SHEETS.RECEIPTS;idField='ReceiptID';}
  else {
    const gsh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName('DOCUMENT_BUILDER_HISTORY');
    if(!gsh||gsh.getLastRow()<2) return {ok:false,message:'History record পাওয়া যায়নি।'};
    const gv=gsh.getDataRange().getValues(), gh=gv[0]||[], gi=gh.indexOf('DocumentID');
    let gr=null;for(let i=1;i<gv.length;i++){if(gi>=0&&String(gv[i][gi]).trim()===rid){gr=objectFrom_(gh,gv[i]);break;}}
    if(!gr) return {ok:false,message:'History record পাওয়া যায়নি।'};
    let gp={};try{gp=JSON.parse(gr.Data||'{}')}catch(e){}
    return {ok:true,docKey:key,recordId:rid,row:gr,data:gp.fields||{},html:gp.html||''};
  }
  const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheet);
  if(!sh||sh.getLastRow()<2) return {ok:false,message:'History record পাওয়া যায়নি।'};
  const vals=sh.getDataRange().getValues(), h=vals[0], idx=h.indexOf(idField);
  if(idx<0) return {ok:false,message:'Record ID field পাওয়া যায়নি।'};
  let row=null;
  for(let i=1;i<vals.length;i++){
    if(String(vals[i][idx]).trim()===rid){row=objectFrom_(h,vals[i]);break;}
  }
  if(!row) return {ok:false,message:'History record পাওয়া যায়নি।'};
  let payload=null;
  if(row.Data){
    try{payload=typeof row.Data==='string'?JSON.parse(row.Data):row.Data;}catch(e){payload=null;}
  }
  let data=(payload&&payload.fields&&typeof payload.fields==='object')?payload.fields:{};
  if(key==='marks'||key==='result'){
    data=Object.assign({},data,{
      StudentID:row.StudentID||'',
      NameBN:row.Name||'',
      Class:row.Class||'',
      Exam:row.Exam||'',
      SubjectData:row.SubjectData||'',
      Total:row.Total||'',
      GPA:row.GPA||'',
      Grade:row.Grade||'',
      Date:row.Date||''
    });
  }
  if(!data.StudentID) data.StudentID=row.StudentID||row.RefID||'';
  if(!data.IssueDate && row.IssueDate) data.IssueDate=row.IssueDate;
  if(!data.Date && row.Date) data.Date=row.Date;
  if(!data.Amount && row.Amount!=null) data.Amount=row.Amount;
  if(!data.Category && row.Type) data.Category=row.Type;
  return {ok:true,docKey:key,recordId:rid,row:row,data:data,html:payload&&payload.html?String(payload.html):''};
}


/* ===== CENTRAL DOCUMENT BUILDER — QR VERIFICATION PHASE — 2026-10-06 ===== */
function getDocumentVerification(token, docKey, recordId) {
  if (token) auth_(token);
  const key=String(docKey||'').trim(), rid=String(recordId||'').trim();
  if(!rid) return {ok:false,verified:false,message:'Document ID প্রয়োজন।'};
  let sheet='', idField='';
  if(key==='marks'||key==='result'){sheet=SHEETS.RESULTS;idField='ResultID';}
  else if(key==='id_cards'){sheet=SHEETS.ID_CARDS;idField='CardID';}
  else if(key==='admit_cards'){sheet=SHEETS.ADMIT_CARDS;idField='AdmitID';}
  else if(key==='certificates'){sheet=SHEETS.CERTIFICATES;idField='CertificateID';}
  else if(key==='receipts'){sheet=SHEETS.RECEIPTS;idField='ReceiptID';}
  else return {ok:false,verified:false,message:'Document type সঠিক নয়।'};
  const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheet);
  if(!sh||sh.getLastRow()<2) return {ok:true,verified:false,message:'রেকর্ড পাওয়া যায়নি।'};
  const vals=sh.getDataRange().getValues(), h=vals[0], idx=h.indexOf(idField);
  if(idx<0) return {ok:true,verified:false,message:'Document ID field পাওয়া যায়নি।'};
  for(let i=1;i<vals.length;i++){
    if(String(vals[i][idx]).trim()===rid){
      const row=objectFrom_(h,vals[i]);
      let payload=null, fields={};
      if(row.Data){
        try{payload=typeof row.Data==='string'?JSON.parse(row.Data):row.Data;}catch(e){payload=null;}
        if(payload&&payload.fields&&typeof payload.fields==='object') fields=payload.fields;
      }
      const studentId=row.StudentID||row.RefID||fields.StudentID||'';
      const name=row.Name||fields.NameBN||fields.NameEN||'';
      const className=row.Class||fields.Class||'';
      const exam=row.Exam||fields.Exam||'';
      const issueDate=row.IssueDate||row.Date||fields.IssueDate||fields.Date||'';
      const type=row.Type||fields.Type||fields.Category||'';
      const amount=row.Amount||fields.Amount||'';
      return {ok:true,verified:true,docKey:key,recordId:rid,studentId:studentId,issueDate:issueDate,name:name,className:className,exam:exam,type:type,amount:amount,message:'Documentটি যাচাই করা হয়েছে।'};
    }
  }
  return {ok:true,verified:false,message:'এই Document ID-এর কোনো রেকর্ড পাওয়া যায়নি।'};
}

/* ===== TRUE MARKSHEET MERIT — SAME EXAM + SAME CLASS — 2026-10-07 ===== */
function getMarksMerit(token,studentId,className,examName,currentTotal){
  auth_(token);
  const sid=String(studentId||'').trim(),cls=String(className||'').trim(),exam=String(examName||'').trim(),mine=Number(currentTotal);
  if(!cls||!exam||!isFinite(mine)) return {ok:true,rank:null,label:'মেধা স্থান হিসাব করা যায়নি',count:0,total:mine};
  const rows=listRows_(SHEETS.RESULTS,token,5000),latest={};
  rows.forEach(function(r){
    const rid=String(r.StudentID||'').trim();
    if(!rid||rid===sid||String(r.Class||'').trim()!==cls||String(r.Exam||'').trim()!==exam)return;
    let n=Number(r.Total);
    if(!isFinite(n)){
      n=0;
      try{const a=JSON.parse(String(r.SubjectData||'[]'))||[];a.forEach(function(x){const v=Number(x&&(x.Marks!=null&&x.Marks!==''?x.Marks:x.marks));if(isFinite(v))n+=v;});}catch(e){}
    }
    if(isFinite(n))latest[rid]=n;
  });
  let rank=1;Object.keys(latest).forEach(function(k){if(latest[k]>mine)rank++;});
  const bn=String(rank).replace(/\\d/g,function(x){return '০১২৩৪৫৬৭৮৯'[x]});
  const suffix={1:'ম',2:'য়',3:'য়',4:'র্থ',5:'ম',6:'ষ্ঠ',7:'ম',8:'ম',9:'ম',10:'ম'};
  return {ok:true,rank:rank,label:bn+(suffix[rank]||'তম'),count:Object.keys(latest).length+1,total:mine};
}

/* ===== ONLINE PAYMENT — SAFE PENDING/APPROVAL WORKFLOW 2026-10-08 ===== */
const ONLINE_PAYMENT_REQUEST_SHEET='ONLINE_PAYMENT_REQUESTS';
const ONLINE_PAYMENT_REQUEST_HEADERS=['Serial','RequestID','StudentID','Name','Class','Month','Category','Amount','Method','Reference','PayerMobile','PayerEmail','Note','Status','SubmittedAt','ApprovedBy','ApprovedAt','FailureReason','ReceiptID','CreatedAt','PaymentMode'];
function ensureOnlinePaymentRequestSheet_(spreadsheet){
  const ss=spreadsheet||SpreadsheetApp.getActiveSpreadsheet(); let sh=ss.getSheetByName(ONLINE_PAYMENT_REQUEST_SHEET);
  if(!sh){
    sh=ss.insertSheet(ONLINE_PAYMENT_REQUEST_SHEET);
    sh.getRange(1,1,1,ONLINE_PAYMENT_REQUEST_HEADERS.length).setValues([ONLINE_PAYMENT_REQUEST_HEADERS]);
  } else {
    const last=Math.max(1,sh.getLastColumn());
    const existing=sh.getRange(1,1,1,last).getValues()[0].map(String);
    ONLINE_PAYMENT_REQUEST_HEADERS.forEach(function(h){
      if(existing.indexOf(h)<0){sh.getRange(1,sh.getLastColumn()+1).setValue(h);existing.push(h);}
    });
  }
  return sh;
}
function publicOnlinePaymentBranding2026_(tenantKey){
  const key=String(tenantKey||'PUBLIC_LOGIN').trim()||'PUBLIC_LOGIN';
  if(key==='PUBLIC_LOGIN')return {nameBn:APP.nameBn,nameAr:APP.nameAr,nameEn:APP.nameEn,address:APP.address,hotline1:APP.hotline1,email1:APP.email1,logo:PLATFORM_LOGO_DATA_};
  const parts=key.split(':'),type=String(parts.shift()||'').toLowerCase(),username=parts.join(':').trim();
  if(!username||['admin','madrasa'].indexOf(type)<0)return {nameBn:'',nameAr:'',nameEn:'',address:'',hotline1:'',email1:'',logo:''};
  const master=masterSpreadsheet_(),sheetName=type==='madrasa'?SHEETS.MADRASAS:SHEETS.ADMINS,sh=master.getSheetByName(sheetName);
  if(!sh||sh.getLastRow()<2)return {nameBn:'',nameAr:'',nameEn:'',address:'',hotline1:'',email1:'',logo:''};
  const values=sh.getDataRange().getValues(),headers=values[0].map(function(v){return String(v||'').trim();}),ui=headers.indexOf('Username');
  if(ui<0)return {nameBn:'',nameAr:'',nameEn:'',address:'',hotline1:'',email1:'',logo:''};
  const matches=values.slice(1).filter(function(row){return String(row[ui]||'').trim().toLowerCase()===username.toLowerCase();});
  if(matches.length!==1)return {nameBn:'',nameAr:'',nameEn:'',address:'',hotline1:'',email1:'',logo:''};
  const account=objectFrom_(headers,matches[0]);
  return {nameBn:String(account.NameBN||account.Name||account.InstitutionName||''),nameAr:String(account.NameAR||''),nameEn:String(account.NameEN||''),address:String(account.Address||''),hotline1:String(account.Hotline||account.Mobile||''),email1:String(account.Email||''),logo:accountImageUrl_(account.Photo||account.Logo||'')};
}
function getOnlinePaymentStudent(studentId){
  const inputId=String(studentId||'').trim();
  if(!inputId)return {ok:false,message:'শিক্ষার্থীর ID দিন।'};
  const master=masterSpreadsheet_(),matches=[],seen={};
  function addMatch(ss,key){
    const resolved=resolveAdmissionIdentifier_(inputId,ss);
    if(!resolved.student&&!resolved.admission)return;
    const studentIdResolved=String(resolved.studentId||(resolved.student&&resolved.student.StudentID)||inputId).trim();
    const student=resolved.student||findByInSpreadsheet_(ss,SHEETS.STUDENTS,'StudentID',studentIdResolved);
    const actualKey=String((student&&student.TenantAccount)||(resolved.admission&&resolved.admission.TenantAccount)||key||'PUBLIC_LOGIN').trim()||'PUBLIC_LOGIN';
    matches.push({spreadsheet:ss,student:student,admission:resolved.admission,formData:resolved.formData,studentId:studentIdResolved,tenantKey:actualKey});
  }
  addMatch(master,'PUBLIC_LOGIN');
  const registrySeen={};
  [SHEETS.ADMINS,SHEETS.MADRASAS].forEach(function(registryName){
    const registry=master.getSheetByName(registryName);
    if(!registry||registry.getLastRow()<2)return;
    const values=registry.getDataRange().getValues(),headers=values[0].map(function(v){return String(v||'').trim();});
    const dbCol=headers.indexOf('TenantSpreadsheetId'),statusCol=headers.indexOf('TenantDatabaseStatus'),userCol=headers.indexOf('Username');
    if(dbCol<0||statusCol<0||userCol<0)return;
    for(let i=1;i<values.length;i++){
      const dbId=String(values[i][dbCol]||'').trim();
      if(!dbId||String(values[i][statusCol]||'').trim().toUpperCase()!=='ACTIVE'||registrySeen[dbId])continue;
      registrySeen[dbId]=true;
      const tenantSs=SpreadsheetApp.openById(dbId);
      const tenantKey=(registryName===SHEETS.MADRASAS?'madrasa:':'admin:')+String(values[i][userCol]||'').trim();
      addMatch(tenantSs,tenantKey);
    }
  });
  if(matches.length>1)return {ok:false,message:'একই ID একাধিক Database-এ পাওয়া গেছে; নিরাপত্তার জন্য পেমেন্ট অনুসন্ধান বন্ধ রাখা হয়েছে।'};
  if(!matches.length)return {ok:false,message:'এই ID-তে শিক্ষার্থীর ভর্তি তথ্য পাওয়া যায়নি।'};
  const owner=matches[0],id=owner.studentId,st=owner.student;
  if(!st&&!owner.admission)return {ok:false,message:'এই Student ID-তে শিক্ষার্থীর ভর্তি তথ্য পাওয়া যায়নি।'};
  const person=Object.assign({},owner.formData||{},st||{});
  if(!person.StudentID)person.StudentID=id;
  if(owner.admission){person.Class=person.Class||owner.admission.Class||'';person.AdmissionID=owner.admission.AdmissionID||'';}
  const pays=listRowsFromSpreadsheet_(owner.spreadsheet,SHEETS.PAYMENTS,10000).filter(function(r){return String(r.StudentID||'').trim()===id&&(!String(r.TenantAccount||'').trim()||String(r.TenantAccount||'').trim()===owner.tenantKey);});
  let paid=0;const paidMonthSet={};
  const monthNames=['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];
  pays.forEach(function(r){
    const n=Number(String(r.Amount||'').replace(/[^0-9.-]/g,''));if(isFinite(n))paid+=n;
    const category=String(r.Category||''),status=String(r.Status||'PAID').toUpperCase();
    if(/মাসিক\\s*বেতন/.test(category)&&(!status||['PAID','APPROVED','SUCCESS','COMPLETED'].indexOf(status)>=0)){
      String(r.Month||'').split(/[,;|]+/).forEach(function(part){const m=String(part||'').trim();if(monthNames.indexOf(m)>=0)paidMonthSet[m]=true;});
    }
  });
  return {ok:true,student:{StudentID:person.StudentID||id,NameBN:person.NameBN||person.Name||'',NameEN:person.NameEN||'',FatherBN:person.FatherBN||person.FatherName||person.ParentName||person.Father||'',Class:person.Class||''},institution:publicOnlinePaymentBranding2026_(owner.tenantKey),paid:paid,paidMonths:monthNames.filter(function(m){return !!paidMonthSet[m];})};
}
function getPublicOnlinePaymentStudent(studentId){
  const r=getOnlinePaymentStudent(studentId);
  if(!r||!r.ok)return r||{ok:false,message:'শিক্ষার্থীর তথ্য পাওয়া যায়নি।'};
  const s=r.student||{};
  return {ok:true,student:{StudentID:s.StudentID||'',NameBN:s.NameBN||'',NameEN:s.NameEN||'',FatherBN:s.FatherBN||'',Class:s.Class||''},institution:r.institution||{},paidMonths:Array.isArray(r.paidMonths)?r.paidMonths:[]};
}
function getOnlinePaymentNotifyTargets_(){
  const out={admins:[]};
  try{
    const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.ADMINS);
    if(sh&&sh.getLastRow()>1){
      const vals=sh.getDataRange().getValues(),h=vals[0].map(String);
      const ix={};h.forEach(function(x,i){ix[x]=i;});
      vals.slice(1).forEach(function(r){
        const role=String(r[ix.Role]||'').toUpperCase().replace(/\s+/g,'_');
        const status=String(r[ix.Status]||'ACTIVE').toUpperCase();
        if((role==='SUPER_ADMIN'||role==='SUPERADMIN')&&status==='ACTIVE'){
          out.admins.push({name:String(r[ix.NameBN]||r[ix.NameEN]||'Super Admin'),mobile:normalizeBdMobile_(r[ix.Mobile]||r[ix.WhatsApp]||''),email:String(r[ix.Email]||'')});
        }
      });
    }
  }catch(e){}
  if(!out.admins.length) out.admins.push({name:'Super Admin',mobile:String(APP.hotline1||''),email:String(APP.email1||'')});
  return out;
}
function sendOnlinePaymentEmail_(to,subject,body){
  const email=String(to||'').trim();
  if(!email||email.indexOf('@')<1)return {ok:false,message:'Email পাওয়া যায়নি।'};
  try{MailApp.sendEmail(email,subject,body);return {ok:true};}catch(e){return {ok:false,message:String(e&&e.message?e.message:e)};}
}
function queueOnlinePaymentSms_(mobile,message,spreadsheet){
  const m=normalizeBdMobile_(mobile);if(!m)return;
  try{
    const ss=spreadsheet||masterSpreadsheet_();
    const sh=ensureSheet_(ss,SHEETS.SMS_QUEUE,HEADERS[SHEETS.SMS_QUEUE]);
    if(sh)sh.appendRow([nextSerial_(sh),'SMS-OP-'+Utilities.getUuid(),m,message,'QUEUED','','',now_()]);
  }catch(e){}
}
function onlinePaymentInstitutionName2026_(spreadsheet){
  try{
    const sh=spreadsheet&&spreadsheet.getSheetByName(SHEETS.CONFIG);
    if(sh&&sh.getLastRow()>1){
      const rows=sh.getDataRange().getValues();
      for(let i=1;i<rows.length;i++)if(String(rows[i][0]||'').trim()==='INSTITUTION_BN'&&String(rows[i][1]||'').trim())return String(rows[i][1]).trim();
    }
  }catch(e){}
  return APP.nameBn;
}
function notifyOnlinePayment_(data,status,receiptId){
  data=data||{};const targets=getOnlinePaymentNotifyTargets_();
  const tenantKey=String(data.TenantAccount||'').trim();
  let tenantWorkbook=tenantKey==='PUBLIC_LOGIN'||!tenantKey?masterSpreadsheet_():null;
  let payerOwnerResolved=!tenantKey||tenantKey==='PUBLIC_LOGIN';
  if(tenantKey&&tenantKey!=='PUBLIC_LOGIN'){
    try{
      const paymentOwner=findOnlinePaymentOwner2026_(String(data.StudentID||'').trim(),tenantKey);
      if(paymentOwner){tenantWorkbook=paymentOwner.spreadsheet;payerOwnerResolved=true;}
    }catch(ownerError){payerOwnerResolved=false;}
  }
  const institutionName=onlinePaymentInstitutionName2026_(tenantWorkbook||masterSpreadsheet_());
  const payerMobile=normalizeBdMobile_(data.PayerMobile||data.Mobile||'');
  const payerEmail=String(data.PayerEmail||data.Email||'').trim();
  const amount=Number(data.Amount||0).toLocaleString('bn-BD');
  const studentId=String(data.StudentID||'').trim(),name=String(data.Name||'').trim();
  const ref=String(data.Reference||'').trim();
  const subject=status==='PAID'?'অনলাইন পেমেন্ট সফল — '+studentId:'অনলাইন পেমেন্ট অনুরোধ — '+studentId;
  const statusText=status==='PAID'?'পেমেন্ট অনুমোদিত/সফল হয়েছে।':'পেমেন্ট অনুরোধ গ্রহণ হয়েছে এবং Super Admin অনুমোদনের অপেক্ষায় আছে।';
  const body=institutionName+'\\n\\n'+statusText+'\\nশিক্ষার্থী: '+name+'\\nStudent ID: '+studentId+'\\nপরিমাণ: '+amount+' টাকা\\nমাধ্যম: '+String(data.Method||'')+'\\nReference: '+ref+'\\nমাস: '+String(data.Month||'')+'\\nখাত: '+String(data.Category||'')+(receiptId?'\\nReceipt ID: '+receiptId:'')+'\\n\\nJannatul Baqi Digital Platform 2026';
  if(payerOwnerResolved){
    if(payerEmail)sendOnlinePaymentEmail_(payerEmail,subject,body);
    if(payerMobile&&tenantWorkbook)queueOnlinePaymentSms_(payerMobile,statusText+' Student ID: '+studentId+' | Amount: '+amount+' টাকা'+(receiptId?' | Receipt: '+receiptId:''),tenantWorkbook);
  }
  targets.admins.forEach(function(a){
    if(a.email)sendOnlinePaymentEmail_(a.email,'[Super Admin] '+subject,body+'\\n\\nপ্রদানকারী: '+payerMobile+' | '+payerEmail);
    if(a.mobile)queueOnlinePaymentSms_(a.mobile,'[Super Admin] '+statusText+' Student ID: '+studentId+' | Amount: '+amount+' টাকা'+(receiptId?' | Receipt: '+receiptId:''),masterSpreadsheet_());
  });
}
function findOnlinePaymentReference2026_(reference,master,excludeRequestId){
  const ref=String(reference||'').trim().toUpperCase();
  if(!ref)return {used:false};
  try{
    master=master||masterSpreadsheet_();
    const workbooks=[master],seen={};
    seen[master.getId()]=true;
    [SHEETS.ADMINS,SHEETS.MADRASAS].forEach(function(registryName){
      const registry=master.getSheetByName(registryName);
      if(!registry||registry.getLastRow()<2)return;
      const values=registry.getDataRange().getValues(),headers=values[0].map(function(v){return String(v||'').trim();});
      const dbCol=headers.indexOf('TenantSpreadsheetId'),statusCol=headers.indexOf('TenantDatabaseStatus');
      if(dbCol<0||statusCol<0)return;
      for(let i=1;i<values.length;i++){
        const dbId=String(values[i][dbCol]||'').trim();
        if(!dbId||String(values[i][statusCol]||'').trim().toUpperCase()!=='ACTIVE'||seen[dbId])continue;
        seen[dbId]=true;
        workbooks.push(SpreadsheetApp.openById(dbId));
      }
    });
    for(let w=0;w<workbooks.length;w++){
      const ss=workbooks[w],pay=ss.getSheetByName(SHEETS.PAYMENTS);
      if(pay&&pay.getLastRow()>1){
        const rows=pay.getDataRange().getValues(),headers=rows[0].map(String),ri=headers.indexOf('Reference');
        if(ri>=0&&rows.slice(1).some(function(row){return String(row[ri]||'').trim().toUpperCase()===ref;}))return {used:true};
      }
      const req=ss.getSheetByName(ONLINE_PAYMENT_REQUEST_SHEET);
      if(req&&req.getLastRow()>1){
        const rows=req.getDataRange().getValues(),headers=rows[0].map(String),ri=headers.indexOf('Reference'),si=headers.indexOf('Status');
        if(ri>=0&&rows.slice(1).some(function(row){
          const status=si>=0?String(row[si]||'').trim().toUpperCase():'';
          const requestCol=headers.indexOf('RequestID');
          const isExcluded=requestCol>=0&&String(row[requestCol]||'').trim()===String(excludeRequestId||'').trim();
          return !isExcluded&&String(row[ri]||'').trim().toUpperCase()===ref&&['PENDING','APPROVED'].indexOf(status)>=0;
        }))return {used:true};
      }
    }
    return {used:false};
  }catch(e){return {used:false,error:String(e&&e.message?e.message:e)};}
}
function submitOnlinePayment(data,token){
  data=data||{};const inputId=String(data.StudentID||'').trim(),ref=String(data.Reference||'').trim(),amount=Number(data.Amount||0),method=String(data.Method||'').trim(),mode=String(data.PaymentMode||'PRINCIPAL_APPROVAL').toUpperCase();
  const allowedModes=['QUICK','QUICK_REQUEST','PRINCIPAL_APPROVAL','AUTO_12H','AUTO_24H','AUTO_48H','AUTO_72H','PENDING','ADMISSION_DIRECT'];if(allowedModes.indexOf(mode)<0)return {ok:false,message:'পেমেন্টের ধরন সঠিক নয়।'};
  if(!inputId||!isFinite(amount)||amount<=0||!method)return {ok:false,message:'ভর্তি ফর্মের যেকোনো ID, মোবাইল/ইমেইল, Amount ও পেমেন্ট মাধ্যম সঠিকভাবে দিন।'};
  if(mode==='ADMISSION_DIRECT'&&token){auth_(token);requireFeature_(token,'admission');}
  if(method!=='হ্যান্ড ক্যাশ'&&!ref)return {ok:false,message:'Transaction / Reference ID দিন।'};
  const master=masterSpreadsheet_();
  const paymentSs=(token&&(mode==='ADMISSION_DIRECT'||method==='হ্যান্ড ক্যাশ'))?mediaSpreadsheetForToken2026_(token):master;
  let studentSs=paymentSs,resolved=resolveAdmissionIdentifier_(inputId,paymentSs),ownerTenantKey='';
  if(token&&mode!=='ADMISSION_DIRECT'&&method!=='হ্যান্ড ক্যাশ'){
    studentSs=tenantSpreadsheetForToken_(token);
    resolved=resolveAdmissionIdentifier_(inputId,studentSs);
    ownerTenantKey=tenantIdentity_(token).key;
  }else if(!token&&mode!=='ADMISSION_DIRECT'&&method!=='হ্যান্ড ক্যাশ'){
    const matches=[];
    if(resolved.student||resolved.admission)matches.push({spreadsheet:master,resolved:resolved,tenantKey:String((resolved.student&&resolved.student.TenantAccount)||(resolved.admission&&resolved.admission.TenantAccount)||'PUBLIC_LOGIN').trim()||'PUBLIC_LOGIN'});
    [SHEETS.ADMINS,SHEETS.MADRASAS].forEach(function(registryName){
      const registry=master.getSheetByName(registryName);
      if(!registry||registry.getLastRow()<2)return;
      const values=registry.getDataRange().getValues(),headers=values[0].map(function(v){return String(v||'').trim();});
      const dbCol=headers.indexOf('TenantSpreadsheetId'),statusCol=headers.indexOf('TenantDatabaseStatus'),userCol=headers.indexOf('Username');
      for(let i=1;i<values.length;i++){
        const dbId=dbCol>=0?String(values[i][dbCol]||'').trim():'';
        if(!dbId||statusCol<0||String(values[i][statusCol]||'').trim().toUpperCase()!=='ACTIVE')continue;
        const tenantSs=SpreadsheetApp.openById(dbId),tenantResolved=resolveAdmissionIdentifier_(inputId,tenantSs);
        if(tenantResolved.student||tenantResolved.admission)matches.push({spreadsheet:tenantSs,resolved:tenantResolved,tenantKey:(registryName===SHEETS.MADRASAS?'madrasa:':'admin:')+String(values[i][userCol]||'').trim()});
      }
    });
    if(matches.length>1)return {ok:false,message:'একই ID একাধিক প্রতিষ্ঠানে পাওয়া গেছে; সঠিক Student ID দিয়ে অনুসন্ধান করুন।'};
    if(matches.length){studentSs=matches[0].spreadsheet;resolved=matches[0].resolved;ownerTenantKey=matches[0].tenantKey;}
  }
  const id=String(resolved.studentId||inputId).trim();
  const st=resolved.student||findByInSpreadsheet_(studentSs,SHEETS.STUDENTS,'StudentID',id);
  if(!st)return {ok:false,message:'এই Student ID-তে অনুমোদিত শিক্ষার্থী পাওয়া যায়নি।'};
  data=normalizeMobileFields_(data);
  const payerMobile=normalizeBdMobile_(data.PayerMobile||'');
  const payerEmail=String(data.PayerEmail||'').trim();
  if(!payerMobile&&!payerEmail)return {ok:false,message:'পেমেন্টের সময় বর্তমান মোবাইল অথবা ইমেইল দিন।'};
  if(payerEmail && (payerEmail.indexOf('@')<1 || payerEmail.indexOf('.')<3))return {ok:false,message:'সঠিক ইমেইল ঠিকানা দিন।'};
  data.PayerMobile=payerMobile;data.PayerEmail=payerEmail;data.Name=st.NameBN||st.NameEN||data.Name||'';
  // Serialize reference validation with the corresponding payment/request write.
  const referenceLock=ref?LockService.getScriptLock():null;
  if(referenceLock){try{referenceLock.waitLock(30000);}catch(lockError){return {ok:false,message:'Reference ID যাচাইয়ের সার্ভার লক পাওয়া যায়নি; পেমেন্ট গ্রহণ করা হয়নি।'};}}
  try{
  if(ref){
    const referenceCheck=findOnlinePaymentReference2026_(ref,master);
    if(referenceCheck.error)return {ok:false,message:'Reference ID যাচাই করা যায়নি; নিরাপত্তার জন্য পেমেন্ট গ্রহণ করা হয়নি। '+referenceCheck.error};
    if(referenceCheck.used)return {ok:false,message:'এই Transaction / Reference ID আগে ব্যবহার হয়েছে।'};
  }
  const requestSs=(mode==='ADMISSION_DIRECT'||mode==='QUICK'||method==='হ্যান্ড ক্যাশ')?paymentSs:master;
  const sh=ensureOnlinePaymentRequestSheet_(requestSs);
  if(mode==='QUICK'||mode==='ADMISSION_DIRECT'||method==='হ্যান্ড ক্যাশ'){
    if(mode==='QUICK'&&!token)return {ok:false,message:'দ্রুত পেমেন্টের জন্য Super Admin লগইন প্রয়োজন।'};
    if(mode==='QUICK'&&!isSuperAdmin_(token))return {ok:false,message:'দ্রুত পেমেন্ট শুধু Super Admin সরাসরি গ্রহণ করতে পারবেন।'};
    try{
      let pay,paymentTenant='';
      const paymentFields={PaymentID:mode==='ADMISSION_DIRECT'?'PAY-ADM-'+Utilities.getUuid().replace(/-/g,'').slice(0,12).toUpperCase():'',StudentID:id,Name:data.Name,Month:String((Array.isArray(data.Months)&&data.Months.length?data.Months.join(', '):data.Month)||'').trim(),Category:String((Array.isArray(data.Categories)&&data.Categories.length?data.Categories.join(', '):data.Category)||'').trim(),Amount:amount,Method:method,Reference:ref,Date:now_(),Note:String(data.Note||'').trim()};
      if(mode==='ADMISSION_DIRECT'){
        let tenantKey='';
        if(token){
          const tenant=tenantIdentity_(token),ownedStudent=listRowsFromSpreadsheet_(paymentSs,SHEETS.STUDENTS,10000).some(function(x){return String(x.StudentID||'').trim()===id;}),ownedAdmission=listRowsFromSpreadsheet_(paymentSs,SHEETS.ADMISSIONS,10000).some(function(x){return String(x.StudentID||'').trim()===id;});
          if(!tenant.root&&!ownedStudent&&!ownedAdmission)return {ok:false,message:'এই শিক্ষার্থী আপনার প্রতিষ্ঠানের নয়; পেমেন্ট সংরক্ষণ করা যাবে না।'};
          tenantKey=tenant.key;
        }else{
          const publicAdmission=resolved.admission&&String(resolved.admission.TenantAccount||'').trim()==='PUBLIC_LOGIN'&&String(resolved.admission.StudentID||'').trim()===id&&String(resolved.admission.Status||'').toUpperCase()==='PENDING';
          const publicStudent=String(st.TenantAccount||'').trim()==='PUBLIC_LOGIN'&&String(st.ApprovalStatus||'').toUpperCase()==='PENDING';
          if(!publicAdmission||!publicStudent)return {ok:false,message:'লগইন ছাড়া পেমেন্টের জন্য বৈধ Pending অনলাইন ভর্তি আবেদন পাওয়া যায়নি।'};
          tenantKey='PUBLIC_LOGIN';
        }
        const directPaySheet=ensureSheet_(paymentSs,SHEETS.PAYMENTS,HEADERS[SHEETS.PAYMENTS]);ensureTenantSheetColumn_(directPaySheet);
        const directHeaders=directPaySheet.getRange(1,1,1,directPaySheet.getLastColumn()).getValues()[0].map(String),directRecord=Object.assign({},paymentFields,{TenantAccount:tenantKey,CreatedAt:now_()}),directRow=directHeaders.map(function(key){return directRecord[key]!==undefined?directRecord[key]:'';});
        directRow[0]=nextSerial_(directPaySheet);directPaySheet.appendRow(directRow);pay={ok:true,row:objectFrom_(directHeaders,directRow)};paymentTenant=tenantKey;
      }else if(method==='হ্যান্ড ক্যাশ'&&!token){
        const ss=SpreadsheetApp.getActiveSpreadsheet(),studentSheet=ss.getSheetByName(SHEETS.STUDENTS);
        const studentValues=studentSheet&&studentSheet.getLastRow()>1?studentSheet.getDataRange().getValues():[],studentHeaders=studentValues.length?studentValues[0].map(String):[];
        const studentRow=studentValues.slice(1).find(function(row){return String(row[studentHeaders.indexOf('StudentID')]||'').trim()===id;});
        if(!studentRow)return {ok:false,message:'শিক্ষার্থীর রেকর্ড যাচাই করা যায়নি।'};
        const rootAdmins=ss.getSheetByName(SHEETS.ADMINS),adminValues=rootAdmins&&rootAdmins.getLastRow()>1?rootAdmins.getDataRange().getValues():[],adminHeaders=adminValues.length?adminValues[0].map(String):[];
        const roleIndex=adminHeaders.indexOf('Role'),userIndex=adminHeaders.indexOf('Username');
        const rootAdmin=adminValues.slice(1).find(function(row){const role=String(row[roleIndex]||'').toUpperCase().replace(/[\\s-]+/g,'_');return role==='SUPER_ADMIN'||role==='SUPERADMIN'||String(row[userIndex]||'').toLowerCase()==='superadmin';});
        const rootUser=rootAdmin&&userIndex>=0?String(rootAdmin[userIndex]||'superadmin').trim():'superadmin',rootTenant='admin:'+rootUser;paymentTenant=rootTenant;
        const tenantIndex=studentHeaders.indexOf('TenantAccount'),sourceIndex=studentHeaders.indexOf('SourceAccount');
        const studentTenant=tenantIndex>=0?String(studentRow[tenantIndex]||'').trim():'';
        const studentSource=sourceIndex>=0?String(studentRow[sourceIndex]||'').trim():'';
        if((studentTenant&&studentTenant!==rootTenant)||(!studentTenant&&studentSource&&studentSource!==rootUser))return {ok:false,message:'এই শিক্ষার্থী মূল প্রতিষ্ঠানের নয়; নিজ প্রতিষ্ঠানের পেমেন্ট পেজ ব্যবহার করুন।'};
        const paySheet=ensureSheet_(ss,SHEETS.PAYMENTS,HEADERS[SHEETS.PAYMENTS]);ensureTenantSheetColumn_(paySheet);
        const paymentId='PAY-OP-'+Date.now(),paymentHeaders=paySheet.getRange(1,1,1,paySheet.getLastColumn()).getValues()[0].map(String),paymentRow=paymentHeaders.map(function(key){return paymentFields[key]!==undefined?paymentFields[key]:'';});
        paymentRow[0]=nextSerial_(paySheet);if(paymentHeaders.indexOf('PaymentID')>=0)paymentRow[paymentHeaders.indexOf('PaymentID')]=paymentId;if(paymentHeaders.indexOf('CreatedAt')>=0)paymentRow[paymentHeaders.indexOf('CreatedAt')]=now_();if(paymentHeaders.indexOf('TenantAccount')>=0)paymentRow[paymentHeaders.indexOf('TenantAccount')]=rootTenant;
        paySheet.appendRow(paymentRow);pay={ok:true,paymentId:paymentId,tenantAccount:rootTenant};
      }else{
        pay=saveRecord(token,SHEETS.PAYMENTS,paymentFields);paymentTenant=tenantIdentity_(token).key;
      }
      if(!pay||!pay.ok)return {ok:false,message:(pay&&pay.message)||'PAYMENTS-এ সরাসরি সংরক্ষণ ব্যর্থ।'};
      const savedPaymentId=pay.paymentId||(pay.row&&pay.row.PaymentID)||paymentFields.PaymentID||'',receiptId='RCT-OP-'+Date.now(),receiptData={ReceiptID:receiptId,TransactionID:savedPaymentId,PaymentID:savedPaymentId,Type:'ONLINE_PAYMENT',StudentID:id,Name:data.Name,FatherName:st.FatherBN||st.FatherName||st.ParentName||st.Father||'',Class:st.Class||'',Month:String((Array.isArray(data.Months)&&data.Months.length?data.Months.join(', '):data.Month)||'').trim(),Category:String((Array.isArray(data.Categories)&&data.Categories.length?data.Categories.join(', '):data.Category)||'').trim(),Amount:amount,Method:method,Reference:ref,Mobile:payerMobile||st.Mobile||st.WhatsApp||'',PayerMobile:payerMobile,Note:String(data.Note||'').trim(),Date:now_(),Institution:APP.nameBn||'ইসলামিক কিন্ডার গার্টেন',Address:APP.address||'',Hotline:APP.hotline1||'01717339288',CreatedAt:now_()};
      const rsh=ensureSheet_(paymentSs,SHEETS.RECEIPTS,HEADERS[SHEETS.RECEIPTS]);ensureTenantSheetColumn_(rsh);const receiptHeaders=rsh.getRange(1,1,1,rsh.getLastColumn()).getValues()[0].map(String),receiptRecord={Serial:nextSerial_(rsh),ReceiptID:receiptId,RefID:savedPaymentId,Type:'ONLINE_PAYMENT',Amount:amount,Date:receiptData.Date,Data:JSON.stringify(receiptData),TenantAccount:paymentTenant},receiptRow=receiptHeaders.map(function(key){return receiptRecord[key]!==undefined?receiptRecord[key]:'';});rsh.appendRow(receiptRow);
      log_(token?(sessionUser_(token)||''):'PUBLIC','quick-pay','ONLINE_PAYMENT',id+' / '+amount+' / '+method+' / '+receiptId);
      notifyOnlinePayment_(Object.assign({},data,{TenantAccount:paymentTenant,StudentID:id}),'PAID',receiptId);
      return {ok:true,status:'PAID',receiptId:receiptId,receipt:receiptData,message:method==='হ্যান্ড ক্যাশ'?'হ্যান্ড ক্যাশ পেমেন্ট সঙ্গে সঙ্গে সম্পন্ন হয়েছে, PAYMENTS-এ সংরক্ষিত হয়েছে এবং মানি রসিদ তৈরি হয়েছে।':'দ্রুত পেমেন্ট সঙ্গে সঙ্গে সম্পন্ন হয়েছে, PAYMENTS-এ সংরক্ষিত হয়েছে এবং মানি রসিদ তৈরি হয়েছে।'};
    }catch(e){return {ok:false,message:'সরাসরি পেমেন্টে সার্ভার ত্রুটি: '+(e&&e.message?e.message:e)};}
  }
  const req='OPR-'+Utilities.formatDate(new Date(),APP.timezone||'Asia/Dhaka','yyyyMMddHHmmss')+'-'+Math.floor(Math.random()*900+100),now=now_();
  const paymentReq={Serial:nextSerial_(sh),RequestID:req,StudentID:id,Name:data.Name,Class:st.Class||'',TenantAccount:ownerTenantKey||String(st.TenantAccount||'').trim(),Month:String((Array.isArray(data.Months)&&data.Months.length?data.Months.join(', '):data.Month)||'').trim(),Category:String((Array.isArray(data.Categories)&&data.Categories.length?data.Categories.join(', '):data.Category)||'').trim(),Amount:amount,Method:method,Reference:ref,PayerMobile:payerMobile,PayerEmail:payerEmail,Note:String(data.Note||'').trim(),Status:'PENDING',SubmittedAt:now,ApprovedBy:'',ApprovedAt:'',FailureReason:'',ReceiptID:'',CreatedAt:now,PaymentMode:mode};
  const reqHeaders=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(String);
  sh.appendRow(reqHeaders.map(function(h){return paymentReq[h]!==undefined?paymentReq[h]:'';}));
  notifyOnlinePayment_(Object.assign({},data,{TenantAccount:ownerTenantKey,StudentID:id}),'PENDING','');
  log_('ONLINE','submit','ONLINE_PAYMENT',req+' / '+id+' / '+amount+' / '+mode);
  return {ok:true,requestId:req,status:'PENDING',message:'পেমেন্ট গ্রহণ হয়েছে। আপনার ভর্তি-সময়কার মোবাইল ও ইমেইলে তথ্য পাঠানো হয়েছে এবং Super Admin-কে জানানো হয়েছে।'};
  }finally{if(referenceLock){try{referenceLock.releaseLock();}catch(releaseError){}}}
}
function getPendingOnlinePayments(token){
  if(!isSuperAdmin_(token))return {ok:false,message:'শুধু Super Admin এই তালিকা দেখতে পারবেন।'};
  const rows=listRowsFromSpreadsheet_(masterSpreadsheet_(),ONLINE_PAYMENT_REQUEST_SHEET,5000).filter(function(r){return String(r.Status||'').toUpperCase()==='PENDING';});
  return {ok:true,rows:rows.slice().reverse()};
}

function findOnlinePaymentOwner2026_(studentId,expectedTenantKey) {
  studentId=String(studentId||'').trim();
  expectedTenantKey=String(expectedTenantKey||'').trim();
  if(!studentId||!expectedTenantKey)throw new Error('PAYMENT_OWNER_IDENTITY_REQUIRED');
  const master=masterSpreadsheet_();
  if(expectedTenantKey==='PUBLIC_LOGIN'){
    const publicStudent=findByInSpreadsheet_(master,SHEETS.STUDENTS,'StudentID',studentId);
    if(!publicStudent)return null;
    const storedTenant=String(publicStudent.TenantAccount||'').trim();
    if(storedTenant&&storedTenant!=='PUBLIC_LOGIN')throw new Error('PAYMENT_OWNER_TENANT_MISMATCH');
    return {spreadsheet:master,student:publicStudent,tenantKey:'PUBLIC_LOGIN'};
  }
  const matches=[];
  [SHEETS.ADMINS,SHEETS.MADRASAS].forEach(function(registryName){
    const registry=master.getSheetByName(registryName);
    if(!registry||registry.getLastRow()<2)return;
    const values=registry.getDataRange().getValues(),headers=values[0].map(function(v){return String(v||'').trim();});
    const dbCol=headers.indexOf('TenantSpreadsheetId'),statusCol=headers.indexOf('TenantDatabaseStatus'),userCol=headers.indexOf('Username');
    if(dbCol<0||statusCol<0||userCol<0)return;
    for(let i=1;i<values.length;i++){
      const registryUser=String(values[i][userCol]||'').trim();
      const registryKey=(registryName===SHEETS.MADRASAS?'madrasa:':'admin:')+registryUser;
      if(registryKey!==expectedTenantKey)continue;
      const dbId=String(values[i][dbCol]||'').trim();
      if(!dbId||String(values[i][statusCol]||'').trim().toUpperCase()!=='ACTIVE')continue;
      matches.push({spreadsheetId:dbId,tenantKey:registryKey});
    }
  });
  if(matches.length!==1)throw new Error(matches.length?'PAYMENT_OWNER_REGISTRY_AMBIGUOUS':'PAYMENT_OWNER_TENANT_NOT_ACTIVE');
  const tenantSs=SpreadsheetApp.openById(matches[0].spreadsheetId);
  const tenantStudent=findByInSpreadsheet_(tenantSs,SHEETS.STUDENTS,'StudentID',studentId);
  if(!tenantStudent)return null;
  const storedTenant=String(tenantStudent.TenantAccount||'').trim();
  if(storedTenant&&storedTenant!==expectedTenantKey)throw new Error('PAYMENT_OWNER_TENANT_MISMATCH');
  return {spreadsheet:tenantSs,student:tenantStudent,tenantKey:expectedTenantKey};
}

function approveOnlinePayment(token,requestId){
  if(!isSuperAdmin_(token))return {ok:false,message:'শুধু Super Admin অনুমোদন করতে পারবেন।'};
  const approvalLock=LockService.getScriptLock();
  if(!approvalLock.tryLock(20000))return {ok:false,message:'অন্য একটি পেমেন্ট অনুমোদন প্রক্রিয়া চলছে। কিছুক্ষণ পর আবার চেষ্টা করুন।'};
  try{
  const master=masterSpreadsheet_();
  const sh=master.getSheetByName(ONLINE_PAYMENT_REQUEST_SHEET);if(!sh)return {ok:false,message:'Pending payment sheet পাওয়া যায়নি।'};
  const vals=sh.getDataRange().getValues(),h=vals[0].map(String),idx=h.indexOf('RequestID');let rowNo=-1,row=null;
  for(let i=1;i<vals.length;i++){if(String(vals[i][idx]||'').trim()===String(requestId).trim()){rowNo=i+1;row=objectFrom_(h,vals[i]);break;}}
  if(!row)return {ok:false,message:'Payment request পাওয়া যায়নি।'};
  if(String(row.Status).toUpperCase()!=='PENDING')return {ok:false,message:'এই payment ইতিমধ্যে processed হয়েছে।'};
  const amount=Number(row.Amount||0);if(!isFinite(amount)||amount<=0)return {ok:false,message:'পেমেন্টের Amount সঠিক নয়।'};
  let owner=null;
  try{owner=findOnlinePaymentOwner2026_(String(row.StudentID||'').trim(),String(row.TenantAccount||'').trim());}
  catch(e){return {ok:false,message:'শিক্ষার্থীর নিজস্ব Database নির্ধারণ করা যায়নি। '+String(e&&e.message||e)};}
  if(!owner)return {ok:false,message:'Master বা ACTIVE Tenant Database-এ শিক্ষার্থী পাওয়া যায়নি।'};
  const ss=owner.spreadsheet,student=owner.student;
  const paySheet=ensureSheet_(ss,SHEETS.PAYMENTS,HEADERS[SHEETS.PAYMENTS]);ensureTenantSheetColumn_(paySheet);
  let paymentId='',existingPayment=null;const paymentDate=now_();
  const paymentHeaders=paySheet.getRange(1,1,1,paySheet.getLastColumn()).getValues()[0].map(String);
  if(String(row.Reference||'').trim()&&paySheet.getLastRow()>1){
    const paymentValues=paySheet.getDataRange().getValues(),paymentRefCol=paymentHeaders.indexOf('Reference'),paymentStudentCol=paymentHeaders.indexOf('StudentID'),paymentAmountCol=paymentHeaders.indexOf('Amount'),paymentMethodCol=paymentHeaders.indexOf('Method');
    for(let pi=1;pi<paymentValues.length;pi++){
      const pv=paymentValues[pi];
      if(paymentRefCol>=0&&String(pv[paymentRefCol]||'').trim().toUpperCase()===String(row.Reference||'').trim().toUpperCase()){
        const samePayment=paymentStudentCol>=0&&String(pv[paymentStudentCol]||'').trim()===String(row.StudentID||'').trim()&&Number(pv[paymentAmountCol]||0)===amount&&String(pv[paymentMethodCol]||'').trim()===String(row.Method||'').trim();
        if(samePayment){existingPayment=objectFrom_(paymentHeaders,pv);break;}
      }
    }
  }
  if(existingPayment){
    if(String(existingPayment.TenantAccount||'').trim()&&String(existingPayment.TenantAccount).trim()!==String(owner.tenantKey||'').trim())return {ok:false,message:'আগের Payment রেকর্ডের TenantAccount মেলেনি; নিরাপত্তার জন্য অনুমোদন বন্ধ রাখা হয়েছে।'};
    paymentId=String(existingPayment.PaymentID||'').trim();
    if(!paymentId)return {ok:false,message:'আগের পেমেন্ট রেকর্ড পাওয়া গেছে, কিন্তু PaymentID নেই; স্বয়ংক্রিয় অনুমোদন বন্ধ রাখা হয়েছে।'};
    const currentPaymentValues=paySheet.getDataRange().getValues();
    const existingPaymentRow=currentPaymentValues.findIndex(function(v,i){return i>0&&String(v[paymentHeaders.indexOf('PaymentID')]||'').trim()===paymentId;});
    const tenantPaymentCol=paymentHeaders.indexOf('TenantAccount');
    if(existingPaymentRow>0&&tenantPaymentCol>=0&&!String(currentPaymentValues[existingPaymentRow][tenantPaymentCol]||'').trim())paySheet.getRange(existingPaymentRow+1,tenantPaymentCol+1).setValue(owner.tenantKey);
  }
  else{
    if(String(row.Reference||'').trim()){
      const referenceCheck=findOnlinePaymentReference2026_(row.Reference,master,requestId);
      if(referenceCheck.error)return {ok:false,message:'Reference ID পুনরায় যাচাই করা যায়নি; অনুমোদন বন্ধ রাখা হয়েছে। '+referenceCheck.error};
      if(referenceCheck.used)return {ok:false,message:'এই Reference ID দিয়ে ইতিমধ্যে অন্য পেমেন্ট রেকর্ড হয়েছে; অনুমোদন বন্ধ রাখা হয়েছে।'};
    }
    paymentId='PAY-OP-'+Utilities.getUuid().replace(/-/g,'').slice(0,12).toUpperCase();
    const paymentRecord={Serial:nextSerial_(paySheet),PaymentID:paymentId,StudentID:String(row.StudentID||''),Name:row.Name||student.NameBN||student.NameEN||'',Month:row.Month||'',Category:row.Category||'',Amount:amount,Method:row.Method||'',Reference:row.Reference||'',Date:paymentDate,Note:row.Note||'',CreatedAt:paymentDate,TenantAccount:owner.tenantKey};
    paySheet.appendRow(paymentHeaders.map(function(key){return paymentRecord[key]!==undefined?paymentRecord[key]:'';}));
  }
  const paymentRecord=Object.assign({},existingPayment||{},{PaymentID:paymentId,StudentID:String(row.StudentID||''),Name:row.Name||student.NameBN||student.NameEN||'',Month:row.Month||'',Category:row.Category||'',Amount:amount,Method:row.Method||'',Reference:row.Reference||'',TenantAccount:owner.tenantKey});
  let receiptId='RCT-OP-'+Utilities.getUuid().replace(/-/g,'').slice(0,12).toUpperCase();let receiptData={ReceiptID:receiptId,TransactionID:paymentId,PaymentID:paymentId,Type:'ONLINE_PAYMENT',StudentID:row.StudentID,TenantAccount:owner.tenantKey,Name:paymentRecord.Name,Class:row.Class||student.Class||'',Month:row.Month||'',Category:row.Category||'',Amount:amount,Method:row.Method||'',Reference:row.Reference||'',Mobile:row.PayerMobile||student.Mobile||student.WhatsApp||'',PayerMobile:row.PayerMobile||'',Note:String(row.Note||'').trim(),Date:paymentDate,Institution:APP.nameBn||'ইসলামিক কিন্ডার গার্টেন',Address:APP.address||'',Hotline:APP.hotline1||'01717339288',CreatedAt:paymentDate};
  const receiptSheet=ensureSheet_(ss,SHEETS.RECEIPTS,HEADERS[SHEETS.RECEIPTS]);ensureTenantSheetColumn_(receiptSheet);
  const receiptHeaders=receiptSheet.getRange(1,1,1,receiptSheet.getLastColumn()).getValues()[0].map(String);
  let existingReceipt=null;
  if(receiptSheet.getLastRow()>1){const receiptValues=receiptSheet.getDataRange().getValues(),refCol=receiptHeaders.indexOf('RefID'),typeCol=receiptHeaders.indexOf('Type'),receiptIdCol=receiptHeaders.indexOf('ReceiptID'),receiptDataCol=receiptHeaders.indexOf('Data'),tenantCol=receiptHeaders.indexOf('TenantAccount');for(let ri=1;ri<receiptValues.length;ri++){const rv=receiptValues[ri];if(refCol>=0&&String(rv[refCol]||'').trim()===paymentId&&typeCol>=0&&String(rv[typeCol]||'').trim()==='ONLINE_PAYMENT'){
    let savedReceipt={};try{savedReceipt=JSON.parse(String(receiptDataCol>=0?rv[receiptDataCol]:'{}')||'{}');}catch(receiptParseError){}
    const savedTenant=String((tenantCol>=0?rv[tenantCol]:'')||savedReceipt.TenantAccount||'').trim();
    if(String(savedReceipt.StudentID||'').trim()!==String(row.StudentID||'').trim()||(savedTenant&&savedTenant!==String(owner.tenantKey||'').trim()))return {ok:false,message:'আগের রসিদের StudentID/TenantAccount মেলেনি; নিরাপত্তার জন্য অনুমোদন বন্ধ রাখা হয়েছে।'};
    existingReceipt={id:receiptIdCol>=0?String(rv[receiptIdCol]||'').trim():'',data:receiptDataCol>=0?String(rv[receiptDataCol]||''):''};break;
  }}}
  if(existingReceipt){
    if(!existingReceipt.id)return {ok:false,message:'আগের রসিদ রেকর্ড পাওয়া গেছে, কিন্তু ReceiptID নেই; অনুমোদন সম্পন্ন করা যায়নি。'};
    receiptId=existingReceipt.id;
    try{receiptData=JSON.parse(existingReceipt.data||'{}');}catch(receiptParseError){}
    if(String(receiptData.StudentID||'').trim()!==String(row.StudentID||'').trim())return {ok:false,message:'আগের রসিদের শিক্ষার্থী পরিচয় মেলেনি; অনুমোদন বন্ধ রাখা হয়েছে।'};
    receiptData.TenantAccount=owner.tenantKey;
    const currentReceiptValues=receiptSheet.getDataRange().getValues();
    const savedReceiptRow=currentReceiptValues.findIndex(function(v,i){return i>0&&String(v[receiptIdCol]||'').trim()===receiptId;});
    if(savedReceiptRow>0){
      const savedTenantCol=receiptHeaders.indexOf('TenantAccount'),savedDataCol=receiptHeaders.indexOf('Data');
      if(savedTenantCol>=0)receiptSheet.getRange(savedReceiptRow+1,savedTenantCol+1).setValue(owner.tenantKey);
      if(savedDataCol>=0)receiptSheet.getRange(savedReceiptRow+1,savedDataCol+1).setValue(JSON.stringify(receiptData));
    }
  }
  else{const receiptRecord={Serial:nextSerial_(receiptSheet),ReceiptID:receiptId,RefID:paymentId,Type:'ONLINE_PAYMENT',Amount:amount,Date:paymentDate,Data:JSON.stringify(receiptData),TenantAccount:owner.tenantKey};receiptSheet.appendRow(receiptHeaders.map(function(key){return receiptRecord[key]!==undefined?receiptRecord[key]:'';}));}
  const user=sessionUser_(token)||'',now=now_();
  sh.getRange(rowNo,h.indexOf('Status')+1).setValue('APPROVED');
  sh.getRange(rowNo,h.indexOf('ApprovedBy')+1).setValue(user);
  sh.getRange(rowNo,h.indexOf('ApprovedAt')+1).setValue(now);
  sh.getRange(rowNo,h.indexOf('ReceiptID')+1).setValue(receiptId);
  SpreadsheetApp.flush();
  notifyOnlinePayment_({StudentID:row.StudentID,Name:paymentRecord.Name,Amount:amount,Method:row.Method,Reference:row.Reference,Month:row.Month,Category:row.Category,PayerMobile:row.PayerMobile,PayerEmail:row.PayerEmail,TenantAccount:owner.tenantKey},'PAID',receiptId);
  log_(user,'approve','ONLINE_PAYMENT',requestId+' / '+receiptId+' / '+owner.tenantKey);
  return {ok:true,receiptId:receiptId,receipt:receiptData,message:'পেমেন্ট অনুমোদিত। PAYMENTS ও RECEIPTS সংশ্লিষ্ট প্রতিষ্ঠানের Database-এ সংরক্ষিত হয়েছে।'};
  }finally{approvalLock.releaseLock();}
}

function rejectOnlinePayment(token,requestId,reason){
  if(!isSuperAdmin_(token))return {ok:false,message:'শুধু Super Admin Reject করতে পারবেন।'};
  const rejectionLock=LockService.getScriptLock();
  if(!rejectionLock.tryLock(20000))return {ok:false,message:'অন্য একটি পেমেন্ট প্রক্রিয়া চলছে। কিছুক্ষণ পর আবার চেষ্টা করুন।'};
  try{
    const sh=masterSpreadsheet_().getSheetByName(ONLINE_PAYMENT_REQUEST_SHEET);if(!sh)return {ok:false,message:'Pending payment sheet পাওয়া যায়নি।'};
    const vals=sh.getDataRange().getValues(),h=vals[0].map(String),idx=h.indexOf('RequestID');if(idx<0)return {ok:false,message:'Payment request তালিকার RequestID কলাম পাওয়া যায়নি।'};
    let rowNo=-1,row=null;
    for(let i=1;i<vals.length;i++){if(String(vals[i][idx]||'').trim()===String(requestId||'').trim()){rowNo=i+1;row=objectFrom_(h,vals[i]);break;}}
    if(!row)return {ok:false,message:'Payment request পাওয়া যায়নি।'};
    if(String(row.Status).toUpperCase()!=='PENDING')return {ok:false,message:'এই payment ইতিমধ্যে processed হয়েছে। বর্তমান অবস্থা: '+String(row.Status||'অজানা')};
    const statusCol=h.indexOf('Status'),byCol=h.indexOf('ApprovedBy'),atCol=h.indexOf('ApprovedAt'),reasonCol=h.indexOf('FailureReason');
    if([statusCol,byCol,atCol,reasonCol].some(function(c){return c<0;}))return {ok:false,message:'Payment request sheet-এর প্রয়োজনীয় কলাম অসম্পূর্ণ।'};
    const now=now_(),user=sessionUser_(token)||'';
    sh.getRange(rowNo,statusCol+1).setValue('REJECTED');sh.getRange(rowNo,byCol+1).setValue(user);sh.getRange(rowNo,atCol+1).setValue(now);sh.getRange(rowNo,reasonCol+1).setValue(String(reason||'যাচাই হয়নি'));
    SpreadsheetApp.flush();
    log_(user,'reject','ONLINE_PAYMENT',requestId+' / '+String(reason||''));
    return {ok:true,message:'Payment rejected.'};
  }finally{rejectionLock.releaseLock();}
}

function getAdmissionPaymentStatus2026(token,requestId) {
  auth_(token);
  requireFeature_(token,'admission');
  requestId=String(requestId||'').trim();
  if(!requestId)return {ok:false,message:'পেমেন্ট অনুরোধ ID পাওয়া যায়নি।'};
  const master=masterSpreadsheet_();
  const sh=master.getSheetByName(ONLINE_PAYMENT_REQUEST_SHEET);
  if(!sh)return {ok:false,message:'পেমেন্ট অনুরোধের তালিকা পাওয়া যায়নি।'};
  const values=sh.getDataRange().getValues(),headers=values[0].map(String),idCol=headers.indexOf('RequestID');
  let req=null;
  for(let i=1;i<values.length;i++)if(idCol>=0&&String(values[i][idCol]||'').trim()===requestId){req=objectFrom_(headers,values[i]);break;}
  if(!req)return {ok:false,message:'এই পেমেন্ট অনুরোধ পাওয়া যায়নি।'};
  const requester=tenantIdentity_(token);
  if(!requester.root&&String(req.TenantAccount||'').trim()!==requester.key)return {ok:false,message:'এই পেমেন্ট অনুরোধ দেখার অনুমতি আপনার নেই।'};
  const status=String(req.Status||'PENDING').toUpperCase();
  if(status==='REJECTED')return {ok:true,status:status,message:'পেমেন্ট অনুরোধ প্রত্যাখ্যাত হয়েছে: '+String(req.FailureReason||'অনুগ্রহ করে প্রশাসনের সঙ্গে যোগাযোগ করুন।')};
  if(status!=='APPROVED')return {ok:true,status:'PENDING',requestId:requestId,message:'পেমেন্ট অনুরোধ গৃহীত হয়েছে, Super Admin যাচাই/অনুমোদন এখনও বাকি।'};
  const receiptId=String(req.ReceiptID||'').trim();
  let owner=null;
  try{
    owner=findOnlinePaymentOwner2026_(String(req.StudentID||'').trim(),String(req.TenantAccount||'').trim());
  }catch(e){
    return {ok:true,status:'APPROVED',requestId:requestId,receiptId:receiptId,message:'পেমেন্ট অনুমোদিত, তবে শিক্ষার্থীর নিজস্ব Database যাচাই করা যায়নি।'};
  }
  const requestTenantKey=String(req.TenantAccount||'').trim();
  if(!owner||!requestTenantKey||String(owner.tenantKey||'').trim()!==requestTenantKey){
    return {ok:true,status:'APPROVED',requestId:requestId,receiptId:receiptId,message:'পেমেন্ট অনুমোদিত, তবে সংশ্লিষ্ট প্রতিষ্ঠানের রসিদ যাচাই করা যায়নি।'};
  }
  const receiptSheet=owner.spreadsheet.getSheetByName(SHEETS.RECEIPTS);
  if(receiptId&&receiptSheet){
    const rv=receiptSheet.getDataRange().getValues(),rh=rv[0].map(String),rid=rh.indexOf('ReceiptID'),dataCol=rh.indexOf('Data');
    for(let i=1;i<rv.length;i++)if(rid>=0&&String(rv[i][rid]||'').trim()===receiptId){
      let receipt={};try{receipt=JSON.parse(String(dataCol>=0?rv[i][dataCol]:'{}')||'{}')}catch(e){}
      if(String(receipt.StudentID||'').trim()!==String(req.StudentID||'').trim())continue;
      return {ok:true,status:'PAID',requestId:requestId,receipt:receipt,message:'পেমেন্ট অনুমোদিত হয়েছে; মানি রসিদ তৈরি হয়েছে।'};
    }
  }
  return {ok:true,status:'APPROVED',requestId:requestId,receiptId:receiptId,message:'পেমেন্ট অনুমোদিত, তবে রসিদের বিস্তারিত পাওয়া যায়নি।'};
}

const PLATFORM_LOGO_DATA_="data:image/png;base64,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";

function buildPublicOnlinePaymentHtml_(){
  const esc=function(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');};
  const months=['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];
  const monthOpts=months.map(function(x){return '<option>'+x+'</option>';}).join('');
  const logoData='';
  return `<!doctype html><html lang="bn"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>অনলাইন পেমেন্ট | Jannatul Baqi</title><style>
  *{box-sizing:border-box}body{margin:0;background:#f4f1e8;color:#171717;font-family:Arial,"Noto Sans Bengali",sans-serif}
  .card{width:min(920px,96vw);margin:18px auto;background:linear-gradient(145deg,#fffdf3 0%,#f1f6ff 100%);border:4px solid #c69a25;border-radius:24px;padding:clamp(12px,2.5vw,22px);box-shadow:0 14px 36px #102b5030}.multi-dropdown{position:relative;margin-top:7px}.multi-dropdown>summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;background:#fffdf4;border:2px solid #b8860b;border-radius:11px;color:#563d00;font-weight:700;box-shadow:0 3px 10px #8b5e0018}.multi-dropdown>summary::-webkit-details-marker{display:none}.multi-dropdown[open]>summary{border-radius:11px 11px 0 0}.multi-options.checks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin:0;padding:10px;border:2px solid #b8860b;border-top:0;border-radius:0 0 11px 11px;background:#fffdf4;max-height:250px;overflow-y:auto}.multi-options.checks label{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px;border:1px solid #ead79b;border-radius:8px;background:#fff;font-size:14px}.multi-options.checks input{width:18px;height:18px;accent-color:#b8860b;flex-shrink:0;cursor:pointer}@media(max-width:600px){.multi-options.checks{grid-template-columns:1fr}}
  .payment-header{display:grid;grid-template-columns:86px minmax(0,1fr) 86px;gap:12px;align-items:center;padding:6px 0 14px;border-bottom:3px solid #b8860b;text-align:center}
  .school-logo{width:82px;height:82px;object-fit:contain;display:block;margin:auto}
  .school-names .bn{font-size:clamp(19px,3vw,27px);font-weight:1000;line-height:1.35}
  .school-names .ar{font-size:clamp(20px,3vw,28px);font-weight:900;line-height:1.5;direction:rtl}
  .school-names .en{font-size:clamp(14px,2vw,19px);font-weight:900;line-height:1.35}
  .school-address{font-size:14px;font-weight:800;margin-top:5px}
  .school-hotline{font-size:15px;font-weight:1000;margin-top:4px;color:#704900}
  .qr-side{width:86px;text-align:center;font-size:12px;font-weight:900}
  .main-qr{width:78px;height:78px;object-fit:contain;border:2px solid #b8860b;border-radius:8px;background:white}
  .news-ticker{margin:12px 0 10px;display:flex;align-items:center;gap:10px;overflow:hidden;border:2px solid #b8860b;border-radius:999px;background:linear-gradient(90deg,#b77b00,#f4d56b,#b77b00);padding:9px 12px;color:#201500;font-weight:900}
  .news-label{flex:0 0 auto}.news-viewport{overflow:hidden;min-width:0;white-space:nowrap;flex:1}
  .news-text{display:inline-block;min-width:100%;animation:paymentNewsRun 20s linear infinite}
  .news-viewport:hover .news-text{animation-play-state:paused}
  @keyframes paymentNewsRun{0%{transform:translateX(100%)}100%{transform:translateX(-100%)}}
  .payment-title{text-align:center;font-size:21px;font-weight:1000;margin:8px 0 4px;color:#173f78;text-shadow:0 1px 0 #f5d77d}
  .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:16px}
  .grid label{font-weight:900;color:#17365d}.grid input,.grid select,.grid textarea{width:100%;padding:12px 15px;border:2px solid #c69a25;border-radius:22px;margin-top:6px;font:inherit;background:linear-gradient(135deg,#fffdf5,#eef5ff);color:#102b50;box-shadow:inset 0 1px 3px #102b5012;outline:none;transition:.2s}.grid input:focus,.grid select:focus,.grid textarea:focus{border-color:#173f78;box-shadow:0 0 0 3px #d7e6ff}.grid textarea{border-radius:18px;resize:vertical}.student-id-wrap{display:flex;align-items:stretch;gap:6px;margin-top:6px}.student-id-wrap input{margin-top:0;min-width:0;flex:1}.student-search-btn{width:48px;flex:0 0 48px;border:2px solid #c69a25;border-radius:50%;background:linear-gradient(135deg,#173f78,#0b2345);color:#ffd76b;font-size:21px;font-weight:900;cursor:pointer;box-shadow:0 3px 8px #102b5030}
  .full{grid-column:1/-1}.info{margin-top:10px;padding:12px 15px;border:2px solid #c69a25;border-radius:18px;background:linear-gradient(120deg,#fff8dc,#edf4ff);color:#17365d}
  .btn{margin-top:15px;width:100%;padding:13px;border:2px solid #c69a25;border-radius:24px;background:linear-gradient(100deg,#173f78,#0b2345 55%,#b8860b);color:#fff;font-weight:900;font-size:17px;cursor:pointer;box-shadow:0 5px 14px #102b5030}
  .msg{margin-top:12px;padding:12px;border-radius:10px;font-weight:800;text-align:center}
  @media(max-width:650px){.grid{grid-template-columns:1fr}.payment-header{grid-template-columns:58px minmax(0,1fr) 58px;gap:6px}.school-logo{width:56px;height:56px}.qr-side{width:58px;font-size:10px}.main-qr{width:54px;height:54px}.school-address{font-size:12px}.school-hotline{font-size:13px}.news-ticker{border-radius:12px}}
  .calligraphy-bismillah{text-align:center;margin:10px 0 2px;font-family:"Amiri","Noto Naskh Arabic","Scheherazade New",serif;font-size:clamp(24px,4vw,36px);font-weight:900;color:#0b5570;text-shadow:0 2px 0 #f5d77d,0 4px 10px #0b557033;direction:rtl}.payment-title{padding:10px 12px;border:4px double #b8860b;border-radius:18px;background:linear-gradient(120deg,#0b3157,#0a6a72,#c49a2d);color:#fff;text-shadow:0 2px 3px #0008;letter-spacing:.2px}.card{position:relative;overflow:hidden;border:6px double #b8860b;background:radial-gradient(circle at 50% 0,#fffdf2 0,#eef8ff 48%,#e4f3ef 100%)}.card:before{content:"۞";position:absolute;z-index:0;right:12px;top:160px;font-size:180px;color:#c69a25;opacity:.08;pointer-events:none}.card>*{position:relative;z-index:1}.payment-header{border-bottom:5px double #b8860b;background:linear-gradient(110deg,#eff8ff,#fff9e5,#eaf7f3);border-radius:14px;padding:10px}.school-names .ar{font-family:"Amiri","Noto Naskh Arabic","Scheherazade New",serif;color:#0b5570;text-shadow:0 1px 0 #e4c35c}.news-ticker{border:3px double #b8860b;background:linear-gradient(90deg,#0b3157,#0a6a72,#c49a2d);color:#fff}.grid label{color:#123b68}.btn{border:3px double #b8860b;background:linear-gradient(110deg,#0b3157,#0a6a72,#b8860b)}
  </style></head><body><div class="card">
  <header class="payment-header">
    <div><img id="paymentSchoolLogo" class="school-logo" src="${logoData}" alt="মাদ্রাসার লোগো"></div>
    <div class="school-names">
      <div class="bn" id="paymentNameBN">Student ID দিয়ে প্রতিষ্ঠানের পরিচিতি লোড করুন</div>
      <div class="ar" id="paymentNameAR" style="display:none"></div>
      <div class="en" id="paymentNameEN" style="display:none"></div>
      <div class="school-address" id="paymentAddress"></div>
      <div class="school-hotline" id="paymentHotlineWrap" style="display:none">☎ হটলাইন: <span id="paymentHotline"></span></div>
    </div>
    <div class="qr-side"><img id="paymentMainQR" class="main-qr" alt="মূল পেজের QR কোড"><div>মূল পেজ</div></div>
  </header>
  <div class="news-ticker"><span class="news-label">📢 চলমান নিউজ</span><div class="news-viewport"><span id="paymentRunningNews" class="news-text">অনলাইন পেমেন্ট সেবা — নিরাপদে ফি পরিশোধ করুন</span></div></div>
  <div class="calligraphy-bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div><div class="payment-title">💳 অনলাইন পেমেন্ট করুন নির্বিঘ্নে</div>
  <div class="grid"><label>Student ID<div class="student-id-wrap"><input id="sid" autocomplete="off"  placeholder="Student ID লিখুন"><button class="student-search-btn" type="button" data-action="lookup" aria-label="Student ID খুঁজুন" title="তথ্য খুঁজুন">⌕</button></div></label><label>শিক্ষার্থীর নাম<input id="name" readonly></label><label>পিতার নাম<input id="father" readonly></label><label>শ্রেণি/জামাত<input id="cls" readonly></label><label>মোবাইল <small>(SMS যাবে)</small><input id="mobile" type="tel" placeholder="01XXXXXXXXX"></label><label>এসএমএস পেতে ইমেইল লিখুন<input id="email" type="email" placeholder="example@email.com"></label><div class="full"><b>মাস / পূর্বের বকেয়া মাস</b><details class="multi-dropdown" id="monthDropdown"><summary><span id="monthSummary">মাস নির্বাচন করুন</span><span>▾</span></summary><div class="multi-options checks" id="monthChecks"><label>জানুয়ারি <input type="checkbox" name="month" value="জানুয়ারি" ></label><label>ফেব্রুয়ারি <input type="checkbox" name="month" value="ফেব্রুয়ারি" ></label><label>মার্চ <input type="checkbox" name="month" value="মার্চ" ></label><label>এপ্রিল <input type="checkbox" name="month" value="এপ্রিল" ></label><label>মে <input type="checkbox" name="month" value="মে" ></label><label>জুন <input type="checkbox" name="month" value="জুন" ></label><label>জুলাই <input type="checkbox" name="month" value="জুলাই" ></label><label>আগস্ট <input type="checkbox" name="month" value="আগস্ট" ></label><label>সেপ্টেম্বর <input type="checkbox" name="month" value="সেপ্টেম্বর" ></label><label>অক্টোবর <input type="checkbox" name="month" value="অক্টোবর" ></label><label>নভেম্বর <input type="checkbox" name="month" value="নভেম্বর" ></label><label>ডিসেম্বর <input type="checkbox" name="month" value="ডিসেম্বর" ></label></div></details></div><div class="full"><b>বিষয় / ফি খাত</b><details class="multi-dropdown" id="categoryDropdown"><summary><span id="categorySummary">বিষয় / ফি খাত নির্বাচন করুন</span><span>▾</span></summary><div class="multi-options checks" id="categoryChecks"><label>ভর্তি ফি <input type="checkbox" name="category" value="ভর্তি ফি" ></label><label>মাসিক বেতন <input type="checkbox" name="category" value="মাসিক বেতন" ></label><label>মাসিক খোরাকী <input type="checkbox" name="category" value="মাসিক খোরাকী" ></label><label>মাসিক আবাসিক ফি <input type="checkbox" name="category" value="মাসিক আবাসিক ফি" ></label><label>পরীক্ষার ফি <input type="checkbox" name="category" value="পরীক্ষার ফি" ></label><label>নিব্ন্ধন ফি <input type="checkbox" name="category" value="নিব্ন্ধন ফি" ></label><label>সেশন ফি <input type="checkbox" name="category" value="সেশন ফি" ></label><label>সভা-সেমিনার ফি <input type="checkbox" name="category" value="সভা-সেমিনার ফি" ></label><label>জেনারেটর/আইপিএস বিল <input type="checkbox" name="category" value="জেনারেটর/আইপিএস বিল" ></label><label>সনদপত্র <input type="checkbox" name="category" value="সনদপত্র" ></label><label>আইডি কার্ড <input type="checkbox" name="category" value="আইডি কার্ড" ></label><label>মার্কশীট <input type="checkbox" name="category" value="মার্কশীট" ></label><label>অনলাইন সেবা <input type="checkbox" name="category" value="অনলাইন সেবা" ></label><label>বিবিধ <input type="checkbox" name="category" value="বিবিধ" ></label></div></details></div><label>পেমেন্টের ধরন<select id="paymentMode"><option value="QUICK_REQUEST">দ্রুত পেমেন্ট</option><option value="PRINCIPAL_APPROVAL">প্রিন্সিপাল-মুহতামিম এর অনুমোদন</option><option value="AUTO_12H">১২ ঘন্টার মধ্যে অটো পেমেন্ট</option><option value="AUTO_24H">২৪ ঘন্টার মধ্যে অটো পেমেন্ট</option><option value="AUTO_48H">৪৮ ঘন্টার মধ্যে অটো পেমেন্ট</option><option value="AUTO_72H">৭২ ঘন্টার মধ্যে অটো পেমেন্ট</option></select></label><label>Amount<input id="amount" type="number" min="1"></label><label>মাধ্যম<select id="method"><option>bKash</option><option>Nagad</option><option>mCash</option><option>Rocket</option><option>ব্যাংকিং</option><option>হ্যান্ড ক্যাশ</option></select></label><label>Transaction / Reference ID <small>(বিকাশ/নগদ/রকেট/ব্যাংক)</small><input id="ref" autocomplete="off" placeholder="টাকা পাঠানোর পর পাওয়া আসল লেনদেন নম্বর লিখুন"></label><label class="full">Note<textarea id="note" rows="3"></textarea></label></div>
  <div id="info" class="info">Student ID দিলে শিক্ষার্থীর তথ্য আসবে। পেমেন্টের সময় বর্তমান মোবাইল অথবা ইমেইল দিলে সেখানেই পেমেন্টের মেসেজ যাবে। অটো পেমেন্টের সময় নির্বাচন করলে অনুরোধ জমা হবে; যাচাইকৃত পেমেন্ট গেটওয়ে ছাড়া স্বয়ংক্রিয় Paid/রসিদ তৈরি হবে না।</div><button class="btn" data-action="submit-payment">📤 পেমেন্ট অনুরোধ পাঠান</button> <button class="btn" type="button" data-action="payment-list">📑 পেমেন্ট তালিকা দেখুন</button><div id="msg" class="msg" style="display:none"></div><div class="card" style="margin:12px 0;padding:12px"><b>নিজের পেমেন্ট তালিকা</b><div class="grid"><label>Student ID<input id="listSid"></label><label>ভর্তি সময়ের মোবাইল / ইমেইল<input id="listContact"></label></div><button class="btn" type="button" data-action="payment-list">তালিকা খুঁজুন</button><div id="paymentListResult" class="msg" style="display:none"></div></div>
  <p style="text-align:center;font-size:13px;color:#555">বর্তমানে Payment Gateway সংযুক্ত নয়। অনুরোধ সরাসরি ইমেইলে পাঠানো হবে। Gateway সংযুক্ত হলে একই পেমেন্ট ফর্ম থেকে Gateway ব্যবহার করা যাবে।</p></div>
  <script>
  function g(id){return document.getElementById(id)}
  function makePaymentTransactionId(){return "JB-OP-"+Date.now()+"-"+Math.floor(1000+Math.random()*9000)}
  function show(t,ok){var m=g("msg");m.style.display="block";m.style.background=ok?"#e8f5e9":"#ffebee";m.textContent=t}
  function applyPaymentTenantBranding(p){
    p=p||{};
    var bn=g("paymentNameBN"),ar=g("paymentNameAR"),en=g("paymentNameEN"),address=g("paymentAddress"),hotline=g("paymentHotline"),wrap=g("paymentHotlineWrap"),logo=g("paymentSchoolLogo");
    if(bn)bn.textContent=p.nameBn||"প্রতিষ্ঠানের নাম পাওয়া যায়নি";
    if(ar){ar.textContent=p.nameAr||"";ar.style.display=p.nameAr?"":"none";}
    if(en){en.textContent=p.nameEn||"";en.style.display=p.nameEn?"":"none";}
    if(address)address.textContent=p.address||"";
    if(hotline)hotline.textContent=p.hotline1||"";
    if(wrap)wrap.style.display=p.hotline1?"":"none";
    if(logo){logo.src=p.logo||"";logo.style.display=p.logo?"":"none";}
    window.__jbPublicInstitution2026=p;
  }
  function loadPaymentHeader(){
    try{
      google.script.run.withSuccessHandler(function(r){
        if(r&&r.ok&&r.url)g("paymentMainQR").src="https://quickchart.io/qr?size=220&margin=2&text="+encodeURIComponent(r.url);
      }).getMainWebAppUrl();
    }catch(e){}
  }
  function lookup(){
    var id=(g("sid").value||"").trim(),info=g("info"),btn=document.querySelector(".student-search-btn");
    if(!id){info.textContent="⚠️ আগে Student ID লিখুন।";show("Student ID লিখুন।",false);g("sid").focus();return;}
    if(typeof google==="undefined"||!google.script||!google.script.run){info.textContent="⚠️ সার্ভারের সঙ্গে সংযোগ পাওয়া যাচ্ছে না। পেজটি রিফ্রেশ করে আবার চেষ্টা করুন।";show(info.textContent,false);return;}
    info.textContent="⏳ তথ্য খোঁজা হচ্ছে...";
    if(btn){btn.disabled=true;btn.textContent="…";}
    try{
      google.script.run.withSuccessHandler(function(r){
        if(btn){btn.disabled=false;btn.textContent="⌕";}
        if(!r||!r.ok){info.textContent=(r&&r.message)||"Student পাওয়া যায়নি।";show(info.textContent,false);return;}
        if(!r.student){info.textContent="⚠️ শিক্ষার্থীর তথ্যের উত্তর অসম্পূর্ণ এসেছে।";show(info.textContent,false);return;}
        g("sid").value=r.student.StudentID||id;
        g("name").value=r.student.NameBN||r.student.NameEN||"";
        g("father").value=r.student.FatherBN||"";
        g("cls").value=r.student.Class||"";
        applyPaymentTenantBranding(r.institution||{});
        window.__jbPublicPaidMonths2026=Array.isArray(r.paidMonths)?r.paidMonths:[];
        g("mobile").value="";g("email").value="";
        info.textContent="✅ শিক্ষার্থীর তথ্য পাওয়া গেছে। পেমেন্টের সময় বর্তমান মোবাইল/ইমেইল দিন—সেখানেই মেসেজ যাবে।";
        show("শিক্ষার্থীর তথ্য পাওয়া গেছে।",true);
      }).withFailureHandler(function(e){
        if(btn){btn.disabled=false;btn.textContent="⌕";}
        info.textContent="❌ সার্ভার ত্রুটি: "+(e&&e.message||e);show(info.textContent,false);
      }).getPublicOnlinePaymentStudent(id);
    }catch(e){
      if(btn){btn.disabled=false;btn.textContent="⌕";}
      info.textContent="❌ সার্চ চালাতে সমস্যা হয়েছে: "+(e&&e.message||e);show(info.textContent,false);
    }
  }
  function updateMultiSummary(name,id){var vals=Array.from(document.querySelectorAll('input[name="'+name+'"]:checked')).map(function(x){return x.value}),el=document.getElementById(id);if(el)el.textContent=vals.length?vals.length+"টি নির্বাচিত: "+vals.slice(0,3).join(", ")+(vals.length>3?" …":""):(name==="month"?"মাস নির্বাচন করুন":"বিষয় / ফি খাত নির্বাচন করুন")}function escHtml(v){return String(v==null?"":v).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function selected(name){return Array.from(document.querySelectorAll('input[name="'+name+'"]:checked')).map(function(x){return x.value})}function showPublicPaymentReceipt(x){
  x=Object.assign({},x||{});
  var tenantBrand=window.__jbPublicInstitution2026||{};
  if(tenantBrand.nameBn){x.Institution=tenantBrand.nameBn;x.Address=tenantBrand.address||"";x.Hotline=tenantBrand.hotline1||"";x.Email=tenantBrand.email1||"";}
  var safe=function(v){return escHtml(v==null?"":v)};
  var fields=[
    ["রসিদ আইডি",x.ReceiptID],["লেনদেন আইডি",x.TransactionID||x.PaymentID],
    ["শিক্ষার্থী আইডি",x.StudentID],["শিক্ষার্থীর নাম",x.Name],
    ["পিতার নাম",x.FatherName||""],["শ্রেণি/জামাত",x.Class],
    ["পরিশোধিত মাস",x.Month],["ফি খাত",x.Category],
    ["মোট পরিমাণ",Number(x.Amount||0).toLocaleString("bn-BD")+" টাকা"],
    ["পেমেন্ট মাধ্যম",x.Method],["Transaction / Reference",x.Reference],
    ["প্রদানকারীর মোবাইল",x.Mobile||x.PayerMobile||""],["তারিখ",x.Date]
  ];
  var months=["জানুয়ারি","ফেব্রুয়ারি","মার্চ","এপ্রিল","মে","জুন","জুলাই","আগস্ট","সেপ্টেম্বর","অক্টোবর","নভেম্বর","ডিসেম্বর"];
  var paid=Array.isArray(window.__jbPublicPaidMonths2026)?window.__jbPublicPaidMonths2026.slice():[];
  if(/মাসিক\s*বেতন/.test(String(x.Category||""))){
    String(x.Month||"").split(/[,;|]+/).forEach(function(part){var m=String(part||"").trim();if(months.indexOf(m)>=0&&paid.indexOf(m)<0)paid.push(m);});
  }
  window.__jbPublicPaidMonths2026=paid;
  var rows="";
  for(var i=0;i<13;i++){
    var info=fields[i]||["",""],month=months[i]||"",status=month?(paid.indexOf(month)>=0?"PAID":"UNPAID"):"";
    rows+='<tr><td class="receipt-label">'+safe(info[0])+'</td><td class="receipt-value">'+safe(info[1])+'</td><td class="receipt-month">'+safe(month)+'</td><td class="receipt-status '+(status==="PAID"?"is-paid":status==="UNPAID"?"is-unpaid":"")+'">'+status+'</td></tr>';
  }
  var logo=g("paymentSchoolLogo"),qr=g("paymentMainQR");
  var logoSrc=logo?(logo.currentSrc||logo.src||""):"",qrSrc=qr?(qr.currentSrc||qr.src||""):"";
  var box=g("msg");box.style.display="block";box.style.background="transparent";
  box.innerHTML='<div id="publicReceiptPrint" style="--receipt-watermark:url(&quot;'+safe(logoSrc)+'&quot;)"><style>#publicReceiptPrint{position:relative;isolation:isolate;overflow:hidden;background:#fff;color:#17243a;border:5px double #b8860b;border-radius:18px;padding:16px;text-align:center;font-family:Arial,"Noto Sans Bengali",sans-serif}#publicReceiptPrint:before{content:"";position:absolute;z-index:0;left:50%;top:48%;width:250px;height:250px;transform:translate(-50%,-50%);background-image:var(--receipt-watermark);background-position:center;background-repeat:no-repeat;background-size:contain;opacity:.12;pointer-events:none}#publicReceiptPrint>*:not(.paid-seal){position:relative;z-index:1}#publicReceiptPrint .paid-seal{position:absolute;z-index:3;left:50%;top:57%;transform:translate(-50%,-50%) rotate(-12deg);width:142px;height:76px;border:7px double #078044;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#078044;font-size:30px;font-weight:1000;letter-spacing:3px;opacity:.28;pointer-events:none;background:rgba(255,255,255,.12)}#publicReceiptPrint .receipt-head{display:grid;grid-template-columns:64px minmax(0,1fr) 64px;gap:8px;align-items:center;border:2px solid #b8860b;border-radius:12px;padding:8px;background:linear-gradient(120deg,#f1f7ff,#fff9df)}#publicReceiptPrint .receipt-head img{width:58px;height:58px;object-fit:contain}#publicReceiptPrint .receipt-head .ar{font-family:"Amiri","Noto Naskh Arabic",serif;font-size:21px;font-weight:900;direction:rtl;color:#124c68}#publicReceiptPrint h2{margin:8px 0;color:#123b68;font-size:20px}#publicReceiptPrint table{width:100%;border-collapse:collapse;table-layout:fixed;margin-top:12px;font-size:12px}#publicReceiptPrint td{border:1px solid #59677b;padding:5px 3px;overflow-wrap:anywhere;vertical-align:middle}#publicReceiptPrint .receipt-label{width:32%;font-weight:900;background:#edf4ff;text-align:left;white-space:nowrap;font-size:9px;letter-spacing:-.25px}#publicReceiptPrint .receipt-value{width:30%;text-align:left}#publicReceiptPrint .receipt-month{width:19%;font-weight:900;background:#fff7dc}#publicReceiptPrint .receipt-status{width:19%;font-weight:1000}#publicReceiptPrint .is-paid{color:#087b42;background:#e8f6ed}#publicReceiptPrint .is-unpaid{color:#b42318;background:#fff0ef}#publicReceiptPrint .receipt-foot{margin-top:12px;font-weight:900;color:#124c68}@media print{body *{visibility:hidden!important}#publicReceiptPrint,#publicReceiptPrint *{visibility:visible!important}#publicReceiptPrint{position:absolute!important;left:0!important;top:0!important;width:100%!important;box-sizing:border-box!important;border-radius:0!important;padding:8mm!important}.no-print{display:none!important}@page{size:A4 portrait;margin:8mm}}@media(max-width:600px){#publicReceiptPrint{padding:8px}#publicReceiptPrint .receipt-head{grid-template-columns:42px minmax(0,1fr) 42px;gap:4px}#publicReceiptPrint .receipt-head img{width:38px;height:38px}#publicReceiptPrint .receipt-head .ar{font-size:15px}#publicReceiptPrint table{font-size:10px}#publicReceiptPrint td{padding:4px 2px}}</style><div class="receipt-head"><img src="'+safe(logoSrc)+'" alt="লোগো"><div><div style="font-weight:1000;font-size:16px">'+safe(x.Institution||"ইসলামিক কিন্ডার গার্টেন")+'</div><div class="ar">روضة الأطفال الإسلامية</div><div style="font-size:11px">'+safe(x.Address||"")+'</div><div style="font-size:11px;font-weight:900">হটলাইন: '+safe(x.Hotline||"01717339288")+'</div></div><img src="'+safe(qrSrc)+'" alt="QR"></div><h2>মানি রসিদ — পেমেন্ট সফল হয়েছে</h2><table><tbody>'+rows+'</tbody></table><div class="paid-seal" aria-hidden="true">PAID</div><div class="receipt-foot">الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ · পেমেন্ট সফলভাবে সম্পন্ন হয়েছে</div><div class="no-print" style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button class="btn" type="button" data-action="share">🔗 শেয়ার</button><button class="btn" type="button" data-action="print">🖨️ প্রিন্ট</button><button class="btn" type="button" data-action="print-pdf">📄 PDF সংরক্ষণ</button></div></div>';
}
function sharePublicPaymentReceipt(){
    var receipt=g("publicReceiptPrint");
    if(!receipt)return;
    var lines=Array.from(receipt.querySelectorAll("table tr")).map(function(row){
      return Array.from(row.querySelectorAll("td")).map(function(cell){return (cell.innerText||"").trim();}).filter(Boolean).join(" : ");
    }).filter(Boolean);
    var text="ইসলামিক কিন্ডার গার্টেন\\nমানি রসিদ — পেমেন্ট সফল হয়েছে\\n"+lines.join("\\n");
    if(navigator.share){
      navigator.share({title:"অনলাইন পেমেন্ট মানি রসিদ",text:text}).catch(function(){});
      return;
    }
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(function(){alert("মানি রসিদের তথ্য কপি হয়েছে। এখন শেয়ার করতে পারবেন।");}).catch(function(){fallbackCopyReceiptText(text);});
      return;
    }
    fallbackCopyReceiptText(text);
  }
  function fallbackCopyReceiptText(text){
    var area=document.createElement("textarea");area.value=text;area.style.position="fixed";area.style.opacity="0";document.body.appendChild(area);area.select();
    try{document.execCommand("copy");alert("মানি রসিদের তথ্য কপি হয়েছে। এখন শেয়ার করতে পারবেন।");}
    catch(e){alert("শেয়ার তথ্য কপি করা যায়নি।");}
    document.body.removeChild(area);
  }
  function printPublicPaymentReceipt(){
    var receipt=g("publicReceiptPrint");
    if(!receipt)return;
    var printWin=window.open("","_blank");
    if(!printWin){alert("প্রিন্ট উইন্ডো খোলা যায়নি। ব্রাউজারের Pop-up অনুমতি দিন।");return;}
    var html='<!doctype html><html lang="bn"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>মানি রসিদ</title><style>html,body{margin:0;padding:0;background:#fff!important;color:#17243a!important;font-family:Arial,"Noto Sans Bengali",sans-serif}body{padding:8mm}#publicReceiptPrint{display:block!important;visibility:visible!important;position:relative!important;width:100%!important;max-width:100%!important;box-sizing:border-box!important;margin:0 auto!important;background:#fff!important;color:#17243a!important;overflow:visible!important}#publicReceiptPrint *{visibility:visible!important;-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}.no-print{display:none!important}@page{size:A5 portrait;margin:5mm}@media print{html,body{width:auto!important;margin:0!important;padding:0!important}#publicReceiptPrint{border-radius:0!important;box-shadow:none!important}}</style></head><body>'+receipt.outerHTML+'</body></html>';
    printWin.document.open();printWin.document.write(html);printWin.document.close();
    var imgs=Array.from(printWin.document.images);
    Promise.all(imgs.map(function(img){return img.complete?Promise.resolve():new Promise(function(resolve){img.onload=resolve;img.onerror=resolve;});})).then(function(){
      printWin.focus();printWin.print();
    });
  }
  function submitPayment(){var months=selected("month"),categories=selected("category"),d={StudentID:(g("sid").value||"").trim(),Name:g("name").value,Month:months.join(", "),Months:months,Category:categories.join(", "),Categories:categories,Amount:Number(g("amount").value),Method:g("method").value,Reference:(g("ref").value||"").trim(),PayerMobile:(g("mobile").value||"").trim(),PayerEmail:(g("email").value||"").trim(),Note:g("note").value,PaymentMode:g("paymentMode").value};if(!d.StudentID||!d.Amount||d.Amount<=0){show("Student ID ও সঠিক Amount দিন।",false);return}if(!months.length||!categories.length){show("অন্তত একটি মাস ও একটি ফি খাত নির্বাচন করুন।",false);return}if(d.Method!=="হ্যান্ড ক্যাশ"&&!d.Reference){show("টাকা পাঠানোর পর পাওয়া আসল Transaction / Reference ID লিখুন।",false);g("ref").focus();return}show("⏳ পেমেন্ট অনুরোধ পাঠানো হচ্ছে...",true);google.script.run.withSuccessHandler(function(r){if(r&&r.ok&&r.status==="PAID"&&r.receipt)showPublicPaymentReceipt(r.receipt);else show((r&&r.message)||"অনুরোধ সম্পন্ন হয়েছে।",!!(r&&r.ok));if(r&&r.ok){g("amount").value="";g("ref").value="";g("note").value="";document.querySelectorAll('input[name="month"],input[name="category"]').forEach(function(x){x.checked=false})}}).withFailureHandler(function(e){show("সার্ভার ত্রুটি: "+(e&&e.message||e),false)}).submitOnlinePayment(d)}function showPublicPaymentList(){var sid=(g("listSid").value||g("sid").value||"").trim(),contact=(g("listContact").value||g("mobile").value||g("email").value||"").trim(),box=g("paymentListResult");if(!sid||!contact){box.style.display="block";box.textContent="Student ID এবং ভর্তি সময়ের মোবাইল/ইমেইল দিন।";return}box.style.display="block";box.textContent="⏳ পেমেন্ট তালিকা খোঁজা হচ্ছে...";google.script.run.withSuccessHandler(function(r){if(!r||!r.ok){box.textContent=(r&&r.message)||"তালিকা পাওয়া যায়নি।";return}if(!r.rows.length){box.textContent="কোনো পেমেন্ট রেকর্ড পাওয়া যায়নি।";return}box.innerHTML="<b>আপনার পেমেন্ট তালিকা</b>"+r.rows.map(function(x){return "<div>"+escHtml(x.Date||x.SubmittedAt||"")+" | "+escHtml(x.Month||"")+" | "+escHtml(x.Category||"")+" | "+escHtml(x.Amount||"")+" টাকা | "+escHtml(x.Status||"")+"</div>"}).join("")}).withFailureHandler(function(e){box.textContent="সার্ভার ত্রুটি: "+(e&&e.message||e)}).getPublicOnlinePaymentList(sid,contact)}
  function bindPublicPaymentEvents(){
    document.addEventListener("click",function(e){
      var target=e.target,button=target&&target.closest?target.closest("[data-action]"):null;
      if(!button)return;
      var action=button.getAttribute("data-action");
      if(action==="lookup")lookup();
      else if(action==="submit-payment")submitPayment();
      else if(action==="payment-list")showPublicPaymentList();
      else if(action==="share")sharePublicPaymentReceipt();
      else if(action==="print"||action==="print-pdf")printPublicPaymentReceipt();
    });
    document.addEventListener("change",function(e){
      var x=e.target;if(!x||!x.matches)return;
      if(x.matches('input[name="month"]'))updateMultiSummary("month","monthSummary");
      else if(x.matches('input[name="category"]'))updateMultiSummary("category","categorySummary");
    });
  }
  function initPublicPaymentPage(){
    bindPublicPaymentEvents();
    g("ref").value="";
    loadPaymentHeader();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initPublicPaymentPage,{once:true});
  else initPublicPaymentPage();
  </script></body></html>`;
}
function getOnlinePaymentManagerData(token){
  try{
    if(!isSuperAdmin_(token))return {ok:false,message:'শুধু Super Admin এই পেমেন্ট ম্যানেজমেন্ট দেখতে পারবেন।'};
    const master=masterSpreadsheet_(),reqSh=master.getSheetByName(ONLINE_PAYMENT_REQUEST_SHEET);
    const inbox=reqSh&&reqSh.getLastRow()>1?(function(){
      const vv=reqSh.getDataRange().getValues(),hh=vv[0].map(String);
      return vv.slice(1).map(function(r){return objectFrom_(hh,r);}).reverse();
    })():[];
    const pending=inbox.filter(function(r){return String(r.Status||'').toUpperCase()==='PENDING';});
    let history=[];
    function addHistory(ss,tenantLabel){
      const rows=listRowsFromSpreadsheet_(ss,SHEETS.PAYMENTS,10000);
      rows.forEach(function(row){row.TenantAccount=row.TenantAccount||tenantLabel;history.push(row);});
    }
    addHistory(master,'MASTER');
    [SHEETS.ADMINS,SHEETS.MADRASAS].forEach(function(registryName){
      const registry=master.getSheetByName(registryName);
      if(!registry||registry.getLastRow()<2)return;
      const vv=registry.getDataRange().getValues(),hh=vv[0].map(function(x){return String(x||'').trim();});
      const db=hh.indexOf('TenantSpreadsheetId'),st=hh.indexOf('TenantDatabaseStatus'),un=hh.indexOf('Username');
      for(let i=1;i<vv.length;i++){
        const id=db>=0?String(vv[i][db]||'').trim():'';
        if(!id||st<0||String(vv[i][st]||'').trim().toUpperCase()!=='ACTIVE')continue;
        const tenant=SpreadsheetApp.openById(id);
        addHistory(tenant,(registryName===SHEETS.MADRASAS?'madrasa:':'admin:')+String(un>=0?vv[i][un]||'':''));
      }
    });
    history.sort(function(a,b){return String(b.Date||b.CreatedAt||'').localeCompare(String(a.Date||a.CreatedAt||''));});
    history=history.slice(0,500);
    const smsSh=master.getSheetByName(SHEETS.SMS_QUEUE);
    const outbox=smsSh&&smsSh.getLastRow()>1?smsSh.getDataRange().getValues().slice(1).map(function(r){return objectFrom_(HEADERS[SHEETS.SMS_QUEUE],r);}).filter(function(r){return String(r.Message||'').includes('অনলাইন পেমেন্ট');}).reverse().slice(0,500):[];
    return {ok:true,inbox:inbox.slice(0,500),pending:pending.slice(0,500),history:history,outbox:outbox};
  }catch(e){return {ok:false,message:'পেমেন্ট ম্যানেজমেন্ট লোডে সার্ভার ত্রুটি: '+(e&&e.message?e.message:e)};}
}


/* ===== END ONLINE PAYMENT ===== */

function getPublicOnlinePaymentList(studentId,contact){
  try{
    const input=String(studentId||'').trim(),proof=String(contact||'').trim();
    if(!input||!proof)return {ok:false,message:'Student ID ও ভর্তি সময়ের মোবাইল/ইমেইল দিন।'};
    const resolved=resolveAdmissionIdentifier_(input),id=String(resolved.studentId||input).trim();
    const st=resolved.student||findBy_(SHEETS.STUDENTS,'StudentID',id);
    if(!st)return {ok:false,message:'শিক্ষার্থী পাওয়া যায়নি।'};
    const proofMobile=normalizeBdMobile_(proof),registeredMobile=normalizeBdMobile_(st.Mobile||st.WhatsApp||'');
    const proofEmail=proof.toLowerCase(),registeredEmail=String(st.Email||'').trim().toLowerCase();
    if(!(proofMobile&&registeredMobile&&proofMobile===registeredMobile)&&!(proofEmail&&registeredEmail&&proofEmail===registeredEmail))return {ok:false,message:'ভর্তি সময়ের নিবন্ধিত মোবাইল অথবা ইমেইল সঠিক নয়।'};
    const out=[],ss=SpreadsheetApp.getActiveSpreadsheet(),paySh=ss.getSheetByName(SHEETS.PAYMENTS);
    if(paySh&&paySh.getLastRow()>1){
      const vals=paySh.getDataRange().getValues(),heads=vals[0].map(function(x){return String(x||'').trim();});
      vals.slice(1).forEach(function(row){const o=objectFrom_(heads,row);if(String(o.StudentID||'').trim()===id)out.push({Date:o.Date||'',Month:o.Month||'',Category:o.Category||'',Amount:o.Amount||'',Status:'PAID'});});
    }
    const reqSh=ss.getSheetByName(ONLINE_PAYMENT_REQUEST_SHEET);
    if(reqSh&&reqSh.getLastRow()>1){
      const vals=reqSh.getDataRange().getValues(),heads=vals[0].map(function(x){return String(x||'').trim();});
      vals.slice(1).forEach(function(row){const o=objectFrom_(heads,row);if(String(o.StudentID||'').trim()===id)out.push({Date:o.SubmittedAt||o.CreatedAt||'',Month:o.Month||'',Category:o.Category||'',Amount:o.Amount||'',Status:String(o.Status||'PENDING').toUpperCase()});});
    }
    out.sort(function(a,b){return String(b.Date||'').localeCompare(String(a.Date||''));});
    return {ok:true,rows:out.slice(0,100)};
  }catch(e){return {ok:false,message:'পেমেন্ট তালিকা আনতে ত্রুটি: '+String(e&&e.message||e)};}
}

/* ===== FINANCE MONTH + RECEIPT SUPPORT — 2026-10-09 ===== */
function saveFinanceEntry(token,data){
  if(!isSuperAdmin_(token)) return {ok:false,message:'শুধু Super Admin আয়-ব্যয়ের হিসাব সংরক্ষণ করতে পারবেন।'};
  data=data||{};
  var type=String(data.Type||'INCOME').toUpperCase();
  var amount=Number(data.Amount||0);
  var category=String(data.Category||'').trim();
  var method=String(data.Method||'হ্যান্ড ক্যাশ').trim();
  var date=String(data.Date||now_()).trim();
  var month=String(data.Month||'').trim();
  var note=String(data.Note||'').trim();
  if(type!=='INCOME'&&type!=='EXPENSE') return {ok:false,message:'ধরন সঠিক নয়।'};
  if(!category||!isFinite(amount)||amount<=0) return {ok:false,message:'খাত ও সঠিক পরিমাণ দিন।'};
  var monthlyCategories=['বিদ্যুৎ বিল','পানির বিল','বাড়ী ভাড়া','বাড়ি ভাড়া','শিক্ষক/শিক্ষিকা বেতন','শিক্ষক/শিক্ষিকা/স্টাফ/কর্মচারী'];
  var needsMonth=monthlyCategories.some(function(c){return category.indexOf(c)!==-1;});
  if(needsMonth&&!month) return {ok:false,message:'এই খাতের জন্য মাস নির্বাচন করুন।'};
  if(month) note=(note?note+' | ':'')+'মাস: '+month;
  var ss=SpreadsheetApp.getActiveSpreadsheet();
  var sheetName=type==='INCOME'?SHEETS.INCOME:SHEETS.EXPENSES;
  var sh=ensureSheet_(ss,sheetName,HEADERS[sheetName]);
  var transactionId=(type==='INCOME'?'INC-':'EXP-')+Utilities.getUuid().slice(0,8).toUpperCase();
  var createdAt=now_();
  append_(sheetName,[nextSerial_(sh),transactionId,category,amount,method,date,note,createdAt]);
  var receiptId='RC-'+Utilities.getUuid().replace(/-/g,'').slice(0,10).toUpperCase();
  var receipt={
    ReceiptID:receiptId,TransactionID:transactionId,Type:type,
    Category:category,Month:month,Amount:amount,Method:method,Date:date,
    Note:String(data.Note||'').trim(),Name:String(data.Name||data.PersonName||'').trim(),
    Mobile:String(data.Mobile||'').trim(),Institution:APP.nameBn,
    Address:APP.address,Hotline:APP.hotline1,CreatedAt:createdAt
  };
  var receiptSheet=ensureSheet_(ss,SHEETS.RECEIPTS,HEADERS[SHEETS.RECEIPTS]);
  append_(SHEETS.RECEIPTS,[nextSerial_(receiptSheet),receiptId,transactionId,type,amount,date,JSON.stringify(receipt)]);
  log_(sessionUser_(token)||'','finance-'+type.toLowerCase(),sheetName,transactionId+' / '+amount+' / '+receiptId);
  return {ok:true,message:(type==='INCOME'?'আয়ের':'ব্যয়ের')+' হিসাব সংরক্ষণ হয়েছে এবং রসিদ তৈরি হয়েছে।',id:transactionId,transactionId:transactionId,receiptId:receiptId,receipt:receipt};
}


function getFinanceRecords(token){
  if(!isSuperAdmin_(token)) return {ok:false,message:'শুধু Super Admin আয়-ব্যয়ের তালিকা দেখতে পারবেন।'};
  var ss=SpreadsheetApp.getActiveSpreadsheet(),out=[];
  [SHEETS.INCOME,SHEETS.EXPENSES].forEach(function(n){
    var sh=ss.getSheetByName(n);
    if(!sh||sh.getLastRow()<=1) return;
    var values=sh.getDataRange().getValues();
    var headers=values[0].map(String);
    values.slice(1).forEach(function(row){
      var item=objectFrom_(headers,row);
      item.Type=n===SHEETS.INCOME?'আয়':'ব্যয়';
      out.push(item);
    });
  });
  out.sort(function(a,b){return String(b.CreatedAt||'').localeCompare(String(a.CreatedAt||''));});
  return {ok:true,rows:out.slice(0,1000)};
}

function searchFinanceReceipt(token,receiptId){
  if(!isSuperAdmin_(token)) return {ok:false,message:'শুধু Super Admin রসিদ খুঁজতে পারবেন।'};
  receiptId=String(receiptId||'').trim();
  if(!receiptId) return {ok:false,message:'রসিদ আইডি লিখুন।'};
  var ss=SpreadsheetApp.getActiveSpreadsheet();
  var sh=ensureSheet_(ss,SHEETS.RECEIPTS,HEADERS[SHEETS.RECEIPTS]);
  if(sh.getLastRow()<2) return {ok:false,message:'এই আইডির কোনো রসিদ পাওয়া যায়নি।'};
  var values=sh.getDataRange().getValues();
  var headers=values[0].map(String);
  var idCol=headers.indexOf('ReceiptID');
  var dataCol=headers.indexOf('Data');
  for(var i=values.length-1;i>=1;i--){
    if(String(values[i][idCol]||'').trim().toUpperCase()===receiptId.toUpperCase()){
      var receipt={};
      try{receipt=JSON.parse(String(values[i][dataCol]||'{}'));}catch(e){}
      if(!receipt.ReceiptID) receipt={ReceiptID:values[i][idCol],TransactionID:values[i][headers.indexOf('RefID')],Type:values[i][headers.indexOf('Type')],Amount:values[i][headers.indexOf('Amount')],Date:values[i][headers.indexOf('Date')]};
      return {ok:true,receipt:receipt,receiptId:receiptId,message:'রসিদ পাওয়া গেছে।'};
    }
  }
  return {ok:false,message:'এই আইডির কোনো রসিদ পাওয়া যায়নি।'};
}
/* ===== END FINANCE MONTH + RECEIPT SUPPORT ===== */


/* ===== ONLINE PAYMENT RECEIPT SEARCH — AUTHENTICATED / ONLINE ONLY ===== */
function searchOnlinePaymentReceipt(token,receiptId){
  try{
    auth_(token);
    receiptId=String(receiptId||'').trim();
    if(!receiptId)return {ok:false,message:'রসিদ আইডি লিখুন।'};
    var ss=SpreadsheetApp.getActiveSpreadsheet();
    var sh=ss.getSheetByName(SHEETS.RECEIPTS);
    if(!sh||sh.getLastRow()<2)return {ok:false,message:'এই আইডির কোনো অনলাইন পেমেন্ট রসিদ পাওয়া যায়নি।'};
    var values=sh.getDataRange().getValues(),headers=values[0].map(String);
    var idCol=headers.indexOf('ReceiptID'),typeCol=headers.indexOf('Type'),dataCol=headers.indexOf('Data');
    if(idCol<0||dataCol<0)return {ok:false,message:'রসিদ ডাটার কলাম পাওয়া যায়নি।'};
    for(var i=values.length-1;i>=1;i--){
      if(String(values[i][idCol]||'').trim().toUpperCase()!==receiptId.toUpperCase())continue;
      var rowType=typeCol>=0?String(values[i][typeCol]||'').trim().toUpperCase():'';
      if(rowType!=='ONLINE_PAYMENT')return {ok:false,message:'এই আইডিটি অনলাইন পেমেন্ট রসিদ নয়।'};
      var receipt={};
      try{receipt=JSON.parse(String(values[i][dataCol]||'{}'));}catch(e){}
      if(!receipt.ReceiptID)receipt={ReceiptID:values[i][idCol],Type:rowType,StudentID:values[i][headers.indexOf('RefID')]||'',Amount:values[i][headers.indexOf('Amount')]||'',Date:values[i][headers.indexOf('Date')]||''};
      return {ok:true,receipt:receipt,receiptId:receiptId,message:'অনলাইন পেমেন্ট রসিদ পাওয়া গেছে।'};
    }
    return {ok:false,message:'এই আইডির কোনো অনলাইন পেমেন্ট রসিদ পাওয়া যায়নি।'};
  }catch(e){return {ok:false,message:'রসিদ সার্চে ত্রুটি: '+(e&&e.message?e.message:e)};}
}
/* ===== END ONLINE PAYMENT RECEIPT SEARCH ===== */


/* ===== UNIVERSAL DOCUMENT HISTORY — 2026-10-09 ===== */
function ensureAutoDocumentsForPersonId_(token, personId) {
  const id=String(personId||'').trim();
  if(!id) return {ok:true,created:0};
  const specs=[
    ['STUDENTS','StudentID'],['TEACHERS','TeacherID'],['DONORS','DonorID'],
    ['EXECUTIVES','MemberID'],['ADVISERS','MemberID'],['FOUNDERS','MemberID']
  ];
  let created=0, matched=0;
  specs.forEach(function(spec){
    try {
      const rows=listRows_(spec[0],token,10000);
      const person=rows.find(function(r){return String(r[spec[1]]||'').trim()===id;});
      if(!person) return;
      matched++;
      const result=ensureAutoPersonDocuments_(spec[0],person,id);
      if(result&&result.ok) created+=Number(result.created||0);
    } catch(e) {}
  });
  return {ok:true,matched:matched,created:created};
}

function getAllDocumentBuilderHistory(token, personId) {
  auth_(token);
  const id=String(personId||'').trim(), out=[];
  /* If a legacy/alternate save path skipped draft creation, prepare missing drafts now. */
  if(id) ensureAutoDocumentsForPersonId_(token,id);
  const sources=[
    ['id_cards',SHEETS.ID_CARDS,'CardID'],['admit_cards',SHEETS.ADMIT_CARDS,'AdmitID'],
    ['certificates',SHEETS.CERTIFICATES,'CertificateID'],['receipts',SHEETS.RECEIPTS,'ReceiptID']
  ];
  const seen={};
  listRows_(SHEETS.RESULTS,token,5000).forEach(function(row) {
    if(id && String(row.StudentID||'').trim()!==id) return;
    const rid=String(row.ResultID||''); if(!rid) return;
    let payload={};try{payload=JSON.parse(row.Data||'{}')}catch(e){}
    const k=String(payload.docKey||'marks')==='result'?'result':'marks';
    const unique=k+'|'+rid; if(seen[unique]) return; seen[unique]=true;
    out.push(Object.assign({},row,{_docKey:k}));
  });
  sources.forEach(function(spec) {
    listRows_(spec[1],token,5000).forEach(function(row) {
      if(id && String(row.StudentID||row.RefID||'').trim()!==id) return;
      const rid=String(row[spec[2]]||''); if(!rid) return;
      const unique=spec[0]+'|'+rid; if(seen[unique]) return; seen[unique]=true;
      out.push(Object.assign({},row,{_docKey:spec[0]}));
    });
  });
  const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName('DOCUMENT_BUILDER_HISTORY');
  if(sh && sh.getLastRow()>1) {
    const vals=sh.getDataRange().getValues(), heads=vals[0].map(String);
    vals.slice(1).forEach(function(row) {
      const item=objectFrom_(heads,row);
      if(id && String(item.StudentID||'').trim()!==id) return;
      let payload={};try{payload=JSON.parse(item.Data||'{}')}catch(e){}
      const fields=payload.fields||{};
      out.push(Object.assign({},fields,item,{_docKey:String(item.DocKey||''),AutoGenerated:payload.autoGenerated?'YES':''}));
    });
  }
  out.sort(function(a,b){return String(b.IssueDate||b.Date||'').localeCompare(String(a.IssueDate||a.Date||''));});
  return {ok:true,rows:out,count:out.length};
}
/* ===== END UNIVERSAL DOCUMENT HISTORY ===== */


/* ===== EXAM DASHBOARD SERVER API — 2026-10-09 ===== */
function getExamDashboardData(token, exam, className) {
  auth_(token); requireFeature_(token,'examDashboard');
  const ex=String(exam||'').trim(), cl=String(className||'').trim();
  const allStudents=listRows_(SHEETS.STUDENTS,token,10000);
  // Join registrations to students by StudentID. Older EXAM_REG rows can
  // contain an empty or outdated Class field; use the student's current class.
  const regs=listRows_(SHEETS.EXAM_REG,token,10000).filter(function(x){
    const status=String(x.Status||'REGISTERED').trim().toUpperCase();
    return (!ex||String(x.Exam||'').trim()===ex) &&
      !/SUSPEND|INACTIVE|REJECT|CANCEL|DELETE/.test(status);
  });
  const studentById={};
  allStudents.forEach(function(x){const id=String(x.StudentID||'').trim();if(id)studentById[id]=x;});
  const registered={};
  regs.forEach(function(x){
    const id=String(x.StudentID||'').trim();if(!id)return;
    const student=studentById[id]||{};
    const regClass=String(x.Class||'').trim(), studentClass=String(student.Class||'').trim();
    if(!cl||regClass===cl||studentClass===cl||(!regClass&&!studentClass))registered[id]=x;
  });
  const students=allStudents.filter(function(x){
    const id=String(x.StudentID||'').trim();
    const approval=String(x.ApprovalStatus||'ACTIVE').trim().toUpperCase();
    const allowed=!/SUSPEND|INACTIVE|REJECT|BLOCK|DISABLE|CANCEL/.test(approval);
    const regClass=String((registered[id]||{}).Class||'').trim();
    return !!id && allowed && (!cl||String(x.Class||'').trim()===cl||regClass===cl) && !!registered[id];
  });
  const results=listRows_(SHEETS.RESULTS,token,10000).filter(function(x){
    return (!ex||String(x.Exam||'').trim()===ex) && (!cl||String(x.Class||'').trim()===cl);
  });
  const matchedRegs=students.map(function(x){return registered[String(x.StudentID||'').trim()];}).filter(Boolean);
  return {ok:true,exam:ex,className:cl,students:students.map(function(x){const reg=registered[String(x.StudentID||'').trim()];return {student:x,registered:true,registration:reg||null};}),registrations:matchedRegs,results:results,counts:{students:students.length,registered:matchedRegs.length,results:results.length,published:results.filter(function(x){return /^(YES|TRUE|PUBLISHED|প্রকাশিত)$/i.test(String(x.Published||''));}).length}};
}
function ensureExamAcademicYearColumn_(sh) {let headers=sh.getRange(1,1,1,Math.max(1,sh.getLastColumn())).getValues()[0].map(function(x){return String(x||'').trim();});if(headers.indexOf('AcademicYear')<0){sh.getRange(1,headers.length+1).setValue('AcademicYear');headers.push('AcademicYear');}return headers;}
function getExamDashboardOptions(token) {
  auth_(token); requireFeature_(token,'examDashboard');
  const regs=listRows_(SHEETS.EXAM_REG,token,10000),results=listRows_(SHEETS.RESULTS,token,10000),students=listRows_(SHEETS.STUDENTS,token,10000),admissions=listRows_(SHEETS.ADMISSIONS,token,10000);
  const unique=function(a){const seen={};return a.map(function(x){return String(x||'').trim();}).filter(function(x){if(!x||seen[x])return false;seen[x]=true;return true;}).sort(function(a,b){return a.localeCompare(b,'bn');});};
  const examChoices=['১ম সাময়িক','২য় সাময়িক','বার্ষিক','অর্ধ বার্ষিক','মাসিক','টিউটোরিয়াল','ক্লাশ টেস্ট'];
  const classChoices=['ইসলামিক কিন্ডার গার্টেন বিভাগ','আদর্শ নুরানী বিভাগ','হিফজুল কুরআন বিভাগ','প্লে শ্রেনী','শিশু শ্রেনী','আউয়াল জামাত','ছানী জামাত','ছালেছ জামাত','রাবে জামাত','পঞ্চম জামাত','মিজান জামাত','নাহবেমীর জামাত','কুদুরী জামাত','শরহে বেকায়া জামাত','হেদায়া জামাত','মিশকাত জামাত','দাওরায়ে হাদিস (মাস্টার্স-তাকমিল)'];
  const exams=unique(regs.map(function(x){return x.Exam;}).concat(results.map(function(x){return x.Exam;}),examChoices));
  const classes=unique(students.map(function(x){return x.Class;}).concat(regs.map(function(x){return x.Class;}),classChoices));
  let subjects=[];results.forEach(function(x){try{const a=typeof x.SubjectData==='string'?JSON.parse(x.SubjectData||'[]'):x.SubjectData;if(Array.isArray(a))a.forEach(function(y){subjects.push(y.subject||y.Subject||y.name);});}catch(e){}});
  subjects=unique(subjects.concat(['কুরআন মাজীদ','হাদিস শরীফ','ফিকহ','আকাইদ','আরবি','বাংলা','ইংরেজি','গণিত','তাজবিদ','নাহু','সরফ']));
  const years=Array.from({length:46},function(_,i){return String(2005+i);});
  return {ok:true,exams:exams,classes:classes,subjects:subjects,years:years};
}
function findExamDashboardStudent(token, query) {
  auth_(token); requireFeature_(token,'result');
  const q=String(query||'').trim();if(!q)return {ok:false,message:'সিস্টেম আইডি অথবা ভর্তি আইডি দিন।'};
  const students=listRows_(SHEETS.STUDENTS,token,10000);
  let student=students.find(function(s){return [s.StudentID,s.FormID,s.AdmissionID].some(function(v){return String(v||'').trim()===q;});});
  if(!student){const admissions=listRows_(SHEETS.ADMISSIONS,token,10000);const a=admissions.find(function(x){if([x.AdmissionID,x.StudentID].some(function(v){return String(v||'').trim()===q;}))return true;try{const d=typeof x.FormData==='string'?JSON.parse(x.FormData||'{}'):x.FormData||{};return [d.StudentID,d.FormID,d.AdmissionID,d.HandwrittenID].some(function(v){return String(v||'').trim()===q;});}catch(e){return false;}});if(a&&a.StudentID)student=students.find(function(s){return String(s.StudentID||'').trim()===String(a.StudentID).trim();});}
  if(!student)return {ok:false,message:'এই সিস্টেম আইডি/ভর্তি আইডিতে শিক্ষার্থী পাওয়া যায়নি।'};
  const admissionRows=listRows_(SHEETS.ADMISSIONS,token,10000);let admission=admissionRows.find(function(a){return String(a.StudentID||'').trim()===String(student.StudentID||'').trim()||String(a.AdmissionID||'').trim()===String(student.AdmissionID||'').trim();})||{};let fd={};try{fd=typeof admission.FormData==='string'?JSON.parse(admission.FormData||'{}'):(admission.FormData||{});}catch(e){};return {ok:true,student:{StudentID:String(student.StudentID||''),FormID:String(student.FormID||''),AdmissionID:String(student.AdmissionID||''),NameBN:String(student.NameBN||fd.NameBN||fd.Name||''),NameEN:String(student.NameEN||''),DOB:String(student.DOB||student.DateOfBirth||fd.DOB||fd.DateOfBirth||''),AdmissionDate:String(student.AdmissionDate||admission.AdmissionDate||admission.CreatedAt||''),Class:String(student.Class||fd.Class||''),AcademicYear:String(student.AcademicYear||''),Session:String(student.Session||''),Mobile:String(student.Mobile||fd.Mobile||''),Email:String(student.Email||fd.Email||''),FatherBN:String(student.FatherBN||fd.FatherBN||fd.FatherName||''),Address:String(student.Address||student.CurrentAddress||student.PermanentAddress||fd.Address||fd.CurrentAddress||fd.PermanentAddress||''),Roll:String(student.Roll||student.RollNo||''),ApprovalStatus:String(student.ApprovalStatus||'')}};
}
function ensureExamRegistrationSubjectColumn_() {
  const ss=SpreadsheetApp.getActiveSpreadsheet();
  const sh=ss.getSheetByName(SHEETS.EXAM_REG)||ensureSheet_(ss,SHEETS.EXAM_REG,HEADERS[SHEETS.EXAM_REG]);
  ensureTenantSheetColumn_(sh);
  const headers=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(function(v){return String(v||'').trim();});
  let col=headers.indexOf('SubjectData');
  if(col<0){col=headers.length;sh.getRange(1,col+1).setValue('SubjectData');}
  return {sheet:sh,headers:headers,column:col+1};
}
function saveExamDashboardCandidate(token, studentId, exam, className, selectedSubjects) {
  auth_(token); requireFeature_(token,'exam');
  const subjects=Array.isArray(selectedSubjects)?selectedSubjects.map(function(x){return String(x||'').trim();}).filter(function(x,i,a){return x&&a.indexOf(x)===i;}).slice(0,12):[];
  if(Array.isArray(selectedSubjects)&&!subjects.length)return {ok:false,message:'অন্তত একটি বিষয় নির্বাচন করুন।'};
  const subjectSheet=ensureExamRegistrationSubjectColumn_();
  const reg=registerExamCandidate(token,studentId,exam,className,'');
  if(!reg||!reg.ok)return reg;
  if(subjects.length){
    const sh=subjectSheet.sheet,headers=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(function(v){return String(v||'').trim();});
    const values=sh.getDataRange().getValues(),regIdCol=headers.indexOf('ExamRegID'),studentCol=headers.indexOf('StudentID'),examCol=headers.indexOf('Exam'),classCol=headers.indexOf('Class'),subjectCol=headers.indexOf('SubjectData');
    const wantedId=String(reg.examRegId||'').trim(),wantedStudent=String(reg.studentId||studentId||'').trim(),wantedExam=String(exam||'').trim();
    let target=-1;
    for(let i=1;i<values.length;i++){
      const sameReg=wantedId&&regIdCol>=0&&String(values[i][regIdCol]||'').trim()===wantedId;
      const sameCandidate=studentCol>=0&&examCol>=0&&String(values[i][studentCol]||'').trim()===wantedStudent&&String(values[i][examCol]||'').trim()===wantedExam&&(!className||classCol<0||String(values[i][classCol]||'').trim()===String(className).trim());
      if((sameReg||sameCandidate)&&tenantCanSeeRow_(SHEETS.EXAM_REG,headers,values[i],token)){target=i+1;break;}
    }
    if(target<2)return {ok:false,message:'নিবন্ধন হয়েছে, কিন্তু EXAM_REG-এ বিষয় সংরক্ষণের সারি পাওয়া যায়নি।'};
    sh.getRange(target,subjectCol+1).setValue(JSON.stringify(subjects));
  }
  let admit=null;
  try{admit=createAdmitCardFromCandidate(token,reg.studentId||studentId,exam);}
  catch(e){admit={ok:false,message:String(e&&e.message||e)};}
  return {ok:true,duplicate:!!reg.duplicate,examRegId:reg.examRegId||'',subjects:subjects,admit:admit,message:reg.message||'পরীক্ষার্থী যুক্ত হয়েছে।'};
}
function saveExamDashboardMarks(token, exam, className, subject, marks) {
  auth_(token); requireFeature_(token,'result');
  const ex=String(exam||'').trim(),cl=String(className||'').trim(),sub=String(subject||'').trim();
  if(!ex||!cl||!sub||!Array.isArray(marks)||!marks.length)return {ok:false,message:'পরীক্ষা, শ্রেণি, বিষয় ও অন্তত একজন শিক্ষার্থীর নম্বর আবশ্যক।'};
  const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.RESULTS);
  if(!sh)return {ok:false,message:'RESULTS শিট পাওয়া যায়নি।'};
  ensureTenantSheetColumn_(sh);
  const headers=ensureExamAcademicYearColumn_(sh),ix={};
  headers.forEach(function(h,i){ix[h]=i;});
  const required=['StudentID','Exam','Class','SubjectData','Total','GPA','Grade','Published','Date','AcademicYear'];
  const missing=required.filter(function(k){return ix[k]==null;});
  if(missing.length)return {ok:false,message:'RESULTS শিটে প্রয়োজনীয় কলাম নেই: '+missing.join(', ')};
  const identity=tenantIdentity_(token),studentRows=listRows_(SHEETS.STUDENTS,token,10000),studentById=Object.create(null),seen=Object.create(null);
  studentRows.forEach(function(s){const id=String(s.StudentID||'').trim();if(id)studentById[id]=s;});
  const cleanMarks=[];
  for(let i=0;i<marks.length;i++){
    const m=marks[i]||{},id=String(m.studentId||'').trim(),year=String(m.academicYear||'').trim();
    if(!id)return {ok:false,message:'নম্বর তালিকায় শিক্ষার্থী আইডি নেই।'};
    if(seen[id])return {ok:false,message:'একই শিক্ষার্থীকে একবারের বেশি পাঠানো হয়েছে: '+id};
    seen[id]=true;
    if(!studentById[id])return {ok:false,message:'এই অ্যাকাউন্টে শিক্ষার্থী পাওয়া যায়নি বা প্রবেশাধিকার নেই: '+id};
    if(!year)return {ok:false,message:'শিক্ষাবর্ষ আবশ্যক।'};
    const maxMark=Number(m.maxMark||100),mark=Number(m.mark);
    if(!Number.isFinite(maxMark)||maxMark<1||maxMark>1000)return {ok:false,message:'পূর্ণমান ১ থেকে ১০০০-এর মধ্যে হতে হবে।'};
    if(!Number.isFinite(mark)||mark<0||mark>maxMark)return {ok:false,message:'নম্বর ০ থেকে পূর্ণমান '+maxMark+'-এর মধ্যে হতে হবে।'};
    cleanMarks.push({source:m,id:id,year:year,maxMark:maxMark,mark:mark,student:studentById[id]});
  }
  const vals=sh.getDataRange().getValues();
  let saved=0;
  cleanMarks.forEach(function(item){
    const m=item.source,id=item.id,year=item.year,maxMark=item.maxMark,student=item.student;
    if(m.profile&&typeof m.profile==='object'){
      const ss=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.STUDENTS);
      if(ss){
        const shv=ss.getDataRange().getValues(),shh=shv[0].map(function(v){return String(v||'').trim();}),sid=shh.indexOf('StudentID');
        const sr=shv.findIndex(function(row,i){return i>0&&String(row[sid]||'').trim()===id&&tenantCanSeeRow_(SHEETS.STUDENTS,shh,row,token);});
        if(sr>0){
          const aliases={NameBN:['NameBN','Name_BN','Name'],DOB:['DOB','DateOfBirth','BirthDate'],AdmissionDate:['AdmissionDate','Admission_Date'],FatherBN:['FatherBN','FatherName','Father_Name'],Address:['Address','CurrentAddress','PermanentAddress'],Mobile:['Mobile','Phone'],Email:['Email'],Class:['Class']};
          Object.keys(aliases).forEach(function(k){
            const val=String(m.profile[k]||'').trim();if(!val)return;
            const col=aliases[k].map(function(n){return shh.indexOf(n);}).find(function(n){return n>=0;});
            if(col!=null)ss.getRange(sr+1,col+1).setValue(val);
          });
        }
      }
    }
    let rowIndex=-1,rowObj=null;
    for(let i=1;i<vals.length;i++){
      if(String(vals[i][ix.StudentID]||'').trim()===id&&String(vals[i][ix.Exam]||'').trim()===ex&&String(vals[i][ix.Class]||'').trim()===cl&&String(vals[i][ix.AcademicYear]||'').trim()===year&&tenantCanSeeRow_(SHEETS.RESULTS,headers,vals[i],token)){
        rowIndex=i+1;rowObj={};headers.forEach(function(k,j){rowObj[k]=vals[i][j];});break;
      }
    }
    let subjects=[];
    try{const raw=rowObj&&rowObj.SubjectData,parsed=typeof raw==='string'?JSON.parse(raw||'[]'):raw;subjects=Array.isArray(parsed)?parsed:[];}catch(e){subjects=[];}
    subjects=subjects.filter(function(x){return !(String(x.subject||x.Subject||x.name||'').trim()===sub&&String(x.academicYear||year)===year);});
    subjects.push({subject:sub,marks:item.mark,maxMark:maxMark,academicYear:year});
    const ys=subjects.filter(function(x){return String(x.academicYear||year)===year;});
    const total=ys.reduce(function(a,x){return a+Number(x.marks!=null?x.marks:(x.mark||0));},0);
    const average=ys.length?ys.reduce(function(a,x){return a+Number(x.marks!=null?x.marks:(x.mark||0))/Math.max(1,Number(x.maxMark||100))*100;},0)/ys.length:0;
    const grade=average>=80?'A+':average>=70?'A':average>=60?'A-':average>=50?'B':average>=40?'C':average>=33?'D':'F';
    const data={StudentID:id,Name:student.NameBN||m.name||'',Class:cl,Exam:ex,SubjectData:JSON.stringify(subjects),Total:total,GPA:Math.min(5,Math.round((average/20)*100)/100),Grade:grade,Published:'NO',Date:now_(),AcademicYear:year};
    if(rowIndex>0){['Name','SubjectData','Total','GPA','Grade','Published','Date','AcademicYear'].forEach(function(k){if(ix[k]!=null)sh.getRange(rowIndex,ix[k]+1).setValue(data[k]);});}
    else{
      const row=headers.map(function(k){return data[k]===undefined?'':data[k];});
      if(ix.TenantAccount!=null)row[ix.TenantAccount]=String(student.TenantAccount||(!identity.root?identity.key:''));
      if(ix.Serial!=null)row[ix.Serial]=nextSerial_(sh);
      if(ix.ResultID!=null)row[ix.ResultID]='RES-'+String(row[ix.Serial]||saved+1).padStart(5,'0');
      if(ix.CreatedAt!=null)row[ix.CreatedAt]=now_();
      sh.appendRow(row);
    }
    saved++;
  });
  SpreadsheetApp.flush();
  return {ok:true,saved:saved,message:saved+' জনের নম্বর সংরক্ষণ হয়েছে। শিক্ষাবর্ষ: '+cleanMarks[0].year+'। ফলাফল প্রকাশ না করা পর্যন্ত অনলাইনে দেখা যাবে না।'};
}
function publishExamDashboardResults(token, exam, className, academicYear) {
  auth_(token); requireFeature_(token,'result');
  const ex=String(exam||'').trim(),cl=String(className||'').trim(),year=String(academicYear||'').trim();
  if(!ex||!cl||!year)return {ok:false,message:'পরীক্ষা, শ্রেণি ও শিক্ষাবর্ষ আবশ্যক।'};
  const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.RESULTS),h=ensureExamAcademicYearColumn_(sh);['RollNo','MeritRank'].forEach(function(k){if(h.indexOf(k)<0){sh.getRange(1,h.length+1).setValue(k);h.push(k);}});const vals=sh.getDataRange().getValues(),ix={};h.forEach(function(k,i){ix[k]=i;});
  let rows=[];
  for(let i=1;i<vals.length;i++){
    if(String(vals[i][ix.Exam]||'').trim()===ex&&String(vals[i][ix.Class]||'').trim()===cl&&String(vals[i][ix.AcademicYear]||'').trim()===year)rows.push({row:i+1,id:String(vals[i][ix.StudentID]||''),total:Number(vals[i][ix.Total]||0)});
  }
  rows.sort(function(a,b){return b.total-a.total;});
  let rank=0,last=null;
  rows.forEach(function(x,i){if(last===null||x.total!==last)rank=i+1;last=x.total;sh.getRange(x.row,ix.Published+1).setValue('YES');sh.getRange(x.row,ix.MeritRank+1).setValue(rank);if(!String(vals[x.row-1][ix.RollNo]||'').trim())sh.getRange(x.row,ix.RollNo+1).setValue(year+String(i+1).padStart(7,'0'));});
  SpreadsheetApp.flush();
  return {ok:true,published:rows.length,message:rows.length+' জনের ফলাফল প্রকাশ করা হয়েছে।'};
}
function publishExamDashboardStudentResult(token, studentId, exam, className, academicYear) {
  auth_(token); requireFeature_(token,'result');
  const id=String(studentId||'').trim(),ex=String(exam||'').trim(),cl=String(className||'').trim(),year=String(academicYear||'').trim();
  if(!id||!ex||!cl||!year)return {ok:false,message:'শিক্ষার্থী, পরীক্ষা, শ্রেণি ও শিক্ষাবর্ষ আবশ্যক।'};
  const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.RESULTS);
  if(!sh)return {ok:false,message:'RESULTS শিট পাওয়া যায়নি।'};
  const headers=ensureExamAcademicYearColumn_(sh);
  ['RollNo','MeritRank'].forEach(function(k){if(headers.indexOf(k)<0){sh.getRange(1,headers.length+1).setValue(k);headers.push(k);}});
  const values=sh.getDataRange().getValues(),ix={};
  headers.forEach(function(h,i){ix[h]=i;});
  if(ix.StudentID==null||ix.Exam==null||ix.Class==null||ix.Published==null||ix.SubjectData==null||ix.AcademicYear==null)
    return {ok:false,message:'RESULTS শিটের প্রয়োজনীয় কলাম পাওয়া যায়নি।'};
  const matches=[];
  for(let i=1;i<values.length;i++){
    const row=values[i];
    if(String(row[ix.Exam]||'').trim()!==ex||String(row[ix.Class]||'').trim()!==cl||String(row[ix.AcademicYear]||'').trim()!==year)continue;
    matches.push({row:i+1,index:i,total:Number(row[ix.Total]||0),studentId:String(row[ix.StudentID]||'').trim()});
  }
  const target=matches.find(function(x){return x.studentId===id;});
  if(!target)return {ok:false,message:'নির্বাচিত পরীক্ষা, শ্রেণি ও শিক্ষাবর্ষে এই শিক্ষার্থীর সংরক্ষিত ফলাফল পাওয়া যায়নি।'};
  let subjects=[];
  try{const raw=values[target.index][ix.SubjectData],parsed=typeof raw==='string'?JSON.parse(raw||'[]'):raw;subjects=Array.isArray(parsed)?parsed:[];}catch(e){}
  if(!subjects.length)return {ok:false,message:'এই শিক্ষার্থীর কোনো বিষয়ভিত্তিক নম্বর সংরক্ষিত নেই।'};
  matches.sort(function(a,b){return b.total-a.total;});
  let rank=0,last=null;
  matches.forEach(function(x,i){
    if(last===null||x.total!==last)rank=i+1;
    last=x.total;
    if(!String(values[x.index][ix.RollNo]||'').trim())sh.getRange(x.row,ix.RollNo+1).setValue(year+String(i+1).padStart(7,'0'));
    sh.getRange(x.row,ix.MeritRank+1).setValue(rank);
  });
  sh.getRange(target.row,ix.Published+1).setValue('YES');
  SpreadsheetApp.flush();
  return {ok:true,published:1,studentId:id,rollNo:String(sh.getRange(target.row,ix.RollNo+1).getDisplayValue()||''),message:'শিক্ষার্থীর ফলাফল রোল নম্বরসহ অনলাইন প্ল্যাটফর্মে প্রকাশ করা হয়েছে।'};
}


/* ===== SUPER ADMIN PUBLIC RESULT SUSPENSION CONTROL ===== */
function publicResultRestrictionsRead_(){
  const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.CONFIG);
  if(!sh||sh.getLastRow()<2)return [];
  const v=sh.getDataRange().getValues(),h=v[0].map(String),ki=h.indexOf('Key'),vi=h.indexOf('Value');
  if(ki<0||vi<0)return [];
  for(let i=1;i<v.length;i++)if(String(v[i][ki]||'')==='PUBLIC_RESULT_RESTRICTIONS'){try{const a=JSON.parse(String(v[i][vi]||'[]'));return Array.isArray(a)?a:[];}catch(e){return [];}}
  return [];
}
function publicResultRestrictionsWrite_(items){
  const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.CONFIG);
  if(!sh)throw new Error('CONFIG শীট পাওয়া যায়নি।');
  const v=sh.getDataRange().getValues(),h=v[0].map(String),ki=h.indexOf('Key'),vi=h.indexOf('Value'),ui=h.indexOf('UpdatedAt');
  if(ki<0||vi<0)throw new Error('CONFIG শীটে Key/Value কলাম পাওয়া যায়নি।');
  let row=-1;for(let i=1;i<v.length;i++)if(String(v[i][ki]||'')==='PUBLIC_RESULT_RESTRICTIONS'){row=i+1;break;}
  const value=JSON.stringify(items);
  if(row>0){sh.getRange(row,vi+1).setValue(value);if(ui>=0)sh.getRange(row,ui+1).setValue(now_());}
  else{const a=new Array(h.length).fill('');a[ki]='PUBLIC_RESULT_RESTRICTIONS';a[vi]=value;if(ui>=0)a[ui]=now_();sh.appendRow(a);}
  SpreadsheetApp.flush();
}
function getPublicResultRestrictions(token){
  if(!isSuperAdmin_(token))return {ok:false,message:'শুধু Super Admin এই নিয়ন্ত্রণ দেখতে পারবেন।'};
  return {ok:true,items:publicResultRestrictionsRead_()};
}
function savePublicResultRestriction(token,data){
  if(!isSuperAdmin_(token))return {ok:false,message:'শুধু Super Admin ফলাফল বন্ধ বা চালু করতে পারবেন।'};
  data=data||{};
  const scope=String(data.scope||'').trim().toUpperCase(),studentId=String(data.studentId||'').trim(),madrasaId=String(data.madrasaId||'').trim(),branch=String(data.branch||'').trim(),status=String(data.status||'SUSPENDED').trim().toUpperCase(),reason=String(data.reason||'').trim(),message=String(data.message||'').trim();
  if(!['STUDENT','MADRASA','BRANCH'].includes(scope))return {ok:false,message:'নিয়ন্ত্রণের ধরন নির্বাচন করুন।'};
  if(!['SUSPENDED','ACTIVE'].includes(status))return {ok:false,message:'Status সঠিক নয়।'};
  if(scope==='STUDENT'&&!studentId)return {ok:false,message:'শিক্ষার্থী ID লিখুন।'};
  if(scope!=='STUDENT'&&!madrasaId)return {ok:false,message:'মাদ্রাসা ID লিখুন।'};
  if(scope==='BRANCH'&&!branch)return {ok:false,message:'শাখার নাম লিখুন।'};
  if(status==='SUSPENDED'&&!reason)return {ok:false,message:'স্থগিতের কারণ লিখুন।'};
  const key=scope==='STUDENT'?studentId:(scope==='MADRASA'?madrasaId:madrasaId+'::'+branch),items=publicResultRestrictionsRead_(),idx=items.findIndex(x=>String(x.scope||'')===scope&&String(x.key||'')===key);
  const rec={scope:scope,key:key,studentId:studentId,madrasaId:madrasaId,branch:branch,status:status,reason:reason,message:message,updatedBy:sessionUser_(token),updatedAt:now_()};
  if(idx>=0)items[idx]=rec;else items.push(rec);
  publicResultRestrictionsWrite_(items);log_(sessionUser_(token),'public-result-restriction-'+status,'CONFIG',JSON.stringify(rec).slice(0,900));
  return {ok:true,item:rec,message:status==='SUSPENDED'?'ফলাফল স্থগিত করা হয়েছে।':'ফলাফল পুনরায় চালু করা হয়েছে।'};
}
function publicResultRestrictionForStudent_(student){
  student=student||{};
  const sid=String(student.StudentID||'').trim(),mid=String(student.MadrasaID||'').trim(),source=String(student.SourceAccount||'').trim(),tenant=String(student.TenantAccount||'').trim(),branch=String(student.Branch||'').trim();
  const items=publicResultRestrictionsRead_().filter(x=>String(x.status||'').toUpperCase()==='SUSPENDED');
  return items.find(x=>{
    const scope=String(x.scope||'').toUpperCase();
    if(scope==='STUDENT')return String(x.studentId||x.key||'').trim()===sid;
    const target=String(x.madrasaId||'').trim(),belongs=!!target&&(mid===target||source===target||tenant===target);
    if(!belongs)return false;
    if(scope==='MADRASA')return true;
    return scope==='BRANCH'&&String(x.branch||'').trim()===branch;
  })||null;
}
function publicResultRestrictionNotice_(item){return String(item.message||'').trim()||('ফলাফল সাময়িকভাবে স্থগিত রয়েছে। কারণ: '+String(item.reason||'প্রশাসনিক সিদ্ধান্ত'));}

function getPublicExamResultStats2026(){
  const rows=listRows_(SHEETS.RESULTS,'',10000);
  const published=rows.filter(function(x){return /^(YES|TRUE|1|PUBLISHED|প্রকাশিত)$/i.test(String(x.Published||'').trim());});
  const examinees={};
  rows.forEach(function(x){const id=String(x.StudentID||'').trim();if(id)examinees[id]=true;});
  return {ok:true,totalExaminees:Object.keys(examinees).length,totalPublishedResults:published.length};
}

function getPublicExamResult(query, rollNo, academicYear, exam, className) {
  const q=String(query||'').trim();
  if(arguments.length>=4){
    const roll=String(rollNo||'').trim(),year=String(academicYear||'').trim(),ex=String(exam||'').trim(),cl=String(className||'').trim();
    if(!q||!roll||!year||!ex)return {ok:false,message:'Student ID, রোল নম্বর, শিক্ষাবর্ষ ও পরীক্ষা পূরণ করুন।'};
    const normalize=function(v){
      return String(v==null?'':v).trim().toLowerCase()
        .replace(/[০-৯]/g,function(d){return '০১২৩৪৫৬৭৮৯'.indexOf(d);})
        .replace(/\s/g,'').replace(/[-–—]/g,'');
    };
    const students=listRows_(SHEETS.STUDENTS,'',10000);
    const student=students.find(function(x){
      return [x.StudentID,x.FormID,x.AdmissionID,x.HandwrittenID].some(function(v){return normalize(v)===normalize(q);});
    });
    if(!student)return {ok:false,message:'এই ID-তে কোনো শিক্ষার্থী পাওয়া যায়নি।'};
    const studentId=String(student.StudentID||'').trim();
    const restriction=publicResultRestrictionForStudent_(student);
    if(restriction)return {ok:false,suspended:true,message:publicResultRestrictionNotice_(restriction)};
    const studentRolls=[student.RollNo,student.Roll,student.ClassRoll,student.RollNumber].map(normalize).filter(Boolean);
    const rows=listRows_(SHEETS.RESULTS,'',10000).filter(function(x){
      const resultRoll=normalize(x.RollNo);
      const rollMatches=resultRoll===normalize(roll)||studentRolls.indexOf(normalize(roll))>=0;
      return normalize(x.StudentID)===normalize(studentId) &&
        rollMatches &&
        normalize(x.AcademicYear)===normalize(year) &&
        normalize(x.Exam)===normalize(ex) &&
        (!cl||normalize(x.Class)===normalize(cl)) &&
        /^(YES|TRUE|1|PUBLISHED|প্রকাশিত)$/i.test(String(x.Published||'').trim());
    });
    if(!rows.length)return {ok:false,message:'এই Student ID ও রোল নম্বরের জন্য নির্বাচিত শিক্ষাবর্ষ/পরীক্ষায় প্রকাশিত ফলাফল পাওয়া যায়নি। Student ID, রোল, শিক্ষাবর্ষ ও পরীক্ষার তথ্য মিলিয়ে আবার চেষ্টা করুন।'};
    const x=rows[0];
    let subjects=[];
    try{const parsed=typeof x.SubjectData==='string'?JSON.parse(x.SubjectData||'[]'):x.SubjectData;subjects=Array.isArray(parsed)?parsed:Object.keys(parsed||{}).map(function(k){return {subject:k,marks:parsed[k]};});}catch(e){}
    const result={exam:x.Exam,className:x.Class,academicYear:x.AcademicYear,rollNo:x.RollNo||roll,meritRank:x.MeritRank||'',total:x.Total,gpa:x.GPA,grade:x.Grade,subjects:subjects};
    return {ok:true,student:{studentId:studentId,nameBN:student.NameBN||'',nameAR:student.NameAR||'',className:student.Class||x.Class||'',mobile:student.Mobile||''},result:result,results:[result]};
  }
  if(!q)return {ok:false,message:'Student ID / মোবাইল নম্বর দিন।'};
  const students=listRows_(SHEETS.STUDENTS,'',10000);
  const student=students.find(function(x){return [x.StudentID,x.FormID,x.AdmissionID,x.HandwrittenID,x.Mobile,x.MobileID].some(function(v){return String(v||'').trim()===q;});});
  if(!student)return {ok:false,message:'শিক্ষার্থী পাওয়া যায়নি।'};
  const restriction=publicResultRestrictionForStudent_(student);
  if(restriction)return {ok:false,suspended:true,message:publicResultRestrictionNotice_(restriction)};
  const rows=listRows_(SHEETS.RESULTS,'',10000).filter(function(x){
    return String(x.StudentID||'').trim()===String(student.StudentID||'').trim() && /^(YES|TRUE|1|PUBLISHED|প্রকাশিত)$/i.test(String(x.Published||'').trim());
  });
  if(!rows.length)return {ok:false,message:'এই শিক্ষার্থীর প্রকাশিত ফলাফল পাওয়া যায়নি।'};
  return {ok:true,student:{studentId:student.StudentID,nameBN:student.NameBN||'',nameAR:student.NameAR||'',className:student.Class||'',mobile:student.Mobile||''},results:rows.map(function(x){
    let subjects=[];try{const p=JSON.parse(String(x.SubjectData||'[]'));subjects=Array.isArray(p)?p:Object.keys(p||{}).map(function(k){return {subject:k,marks:p[k]};});}catch(e){}
    return {exam:x.Exam,total:x.Total,gpa:x.GPA,grade:x.Grade,subjects:subjects};
  })};
}

function ilhakRegistryRead_(){
  const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.CONFIG);
  if(!sh||sh.getLastRow()<2)return [];
  const v=sh.getDataRange().getValues(),h=v[0].map(String),ki=h.indexOf('Key'),vi=h.indexOf('Value');
  for(let i=1;i<v.length;i++)if(String(v[i][ki]||'')==='PUBLIC_RESULT_ILHAK_REGISTRY'){
    try{const a=JSON.parse(String(v[i][vi]||'[]'));return Array.isArray(a)?a:[];}catch(e){return [];}
  }
  return [];
}
function ilhakRegistryWrite_(items){
  const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEETS.CONFIG);
  if(!sh)throw new Error('CONFIG শীট পাওয়া যায়নি।');
  const v=sh.getDataRange().getValues(),h=v[0].map(String),ki=h.indexOf('Key'),vi=h.indexOf('Value'),ui=h.indexOf('UpdatedAt');
  let row=-1;for(let i=1;i<v.length;i++)if(String(v[i][ki]||'')==='PUBLIC_RESULT_ILHAK_REGISTRY'){row=i+1;break;}
  const value=JSON.stringify(items);
  if(row>0){sh.getRange(row,vi+1).setValue(value);if(ui>=0)sh.getRange(row,ui+1).setValue(now_());}
  else{const a=new Array(h.length).fill('');a[ki]='PUBLIC_RESULT_ILHAK_REGISTRY';a[vi]=value;if(ui>=0)a[ui]=now_();sh.appendRow(a);}
}
function getPublicResultIlhakRegistry(token){
  if(!isSuperAdmin_(token))return {ok:false,message:'শুধু Super Admin ইলহাক/নিবন্ধন অনুমোদন পরিচালনা করতে পারবেন।'};
  return {ok:true,items:ilhakRegistryRead_()};
}
function savePublicResultIlhak(token,data){
  if(!isSuperAdmin_(token))return {ok:false,message:'শুধু Super Admin ইলহাক/নিবন্ধন নম্বর অনুমোদন করতে পারবেন।'};
  data=data||{};
  const code=String(data.code||'').trim().toUpperCase();
  const name=String(data.name||'').trim();
  const madrasaId=String(data.madrasaId||'').trim();
  const username=String(data.username||'').trim();
  const branches=Array.isArray(data.branches)?data.branches.map(x=>String(x||'').trim()).filter(Boolean):String(data.branches||'').split(/[;,،]/).map(x=>x.trim()).filter(Boolean);
  const status=String(data.status||'APPROVED').toUpperCase();
  if(!code||!name||!madrasaId||!username||!branches.length)return {ok:false,message:'ইলহাক নম্বর, মাদ্রাসার নাম, Madrasa ID, Username ও অন্তত একটি শাখার নাম আবশ্যক।'};
  if(!['APPROVED','SUSPENDED','REVOKED'].includes(status))return {ok:false,message:'অনুমোদনের Status সঠিক নয়।'};
  const madrasa=findBy_(SHEETS.MADRASAS,'MadrasaID',madrasaId);
  if(!madrasa||String(madrasa.Username||'').trim()!==username)return {ok:false,message:'Madrasa ID ও Username-এর মিল পাওয়া যায়নি।'};
  const items=ilhakRegistryRead_(),idx=items.findIndex(x=>String(x.code||'').toUpperCase()===code);
  const record={code:code,name:name,madrasaId:madrasaId,username:username,branches:branches,status:status,approvedBy:sessionUser_(token),updatedAt:now_()};
  if(idx>=0)items[idx]=record;else items.push(record);
  ilhakRegistryWrite_(items);log_(sessionUser_(token),'public-result-ilhak-save','CONFIG',code+' | '+status+' | '+madrasaId);
  return {ok:true,message:'ইলহাক/নিবন্ধন তথ্য সংরক্ষণ হয়েছে।',item:record};
}
function getPublicInstitutionResults(ilhak,academicYear,exam,className,branchName){
  const code=String(ilhak||'').trim().toUpperCase(),year=String(academicYear||'').trim(),ex=String(exam||'').trim(),cl=String(className||'').trim(),br=String(branchName||'').trim();
  if(!code||!year||!ex||!cl)return {ok:false,message:'ইলহাক নম্বর, শিক্ষাবর্ষ, পরীক্ষা ও শ্রেণি/জামাত নির্বাচন আবশ্যক।'};
  const reg=ilhakRegistryRead_().find(x=>String(x.code||'').toUpperCase()===code&&String(x.status||'').toUpperCase()==='APPROVED');
  if(!reg)return {ok:false,message:'এই ইলহাক/নিবন্ধন নম্বর মহাপরিচালক/প্রিন্সিপাল কর্তৃক অনুমোদিত নয় অথবা স্থগিত।'};
  if(br&&(!Array.isArray(reg.branches)||reg.branches.indexOf(br)<0))return {ok:false,message:'নির্বাচিত শাখাটি এই অনুমোদিত নিবন্ধনের অন্তর্ভুক্ত নয়।'};
  const students=listRows_(SHEETS.STUDENTS,'',20000).filter(function(st){
    const source=String(st.SourceAccount||'').trim();
    const linked=source===String(reg.username||'')||source===String(reg.madrasaId||'')||String(st.MadrasaID||'').trim()===String(reg.madrasaId||'');
    const studentBranch=String(st.Branch||'').trim();
    const allowedBranches=Array.isArray(reg.branches)?reg.branches:[];
    return linked&&String(st.Class||'').trim()===cl&&allowedBranches.indexOf(studentBranch)>=0&&(!br||studentBranch===br);
  });
  if(!students.length)return {ok:false,message:'এই অনুমোদিত মাদ্রাসা/শাখা ও শ্রেণির কোনো শিক্ষার্থী রেকর্ড পাওয়া যায়নি।'};
  const activeStudents=students.filter(function(st){return !publicResultRestrictionForStudent_(st);});
  if(!activeStudents.length){const suspended=students.map(function(st){return publicResultRestrictionForStudent_(st);}).find(function(x){return !!x;});return {ok:false,suspended:true,message:publicResultRestrictionNotice_(suspended)};}
  const ids={};activeStudents.forEach(x=>ids[String(x.StudentID||'').trim()]=x);
  const rows=listRows_(SHEETS.RESULTS,'',30000).filter(function(r){
    return ids[String(r.StudentID||'').trim()]&&String(r.AcademicYear||'').trim()===year&&String(r.Exam||'').trim()===ex&&String(r.Class||'').trim()===cl&&/^(YES|TRUE|1|PUBLISHED|প্রকাশিত)$/i.test(String(r.Published||'').trim());
  }).map(function(r){
    const st=ids[String(r.StudentID||'').trim()];
    return {studentId:String(r.StudentID||''),name:String(st.NameBN||r.Name||''),className:String(r.Class||st.Class||''),branch:String(st.Branch||''),rollNo:String(r.RollNo||''),total:Number(r.Total||0),grade:String(r.Grade||''),gpa:String(r.GPA||''),meritRank:String(r.MeritRank||'')};
  }).sort(function(a,b){return (Number(a.meritRank)||999999)-(Number(b.meritRank)||999999)||b.total-a.total;});
  if(!rows.length)return {ok:false,message:'নির্বাচিত শিক্ষাবর্ষ ও পরীক্ষার কোনো প্রকাশিত ফলাফল পাওয়া যায়নি।'};
  return {ok:true,institution:reg.name,ilhak:reg.code,academicYear:year,exam:ex,className:cl,branch:br,results:rows};
}


/* ===== Super Admin managed success / merit slides for public online result page ===== */
function resultSlidesSheet2026_(){
  return ensureSheet_(SpreadsheetApp.getActiveSpreadsheet(),'RESULT_SLIDES_2026',
    ['SlideID','Type','Name','Subtitle','MeritRank','Award','AcademicYear','Exam','Class','Details','PhotoRef','Status','CreatedAt','UpdatedAt']);
}
function getPublishedResultSlides2026_(){
  const sh=resultSlidesSheet2026_(),values=sh.getDataRange().getValues(),out=[];
  for(let i=1;i<values.length;i++){
    const r=values[i],status=String(r[11]||'').toUpperCase();
    if(status!=='PUBLISHED'||!String(r[2]||'').trim())continue;
    out.push({id:String(r[0]||''),type:String(r[1]||'OTHER'),name:String(r[2]||''),subtitle:String(r[3]||''),rank:String(r[4]||''),award:String(r[5]||''),academicYear:String(r[6]||''),exam:String(r[7]||''),className:String(r[8]||''),details:String(r[9]||''),photoUrl:accountImageUrl_(r[10]),status:status});
  }
  return out.reverse();
}
function savePublicResultSlide2026(token,payload){
  auth_(token); requireFeature_(token,'slides');if(!isSuperAdmin_(token))return {ok:false,message:'শুধু Super Admin অনলাইন ফলাফল স্লাইডে প্রকাশ করতে পারবেন।'};
  payload=payload||{};const name=String(payload.name||'').trim();
  if(!name)return {ok:false,message:'শিক্ষার্থী / মাদ্রাসার নাম আবশ্যক।'};
  const type=['STUDENT','MADRASA','OTHER'].indexOf(String(payload.type||'').toUpperCase())>=0?String(payload.type).toUpperCase():'OTHER';
  const sh=resultSlidesSheet2026_(),id='RSL-'+Utilities.getUuid().replace(/-/g,'').slice(0,12).toUpperCase(),now=now_();
  const photoRef=payload.photoData?storeAccountImage_(payload.photoData,'result-slide','achievement'):String(payload.photoRef||'');
  sh.appendRow([id,type,name,String(payload.subtitle||''),String(payload.rank||''),String(payload.award||''),String(payload.academicYear||''),String(payload.exam||''),String(payload.className||''),String(payload.details||''),photoRef,'PUBLISHED',now,now]);
  log_(sessionUser_(token),'publish','RESULT_SLIDES_2026',id,'অনলাইন ফলাফল সাফল্য/মেধা স্লাইডে প্রকাশ');
  return {ok:true,id:id,message:'তথ্য সংরক্ষিত হয়েছে এবং অনলাইন ফলাফল স্লাইডে প্রকাশ করা হয়েছে।'};
}
function getPublicResultSlides2026(token){
  auth_(token); requireFeature_(token,'slides');if(!isSuperAdmin_(token))return {ok:false,message:'শুধু Super Admin প্রকাশিত স্লাইডের তালিকা দেখতে পারবেন।'};
  const sh=resultSlidesSheet2026_(),values=sh.getDataRange().getValues(),items=[];
  for(let i=1;i<values.length;i++){const r=values[i];if(!String(r[0]||''))continue;const type=String(r[1]||'OTHER').toUpperCase();items.push({id:String(r[0]),type:type,typeLabel:type==='STUDENT'?'শিক্ষার্থী':(type==='MADRASA'?'মাদ্রাসা':'অন্যান্য'),name:String(r[2]||''),rank:String(r[4]||''),award:String(r[5]||''),status:String(r[11]||'')});}
  return {ok:true,items:items.reverse()};
}
function archivePublicResultSlide2026(token,id){
  auth_(token); requireFeature_(token,'slides');if(!isSuperAdmin_(token))return {ok:false,message:'শুধু Super Admin স্লাইড সরাতে পারবেন।'};
  const key=String(id||'').trim(),sh=resultSlidesSheet2026_(),values=sh.getDataRange().getValues();
  for(let i=1;i<values.length;i++)if(String(values[i][0]||'')===key){sh.getRange(i+1,12).setValue('ARCHIVED');sh.getRange(i+1,14).setValue(now_());log_(sessionUser_(token),'archive','RESULT_SLIDES_2026',key,'অনলাইন ফলাফল স্লাইড থেকে সরানো হয়েছে');return {ok:true,message:'স্লাইড থেকে তথ্য সরানো হয়েছে।'};}
  return {ok:false,message:'স্লাইড রেকর্ড পাওয়া যায়নি।'};
}

function buildPublicExamResultPageHtml_() {
  // NEWS ticker and success slider content are currently code-managed; future Super Admin Dashboard can replace this source with managed records.
  const esc=function(v){return String(v==null?'':v).replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c];});};
  const exams=['১ম সাময়িক','২য় সাময়িক','বার্ষিক','অর্ধ বার্ষিক','মাসিক','টিউটোরিয়াল','ক্লাশ টেস্ট'];
  const classes=['ইসলামিক কিন্ডার গার্টেন বিভাগ','আদর্শ নুরানী বিভাগ','হিফজুল কুরআন বিভাগ','প্লে শ্রেনী','শিশু শ্রেনী','আউয়াল জামাত','ছানী জামাত','ছালেছ জামাত','রাবে জামাত','পঞ্চম জামাত','মিজান জামাত','নাহবেমীর জামাত','কুদুরী জামাত','শরহে বেকায়া জামাত','হেদায়া জামাত','মিশকাত জামাত','দাওরায়ে হাদিস (মাস্টার্স-তাকমিল)'];
  const years=Array.from({length:46},function(_,i){return String(2005+i);});
  const options=function(items,label){return '<option value="">'+esc(label)+'</option>'+items.map(function(x){return '<option value="'+esc(x)+'">'+esc(x)+'</option>';}).join('');};
  const publishedSlides=getPublishedResultSlides2026_();
  const resultMainUrl=String(ScriptApp.getService().getUrl()||'');
  const resultPageUrl=resultMainUrl?resultMainUrl+'?result=1':'';
  const resultMainQr='https://quickchart.io/qr?size=180&margin=2&text='+encodeURIComponent(resultMainUrl||APP.nameEn);
  const resultVisitQr='https://quickchart.io/qr?size=180&margin=2&text='+encodeURIComponent(resultPageUrl||resultMainUrl||APP.nameEn);
  const managedSlidesHtml=publishedSlides.map(function(x){const photo=x.photoUrl?'<img src="'+esc(x.photoUrl).replace(/\"/g,'&quot;')+'" alt="'+esc(x.name)+'" style="width:116px;height:116px;object-fit:cover;border-radius:50%;border:4px double #c79b36;background:#fff;padding:3px">':'';const meta=[x.subtitle,x.academicYear?'শিক্ষাবর্ষ: '+x.academicYear:'',x.exam?'পরীক্ষা: '+x.exam:'',x.className?'শ্রেণি/জামাত: '+x.className:'',x.rank?'মেধা স্থান / অর্জন: '+x.rank:'',x.award?'পুরস্কার: '+x.award:''].filter(Boolean).join(' • ');return '<article class="success-slide"><div class="success-panel">'+photo+'<h3>'+esc(x.name)+'</h3><p>'+esc(meta)+'</p><p>'+esc(x.details||'')+'</p></div></article>';}).join('');
  const successDotsHtml=Array.from({length:3+publishedSlides.length},function(_,i){return '<button type="button"'+(i===0?' class="active"':'')+' aria-label="স্লাইড '+(i+1)+'"></button>';}).join('');
  return [
    '<!doctype html><html lang="bn"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#075b46"><title>অনলাইন ফলাফল | '+esc(APP.nameBn)+'</title>',
    '<style>.result-print-header,.result-print-footer{display:none}.result-print-header{align-items:center;display:none;grid-template-columns:20mm minmax(0,1fr) 18mm;gap:3mm;padding:2mm 0 3mm;border-bottom:2px solid #b68b36;margin-bottom:3mm;text-align:center}.result-print-logo{width:19mm;height:19mm;object-fit:contain}.result-print-identity{font-size:7.2pt;line-height:1.25;font-weight:700;overflow-wrap:anywhere}.result-print-bn{font-size:11pt;font-weight:1000;color:#075b46}.result-print-ar{font-family:serif;font-size:9pt}.result-print-en{font-size:8pt;font-weight:900}.result-print-mainqr{display:flex;flex-direction:column;align-items:center;font-size:6.5pt;font-weight:800}.result-print-mainqr img{width:17mm;height:17mm;object-fit:contain}.result-print-footer{align-items:center;justify-content:center;gap:4mm;border-top:1px solid #b68b36;margin-top:3mm;padding-top:2mm;text-align:center}.result-print-footer img{width:17mm;height:17mm;object-fit:contain}.result-print-footer-text{display:flex;flex-direction:column;font-size:8pt}.result-print-footer-text small{font-size:6.5pt;color:#555}.stats{grid-template-columns:repeat(3,minmax(0,1fr))}.stat{min-width:0}.stat strong{white-space:nowrap;overflow-wrap:normal}</style><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;font-family:"Noto Sans Bengali","Noto Sans",Arial,sans-serif;color:#182b25;background:radial-gradient(circle at 12% 8%,#d9f2e6 0,transparent 28%),radial-gradient(circle at 90% 20%,#f9e8b6 0,transparent 26%),linear-gradient(135deg,#f5fbf7,#fff8e8);padding:18px}.page{max-width:980px;margin:0 auto}.brand{position:relative;overflow:hidden;display:grid;grid-template-columns:105px 1fr;gap:16px;align-items:center;padding:18px;border:4px double #b68b36;border-radius:22px;background:linear-gradient(120deg,#064b3d,#0b7053 58%,#174f42);color:#fff;box-shadow:0 12px 32px #143d2b30}.brand:before{content:"۞";position:absolute;right:15px;top:-38px;font-size:170px;color:#ffffff12}.logo{width:96px;height:96px;object-fit:contain;border-radius:50%;background:#fff;padding:5px;border:3px solid #e5c56f;z-index:1}.brandText{text-align:center;z-index:1}.bism{font-family:serif;color:#f7d77f;font-size:18px;margin-bottom:5px}.bn{font-size:clamp(21px,3.2vw,32px);font-weight:1000;color:#ffe39a}.ar{font-family:serif;font-size:clamp(18px,2.5vw,25px);color:#fff;margin:3px 0}.en{font-size:14px;font-weight:800}.address,.hotline{font-size:13px;margin-top:4px}.hero{text-align:center;padding:18px 8px 10px}.hero h1{margin:0;color:#075b46;font-size:clamp(24px,4vw,36px);font-weight:1000}.hero .calligraphy{font-family:serif;color:#9a741e;font-size:25px;margin-top:4px}.hero p{margin:6px 0;color:#53645d}.form-card,.result-card{background:#fff;border:2px solid #d8bd76;border-radius:20px;padding:20px;box-shadow:0 10px 28px #203e2b12;margin:14px 0}.form-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px}.personal-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.personal-action{display:grid;grid-template-columns:minmax(0,1fr) minmax(220px,1.25fr) minmax(0,1fr);align-items:stretch;gap:12px;margin:0 0 13px}.personal-action button{width:100%;min-width:0;min-height:72px;padding:14px 12px;border-radius:999px!important;font-size:clamp(16px,2vw,23px);font-weight:1000;box-shadow:0 8px 20px #075b4640,0 0 0 4px #e8d18e;border:3px solid #fff4d1;transition:transform .18s ease,box-shadow .18s ease}.personal-action button:hover{transform:translateY(-2px);box-shadow:0 12px 25px #075b4650,0 0 0 5px #e8d18e}.personal-action button:active{transform:scale(.98)}.personal-action-button{width:100%;min-width:0;min-height:72px;padding:14px 12px;border-radius:999px!important;font-size:clamp(16px,2vw,23px);font-weight:1000;box-shadow:0 8px 20px #075b4640,0 0 0 4px #e8d18e;border:3px solid #fff4d1;transition:transform .18s ease,box-shadow .18s ease}.personal-action-button:hover{transform:translateY(-2px);box-shadow:0 12px 25px #075b4650,0 0 0 5px #e8d18e}.personal-action-button:active{transform:scale(.98)}.actions .personal-action-button{display:block;flex:0 1 86%;width:86%;max-width:560px;min-height:86px;margin:5px auto 8px;padding:18px 10px;border-width:5px!important;border-style:double!important;border-radius:999px!important;font-size:clamp(17px,2.1vw,24px);font-weight:1000;letter-spacing:.2px}.actions #jbPubResSearch2026{color:#ffe9a6!important;background:linear-gradient(110deg,#650d16 0%,#d62828 27%,#111 52%,#252525 68%,#a87918 100%)!important;border-color:#f2cf69!important;outline:2px solid #74151c;outline-offset:2px;box-shadow:inset 0 0 0 2px #f8e4a0,0 8px 18px #24100d55,0 0 0 3px #b68b36!important;text-shadow:1px 2px 2px #000}.actions #jbPubMadrasaSearch2026{color:#174b32!important;background:linear-gradient(105deg,#087443 0%,#36a85b 30%,#fff8d8 52%,#f2d34f 76%,#fff 100%)!important;border-color:#f4d65c!important;outline:2px solid #167344;outline-offset:2px;box-shadow:inset 0 0 0 2px #fff,0 8px 18px #145b3540,0 0 0 3px #d4bd43!important;text-shadow:0 1px 1px #fff}.actions .personal-action-button:hover{filter:brightness(1.07);transform:translateY(-2px)}.actions .personal-action-button:active{transform:scale(.98)}.result-stat-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:0 0 13px}.result-count{display:flex;flex-direction:column;justify-content:center;align-items:center;min-width:0;min-height:72px;padding:10px 8px!important;text-align:center;border:2px solid #c79b36!important;background:linear-gradient(145deg,#fff9e8,#eaf5ef)!important}.result-count b{font-size:clamp(11px,1.3vw,15px);line-height:1.35}.result-count strong{font-size:clamp(20px,2.5vw,29px);color:#075b46;line-height:1.2}.result-stat-actions .result-count{border-radius:16px!important}.result-stat-actions .result-count{border:3px solid #d62828!important;outline:1px solid #ff6b6b;outline-offset:-6px;background:#000!important;color:#fff!important}.result-stat-actions .result-count b{color:#fff!important}.result-stat-actions .result-count strong{color:#fff!important}body.dark .result-stat-actions .result-count,body.dark-mode .result-stat-actions .result-count,body.theme-dark .result-stat-actions .result-count,body.dark-theme .result-stat-actions .result-count,body[data-theme="dark"] .result-stat-actions .result-count,body[data-mode="dark"] .result-stat-actions .result-count,html.dark .result-stat-actions .result-count,html.dark-mode .result-stat-actions .result-count,html.theme-dark .result-stat-actions .result-count,html[data-theme="dark"] .result-stat-actions .result-count,html[data-mode="dark"] .result-stat-actions .result-count,:root[data-bs-theme="dark"] .result-stat-actions .result-count{color:#fff!important;background:#111!important;border-color:#e53935!important}.result-stat-actions .result-count b{color:#ffdada!important}.result-stat-actions .result-count strong{color:#fff!important}@media(prefers-color-scheme:dark){.result-stat-actions .result-count{color:#fff!important;background:#171717!important;border-color:#e53935!important}.result-stat-actions .result-count b{color:#ffdada!important}.result-stat-actions .result-count strong{color:#fff!important}}@media(max-width:650px){.personal-action{grid-template-columns:minmax(0,1fr) minmax(0,1.25fr) minmax(0,1fr);gap:5px}.personal-action button{min-height:66px;padding:8px 4px;font-size:clamp(11px,3vw,15px)}.actions .personal-action-button{width:86%;min-height:78px;padding:15px 8px;font-size:clamp(14px,3.7vw,19px);border-width:5px!important}.result-stat-actions{gap:5px}.result-count{min-height:66px;padding:6px 3px!important}.result-count b{font-size:10px}.result-count strong{font-size:18px}}.form-grid label{display:flex;flex-direction:column;gap:6px;font-weight:900;color:#25483b}.form-grid input,.form-grid select{width:100%;min-height:48px;border:2px solid #b8d1c5;border-radius:11px;padding:10px 12px;background:#fbfffc;color:#182b25;font:inherit;outline:none}.form-grid input:focus,.form-grid select:focus{border-color:#0b7658;box-shadow:0 0 0 3px #0b765820}.actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}.actions button{flex:1;min-width:150px;min-height:48px;border:0;border-radius:12px;padding:10px 14px;font:inherit;font-weight:900;cursor:pointer}.primary{background:linear-gradient(135deg,#075b46,#0e8b63);color:#fff}.secondary{background:linear-gradient(135deg,#e8c96e,#f8e8ae);color:#3d2b08}.status{margin-top:14px;padding:12px;border-radius:12px;background:#f2f7f3;color:#305143;text-align:center;font-weight:800}.result-card{display:none;position:relative;isolation:isolate;overflow:hidden;border:4px double #ad8a38}.result-card.show{display:block}.result-watermark{position:absolute;z-index:0;left:50%;top:50%;width:min(78%,360px);height:min(78%,360px);max-width:none;max-height:none;object-fit:contain;object-position:center center;transform:translate(-50%,-50%);opacity:.10;pointer-events:none}.result-card>*:not(.result-watermark){position:relative;z-index:1}.result-head{text-align:center;border-bottom:2px solid #d8bd76;padding-bottom:12px}.result-head h2{margin:0;color:#075b46}.result-head p{margin:5px 0;color:#53645d}.student-info{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:14px 0}.student-info div,.stat{padding:10px;border:1px solid #d9c78e;border-radius:10px;background:#fffaf0}.student-info b,.stat b{display:block;color:#705117;font-size:12px}.student-info span,.stat strong{display:block;font-size:16px;font-weight:900;overflow-wrap:anywhere}.marks{width:100%;border-collapse:collapse;margin-top:12px}.marks th,.marks td{border:1px solid #aebdb4;padding:9px;text-align:center}.marks th{background:#e8f3ec;color:#174c39}.marks tfoot{font-weight:1000;background:#fff3d2}.stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin-top:12px}.stat{text-align:center}.stat strong{font-size:22px;color:#075b46}.foot{text-align:center;color:#65766d;font-size:12px;padding:14px}@media(max-width:850px){.form-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:650px){body{padding:9px}.brand{grid-template-columns:66px 1fr;padding:11px;gap:8px;border-width:3px}.logo{width:62px;height:62px}.bism{font-size:14px}.en,.address,.hotline{font-size:11px}.form-grid{grid-template-columns:1fr}.form-card,.result-card{padding:13px}.student-info{grid-template-columns:repeat(2,minmax(0,1fr))}.stats{grid-template-columns:1fr 1fr}.marks th,.marks td{padding:6px;font-size:13px}}@media print{@page{size:A5 portrait;margin:0!important}html,body{position:relative!important;width:148mm!important;height:210mm!important;min-width:148mm!important;min-height:210mm!important;max-width:148mm!important;max-height:210mm!important;margin:0!important;padding:0!important;overflow:hidden!important;background:#fff!important;-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}.page{position:relative!important;width:148mm!important;height:210mm!important;max-width:148mm!important;min-height:210mm!important;max-height:210mm!important;margin:0!important;padding:0!important;overflow:hidden!important}.brand,.hero,.form-card,.foot,.result-actions,.status,.result-news,.result-success,.islamic-frame{display:none!important}.result-card{display:block!important;position:absolute!important;left:4mm!important;top:4mm!important;box-sizing:border-box!important;width:155.56mm!important;height:224.45mm!important;min-height:224.45mm!important;max-height:224.45mm!important;margin:0!important;padding:4.44mm!important;overflow:hidden!important;border-radius:0!important;box-shadow:none!important;transform:scale(.9)!important;transform-origin:top left!important;break-inside:avoid!important;page-break-inside:avoid!important;break-before:avoid!important;page-break-before:avoid!important;break-after:avoid!important;page-break-after:avoid!important;zoom:1!important}.result-print-header{display:grid!important;grid-template-columns:17mm minmax(0,1fr) 15mm!important;gap:2mm!important;padding:0 0 2mm!important;margin:0 0 2mm!important}.result-print-logo{width:16mm!important;height:16mm!important}.result-print-identity{font-size:6pt!important;line-height:1.12!important}.result-print-bn{font-size:9pt!important}.result-print-ar{font-size:7pt!important}.result-print-en{font-size:6.5pt!important}.result-print-mainqr img,.result-print-footer img{width:13mm!important;height:13mm!important}.result-head{padding:0 0 2mm!important;margin:0!important}.result-head h2{font-size:12pt!important;margin:0!important}.result-head p{font-size:7pt!important;margin:1mm 0!important}.result-watermark{display:block!important;position:absolute!important;z-index:0!important;left:50%!important;top:50%!important;width:100mm!important;height:100mm!important;max-width:none!important;max-height:none!important;object-fit:contain!important;object-position:center center!important;transform:translate(-50%,-50%)!important;opacity:.12!important;overflow:visible!important;print-color-adjust:exact!important;-webkit-print-color-adjust:exact!important}.result-card>*:not(.result-watermark){position:relative!important;z-index:1!important}.student-info{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:2mm!important;margin:2mm 0!important}.student-info div,.stat{padding:2mm!important}.student-info b,.stat b{font-size:6.5pt!important}.student-info span,.stat strong{font-size:8pt!important}.marks{margin-top:2mm!important}.marks th,.marks td{padding:2mm!important;font-size:7.5pt!important}.stats{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:2mm!important;margin-top:2mm!important}.stats .stat{min-width:0!important;white-space:nowrap!important}.stats .stat strong{font-size:10pt!important;white-space:nowrap!important;overflow-wrap:normal!important}.result-print-footer{display:flex!important;gap:2mm!important;margin-top:2mm!important;padding-top:1.5mm!important}.result-print-footer-text{font-size:6.5pt!important}.result-print-footer-text small{font-size:5.5pt!important}}.page{position:relative;z-index:1}.result-news{margin:10px 0 4px;padding:10px 14px;border:3px double #c79b36;border-radius:24px;background:linear-gradient(100deg,#173c83,#8d2038 52%,#b58a27);color:#fff8dc;display:flex;align-items:center;gap:12px;overflow:hidden;box-shadow:0 8px 20px #1c315022}.result-news strong{flex:0 0 auto;padding:7px 12px;border-radius:18px;background:#fff0c7;color:#7d1e32}.ticker-window{overflow:hidden;min-width:0;flex:1}.ticker-track{display:flex;gap:48px;width:max-content;white-space:nowrap;animation:jbNewsMove 28s linear infinite;font-weight:800}.ticker-track span:before{content:"۞";color:#ffdf79;margin:0 10px}@keyframes jbNewsMove{to{transform:translateX(-50%)}}.result-success{margin:24px 0 12px;padding:20px;border:4px double #c79b36;border-radius:28px;background:linear-gradient(145deg,#fff8e6,#edf4ff);box-shadow:0 12px 30px #1c315022}.success-heading{text-align:center;margin-bottom:14px}.success-heading h2{margin:0;color:#173c83;font-size:clamp(21px,3vw,29px)}.success-heading p{margin:6px 0;color:#705117}.success-window{overflow:hidden;border-radius:22px}.success-track{display:flex;transition:transform .65s ease}.success-slide{flex:0 0 100%;min-width:0;padding:8px}.success-panel{min-height:210px;border:3px solid #d4ae54;border-radius:26px;padding:24px 18px;text-align:center;background:linear-gradient(130deg,#fff,#f6e9ef 50%,#e9f0ff);display:flex;flex-direction:column;justify-content:center;align-items:center;gap:9px}.success-icon{width:66px;height:66px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#173c83,#9c2336,#b58a27);color:#fff2c5;font-size:32px;border:3px solid #f1d98e}.success-panel h3{margin:0;color:#8d2038;font-size:22px}.success-panel p{margin:0;color:#344b68;font-weight:700;line-height:1.7}.success-controls{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:12px}.success-controls button{border:2px solid #d5b65d;border-radius:50%;width:40px;height:40px;background:#173c83;color:#fff;font-size:19px;cursor:pointer}.success-dots{display:flex;gap:7px}.success-dots button{width:10px;height:10px;padding:0;border:0;border-radius:50%;background:#c8b88f}.success-dots button.active{background:#9c2336;width:25px;border-radius:10px}@media(max-width:650px){.result-news{gap:7px;padding:8px;font-size:12px}.result-news strong{padding:6px 8px}.result-success{padding:12px;margin-top:18px}.success-panel{min-height:190px;padding:18px 12px}.success-panel h3{font-size:19px}}@media(prefers-reduced-motion:reduce){.ticker-track{animation:none}.success-track{transition:none}}.form-card,.result-card,.brand,.student-info div,.stat,.status,.form-grid input,.form-grid select,.actions button{border-radius:22px!important}.form-card,.result-card{border-width:3px;box-shadow:0 12px 30px #1c315025,0 0 0 4px #f7e7b8}.brand{border:5px double #e5c56f;box-shadow:0 12px 32px #143d2b40,0 0 0 3px #a52b35,0 0 0 7px #183e83}.form-grid input,.form-grid select{border:2px solid #b68b36;background:linear-gradient(145deg,#fff,#f5f9ff)}.actions button{border:2px solid #fff4d1;box-shadow:0 5px 12px #142c3528}.student-info div,.stat{border:2px solid #d8bd76;background:linear-gradient(145deg,#fffdf5,#f2f7ff)}.result-card{background:linear-gradient(145deg,#fffdf7,#f5faff);border-color:#b68b36}.result-head{border-bottom:3px double #b68b36}.marks{border:2px solid #b68b36;border-radius:16px;overflow:hidden}.marks th{background:linear-gradient(120deg,#e4f4e9,#e7edff);color:#163f70}.marks td{background:#fffdf8}.marks tfoot{background:linear-gradient(90deg,#fff0d0,#fbe5e8)}.foot{border-radius:20px;background:#fff9e9;border:1px solid #d8bd76;margin-top:12px}.islamic-frame{position:fixed;inset:9px;z-index:20;pointer-events:none;border:5px double #c79b36;outline:3px solid #a32635;outline-offset:4px;border-radius:24px;box-shadow:inset 0 0 0 4px #183e83,0 0 0 2px #183e83}.islamic-frame span{position:absolute;display:flex;align-items:center;justify-content:center;color:#fff0b2;text-shadow:1px 1px 2px #071d55,-1px -1px 2px #8e1d2c;font-family:serif;font-weight:900;letter-spacing:3px;background:linear-gradient(90deg,#173c83,#9c2336 48%,#b58a27);border:2px solid #e7c96e;border-radius:18px;padding:3px 12px;font-size:clamp(10px,1.1vw,15px);white-space:nowrap}.islamic-frame .top{top:-13px;left:50%;transform:translateX(-50%)}.islamic-frame .bottom{bottom:-13px;left:50%;transform:translateX(-50%)}.islamic-frame .left,.islamic-frame .right{top:50%;writing-mode:vertical-rl;transform:translateY(-50%);letter-spacing:5px;padding:12px 3px}.islamic-frame .left{left:-13px}.islamic-frame .right{right:-13px}.islamic-frame .left{writing-mode:vertical-rl}.islamic-frame .right{writing-mode:vertical-rl}@media(max-width:650px){body{padding:23px 15px}.islamic-frame{inset:5px;border-width:3px;outline-width:2px;border-radius:16px}.islamic-frame span{font-size:8px;letter-spacing:1px;padding:3px 6px}.islamic-frame .left,.islamic-frame .right{letter-spacing:2px;padding:8px 2px}.page{max-width:100%}}@media print{body{padding:8px}.islamic-frame{position:fixed;print-color-adjust:exact;-webkit-print-color-adjust:exact}.islamic-frame span{print-color-adjust:exact;-webkit-print-color-adjust:exact}.page{padding:8px}.form-card{display:none!important}}</style><style>@media print{@page{size:A5 portrait;margin:0}.result-print-header{display:grid!important}.result-print-footer{display:flex!important}.result-print-identity{font-size:6.5pt!important;line-height:1.2!important}.result-print-bn{font-size:10pt!important}.result-print-ar{font-size:8pt!important}.result-print-en{font-size:7pt!important}.result-print-mainqr img,.result-print-footer img{width:15mm!important;height:15mm!important}.stats{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:2mm!important;flex-wrap:nowrap!important;width:100%!important}.stats .stat{min-width:0!important;white-space:nowrap!important;padding:2mm 1mm!important;overflow:hidden!important}.stats .stat b{font-size:7pt!important;white-space:nowrap!important}.stats .stat strong{font-size:10pt!important;white-space:nowrap!important;overflow-wrap:normal!important}html,body{width:148mm!important;min-width:148mm!important;height:210mm!important;min-height:210mm!important;margin:0!important;padding:0!important;overflow:hidden!important;background:#fff!important}body *{visibility:hidden!important}.page{position:relative!important;width:148mm!important;max-width:148mm!important;height:210mm!important;min-height:210mm!important;margin:0!important;padding:0!important;overflow:hidden!important}.page>.brand,.page>.hero,.page>.foot,.page>.result-success,.page>.result-news{display:none!important}.page>.form-card{display:none!important}.page>.form-card:has(#jbPubGroupCard2026.show){display:block!important;position:absolute!important;left:0!important;top:0!important;width:138mm!important;margin:0!important;padding:0!important;border:0!important;box-shadow:none!important;background:#fff!important;visibility:visible!important}.page>.form-card:has(#jbPubGroupCard2026.show)>*{visibility:hidden!important}.page>.form-card:has(#jbPubGroupCard2026.show) #jbPubGroupCard2026.show,.page>.form-card:has(#jbPubGroupCard2026.show) #jbPubGroupCard2026.show *{visibility:visible!important}.page>#jbPubResCard2026.show,.page>#jbPubResCard2026.show *{visibility:visible!important}.page>#jbPubResCard2026.show{display:block!important;position:absolute!important;left:50%!important;top:1mm!important;transform:translateX(-50%)!important;width:140mm!important;height:208mm!important;max-height:208mm!important;box-sizing:border-box!important;margin:0!important;padding:2mm!important;border:2px double #ad8a38!important;border-radius:0!important;box-shadow:none!important;background:#fff!important;zoom:.88!important;break-inside:avoid!important;page-break-inside:avoid!important;overflow:hidden!important}.page>.form-card:has(#jbPubGroupCard2026.show) #jbPubGroupCard2026.show{display:block!important;position:relative!important;width:138mm!important;margin:0!important;padding:3mm!important;border:2px double #ad8a38!important;border-radius:0!important;box-shadow:none!important;background:#fff!important;zoom:.88!important;break-inside:avoid!important;page-break-inside:avoid!important;overflow:hidden!important}.result-card.show .result-actions,.result-card.show button,.result-card.show .actions{display:none!important;visibility:hidden!important}.result-watermark{position:absolute!important;left:50%!important;top:50%!important;width:78%!important;max-height:78%!important;transform:translate(-50%,-50%)!important;opacity:.10!important;z-index:0!important;print-color-adjust:exact!important;-webkit-print-color-adjust:exact!important}.result-card.show>*:not(.result-watermark){position:relative!important;z-index:1!important}.islamic-frame,.islamic-frame *{display:none!important;visibility:hidden!important}.marks{width:100%!important;table-layout:auto!important;border-collapse:collapse!important}.marks th,.marks td{padding:3px!important;font-size:8pt!important;line-height:1.2!important}.student-info{gap:3px!important;margin:5px 0!important;grid-template-columns:repeat(3,minmax(0,1fr))!important}.student-info div,.stat{padding:3px!important}.student-info b,.stat b{font-size:7pt!important}.student-info span,.stat strong{font-size:8pt!important}.stats{gap:4px!important;margin-top:5px!important}.result-head{padding-bottom:4px!important}.result-head h2{font-size:13pt!important}.result-head p{font-size:8pt!important;margin:2px 0!important}.page>#jbPubResCard2026.show,.page>#jbPubResCard2026.show *{font-size:14px!important}*{animation:none!important;transition:none!important;print-color-adjust:exact!important;-webkit-print-color-adjust:exact!important}} </style></head><body><div class="islamic-frame" aria-hidden="true"><span class="top">۞ بِسْمِ اللَّهِ ۞ الْحَمْدُ لِلَّهِ ۞</span><span class="bottom">۞ النَّجَاحُ وَالتَّوْفِيقُ مِنَ اللَّهِ ۞</span><span class="left">الْعِلْمُ نُورٌ ۞ الْقُرْآنُ كَرِيمٌ ۞</span><span class="right">مَاشَاءَ اللَّهُ ۞ تَبَارَكَ اللَّهُ ۞</span></div><main class="page">',
    '<header class="brand"><img class="logo" src="',PLATFORM_LOGO_DATA_,'" alt="মাদ্রাসার লোগো"><div class="brandText"><div class="bism">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div><div class="bn">',esc(APP.nameBn),'</div><div class="ar">المدرسة الجنة الباقية للبنات ودار الأيتام</div><div class="en">',esc(APP.nameEn),'</div><div class="address">',esc(APP.address),'</div><div class="hotline">হটলাইন: ',esc(APP.hotline1),'</div></div></header>',
    '<section class="result-news" aria-label="ফলাফল সংক্রান্ত চলমান সংবাদ"><strong>📢 ফলাফল সংবাদ</strong><div class="ticker-window"><div class="ticker-track"><span>প্রকাশিত পরীক্ষার ফলাফল দেখতে Student ID, রোল, শিক্ষাবর্ষ ও পরীক্ষা নির্বাচন করুন</span><span>মেধাবী শিক্ষার্থীদের সম্মাননা ও সাফল্যের তথ্য এখানে প্রচার করা হবে</span><span>অংশগ্রহণকারী মাদ্রাসার অর্জন ও ফলাফল সংক্রান্ত ঘোষণা এখানে দেখুন</span><span>প্রকাশিত পরীক্ষার ফলাফল দেখতে Student ID, রোল, শিক্ষাবর্ষ ও পরীক্ষা নির্বাচন করুন</span><span>মেধাবী শিক্ষার্থীদের সম্মাননা ও সাফল্যের তথ্য এখানে প্রচার করা হবে</span><span>অংশগ্রহণকারী মাদ্রাসার অর্জন ও ফলাফল সংক্রান্ত ঘোষণা এখানে দেখুন</span></div></div></section><section class="hero"><h1>অনলাইন পরীক্ষার ফলাফল</h1><div class="calligraphy">النجاح والتوفيق من الله</div><p>নিজের সঠিক Student ID, Roll, শিক্ষাবর্ষ ও পরীক্ষা নির্বাচন করে প্রকাশিত ফলাফল দেখুন</p></section>',
    '<section class="form-card"><div class="result-stat-actions"><div class="result-count stat"><b>মোট পরীক্ষার্থী সংখ্যা</b><strong id="jbPubTotalExaminees2026">—</strong></div><div class="result-count stat"><b>মোট প্রকাশিত ফলাফল সংখ্যা</b><strong id="jbPubTotalPublished2026">—</strong></div></div><div class="form-grid personal-grid"><label>শিক্ষাবর্ষ<select id="jbPubResYear2026" required>',options(years,'শিক্ষাবর্ষ নির্বাচন করুন'),'</select></label><label>পরীক্ষা<select id="jbPubResExam2026" required>',options(exams,'পরীক্ষা নির্বাচন করুন'),'</select></label><label>শিক্ষার্থী ID / নিবন্ধন ID<input id="jbPubResId2026" autocomplete="username" placeholder="আপনার Student ID লিখুন" required></label><label>রোল নম্বর<input id="jbPubResRoll2026" inputmode="numeric" placeholder="পরীক্ষার রোল নম্বর লিখুন" required></label></div><div class="actions"><button class="primary personal-action-button" id="jbPubResSearch2026" type="button">🔎 ব্যক্তিগত ফলাফল দেখুন</button></div><div class="form-grid" style="margin-top:14px"><label>বোর্ড কর্তৃক অনুমোদিত ইলহাক / নিবন্ধন<input id="jbPubIlhak2026" placeholder="অনুমোদিত ইলহাক / নিবন্ধন নম্বর" autocomplete="off"></label><label>শাখাওয়ারী ফলাফল<select id="jbPubGroupMode2026" class="field"><option value="">শাখাওয়ারী ফলাফল নির্বাচন করুন</option><option value="branch">📚 শাখাওয়ারী ফলাফল দেখুন</option></select></label><label>শ্রেণি / জামাত<select id="jbPubResClass2026" required>',options(classes,'শ্রেণি / জামাত নির্বাচন করুন'),'</select></label></div><div class="actions"><button class="primary personal-action-button" id="jbPubMadrasaSearch2026" type="button">🏫 মাদ্রাসাওয়ারী ফলাফল দেখুন</button></div><div class="status" id="jbPubGroupStatus2026">মাদ্রাসা/শাখাওয়ারী ফলাফল দেখতে অনুমোদিত ইলহাক নম্বর ও শ্রেণি/জামাত নির্বাচন করুন।</div><section class="result-card" id="jbPubGroupCard2026"><img class="result-watermark" src="',PLATFORM_LOGO_DATA_,'" alt="" aria-hidden="true"><div id="jbPubGroupDetails2026"></div></section><div class="status" id="jbPubResStatus2026" role="status">ফলাফল দেখতে উপরের তথ্য পূরণ করুন। শুধু প্রকাশিত ফলাফলই দেখানো হবে।</div></section>',
    '<section class="result-card" id="jbPubResCard2026"><img class="result-watermark" src="',PLATFORM_LOGO_DATA_,'" alt="" aria-hidden="true"><div class="result-print-header"><img class="result-print-logo" src="',PLATFORM_LOGO_DATA_,'" alt="মাদ্রাসার লোগো"><div class="result-print-identity"><div class="result-print-bn">',esc(APP.nameBn),'</div><div class="result-print-ar">',esc(APP.nameAr),'</div><div class="result-print-en">',esc(APP.nameEn),'</div><div>',esc(APP.address),'</div><div>হটলাইন: ',esc(APP.hotline1),'</div></div><div class="result-print-mainqr"><img src="',resultMainQr,'" alt="মূল পেজের QR"><small>মূল পেজ</small></div></div><div class="result-head"><h2>শিক্ষার্থীর ফলাফল / মার্কশিট</h2><p>ইসলামিক কিন্ডার গার্টেন</p></div><div id="jbPubResDetails2026"></div><div class="result-print-footer"><div class="result-print-footer-text"><b>অনলাইন ফলাফল পেজ ভিজিট করতে QR কোড স্ক্যান করুন</b><small>প্রকাশিত ফলাফল যাচাই ও পুনরায় দেখতে</small></div><img src="',resultVisitQr,'" alt="অনলাইন ফলাফল পেজের QR কোড"></div><div class="result-actions actions"><button class="primary" type="button" onclick="window.jbPubResShare2026()">📤 শেয়ার</button><button class="secondary" type="button" onclick="window.print()">📄 PDF / প্রিন্ট</button><button class="secondary" type="button" onclick="window.jbPubResSendPdf2026()">📨 পিডিএফ সেন্ট করুন</button></div></section><footer class="foot">এই ফলাফল মাদ্রাসার অনলাইন রেকর্ড থেকে প্রদর্শিত। কোনো অসঙ্গতি থাকলে মাদ্রাসা অফিসে যোগাযোগ করুন।</footer><section class="result-success" aria-label="মেধাবী শিক্ষার্থী ও মাদ্রাসার সাফল্য"><div class="success-heading"><h2>🏆 মেধা ও সাফল্যের গৌরব</h2><p>শিক্ষার্থীদের কৃতিত্ব এবং অংশগ্রহণকারী মাদ্রাসার অর্জন</p></div><div class="success-window"><div class="success-track" id="jbSuccessTrack2026"><article class="success-slide"><div class="success-panel"><div class="success-icon">🏅</div><h3>মেধাবী শিক্ষার্থীদের সম্মাননা</h3><p>শিক্ষার্থীর নাম, ছবি, শ্রেণি, রোল ও মেধাক্রমের তথ্য এখানে যুক্ত হবে।<br>সাফল্যের প্রতিটি গল্প হোক অনুপ্রেরণা।</p></div></article><article class="success-slide"><div class="success-panel"><div class="success-icon">🏫</div><h3>অংশগ্রহণকারী মাদ্রাসার সাফল্য</h3><p>মাদ্রাসার নাম, লোগো, অংশগ্রহণ ও অর্জনের বিবরণ এখানে যুক্ত হবে।<br>সম্মিলিত প্রচেষ্টায় এগিয়ে যাক দ্বীনি শিক্ষা।</p></div></article><article class="success-slide"><div class="success-panel"><div class="success-icon">🌟</div><h3>প্রতিটি প্রচেষ্টাই গৌরব</h3><p>পরিশ্রমী শিক্ষার্থী, শিক্ষক ও প্রতিষ্ঠানের প্রতি আন্তরিক অভিনন্দন।<br>আগামীর সাফল্যে সবাইকে পাশে চাই।</p></div></article>'+managedSlidesHtml+'</div></div><div class="success-controls"><button type="button" id="jbSuccessPrev2026" aria-label="আগের স্লাইড">‹</button><div class="success-dots" id="jbSuccessDots2026">'+successDotsHtml+'</div><button type="button" id="jbSuccessNext2026" aria-label="পরের স্লাইড">›</button></div></section></main>',
    '<script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.2/html2pdf.bundle.min.js"></script><script>(function(){var el=function(id){return document.getElementById(id)};var current=null;function loadStats(){if(!window.google||!google.script||!google.script.run)return;google.script.run.withSuccessHandler(function(r){if(!r||!r.ok)return;el("jbPubTotalExaminees2026").textContent=Number(r.totalExaminees||0).toLocaleString("bn-BD");el("jbPubTotalPublished2026").textContent=Number(r.totalPublishedResults||0).toLocaleString("bn-BD")}).getPublicExamResultStats2026()}function esc(v){return String(v==null?"":v).replace(/[&<>]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;"}[c]})}function status(t){el("jbPubResStatus2026").textContent=t}loadStats();function render(r){if(!r||!r.ok){el("jbPubResCard2026").classList.remove("show");status(r&&r.message||"প্রকাশিত ফলাফল পাওয়া যায়নি।");return}current=r;var s=r.student||{},z=r.result||((r.results||[])[0]||{}),a=z.subjects||[];var rows=a.map(function(x){var name=x.subject||x.Subject||x.name||"—",marks=x.marks!=null?x.marks:(x.mark!=null?x.mark:"—"),max=x.maxMark!=null?x.maxMark:"—";return "<tr><td>"+esc(name)+"</td><td>"+esc(marks)+"</td><td>"+esc(max)+"</td></tr>"}).join("");var html="<div class=\\"student-info\\"><div><b>শিক্ষার্থীর নাম</b><span>"+esc(s.nameBN||"—")+"</span></div><div><b>Student ID</b><span>"+esc(s.studentId||"—")+"</span></div><div><b>শ্রেণি / জামাত</b><span>"+esc(z.className||s.className||"—")+"</span></div><div><b>রোল নম্বর</b><span>"+esc(z.rollNo||"—")+"</span></div><div><b>শিক্ষাবর্ষ</b><span>"+esc(z.academicYear||"—")+"</span></div><div><b>পরীক্ষা</b><span>"+esc(z.exam||"—")+"</span></div></div><table class=marks><thead><tr><th>বিষয়ের নাম</th><th>প্রাপ্ত নম্বর</th><th>পূর্ণমান</th></tr></thead><tbody>"+(rows||"<tr><td colspan=\\"3\\">বিষয়ভিত্তিক নম্বর পাওয়া যায়নি</td></tr>")+"</tbody><tfoot><tr><td>মোট নম্বর</td><td colspan=\\"2\\">"+esc(z.total==null?"—":z.total)+"</td></tr></tfoot></table><div class=\\"stats\\"><div class=\\"stat\\"><b>মেধাক্রম</b><strong>"+esc(z.meritRank||"—")+"</strong></div><div class=\\"stat\\"><b>গ্রেড</b><strong>"+esc(z.grade||"—")+"</strong></div><div class=\\"stat\\"><b>GPA</b><strong>"+esc(z.gpa==null?"—":z.gpa)+"</strong></div></div>";el("jbPubResDetails2026").innerHTML=html;el("jbPubResCard2026").classList.add("show");status("আলহামদুলিল্লাহ! আপনার প্রকাশিত ফলাফল পাওয়া গেছে।")}function search(){var id=el("jbPubResId2026").value.trim(),roll=el("jbPubResRoll2026").value.trim(),year=el("jbPubResYear2026").value,exam=el("jbPubResExam2026").value,cl=el("jbPubResClass2026").value;if(!id||!roll||!year||!exam){status("Student ID, রোল নম্বর, শিক্ষাবর্ষ ও পরীক্ষা পূরণ করুন।");return}if(!window.google||!google.script||!google.script.run){status("সার্ভারের সঙ্গে সংযোগ পাওয়া যায়নি। Web App লিংক দিয়ে আবার খুলুন।");return}el("jbPubResSearch2026").disabled=true;status("⏳ প্রকাশিত ফলাফল খোঁজা হচ্ছে...");google.script.run.withSuccessHandler(function(r){el("jbPubResSearch2026").disabled=false;render(r)}).withFailureHandler(function(e){el("jbPubResSearch2026").disabled=false;status("সার্ভার ত্রুটি: "+(e&&e.message||e))}).getPublicExamResult(id,roll,year,exam,cl)}el("jbPubResSearch2026").addEventListener("click",search);["jbPubResId2026","jbPubResRoll2026"].forEach(function(id){el(id).addEventListener("keydown",function(e){if(e.key==="Enter")search()})});window.jbPubResSendPdf2026=async function(){var card=el("jbPubResCard2026");if(!current||!card){status("আগে শিক্ষার্থীর ফলাফল খুঁজে বের করুন।");return}if(typeof html2pdf!=="function"){status("PDF তৈরির সুবিধা লোড হয়নি। PDF / প্রিন্ট বাটন ব্যবহার করুন।");return}var clone=card.cloneNode(true);clone.classList.add("show");var actions=clone.querySelector(".result-actions");if(actions)actions.remove();var pdfHeader=clone.querySelector(".result-print-header");if(pdfHeader)pdfHeader.style.cssText="display:grid!important;grid-template-columns:18mm minmax(0,1fr) 18mm;gap:2mm;align-items:center;width:100%;min-width:0;box-sizing:border-box;padding:2mm 1mm 3mm;margin:0 0 4mm;border-bottom:1px solid #b68b36;text-align:center;overflow:visible;";var pdfLogo=pdfHeader&&pdfHeader.querySelector(".result-print-logo");if(pdfLogo)pdfLogo.style.cssText="display:block!important;width:16mm!important;height:16mm!important;max-width:16mm!important;max-height:16mm!important;object-fit:contain!important;margin:auto!important;";var pdfQr=pdfHeader&&pdfHeader.querySelector(".result-print-mainqr img");if(pdfQr)pdfQr.style.cssText="display:block!important;width:16mm!important;height:16mm!important;max-width:16mm!important;max-height:16mm!important;object-fit:contain!important;margin:auto!important;";var pdfIdentity=pdfHeader&&pdfHeader.querySelector(".result-print-identity");if(pdfIdentity)pdfIdentity.style.cssText="display:block!important;min-width:0!important;width:100%!important;overflow:visible!important;overflow-wrap:anywhere!important;word-break:normal!important;white-space:normal!important;font-size:8pt!important;line-height:1.35!important;text-align:center!important;";var pdfFooter=clone.querySelector(".result-print-footer");if(pdfFooter)pdfFooter.style.cssText="display:flex!important;align-items:center;justify-content:center;gap:4mm;border-top:1px solid #b68b36;margin-top:3mm;padding-top:2mm;text-align:center";var pdfBangla=clone.querySelector(".result-print-bn");if(pdfBangla)pdfBangla.style.cssText="font-family:inherit!important;font-size:22px!important;line-height:1.4!important;display:block!important;overflow-wrap:anywhere!important;font-weight:900!important;color:#075b46!important;white-space:normal!important";var pdfArabic=clone.querySelector(".result-print-ar");if(pdfArabic)pdfArabic.style.cssText="font-family:serif!important;font-size:22px!important;line-height:1.4!important;display:block!important;overflow-wrap:anywhere!important;font-weight:900!important;color:#173c83!important;white-space:normal!important";var pdfWatermark=clone.querySelector(".result-watermark");if(pdfWatermark)pdfWatermark.style.cssText="display:block!important;position:absolute!important;z-index:0!important;left:50%!important;top:58%!important;width:190mm!important;height:190mm!important;max-width:none!important;max-height:none!important;object-fit:contain!important;object-position:center center!important;transform:translate(-50%,-50%)!important;opacity:.13!important;pointer-events:none!important;overflow:visible!important";clone.style.cssText="display:block!important;position:relative;width:186mm;height:auto;min-height:273mm;max-height:none;zoom:1;margin:0;padding:5mm;background:linear-gradient(135deg,#fffdf5,#fff 42%,#fffaf0) padding-box,repeating-conic-gradient(from 45deg,#8b641d 0deg 4deg,#f7df91 4deg 8deg,#bd9136 8deg 12deg,#fff0b8 12deg 16deg,#a87924 16deg 20deg) border-box;box-sizing:border-box;overflow:visible;border:2mm solid transparent;outline:.5mm solid #9a701f;outline-offset:-2.5mm;box-shadow:inset 0 0 0 .5mm #f5d77a,inset 0 0 0 1mm #9a701f,inset 0 0 0 1.5mm #e8c66b;break-inside:avoid!important;page-break-inside:avoid!important";try{status("PDF তৈরি হচ্ছে…");var worker=html2pdf().set({margin:8,filename:"Jannatul-Baqi-Marksheet-"+(current.student&&current.student.studentId||"result")+".pdf",image:{type:"jpeg",quality:.98},html2canvas:{scale:2,useCORS:true,backgroundColor:"#ffffff",scrollY:0},jsPDF:{unit:"mm",format:"a4",orientation:"portrait"},pagebreak:{mode:["avoid-all"]}}).from(clone).toPdf();var pdf=await worker.get("pdf"),blob=pdf.output("blob"),file=new File([blob],"Jannatul-Baqi-Marksheet.pdf",{type:"application/pdf"});if(navigator.canShare&&navigator.canShare({files:[file]})&&navigator.share){await navigator.share({title:"পরীক্ষার ফলাফল / মার্কশিট",text:"ইসলামিক কিন্ডার গার্টেন",files:[file]});status("PDF শেয়ার সম্পন্ন হয়েছে।")}else{var url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=file.name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url)},30000);status("PDF ফাইল ডাউনলোড হয়েছে। এখন ফাইলটি পাঠাতে পারবেন।")}}catch(err){status("PDF তৈরি/শেয়ার করা যায়নি: "+(err&&err.message||err))}};window.jbPubResShare2026=async function(){if(!current)return;var s=current.student||{},z=current.result||{},txt="ইসলামিক কিন্ডার গার্টেন\\nশিক্ষার্থী: "+(s.nameBN||"")+"\\nStudent ID: "+(s.studentId||"")+"\\nরোল: "+(z.rollNo||"")+"\\nশিক্ষাবর্ষ: "+(z.academicYear||"")+"\\nপরীক্ষা: "+(z.exam||"")+"\\nমোট: "+(z.total||"")+"\\nগ্রেড: "+(z.grade||"")+" | GPA: "+(z.gpa||"");if(navigator.share){try{await navigator.share({title:"অনলাইন পরীক্ষার ফলাফল",text:txt,url:location.href})}catch(e){}}else if(navigator.clipboard){navigator.clipboard.writeText(txt).then(function(){status("ফলাফলের সারাংশ কপি হয়েছে; এখন শেয়ার করতে পারবেন।")},function(){status("শেয়ার সুবিধা পাওয়া যায়নি।")})}else{status("এই ব্রাউজারে শেয়ার সুবিধা নেই।")}};var successTrack=el("jbSuccessTrack2026"),successDots=Array.prototype.slice.call(el("jbSuccessDots2026").querySelectorAll("button")),successIndex=0,successTimer=null;function showSuccess(i){successIndex=(i+successDots.length)%successDots.length;successTrack.style.transform="translateX(-"+(successIndex*100)+"%)";successDots.forEach(function(d,n){d.classList.toggle("active",n===successIndex)})}function startSuccess(){if(successTimer)clearInterval(successTimer);if(!window.matchMedia||!window.matchMedia("(prefers-reduced-motion: reduce)").matches)successTimer=setInterval(function(){showSuccess(successIndex+1)},5000)}el("jbSuccessPrev2026").addEventListener("click",function(){showSuccess(successIndex-1);startSuccess()});el("jbSuccessNext2026").addEventListener("click",function(){showSuccess(successIndex+1);startSuccess()});successDots.forEach(function(d,n){d.addEventListener("click",function(){showSuccess(n);startSuccess()})});function institutionSearch(branchMode){var il=el("jbPubIlhak2026").value.trim(),year=el("jbPubResYear2026").value,exam=el("jbPubResExam2026").value,cl=el("jbPubResClass2026").value;if(!il||!year||!exam||!cl){el("jbPubGroupStatus2026").textContent="অনুমোদিত ইলহাক নম্বর, শিক্ষাবর্ষ, পরীক্ষা ও শ্রেণি/জামাত পূরণ করুন।";return}if(!window.google||!google.script||!google.script.run){el("jbPubGroupStatus2026").textContent="সার্ভারের সঙ্গে সংযোগ পাওয়া যায়নি।";return}var b=branchMode?el("jbPubGroupMode2026"):el("jbPubMadrasaSearch2026");b.disabled=true;el("jbPubGroupStatus2026").textContent="⏳ ইলহাক অনুমোদন যাচাই হচ্ছে...";google.script.run.withSuccessHandler(function(r){b.disabled=false;if(!r||!r.ok){el("jbPubGroupCard2026").classList.remove("show");el("jbPubGroupStatus2026").textContent=(r&&r.message)||"ফলাফল পাওয়া যায়নি।";return}var rows=r.results||[],html="<div class=\'result-head\'><h2>"+esc(r.institution)+"</h2><p>অনুমোদিত ইলহাক: "+esc(r.ilhak)+" | "+esc(r.academicYear)+" | "+esc(r.exam)+" | "+esc(r.className)+"</p></div>";function table(a,title){html+="<h3 style=\'color:#173c83;margin:16px 0 6px\'>"+esc(title)+"</h3><table class=\'marks\'><thead><tr><th>মেধাক্রম</th><th>শিক্ষার্থীর নাম</th><th>Student ID</th><th>শাখা</th><th>রোল</th><th>মোট</th><th>গ্রেড</th><th>GPA</th></tr></thead><tbody>"+a.map(function(z){return "<tr><td>"+esc(z.meritRank||"—")+"</td><td>"+esc(z.name||"—")+"</td><td>"+esc(z.studentId||"—")+"</td><td>"+esc(z.branch||"—")+"</td><td>"+esc(z.rollNo||"—")+"</td><td>"+esc(z.total)+"</td><td>"+esc(z.grade||"—")+"</td><td>"+esc(z.gpa||"—")+"</td></tr>"}).join("")+"</tbody></table>"}if(branchMode){var groups={};rows.forEach(function(z){var k=z.branch||"শাখা নির্ধারিত নয়";(groups[k]||(groups[k]=[])).push(z)});Object.keys(groups).sort().forEach(function(k){table(groups[k],k)})}else table(rows,"মাদ্রাসার সম্মিলিত ফলাফল");el("jbPubGroupDetails2026").innerHTML=html;el("jbPubGroupCard2026").classList.add("show");el("jbPubGroupStatus2026").textContent="অনুমোদিত প্রতিষ্ঠানের "+rows.length+"টি প্রকাশিত ফলাফল পাওয়া গেছে।"}).withFailureHandler(function(e){b.disabled=false;el("jbPubGroupStatus2026").textContent="সার্ভার ত্রুটি: "+(e&&e.message||e)}).getPublicInstitutionResults(il,year,exam,cl,"")}el("jbPubMadrasaSearch2026").addEventListener("click",function(){institutionSearch(false)});el("jbPubGroupMode2026").addEventListener("change",function(){if(this.value)institutionSearch(true)});el("jbPubResClass2026").addEventListener("change",function(){var mode=el("jbPubGroupMode2026").value;if(mode)institutionSearch(mode==="branch")});el("jbPubResId2026").focus()})();</script></body></html>'
  ].join('');
}



/* ===== EXAM DASHBOARD CONFIG PERSISTENCE — 2026-10-09 ===== */
function getExamDashboardItems(token, kind) {
  auth_(token); requireFeature_(token,'examDashboard');
  const k='EXAMDASH:'+String(kind||'EXAMS').toUpperCase();
  const ss=mediaSpreadsheetForToken2026_(token),sh=ss.getSheetByName(SHEETS.CONFIG);
  if(!sh||sh.getLastRow()<2)return {ok:true,items:[]};
  const vals=sh.getDataRange().getValues(),h=vals[0].map(String),ki=h.indexOf('Key'),vi=h.indexOf('Value');
  for(let i=1;i<vals.length;i++)if(String(vals[i][ki]||'')===k){try{return {ok:true,items:JSON.parse(String(vals[i][vi]||'[]'))||[]};}catch(e){return {ok:true,items:[]};}}
  return {ok:true,items:[]};
}
function saveExamDashboardItems(token, kind, items) {
  auth_(token); requireFeature_(token,'examDashboard');
  if(!Array.isArray(items))return {ok:false,message:'সঠিক তালিকা পাওয়া যায়নি।'};
  const k='EXAMDASH:'+String(kind||'EXAMS').toUpperCase(),ss=mediaSpreadsheetForToken2026_(token),sh=ss.getSheetByName(SHEETS.CONFIG);
  if(!sh)throw new Error('CONFIG শীট পাওয়া যায়নি।');
  const vals=sh.getDataRange().getValues(),h=vals[0].map(String),ki=h.indexOf('Key'),vi=h.indexOf('Value'),ui=h.indexOf('UpdatedAt');
  let row=-1;for(let i=1;i<vals.length;i++)if(String(vals[i][ki]||'')===k){row=i+1;break;}
  const value=JSON.stringify(items);
  if(row>0){sh.getRange(row,vi+1).setValue(value);if(ui>=0)sh.getRange(row,ui+1).setValue(now_());}
  else {const a=new Array(h.length).fill('');a[ki]=k;a[vi]=value;if(ui>=0)a[ui]=now_();sh.appendRow(a);}
  SpreadsheetApp.flush();
  return {ok:true,items:items,message:'পরীক্ষার তালিকা ডাটাবেজে সংরক্ষণ হয়েছে।'};
}


/* ===== CONTACT + EMAIL MANAGER API — 2026-10-11 ===== */
function saveContactEmailRecord(token, data) {
  auth_(token);
  data = data || {};
  const name = String(data.Name || data.name || '').trim();
  const mobile = normalizeBdMobile_(data.Mobile || data.mobile || '');
  const whatsapp = normalizeBdMobile_(data.WhatsApp || data.whatsapp || '');
  const email = String(data.Email || data.email || '').trim();
  const role = String(data.Role || data.role || '').trim();
  const note = String(data.Note || data.note || '').trim();
  if (!name) return {ok:false, message:'কন্টাক্টের নাম লিখুন।'};
  if (!mobile && !whatsapp && !email) return {ok:false, message:'মোবাইল, WhatsApp অথবা ইমেইল—কমপক্ষে একটি দিন।'};
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return {ok:false, message:'ইমেইল ঠিকানাটি সঠিক নয়।'};
  const ss = mediaSpreadsheetForToken2026_(token);
  let sh = ss.getSheetByName(SHEETS.CONTACTS);
  if (!sh) return {ok:false, message:'CONTACTS শিট পাওয়া যায়নি। আগে সিস্টেম সেটআপ করুন।'};
  const vals = sh.getDataRange().getValues();
  const headers = (vals[0] || []).map(String);
  const emailIx = headers.indexOf('Email');
  const mobileIx = headers.indexOf('Mobile');
  const nameIx = headers.indexOf('Name');
  for (let i = 1; i < vals.length; i++) {
    const sameEmail = email && emailIx >= 0 && String(vals[i][emailIx] || '').trim().toLowerCase() === email.toLowerCase();
    const sameMobile = mobile && mobileIx >= 0 && normalizeBdMobile_(vals[i][mobileIx]) === mobile;
    const sameName = nameIx >= 0 && String(vals[i][nameIx] || '').trim().toLowerCase() === name.toLowerCase();
    if (sameEmail || (sameMobile && sameName)) return {ok:false, message:'এই ইমেইল বা একই নাম-মোবাইলের কন্টাক্ট আগে থেকেই আছে।'};
  }
  const id = 'C-' + Date.now();
  sh.appendRow([nextSerial_(sh), id, name, mobile, whatsapp, email, role, note, now_()]);
  log_(sessionUser_(token), 'create', 'CONTACTS', JSON.stringify({ContactID:id,Name:name,Mobile:mobile,Email:email}).slice(0,500));
  return {ok:true, contactId:id, message:'কন্টাক্ট সফলভাবে সংরক্ষণ হয়েছে।'};
}

function sendContactEmail(token, recipients, subject, body) {
  auth_(token);
  if (!Array.isArray(recipients) || !recipients.length) return {ok:false, message:'কমপক্ষে একজন ইমেইল প্রাপক নির্বাচন করুন।'};
  subject = String(subject || '').trim();
  body = String(body || '').trim();
  if (!subject || !body) return {ok:false, message:'ইমেইলের বিষয় ও বার্তা লিখুন।'};
  if (subject.length > 200 || body.length > 10000) return {ok:false, message:'বিষয় সর্বোচ্চ ২০০ এবং বার্তা সর্বোচ্চ ১০,০০০ অক্ষর হতে পারবে।'};
  if (recipients.length > 50) return {ok:false, message:'একবারে সর্বোচ্চ ৫০ জনকে ইমেইল পাঠানো যাবে।'};
  const seen = {};
  let sent = 0, skipped = 0, failed = 0;
  const errors = [];
  recipients.forEach(function(item) {
    item = item || {};
    const to = String(item.email || item.Email || '').trim();
    const key = to.toLowerCase();
    if (!to || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to) || seen[key]) { skipped++; return; }
    seen[key] = true;
    try {
      MailApp.sendEmail(to, subject, body);
      sent++;
    } catch (e) {
      failed++;
      if (errors.length < 3) errors.push(to + ': ' + String(e && e.message || e));
    }
  });
  log_(sessionUser_(token), 'send_email', 'CONTACTS', JSON.stringify({sent:sent,skipped:skipped,failed:failed,subject:subject}).slice(0,500));
  return {ok:sent > 0 && failed === 0, sent:sent, skipped:skipped, failed:failed,
    message:sent+' জনকে ইমেইল পাঠানোর অনুরোধ সম্পন্ন হয়েছে।'+(skipped?' '+skipped+'টি ঠিকানা বাদ গেছে।':'')+(failed?' '+failed+'টি ব্যর্থ হয়েছে: '+errors.join(' | '):'')};
}

function ensureNoticeBoardSheet_() {
  return ensureSheet_(SpreadsheetApp.getActiveSpreadsheet(), SHEETS.NOTICES || 'NOTICES',
    ['Serial','NoticeID','TitleBN','TitleAR','TitleEN','BodyBN','BodyAR','BodyEN','Date','Status','CreatedAt','Category','Attachments','Archived']);
}
function getNoticeBoardRecords(token, includeArchived) {
  try {
    auth_(token);
    const sh=ensureNoticeBoardSheet_();
    if(sh.getLastRow()<2)return {ok:true,rows:[]};
    const data=sh.getDataRange().getValues(), headers=data[0].map(v=>String(v||'').trim());
    const rows=data.slice(1).map(function(row){
      const n=objectFrom_(headers,row);
      if(!n.NoticeID)n.NoticeID=n.Serial||'';
      if(!String(n.Status||'').trim())n.Status='PUBLISHED';
      if(!n.Category)n.Category='সাধারণ';
      if(!n.Attachments)n.Attachments='[]';
      return n;
    }).filter(function(n){return includeArchived===true||(String(n.Status||'').toUpperCase()!=='ARCHIVED'&&!/^(true|yes|1)$/i.test(String(n.Archived||'')));});
    rows.reverse();
    return {ok:true,rows:rows};
  } catch(e) {return {ok:false,message:'নোটিশ তালিকা লোড হয়নি: '+String(e&&e.message||e),rows:[]};}
}
function saveNoticeBoardRecord(token, serial, payload) {
  try {
    auth_(token);
    if(!isSuperAdmin_(token))return {ok:false,message:'শুধু Super Admin নোটিশ সংরক্ষণ করতে পারবেন।'};
    payload=payload||{};
    const title=String(payload.TitleBN||payload.TitleEN||'').trim(), body=String(payload.BodyBN||payload.BodyEN||'').trim();
    if(!title||!body)return {ok:false,message:'নোটিশের শিরোনাম ও বিস্তারিত আবশ্যক।'};
    const state=String(payload.Status||'DRAFT').toUpperCase();
    if(['DRAFT','PUBLISHED','ARCHIVED'].indexOf(state)<0)return {ok:false,message:'নোটিশের অবস্থা সঠিক নয়।'};
    const sh=ensureNoticeBoardSheet_(), headers=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(v=>String(v||'').trim());
    let rowNum=0, old={}; const serialCol=headers.indexOf('Serial')+1, target=String(serial||'').trim();
    if(target&&sh.getLastRow()>1){const vals=sh.getRange(2,serialCol,sh.getLastRow()-1,1).getDisplayValues();for(let i=0;i<vals.length;i++){if(String(vals[i][0]).trim()===target){rowNum=i+2;old=objectFrom_(headers,sh.getRange(rowNum,1,1,headers.length).getValues()[0]);break;}}}
    const stamp=now_(), serialValue=rowNum?old.Serial:nextSerial_(sh);
    const noticeId=rowNum?(old.NoticeID||('NTC-'+Date.now())):('NTC-'+Date.now()+'-'+Math.floor(Math.random()*900+100));
    const item=Object.assign({},old,{Serial:serialValue,NoticeID:noticeId,TitleBN:title,TitleAR:String(payload.TitleAR||''),TitleEN:String(payload.TitleEN||title),BodyBN:body,BodyAR:String(payload.BodyAR||''),BodyEN:String(payload.BodyEN||body),Date:String(payload.Date||stamp.slice(0,10)),Status:state,Category:String(payload.Category||'সাধারণ'),Attachments:typeof payload.Attachments==='string'?payload.Attachments:JSON.stringify(payload.Attachments||[]),Archived:state==='ARCHIVED'?'YES':'NO',CreatedAt:rowNum?(old.CreatedAt||stamp):stamp});
    const values=headers.map(function(h){return item[h]==null?'':item[h];});
    if(rowNum)sh.getRange(rowNum,1,1,headers.length).setValues([values]);else sh.appendRow(values);
    try{log_(sessionUser_(token),rowNum?'UPDATE_NOTICE':'CREATE_NOTICE',noticeId,title);}catch(ignore){}
    return {ok:true,message:rowNum?'নোটিশ আপডেট হয়েছে।':'নোটিশ সংরক্ষণ হয়েছে।',serial:String(serialValue),noticeId:noticeId};
  } catch(e) {return {ok:false,message:'নোটিশ সংরক্ষণ ব্যর্থ: '+String(e&&e.message||e)};}
}
function deleteNoticeBoardRecord(token, serial) {
  try {
    auth_(token);
    if(!isSuperAdmin_(token))return {ok:false,message:'শুধু Super Admin নোটিশ মুছতে পারবেন।'};
    const sh=ensureNoticeBoardSheet_();
    if(sh.getLastRow()<2)return {ok:false,message:'নোটিশ পাওয়া যায়নি।'};
    const headers=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(v=>String(v||'').trim()), col=headers.indexOf('Serial')+1;
    const vals=sh.getRange(2,col,sh.getLastRow()-1,1).getDisplayValues();
    for(let i=0;i<vals.length;i++)if(String(vals[i][0]).trim()===String(serial||'').trim()){sh.deleteRow(i+2);return {ok:true};}
    return {ok:false,message:'নোটিশ পাওয়া যায়নি।'};
  } catch(e) {return {ok:false,message:'নোটিশ ডিলিট ব্যর্থ: '+String(e&&e.message||e)};}
}
function uploadNoticeAttachment(token, fileName, mimeType, base64Data) {
  try {
    auth_(token);
    if(!isSuperAdmin_(token))return {ok:false,message:'শুধু Super Admin সংযুক্তি আপলোড করতে পারবেন।'};
    fileName=String(fileName||'notice-attachment').replace(/[^a-zA-Z0-9._() -]/g,'_').slice(0,180);
    mimeType=String(mimeType||'application/octet-stream');
    const encoded=String(base64Data||'');
    if(!encoded)return {ok:false,message:'ফাইলের ডাটা পাওয়া যায়নি।'};
    if(encoded.length>28*1024*1024)return {ok:false,message:'ফাইলটি ২০ MB সীমার বেশি।'};
    const bytes=Utilities.base64Decode(encoded);
    if(bytes.length>20*1024*1024)return {ok:false,message:'প্রতি সংযুক্তি সর্বোচ্চ ২০ MB হতে পারবে।'};
    const folderName='Jannatul Baqi Notice Attachments 2026', iter=DriveApp.getFoldersByName(folderName);
    const folder=iter.hasNext()?iter.next():DriveApp.createFolder(folderName);
    const file=folder.createFile(Utilities.newBlob(bytes,mimeType,fileName));
    try{file.setSharing(DriveApp.Access.ANYONE_WITH_LINK,DriveApp.Permission.VIEW);}catch(shareError){}
    return {ok:true,fileId:file.getId(),url:file.getUrl(),name:file.getName(),mime:mimeType};
  } catch(e) {return {ok:false,message:'সংযুক্তি আপলোড ব্যর্থ: '+String(e&&e.message||e)};}
}


/* ===== ADMISSION + PAYMENT PDF ARCHIVE — BASED ON 20ad22b ===== */

/* ===== ADMISSION + PAYMENT PDF ARCHIVE — BASED ON 20ad22b ===== */
function saveAdmissionPdfArchive2026(token, kind, recordId, data, html) {
  auth_(token);
  setupSystem();
  const type=String(kind||'').trim().toLowerCase();
  if(!type) return {ok:false,message:'PDF নথির ধরন সঠিক নয়।'};
  const ref=String(recordId||'').trim();
  if(!ref) return {ok:false,message:'নথির ID পাওয়া যায়নি।'};
  data=data||{};
  const markup=String(html||'').trim();
  if(!markup) return {ok:false,message:'PDF তৈরির জন্য নথির বিষয়বস্তু পাওয়া যায়নি।'};
  const ss=mediaSpreadsheetForToken2026_(token);
  const headers=['Serial','ArchiveID','DocType','RefID','StudentID','Name','Class','PdfFileId','PdfUrl','Data','CreatedAt','UpdatedAt','Status'];
  const sh=ensureSheet_(ss,'SAVED_PDFS',headers);
  const all=sh.getDataRange().getValues();
  const h=all[0].map(String);
  let rowNum=-1, oldFileId='';
  for(let i=1;i<all.length;i++){
    if(String(all[i][h.indexOf('DocType')]||'')===type && String(all[i][h.indexOf('RefID')]||'')===ref){
      rowNum=i+1; oldFileId=String(all[i][h.indexOf('PdfFileId')]||''); break;
    }
  }
  const stamp=Utilities.formatDate(new Date(),APP.timezone,'yyyyMMddHHmmss');
  const archiveId=(rowNum>1?String(all[rowNum-1][h.indexOf('ArchiveID')]||''):'') || 'PDF-'+stamp+'-'+Utilities.getUuid().slice(0,8).toUpperCase();
  const pdf=onlineServicePdf_(type,markup,archiveId,ss.getId());
  if(!pdf || !pdf.fileId || !pdf.url) return {ok:false,message:'PDF ফাইল তৈরি/সংরক্ষণ করা যায়নি।',detail:pdf&&pdf.error||''};
  const row=headers.map(function(key){
    const values={
      Serial:rowNum>1?all[rowNum-1][h.indexOf('Serial')]:nextSerial_(sh),
      ArchiveID:archiveId,DocType:type,RefID:ref,
      StudentID:String(data.StudentID||data.StudentId||data.HandwrittenID||''),
      Name:String(data.NameBN||data.Name||data.NameEN||''),
      Class:String(data.Class||''),
      PdfFileId:pdf.fileId,PdfUrl:pdf.url,Data:JSON.stringify(data),
      CreatedAt:rowNum>1?all[rowNum-1][h.indexOf('CreatedAt')]:now_(),
      UpdatedAt:now_(),Status:'ACTIVE'
    };
    return values[key]!==undefined?values[key]:'';
  });
  if(rowNum>1) sh.getRange(rowNum,1,1,headers.length).setValues([row]);
  else sh.appendRow(row);
  SpreadsheetApp.flush();
  if(oldFileId && oldFileId!==pdf.fileId){try{DriveApp.getFileById(oldFileId).setTrashed(true);}catch(e){}}
  return {ok:true,archiveId:archiveId,docType:type,refId:ref,pdfUrl:pdf.url,pdfFileId:pdf.fileId,message:'PDF অল ডকুমেন্টস আর্কাইভে সংরক্ষণ হয়েছে।'};
}
function listSavedPdfArchive2026(token, query) {
  auth_(token);
  const ss=mediaSpreadsheetForToken2026_(token);
  const sh=ss.getSheetByName('SAVED_PDFS');
  if(!sh||sh.getLastRow()<2) return {ok:true,rows:[]};
  const values=sh.getDataRange().getValues(), headers=values[0].map(String);
  const q=String(query||'').trim().toLowerCase();
  const rows=values.slice(1).map(function(r){
    const o={};headers.forEach(function(k,i){o[k]=r[i] instanceof Date?Utilities.formatDate(r[i],APP.timezone,'yyyy-MM-dd HH:mm:ss'):r[i];});return o;
  }).filter(function(o){
    if(String(o.Status||'ACTIVE').toUpperCase()!=='ACTIVE'||!o.PdfUrl)return false;
    return !q || [o.ArchiveID,o.DocType,o.RefID,o.StudentID,o.Name,o.Class].join(' ').toLowerCase().indexOf(q)>=0;
  }).reverse().slice(0,500);
  return {ok:true,rows:rows};
}


/* ===== UNIFIED ALL DOCUMENTS SERVER STORAGE — 2026-10-23 ===== */
function archiveExistingDocumentBuilderHistory2026_(token){
  const ss=mediaSpreadsheetForToken2026_(token),history=ss.getSheetByName('DOCUMENT_BUILDER_HISTORY');
  if(!history||history.getLastRow()<2)return;
  const pdf=ensureSheet_(ss,'SAVED_PDFS',['Serial','ArchiveID','DocType','RefID','StudentID','Name','Class','PdfFileId','PdfUrl','Data','CreatedAt','UpdatedAt','Status']);
  const pv=pdf.getDataRange().getValues(),ph=pv[0].map(String),seen={};
  pv.slice(1).forEach(function(r){seen[String(r[ph.indexOf('DocType')]||'')+'|'+String(r[ph.indexOf('RefID')]||'')]=true;});
  const hv=history.getDataRange().getValues(),hh=hv[0].map(String),hi={};hh.forEach(function(k,i){hi[k]=i;});
  let created=0;
  for(let i=hv.length-1;i>=1&&created<20;i--){
    const docId=String(hv[i][hi.DocumentID]||''),key=String(hv[i][hi.DocKey]||''),sid=String(hv[i][hi.StudentID]||docId);
    if(!docId||!key||seen[key+'|'+docId])continue;
    let payload={};try{payload=JSON.parse(hv[i][hi.Data]||'{}');}catch(e){}
    const html=String(payload.html||'');if(!html.trim())continue;
    const fields=payload.fields||{};
    try{
      const result=saveAdmissionPdfArchive2026(token,key,docId,Object.assign({},fields,{StudentID:sid}),html);
      if(result&&result.ok){seen[key+'|'+docId]=true;created++;}
    }catch(e){}
  }
  const legacySpecs=[
    {sheet:SHEETS.ID_CARDS,id:'CardID',key:'id_cards'},
    {sheet:SHEETS.ADMIT_CARDS,id:'AdmitID',key:'admit_cards'},
    {sheet:SHEETS.CERTIFICATES,id:'CertificateID',key:'certificates'},
    {sheet:SHEETS.RECEIPTS,id:'ReceiptID',key:'receipts'}
  ];
  legacySpecs.forEach(function(spec){
    const sh=ss.getSheetByName(spec.sheet);if(!sh||sh.getLastRow()<2)return;
    const vals=sh.getDataRange().getValues(),heads=vals[0].map(String),ix={};heads.forEach(function(k,j){ix[k]=j;});
    for(let ri=vals.length-1;ri>=1&&created<20;ri--){
      const row=vals[ri],docId=String(row[ix[spec.id]]||'');if(!docId||ix.Data==null)continue;
      let payload={};try{payload=JSON.parse(row[ix.Data]||'{}');}catch(e){}
      const key=String(payload.docKey||spec.key),unique=key+'|'+docId;if(seen[unique])continue;
      const html=String(payload.html||'');if(!html.trim())continue;
      const fields=payload.fields||{},sid=String(fields.StudentID||row[ix.StudentID]||row[ix.RefID]||docId);
      try{
        const result=saveAdmissionPdfArchive2026(token,key,docId,Object.assign({},fields,{StudentID:sid}),html);
        if(result&&result.ok){seen[unique]=true;created++;}
      }catch(e){}
    }
  });
}
function listAllDocuments2026(token,query){
  auth_(token);
  try{archiveExistingDocumentBuilderHistory2026_(token);}catch(archiveHistoryError){}
  const ss=mediaSpreadsheetForToken2026_(token),q=String(query||'').trim().toLowerCase(),out=[],seen={};
  const push=function(o){
    o=o||{};const url=String(o.PdfUrl||o.DriveUrl||o.Url||'').trim();if(!url)return;
    const key=String(o.PdfFileId||o.DriveFileId||url);if(seen[key])return;seen[key]=true;
    const item={ArchiveID:String(o.ArchiveID||o.FileID||o.ServiceID||o.DocumentID||''),DocType:String(o.DocType||o.Title||o.Type||'ডকুমেন্ট'),RefID:String(o.RefID||o.PersonID||o.StudentID||o.FileID||o.ServiceID||o.DocumentID||''),StudentID:String(o.StudentID||o.PersonID||''),Name:String(o.Name||o.NameBN||o.Title||''),Class:String(o.Class||''),CreatedAt:String(o.CreatedAt||o.IssueDate||o.Date||''),UpdatedAt:String(o.UpdatedAt||o.CreatedAt||o.IssueDate||o.Date||''),PdfUrl:url,DownloadUrl:String(o.DownloadUrl||o.DriveDownloadUrl||url),SourceType:String(o.SourceType||'')};
    if(q&&[item.ArchiveID,item.DocType,item.RefID,item.StudentID,item.Name,item.Class,item.SourceType].join(' ').toLowerCase().indexOf(q)<0)return;
    out.push(item);
  };
  const pdfSh=ss.getSheetByName('SAVED_PDFS');
  if(pdfSh&&pdfSh.getLastRow()>1){const v=pdfSh.getDataRange().getValues(),h=v[0].map(String);v.slice(1).forEach(function(r){const o={};h.forEach(function(k,i){o[k]=r[i] instanceof Date?Utilities.formatDate(r[i],APP.timezone,'yyyy-MM-dd HH:mm:ss'):r[i];});if(String(o.Status||'ACTIVE').toUpperCase()==='ACTIVE')push(Object.assign({},o,{SourceType:'SAVED_PDFS'}));});}
  const onlineSh=ss.getSheetByName(SHEETS.ONLINE_SERVICES);
  if(onlineSh&&onlineSh.getLastRow()>1){const v=onlineSh.getDataRange().getValues(),h=v[0].map(String);v.slice(1).forEach(function(r){const o={};h.forEach(function(k,i){o[k]=r[i] instanceof Date?Utilities.formatDate(r[i],APP.timezone,'yyyy-MM-dd HH:mm:ss'):r[i];});if(String(o.Status||'ACTIVE').toUpperCase()!=='ACTIVE'||!o.PdfUrl)return;let data={};try{data=JSON.parse(o.Data||'{}');}catch(e){}push({ArchiveID:o.ServiceID,DocType:o.Title||o.DocKey,RefID:o.PersonID||o.ServiceID,StudentID:o.PersonID,Name:o.Name||data.NameBN||data.NameEN,Class:data.Class,PdfFileId:o.PdfFileId,PdfUrl:o.PdfUrl,DownloadUrl:o.PdfUrl,CreatedAt:o.CreatedAt||o.IssueDate,UpdatedAt:o.CreatedAt||o.IssueDate,SourceType:'ONLINE_SERVICES'});});}
  const filesSh=ensureSheet_(ss,SHEETS.FILES,HEADERS.FILES.concat(['DriveFileId','DriveUrl','DriveDownloadUrl']));
  if(filesSh.getLastRow()>1){
    const v=filesSh.getDataRange().getValues(),h=v[0].map(String),idx={};h.forEach(function(k,i){idx[k]=i;});
    v.slice(1).reverse().slice(0,500).forEach(function(r,ri){
      const get=function(k){return idx[k]==null?'':r[idx[k]];};
      if(String(get('Status')||'ACTIVE').toUpperCase()!=='ACTIVE')return;
      const name=String(get('Name')||''),fid=String(get('FileID')||''),type=String(get('Type')||'ফাইল');
      let url=String(get('DriveUrl')||''),download=String(get('DriveDownloadUrl')||''),driveId=String(get('DriveFileId')||''),raw=String(get('DataURL')||'');
      if(!url&&/^https?:\/\//i.test(raw)){url=raw;download=raw;}
      if(!url&&raw.indexOf('data:')===0){const stored=allDocumentsStoreDriveFile2026_(token,raw,name||fid,String(get('MimeType')||''));if(stored.ok){url=stored.url;download=stored.downloadUrl;driveId=stored.fileId;const rowNum=v.length-ri;if(idx.DriveFileId!=null)filesSh.getRange(rowNum,idx.DriveFileId+1).setValue(driveId);if(idx.DriveUrl!=null)filesSh.getRange(rowNum,idx.DriveUrl+1).setValue(url);if(idx.DriveDownloadUrl!=null)filesSh.getRange(rowNum,idx.DriveDownloadUrl+1).setValue(download);}}
      push({ArchiveID:fid,DocType:type||'ফাইল',RefID:fid,Name:name,Class:String(get('Folder')||''),CreatedAt:get('CreatedAt'),UpdatedAt:get('CreatedAt'),DriveFileId:driveId,DriveUrl:url,DriveDownloadUrl:download,SourceType:'FILES'});
    });
  }
  out.sort(function(a,b){return String(b.UpdatedAt||b.CreatedAt||'').localeCompare(String(a.UpdatedAt||a.CreatedAt||''));});
  return {ok:true,rows:out.slice(0,500),count:out.length};
}
/* ===== END UNIFIED ALL DOCUMENTS SERVER STORAGE ===== */

/* ===== Institution introduction, committee and per-person photos — 2026 ===== */
function institutionProfileSheet2026_(){
  const ss=SpreadsheetApp.getActiveSpreadsheet();
  return ensureSheet_(ss,'INSTITUTION_PROFILE_2026',['Key','Name','Role','PhotoUrl','UpdatedAt','Text']);
}
function institutionPhotoFolder2026_(){
  const props=PropertiesService.getScriptProperties(),key='INSTITUTION_PROFILE_PHOTO_FOLDER_ID_2026',existing=props.getProperty(key);
  if(existing){try{return DriveApp.getFolderById(existing);}catch(e){}}
  const folder=DriveApp.createFolder('Jannatul Baqi Institution Profile Photos 2026');props.setProperty(key,folder.getId());return folder;
}
function getInstitutionProfile2026(token){
  auth_(token); requireFeature_(token,'intro');if(!isSuperAdmin_(token))return {ok:false,message:'শুধু Super Admin প্রতিষ্ঠান পরিচিতি সম্পাদনা করতে পারবেন।'};
  const sh=institutionProfileSheet2026_(),rows=sh.getDataRange().getValues();let history='';const people=[];
  for(let i=1;i<rows.length;i++){const row=rows[i],key=String(row[0]||'');if(key==='HISTORY')history=String(row[5]||'');else if(key)people.push({id:key,name:String(row[1]||''),group:String(row[2]||''),photoUrl:String(row[3]||''),contribution:String(row[5]||'')});}
  return {ok:true,history:history,people:people};
}

function getInstitutionDocumentary2026(token){
  auth_(token); requireFeature_(token,'intro');
  const sh=institutionProfileSheet2026_();
  const rows=sh.getDataRange().getValues();
  const people=[];
  for(let i=1;i<rows.length;i++){
    const row=rows[i],key=String(row[0]||'');
    if(key&&key!=='HISTORY'&&String(row[1]||'').trim()){
      people.push({id:key,name:String(row[1]||''),group:String(row[2]||''),photoUrl:String(row[3]||''),contribution:String(row[5]||'')});
    }
  }
  return {ok:true,people:people};
}
function saveInstitutionPhoto2026(token,personId,dataUrl,fileName,mimeType){
  auth_(token); requireFeature_(token,'intro');if(!isSuperAdmin_(token))return {ok:false,message:'শুধু Super Admin ছবি সংরক্ষণ করতে পারবেন。'};
  personId=String(personId||'').replace(/[^a-zA-Z0-9_-]/g,'');dataUrl=String(dataUrl||'');
  const match=dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,([A-Za-z0-9+/=]+)$/);
  if(!personId||!match)return {ok:false,message:'ছবির তথ্য সঠিক নয়।'};
  const bytes=Utilities.base64Decode(match[2]);if(bytes.length>2*1024*1024)return {ok:false,message:'ছবিটি 2 MB-এর বেশি; ছোট ছবি নির্বাচন করুন।'};
  const ext=(match[1].split('/')[1]||'jpeg').replace(/[^a-zA-Z0-9]/g,'').toLowerCase();
  const safeName=String(fileName||personId).replace(/\\/g,'_').replace(/[\/:*?"<>|]/g,'_').slice(0,90);
  const blob=Utilities.newBlob(bytes,match[1],safeName+'-'+Date.now()+'.'+ext);
  const file=institutionPhotoFolder2026_().createFile(blob);try{file.setSharing(DriveApp.Access.ANYONE_WITH_LINK,DriveApp.Permission.VIEW);}catch(e){}
  return {ok:true,url:'https://drive.google.com/uc?export=view&id='+encodeURIComponent(file.getId()),fileId:file.getId()};
}
function saveInstitutionMember2026(token,payload){
  auth_(token); requireFeature_(token,'intro');if(!isSuperAdmin_(token))return {ok:false,message:'শুধু Super Admin নতুন সদস্য যুক্ত করতে পারবেন।'};
  payload=payload||{};
  const id=String(payload.id||'').replace(/[^a-zA-Z0-9_-]/g,'');
  const name=String(payload.name||'').trim().slice(0,160);
  const role=String(payload.group||'').trim().slice(0,100);
  const contribution=String(payload.contribution||'').trim().slice(0,1200);
  const photoUrl=String(payload.photoUrl||'').trim();
  if(!/^member_[0-9]+$/.test(id)||!name||!role||!contribution||!photoUrl)return {ok:false,message:'নাম, পদবী, ফটো ও অবদান—সব তথ্য দিতে হবে।'};
  const sh=institutionProfileSheet2026_(),values=sh.getDataRange().getValues();
  if(values.some(function(row){return String(row[0]||'')===id;}))return {ok:false,message:'এই সদস্য আইডি আগে থেকেই রয়েছে।'};
  sh.appendRow([id,name,role,photoUrl,now_(),contribution]);
  log_(sessionUser_(token),'create','INSTITUTION_PROFILE_2026',name+' — '+role+' নতুন সদস্য যুক্ত');
  return {ok:true,message:'নতুন সদস্য সংরক্ষণ হয়েছে।'};
}

function saveInstitutionProfile2026(token,payload){
  auth_(token); requireFeature_(token,'intro');if(!isSuperAdmin_(token))return {ok:false,message:'শুধু Super Admin প্রতিষ্ঠান পরিচিতি সংরক্ষণ করতে পারবেন।'};
  payload=payload||{};const history=String(payload.history||'').trim(),people=Array.isArray(payload.people)?payload.people:[];
  const sh=institutionProfileSheet2026_(),now=now_(),existing=sh.getDataRange().getValues(),rows=[['HISTORY','প্রতিষ্ঠানের সংক্ষিপ্ত ইতিহাস','পরিচিতি','',now,history]];
  people.forEach(function(p){p=p||{};const id=String(p.id||'').replace(/[^a-zA-Z0-9_-]/g,'');if(!id)return;rows.push([id,String(p.name||'').trim(),String(p.group||''),String(p.photoUrl||''),now,'']);});
  existing.slice(1).forEach(function(row){const id=String(row[0]||'');if(id.indexOf('member_')===0)rows.push(row.slice(0,6));});
  if(sh.getLastRow()>1)sh.getRange(2,1,sh.getLastRow()-1,sh.getLastColumn()).clearContent();
  sh.getRange(2,1,rows.length,6).setValues(rows);
  log_(sessionUser_(token),'update','INSTITUTION_PROFILE_2026','প্রতিষ্ঠান পরিচিতি ও ব্যক্তিদের ছবি/তথ্য সংরক্ষণ');
  return {ok:true,message:'প্রতিষ্ঠান পরিচিতি সংরক্ষণ হয়েছে।'};
}


/* ===== KERANIGANJ REGIONAL BOARD PORTAL DATA — 2026-11-09 ===== */
const BOARD_PORTAL_HEADERS_20261109 = {
  BOARD_MADRASAS:['Serial','MadrasaID','Name','BoardRegNo','Principal','Address','Mobile','Email','Status','CreatedAt'],
  BOARD_EXAMINEES:['Serial','ExamRegID','Name','Father','Madrasa','ClassName','Exam','Mobile','Status','Result','CreatedAt'],
  BOARD_PAYMENTS:['Serial','PaymentID','Name','Type','Amount','Method','Reference','Status','CreatedAt'],
  BOARD_EXPENSES:['Serial','ExpenseID','Category','Amount','Note','CreatedAt'],
  BOARD_MEMBERS:['Serial','MemberID','Group','Name','Role','Photo','Contribution','Sort','Status','CreatedAt'],
  BOARD_NEWS:['Serial','NewsID','Title','Body','Status','CreatedAt']
};
function ensureBoardPortalSheets_20261109(){
  var ss=SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(BOARD_PORTAL_HEADERS_20261109).forEach(function(n){ensureSheet_(ss,n,BOARD_PORTAL_HEADERS_20261109[n])});
  return ss;
}
function boardPortalRows_20261109(name){
  var sh=ensureBoardPortalSheets_20261109().getSheetByName(name);
  if(!sh||sh.getLastRow()<2)return [];
  var values=sh.getDataRange().getValues(),headers=values[0].map(String);
  return values.slice(1).map(function(row){var o={};headers.forEach(function(h,i){o[h]=row[i] instanceof Date?Utilities.formatDate(row[i],APP.timezone,'yyyy-MM-dd HH:mm:ss'):row[i]});return o});
}
function boardPortalText_20261109(v,max){
  return String(v==null?'':v).trim().replace(/[<>]/g,'').slice(0,max||250);
}
function boardPortalNextId_20261109(prefix,sh){
  return prefix+'-'+String(Math.max(1,sh.getLastRow())).padStart(5,'0');
}
function getBoardPortalData(){
  try{
    ensureBoardPortalSheets_20261109();
    var mad=boardPortalRows_20261109('BOARD_MADRASAS');
    var exams=boardPortalRows_20261109('BOARD_EXAMINEES');
    var pays=boardPortalRows_20261109('BOARD_PAYMENTS');
    var expenses=boardPortalRows_20261109('BOARD_EXPENSES');
    var passed=exams.filter(function(x){return /^(PASS|PASSED|উত্তীর্ণ)$/i.test(String(x.Result||x.Status||'').trim())}).length;
    var paid=pays.filter(function(x){return /^(PAID|SUCCESS|সফল)$/i.test(String(x.Status||''))});
    var income=paid.reduce(function(a,x){return a+(Number(x.Amount)||0)},0);
    var expense=expenses.reduce(function(a,x){return a+(Number(x.Amount)||0)},0);
    var members=boardPortalRows_20261109('BOARD_MEMBERS').filter(function(x){return String(x.Status||'ACTIVE').toUpperCase()!=='HIDDEN'}).sort(function(a,b){return (Number(a.Sort)||999)-(Number(b.Sort)||999)}).map(function(x){return {group:x.Group||'বোর্ড',name:x.Name||'',role:x.Role||'',photo:x.Photo||'',contribution:x.Contribution||''}});
    var news=boardPortalRows_20261109('BOARD_NEWS').filter(function(x){return String(x.Status||'ACTIVE').toUpperCase()==='ACTIVE'}).slice(-10).reverse().map(function(x){return {title:x.Title||''}});
    return {ok:true,stats:{madrasas:mad.length,examinees:exams.length,passRate:exams.length?Math.round(passed*100/exams.length):0,income:income,expense:expense},members:members,news:news};
  }catch(e){return {ok:false,message:String(e&&e.message||e)}}
}
function registerBoardMadrasa(data){
  try{
    data=data||{};
    var name=boardPortalText_20261109(data.name,180),principal=boardPortalText_20261109(data.principal,120),address=boardPortalText_20261109(data.address,500),mobile=boardPortalText_20261109(data.mobile,30);
    if(!name||!principal||!address||!mobile)return {ok:false,message:'মাদ্রাসার নাম, মুহতামিম, ঠিকানা ও মোবাইল আবশ্যক।'};
    var ss=ensureBoardPortalSheets_20261109(),sh=ss.getSheetByName('BOARD_MADRASAS'),id=boardPortalNextId_20261109('KB-MR',sh);
    var lock=LockService.getScriptLock();lock.waitLock(10000);
    try{sh.appendRow([sh.getLastRow(),id,name,boardPortalText_20261109(data.boardRegNo,80),principal,address,mobile,boardPortalText_20261109(data.email,120),'PENDING',now_()]);}
    finally{lock.releaseLock()}
    return {ok:true,id:id,message:'মাদ্রাসা নিবন্ধনের আবেদন জমা হয়েছে। বোর্ড যাচাইয়ের অপেক্ষায় আছে।'};
  }catch(e){return {ok:false,message:String(e&&e.message||e)}}
}
function registerBoardExaminee(data){
  try{
    data=data||{};
    var name=boardPortalText_20261109(data.name,150),madrasa=boardPortalText_20261109(data.madrasa,180),cls=boardPortalText_20261109(data.className,80),exam=boardPortalText_20261109(data.exam,100);
    if(!name||!madrasa||!cls||!exam)return {ok:false,message:'নাম, মাদ্রাসা, শ্রেণি ও পরীক্ষার নাম আবশ্যক।'};
    var ss=ensureBoardPortalSheets_20261109(),sh=ss.getSheetByName('BOARD_EXAMINEES'),id=boardPortalNextId_20261109('KB-EX',sh);
    var lock=LockService.getScriptLock();lock.waitLock(10000);
    try{sh.appendRow([sh.getLastRow(),id,name,boardPortalText_20261109(data.father,150),madrasa,cls,exam,boardPortalText_20261109(data.mobile,30),'PENDING','',now_()]);}
    finally{lock.releaseLock()}
    return {ok:true,id:id,message:'পরীক্ষার্থী নিবন্ধনের আবেদন জমা হয়েছে।'};
  }catch(e){return {ok:false,message:String(e&&e.message||e)}}
}
function submitBoardPayment(data){
  try{
    data=data||{};
    var name=boardPortalText_20261109(data.name,150),type=boardPortalText_20261109(data.type,100),amount=Number(data.amount)||0,method=boardPortalText_20261109(data.method,40);
    if(!name||!type||amount<=0||!method)return {ok:false,message:'নাম, ফি-এর ধরন, সঠিক পরিমাণ ও পেমেন্ট মাধ্যম দিন।'};
    var ss=ensureBoardPortalSheets_20261109(),sh=ss.getSheetByName('BOARD_PAYMENTS'),id=boardPortalNextId_20261109('KB-PAY',sh);
    var lock=LockService.getScriptLock();lock.waitLock(10000);
    try{sh.appendRow([sh.getLastRow(),id,name,type,amount,method,boardPortalText_20261109(data.reference,100),'PENDING',now_()]);}
    finally{lock.releaseLock()}
    return {ok:true,id:id,message:'পেমেন্ট তথ্য জমা হয়েছে; বোর্ড কর্তৃক যাচাইয়ের পর পরিশোধ নিশ্চিত হবে।'};
  }catch(e){return {ok:false,message:String(e&&e.message||e)}}
}
function getBoardPublicLists(type){
  try{
    var rows,items;
    if(String(type)==='madrasa'){
      rows=boardPortalRows_20261109('BOARD_MADRASAS');
      items=rows.map(function(x){return {id:x.MadrasaID,name:x.Name,address:x.Address,status:x.Status==='APPROVED'?'অনুমোদিত':'যাচাইাধীন'}})
    }else if(String(type)==='examinee'){
      rows=boardPortalRows_20261109('BOARD_EXAMINEES');
      items=rows.map(function(x){return {id:x.ExamRegID,name:x.Name,madrasa:x.Madrasa,className:x.ClassName,exam:x.Exam}})
    }else return {ok:false,message:'তালিকার ধরন সঠিক নয়।'};
    return {ok:true,rows:items.slice(-500).reverse()};
  }catch(e){return {ok:false,message:String(e&&e.message||e)}}
}
function getBoardPublicResultLegacy_20261109(id){
  try{
    ensureBoardExamSheets20261114_();
    id=boardPortalText_20261109(id,60);
    if(!id)return {ok:false,message:'পরীক্ষার্থী নিবন্ধন আইডি দিন।'};
    var rows=boardPortalRows_20261109('BOARD_EXAMINEES'),r=rows.find(function(x){return String(x.ExamRegID||'').toLowerCase()===id.toLowerCase()});
    if(!r)return {ok:false,message:'এই আইডিতে কোনো পরীক্ষার্থী পাওয়া যায়নি।'};
    if(!r.Result)return {ok:false,message:'এই পরীক্ষার্থীর ফলাফল এখনো বোর্ড কর্তৃক প্রকাশিত হয়নি।'};
    return {ok:true,name:r.Name,madrasa:r.Madrasa,exam:r.Exam,result:r.Result};
  }catch(e){return {ok:false,message:String(e&&e.message||e)}}
}
/* ===== END KERANIGANJ REGIONAL BOARD PORTAL DATA ===== */

/* ===== REGIONAL BOARD EXAM CONTROL — SECRETARY + SUPER ADMIN / 2026-11-14 ===== */
const BOARD_EXAM_HEADERS_20261114 = {
  BOARD_SECRETARIES:['Serial','Username','Name','Status','AssignedBy','AssignedAt','UpdatedAt'],
  BOARD_EXAMS:['Serial','ExamID','Exam','ClassName','AcademicYear','SubjectsJSON','Status','CreatedBy','CreatedAt','UpdatedBy','UpdatedAt'],
  BOARD_EXAM_MARKS:['Serial','ExamRegID','Exam','ClassName','AcademicYear','SubjectData','Total','GPA','Grade','Published','UpdatedBy','UpdatedAt','PublishedBy','PublishedAt']
};
function ensureBoardExamSheets20261114_(){
  var ss=SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(BOARD_EXAM_HEADERS_20261114).forEach(function(n){ensureSheet_(ss,n,BOARD_EXAM_HEADERS_20261114[n]);});
  return ss;
}
function boardExamActor20261114_(token){
  token=String(token||'');
  var cache=CacheService.getScriptCache(),cached=token?cache.get('BOARD_EXAM_SESSION_'+token):'';
  if(cached){
    if(boardExamConfigValue20261114_('BOARD_EXAM_GATE_ENABLED')!=='YES')throw new Error('BOARD_EXAM_ACCESS_DENIED: Super Admin বোর্ড পরীক্ষা প্যানেল বন্ধ করেছেন।');
    var session={};try{session=JSON.parse(cached);}catch(e){}
    if(session&&session.username)return {ok:true,root:false,username:session.username,name:session.name||'অনুমোদিত মহাসচিব'};
  }
  var session=auth_(token),username=String(session.username||'').trim();
  var account=findBy_(SHEETS.ADMINS,'Username',username)||{};
  var role=String(account.Role||'').toUpperCase().replace(/[\s-]+/g,'_');
  var root=String(session.accountType||'admin')!=='madrasa'&&
    (role==='SUPER_ADMIN'||role==='SUPERADMIN'||username.toLowerCase()==='superadmin');
  if(root)return {ok:true,root:true,username:username,name:String(account.NameBN||account.Name||username)};
  throw new Error('BOARD_EXAM_ACCESS_DENIED: পরীক্ষা পরিচালনার জন্য Super Admin অনুমোদিত বোর্ড পাসওয়ার্ড প্রয়োজন।');
}
function boardExamConfigValue20261114_(key){
  var row=findBy_('CONFIG','Key',key)||{};
  return String(row.Value||'');
}
function setBoardExamConfigValue20261114_(key,value){
  var ss=SpreadsheetApp.getActiveSpreadsheet(),sh=ss.getSheetByName('CONFIG');
  if(!sh)sh=ensureSheet_(ss,'CONFIG',['Key','Value','UpdatedAt']);
  var rows=sh.getDataRange().getValues(),row=-1;
  for(var i=1;i<rows.length;i++){if(String(rows[i][0])===key){row=i+1;break;}}
  if(row<0)sh.appendRow([key,String(value),now_()]);
  else sh.getRange(row,2,1,2).setValues([[String(value),now_()]]);
}
function boardExamPinHash20261114_(pin){
  var bytes=Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,'JB-BOARD-EXAM-2026|'+String(pin),Utilities.Charset.UTF_8);
  return bytes.map(function(b){var v=(b<0?b+256:b).toString(16);return v.length===1?'0'+v:v;}).join('');
}
function verifyBoardExamPasscode20261114(pin){
  try{
    pin=String(pin||'').trim();
    if(!/^\d{4,12}$/.test(pin))return {ok:false,message:'৪ থেকে ১২ সংখ্যার বোর্ড পাসওয়ার্ড দিন।'};
    if(boardExamConfigValue20261114_('BOARD_EXAM_GATE_ENABLED')!=='YES')return {ok:false,message:'বোর্ড পরীক্ষা প্যানেল এখনো Super Admin কর্তৃক অনুমোদিত/সক্রিয় হয়নি।'};
    var saved=boardExamConfigValue20261114_('BOARD_EXAM_GATE_PIN_HASH');
    if(!saved||saved!==boardExamPinHash20261114_(pin))return {ok:false,message:'বোর্ড পাসওয়ার্ড সঠিক নয়।'};
    var token='BEX-'+Utilities.getUuid().replace(/-/g,'');
    CacheService.getScriptCache().put('BOARD_EXAM_SESSION_'+token,JSON.stringify({username:'BOARD_SECRETARY',name:'আঞ্চলিক শিক্ষাবোর্ড মহাসচিব'}),1800);
    return {ok:true,token:token,name:'আঞ্চলিক শিক্ষাবোর্ড মহাসচিব',message:'বোর্ড পরীক্ষা পরিচালনা প্যানেলে প্রবেশ অনুমোদিত হয়েছে।'};
  }catch(e){return {ok:false,message:String(e&&e.message||e)}}
}
function setBoardExamGate20261114(token,enabled,pin){
  try{
    var session=auth_(token),username=String(session.username||'').trim(),account=findBy_(SHEETS.ADMINS,'Username',username)||{};
    var role=String(account.Role||'').toUpperCase().replace(/[\s-]+/g,'_');
    var root=String(session.accountType||'admin')!=='madrasa'&&(role==='SUPER_ADMIN'||role==='SUPERADMIN'||username.toLowerCase()==='superadmin');
    if(!root)return {ok:false,message:'শুধু Super Admin বোর্ড পরীক্ষা প্যানেল অনুমোদন বা বন্ধ করতে পারবেন।'};
    if(enabled){
      pin=String(pin||'').trim();
      if(!/^\d{4,12}$/.test(pin))return {ok:false,message:'৪ থেকে ১২ সংখ্যার পাসওয়ার্ড নির্ধারণ করুন।'};
      setBoardExamConfigValue20261114_('BOARD_EXAM_GATE_PIN_HASH',boardExamPinHash20261114_(pin));
      setBoardExamConfigValue20261114_('BOARD_EXAM_GATE_ENABLED','YES');
    }else setBoardExamConfigValue20261114_('BOARD_EXAM_GATE_ENABLED','NO');
    log_(username,enabled?'board-exam-gate-enabled':'board-exam-gate-disabled','CONFIG','BOARD_EXAM_GATE');
    return {ok:true,message:enabled?'বোর্ড পরীক্ষা প্যানেল অনুমোদিত ও সক্রিয় হয়েছে।':'বোর্ড পরীক্ষা প্যানেল বন্ধ করা হয়েছে।'};
  }catch(e){return {ok:false,message:String(e&&e.message||e)}}
}
function setBoardSecretary20261114(token,username,active){
  try{
    var actor=boardExamActor20261114_(token);
    if(!actor.root)return {ok:false,message:'শুধু Super Admin মহাসচিব নিয়োগ বা দায়িত্ব বাতিল করতে পারবেন।'};
    username=boardPortalText_20261109(username,100);
    if(!username)return {ok:false,message:'মহাসচিবের Admin Username লিখুন।'};
    var admin=findBy_(SHEETS.ADMINS,'Username',username);
    if(!admin)return {ok:false,message:'এই Username ADMINS শিটে পাওয়া যায়নি। আগে Admin অ্যাকাউন্ট তৈরি করুন।'};
    var ss=ensureBoardExamSheets20261114_(),sh=ss.getSheetByName('BOARD_SECRETARIES');
    var rows=boardPortalRows_20261109('BOARD_SECRETARIES');
    var found=rows.find(function(x){return String(x.Username||'').toLowerCase()===username.toLowerCase();});
    var status=active===false?'SUSPENDED':'ACTIVE',now=now_();
    if(found){
      var row=rows.indexOf(found)+2,headers=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(String);
      sh.getRange(row,headers.indexOf('Status')+1).setValue(status);
      sh.getRange(row,headers.indexOf('UpdatedAt')+1).setValue(now);
    }else{
      sh.appendRow([sh.getLastRow(),username,String(admin.NameBN||admin.Name||username),status,actor.username,now,now]);
    }
    log_(actor.username,'board-secretary-'+status.toLowerCase(),'BOARD_SECRETARIES',username);
    return {ok:true,message:status==='ACTIVE'?'মহাসচিবের পরীক্ষা পরিচালনার দায়িত্ব সক্রিয় হয়েছে।':'মহাসচিবের পরীক্ষা পরিচালনার দায়িত্ব স্থগিত হয়েছে।'};
  }catch(e){return {ok:false,message:String(e&&e.message||e)}}
}
function getBoardExamManagerData20261114(token){
  try{
    var actor=boardExamActor20261114_(token);ensureBoardExamSheets20261114_();
    var exams=boardPortalRows_20261109('BOARD_EXAMS').filter(function(x){return String(x.Status||'ACTIVE').toUpperCase()!=='CANCELLED';}).map(function(x){
      var subjects=[];try{subjects=JSON.parse(x.SubjectsJSON||'[]');}catch(e){}
      return {id:x.ExamID,exam:x.Exam,className:x.ClassName,academicYear:String(x.AcademicYear||''),subjects:subjects,status:x.Status||'ACTIVE'};
    });
    var secretaries=actor.root?boardPortalRows_20261109('BOARD_SECRETARIES').map(function(x){return {username:x.Username,name:x.Name,status:x.Status};}):[];
    return {ok:true,actor:{name:actor.name,root:actor.root},exams:exams,secretaries:secretaries};
  }catch(e){return {ok:false,message:String(e&&e.message||e)}}
}
function saveBoardExamSetup20261114(token,data){
  try{
    var actor=boardExamActor20261114_(token);data=data||{};
    var exam=boardPortalText_20261109(data.exam,120),cls=boardPortalText_20261109(data.className,80),year=boardPortalText_20261109(data.academicYear,12);
    var subjects=(Array.isArray(data.subjects)?data.subjects:[]).map(function(x){return boardPortalText_20261109(x,100);}).filter(Boolean);
    if(!exam||!cls||!year||!subjects.length)return {ok:false,message:'পরীক্ষা, শ্রেণি/জামাত, শিক্ষাবর্ষ ও অন্তত একটি বিষয় দিন।'};
    if(new Set(subjects).size!==subjects.length)return {ok:false,message:'একই বিষয় একাধিকবার দেওয়া হয়েছে।'};
    var sh=ensureBoardExamSheets20261114_().getSheetByName('BOARD_EXAMS'),rows=boardPortalRows_20261109('BOARD_EXAMS');
    var found=rows.find(function(x){return String(x.Exam||'')===exam&&String(x.ClassName||'')===cls&&String(x.AcademicYear||'')===year;});
    var now=now_(),json=JSON.stringify(subjects);
    if(found){
      var r=rows.indexOf(found)+2,headers=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(String);
      if(String(found.Status||'').toUpperCase()==='PUBLISHED'&&!actor.root)return {ok:false,message:'ফলাফল প্রকাশিত হয়েছে। পরিবর্তনের জন্য Super Admin-এর অনুমতি প্রয়োজন।'};
      sh.getRange(r,headers.indexOf('SubjectsJSON')+1).setValue(json);
      sh.getRange(r,headers.indexOf('UpdatedBy')+1).setValue(actor.username);
      sh.getRange(r,headers.indexOf('UpdatedAt')+1).setValue(now);
    }else{
      sh.appendRow([sh.getLastRow(),'KB-EXAM-'+Utilities.getUuid().slice(0,8).toUpperCase(),exam,cls,year,json,'ACTIVE',actor.username,now,actor.username,now]);
    }
    return {ok:true,message:'পরীক্ষার বিষয় ও সেটআপ সংরক্ষণ হয়েছে।'};
  }catch(e){return {ok:false,message:String(e&&e.message||e)}}
}
function setBoardExamineeStatus20261114(token,examRegId,status){
  try{
    var actor=boardExamActor20261114_(token);
    examRegId=boardPortalText_20261109(examRegId,60);status=String(status||'').toUpperCase();
    if(!examRegId||['APPROVED','REJECTED','PENDING'].indexOf(status)<0)return {ok:false,message:'পরীক্ষার্থী বা অনুমোদনের অবস্থা সঠিক নয়।'};
    var sh=ensureBoardPortalSheets_20261109().getSheetByName('BOARD_EXAMINEES'),rows=boardPortalRows_20261109('BOARD_EXAMINEES');
    var found=rows.find(function(x){return String(x.ExamRegID||'').toLowerCase()===examRegId.toLowerCase();});
    if(!found)return {ok:false,message:'পরীক্ষার্থী পাওয়া যায়নি।'};
    var row=rows.indexOf(found)+2,headers=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(String);
    sh.getRange(row,headers.indexOf('Status')+1).setValue(status);
    return {ok:true,message:status==='APPROVED'?'পরীক্ষার্থী অনুমোদিত হয়েছে।':status==='REJECTED'?'পরীক্ষার্থীর আবেদন বাতিল হয়েছে।':'পরীক্ষার্থীর অবস্থা অপেক্ষমাণ করা হয়েছে।'};
  }catch(e){return {ok:false,message:String(e&&e.message||e)}}
}
function getBoardExamCandidates20261114(token,exam,cls,year){
  try{
    boardExamActor20261114_(token);
    exam=boardPortalText_20261109(exam,120);cls=boardPortalText_20261109(cls,80);year=boardPortalText_20261109(year,12);
    var candidates=boardPortalRows_20261109('BOARD_EXAMINEES').filter(function(x){
      return String(x.Exam||'')===exam&&String(x.ClassName||'')===cls&&String(x.Status||'').toUpperCase()==='APPROVED';
    });
    var marks=boardPortalRows_20261109('BOARD_EXAM_MARKS').filter(function(x){return String(x.Exam||'')===exam&&String(x.ClassName||'')===cls&&String(x.AcademicYear||'')===year;});
    var byId={};marks.forEach(function(x){try{byId[String(x.ExamRegID)]={subjects:JSON.parse(x.SubjectData||'{}'),total:x.Total,gpa:x.GPA,grade:x.Grade,published:String(x.Published||'NO')==='YES'};}catch(e){}});
    return {ok:true,candidates:candidates.map(function(x){return {id:x.ExamRegID,name:x.Name,father:x.Father,madrasa:x.Madrasa,className:x.ClassName,exam:x.Exam,status:x.Status,marks:byId[String(x.ExamRegID)]||{subjects:{},published:false}};})};
  }catch(e){return {ok:false,message:String(e&&e.message||e)}}
}
function saveBoardExamMarks20261114(token,exam,cls,year,subject,marks,maxMark){
  try{
    var actor=boardExamActor20261114_(token);
    exam=boardPortalText_20261109(exam,120);cls=boardPortalText_20261109(cls,80);year=boardPortalText_20261109(year,12);subject=boardPortalText_20261109(subject,100);
    maxMark=Number(maxMark);if(!exam||!cls||!year||!subject||!Array.isArray(marks)||!marks.length||!isFinite(maxMark)||maxMark<=0||maxMark>1000)return {ok:false,message:'পরীক্ষা, শ্রেণি, শিক্ষাবর্ষ, বিষয়, পরীক্ষার্থী ও পূর্ণমান যাচাই করুন।'};
    var setup=boardPortalRows_20261109('BOARD_EXAMS').find(function(x){return String(x.Exam||'')===exam&&String(x.ClassName||'')===cls&&String(x.AcademicYear||'')===year;});
    if(!setup||String(setup.Status||'').toUpperCase()==='CANCELLED')return {ok:false,message:'এই পরীক্ষা/শ্রেণি/শিক্ষাবর্ষের সেটআপ নেই। আগে পরীক্ষা সেটআপ সংরক্ষণ করুন।'};
    var subjects=JSON.parse(setup.SubjectsJSON||'[]');if(subjects.indexOf(subject)<0)return {ok:false,message:'এই বিষয়টি পরীক্ষার সেটআপে নেই।'};
    var approved=boardPortalRows_20261109('BOARD_EXAMINEES').filter(function(x){return String(x.Exam||'')===exam&&String(x.ClassName||'')===cls&&String(x.Status||'').toUpperCase()==='APPROVED';});
    var sh=ensureBoardExamSheets20261114_().getSheetByName('BOARD_EXAM_MARKS'),rows=boardPortalRows_20261109('BOARD_EXAM_MARKS'),saved=0,now=now_();
    var lock=LockService.getScriptLock();lock.waitLock(15000);
    try{
      marks.forEach(function(m){
        var id=boardPortalText_20261109(m.examRegId,60),mark=Number(m.mark);
        if(!approved.some(function(x){return String(x.ExamRegID)===id;}))throw new Error('অনুমোদিত পরীক্ষার্থী তালিকায় আইডি নেই: '+id);
        if(!isFinite(mark)||mark<0||mark>maxMark)throw new Error('নম্বর ০ থেকে '+maxMark+'-এর মধ্যে হতে হবে: '+id);
        var found=rows.find(function(x){return String(x.ExamRegID)===id&&String(x.Exam)===exam&&String(x.ClassName)===cls&&String(x.AcademicYear)===year;});
        if(found&&String(found.Published||'NO')==='YES'&&!actor.root)throw new Error('ফলাফল প্রকাশিত। সংশোধনের জন্য Super Admin-এর নিয়ন্ত্রণ প্রয়োজন।');
        var obj={};if(found){try{obj=JSON.parse(found.SubjectData||'{}');}catch(e){}}
        obj[subject]={mark:mark,maxMark:maxMark};
        var total=Object.keys(obj).reduce(function(a,k){return a+(Number(obj[k].mark)||0);},0);
        var r=found?rows.indexOf(found)+2:sh.getLastRow()+1;
        var vals=[found?found.Serial:sh.getLastRow(),id,exam,cls,year,JSON.stringify(obj),total,'','', 'NO',actor.username,now,'',''];
        if(found)sh.getRange(r,1,1,vals.length).setValues([vals]);else sh.appendRow(vals);
        saved++;
      });
    }finally{lock.releaseLock();}
    return {ok:true,saved:saved,message:saved+' জন পরীক্ষার্থীর নম্বর সংরক্ষণ হয়েছে।'};
  }catch(e){return {ok:false,message:String(e&&e.message||e)}}
}
function publishBoardExamResults20261114(token,exam,cls,year){
  try{
    var actor=boardExamActor20261114_(token);
    exam=boardPortalText_20261109(exam,120);cls=boardPortalText_20261109(cls,80);year=boardPortalText_20261109(year,12);
    var setup=boardPortalRows_20261109('BOARD_EXAMS').find(function(x){return String(x.Exam||'')===exam&&String(x.ClassName||'')===cls&&String(x.AcademicYear||'')===year;});
    if(!setup)return {ok:false,message:'পরীক্ষার সেটআপ পাওয়া যায়নি।'};
    var subjects=JSON.parse(setup.SubjectsJSON||'[]'),candidates=boardPortalRows_20261109('BOARD_EXAMINEES').filter(function(x){return String(x.Exam||'')===exam&&String(x.ClassName||'')===cls&&String(x.Status||'').toUpperCase()==='APPROVED';});
    if(!candidates.length)return {ok:false,message:'এই পরীক্ষা ও শ্রেণিতে অনুমোদিত পরীক্ষার্থী নেই।'};
    var sh=ensureBoardExamSheets20261114_().getSheetByName('BOARD_EXAM_MARKS'),rows=boardPortalRows_20261109('BOARD_EXAM_MARKS'),updates=[],missing=[];
    candidates.forEach(function(c){
      var found=rows.find(function(x){return String(x.ExamRegID)===String(c.ExamRegID)&&String(x.Exam)===exam&&String(x.ClassName)===cls&&String(x.AcademicYear)===year;});
      var obj={};if(found){try{obj=JSON.parse(found.SubjectData||'{}');}catch(e){}}
      var absent=subjects.filter(function(s){return !obj[s]||obj[s].mark===undefined;});
      if(absent.length)missing.push(c.Name+' ('+c.ExamRegID+'): '+absent.join(', '));
      else{
        var total=subjects.reduce(function(a,s){return a+Number(obj[s].mark||0);},0),max=subjects.reduce(function(a,s){return a+Number(obj[s].maxMark||100);},0);
        var pct=max?total*100/max:0,grade=pct>=80?'A+':pct>=70?'A':pct>=60?'A-':pct>=50?'B':pct>=40?'C':pct>=33?'D':'F',gpa=grade==='A+'?5:grade==='A'?4:grade==='A-'?3.5:grade==='B'?3:grade==='C'?2:grade==='D'?1:0;
        updates.push({row:rows.indexOf(found)+2,found:found,total:total,grade:grade,gpa:gpa});
      }
    });
    if(missing.length)return {ok:false,message:'সব অনুমোদিত পরীক্ষার্থীর সব বিষয়ের নম্বর পূরণ হয়নি।\n'+missing.slice(0,8).join('\n')};
    var lock=LockService.getScriptLock();lock.waitLock(15000);
    try{
      updates.forEach(function(u){
        var row=boardPortalRows_20261109('BOARD_EXAM_MARKS').find(function(x){return String(x.ExamRegID)===String(u.found.ExamRegID)&&String(x.Exam)===exam&&String(x.ClassName)===cls&&String(x.AcademicYear)===year;});
        var rr=boardPortalRows_20261109('BOARD_EXAM_MARKS').indexOf(row)+2;
        var headers=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(String);
        sh.getRange(rr,headers.indexOf('Total')+1).setValue(u.total);
        sh.getRange(rr,headers.indexOf('Grade')+1).setValue(u.grade);
        sh.getRange(rr,headers.indexOf('GPA')+1).setValue(u.gpa);
        sh.getRange(rr,headers.indexOf('Published')+1).setValue('YES');
        sh.getRange(rr,headers.indexOf('PublishedBy')+1).setValue(actor.username);
        sh.getRange(rr,headers.indexOf('PublishedAt')+1).setValue(now_());
      });
      var examRows=boardPortalRows_20261109('BOARD_EXAMS'),es=ensureBoardExamSheets20261114_().getSheetByName('BOARD_EXAMS'),e=examRows.find(function(x){return String(x.Exam)===exam&&String(x.ClassName)===cls&&String(x.AcademicYear)===year;});
      if(e){var er=examRows.indexOf(e)+2,eh=es.getRange(1,1,1,es.getLastColumn()).getValues()[0].map(String);es.getRange(er,eh.indexOf('Status')+1).setValue('PUBLISHED');es.getRange(er,eh.indexOf('UpdatedBy')+1).setValue(actor.username);es.getRange(er,eh.indexOf('UpdatedAt')+1).setValue(now_());}
    }finally{lock.releaseLock();}
    return {ok:true,published:updates.length,message:updates.length+' জন পরীক্ষার্থীর ফলাফল অনলাইনে প্রকাশ হয়েছে।'};
  }catch(e){return {ok:false,message:String(e&&e.message||e)}}
}
function getBoardPublicResult(id){
  try{
    ensureBoardExamSheets20261114_();
    id=boardPortalText_20261109(id,60);
    if(!id)return {ok:false,message:'পরীক্ষার্থী নিবন্ধন আইডি দিন।'};
    var rows=boardPortalRows_20261109('BOARD_EXAM_MARKS').filter(function(x){return String(x.ExamRegID||'').toLowerCase()===id.toLowerCase()&&String(x.Published||'').toUpperCase()==='YES';});
    if(!rows.length)return {ok:false,message:'এই পরীক্ষার্থীর ফলাফল এখনো বোর্ড কর্তৃক প্রকাশিত হয়নি।'};
    var r=rows[rows.length-1],candidate=boardPortalRows_20261109('BOARD_EXAMINEES').find(function(x){return String(x.ExamRegID||'').toLowerCase()===id.toLowerCase();}),subjects={};try{subjects=JSON.parse(r.SubjectData||'{}');}catch(e){}
    return {ok:true,name:candidate&&candidate.Name||'',father:candidate&&candidate.Father||'',madrasa:candidate&&candidate.Madrasa||'',exam:r.Exam,className:r.ClassName,academicYear:r.AcademicYear,subjects:subjects,total:r.Total,gpa:r.GPA,grade:r.Grade,result:String(r.Grade)==='F'?'অনুত্তীর্ণ':'উত্তীর্ণ'};
  }catch(e){return {ok:false,message:String(e&&e.message||e)}}
}


function getBoardPublicResultStats(){
  try{
    ensureBoardExamSheets20261114_();
    var examinees=boardPortalRows_20261109('BOARD_EXAMINEES');
    var marks=boardPortalRows_20261109('BOARD_EXAM_MARKS');
    var published=marks.filter(function(r){return String(r.Published||'').trim().toUpperCase()==='YES';});
    return {ok:true,totalExaminees:examinees.length,totalPublishedResults:published.length};
  }catch(e){return {ok:false,message:String(e&&e.message||e)}}
}

function getBoardPublicMadrasaResults(madrasaName,examName){
  try{
    ensureBoardExamSheets20261114_();
    madrasaName=boardPortalText_20261109(madrasaName,160).replace(/\s+/g,' ').trim();
    examName=boardPortalText_20261109(examName||'',120).toLowerCase();
    if(!madrasaName)return {ok:false,message:'মাদ্রাসার নাম লিখুন।'};
    var key=madrasaName.toLowerCase();
    var candidates=boardPortalRows_20261109('BOARD_EXAMINEES');
    var byId={};
    candidates.forEach(function(c){
      var name=String(c.Madrasa||'').replace(/\s+/g,' ').trim().toLowerCase();
      if(name===key)byId[String(c.ExamRegID||'').toLowerCase()]=c;
    });
    var rows=boardPortalRows_20261109('BOARD_EXAM_MARKS').filter(function(r){
      return String(r.Published||'').toUpperCase()==='YES' &&
        !!byId[String(r.ExamRegID||'').toLowerCase()] &&
        (!examName||String(r.Exam||'').toLowerCase().indexOf(examName)>=0);
    });
    var results=rows.map(function(r){
      var c=byId[String(r.ExamRegID||'').toLowerCase()],subjects={};
      try{subjects=JSON.parse(r.SubjectData||'{}')||{};}catch(e){}
      return {id:r.ExamRegID,name:c.Name||'',father:c.Father||'',madrasa:c.Madrasa||madrasaName,
        exam:r.Exam||'',className:r.ClassName||c.ClassName||'',academicYear:r.AcademicYear||'',
        subjects:subjects,total:r.Total||'',gpa:r.GPA||'',grade:r.Grade||'',
        result:String(r.Grade)==='F'?'অনুত্তীর্ণ':'উত্তীর্ণ'};
    });
    results.sort(function(a,b){return Number(b.total||0)-Number(a.total||0);});
    return {ok:true,madrasa:madrasaName,results:results.slice(0,500)};
  }catch(e){return {ok:false,message:String(e&&e.message||e)}}
}
/* ===== END REGIONAL BOARD EXAM CONTROL ===== */


function getBoardExamPendingCandidates20261114(token){
  try{
    boardExamActor20261114_(token);
    var rows=boardPortalRows_20261109('BOARD_EXAMINEES').filter(function(x){return String(x.Status||'').toUpperCase()==='PENDING';});
    return {ok:true,candidates:rows.slice(-300).reverse().map(function(x){return {id:x.ExamRegID,name:x.Name,father:x.Father,madrasa:x.Madrasa,className:x.ClassName,exam:x.Exam};})};
  }catch(e){return {ok:false,message:String(e&&e.message||e)}}
}
