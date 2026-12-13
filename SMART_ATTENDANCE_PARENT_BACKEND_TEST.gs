/*
 * SMART ATTENDANCE + PARENT PORTAL — ISOLATED TEST MODULE
 * Branch: smart-attendance-parent-voice-test-2026-12-13
 * TEST ONLY. Do not paste into production Code.gs or deploy live.
 *
 * Dependencies when later integrated into a separate TEST Apps Script copy:
 * auth_(), requireFeature_(), tenantSpreadsheetForToken_(), masterSpreadsheet_(),
 * findBy_(), normalizeBdMobile_(), SHEETS, APP.
 *
 * Safety: notifications are queued in PARENT_NOTIFY_QUEUE only. This module
 * does NOT send SMS, place calls, or invoke any external provider.
 */

const SMART_PARENT_HEADERS_2026 = {
  GUARDIAN_LINKS: ['Serial','GuardianID','StudentID','Mobile','Relationship','Consent','Status','PortalCodeHash','CreatedAt','ExpiresAt'],
  PARENT_NOTIFY_QUEUE: ['Serial','QueueID','StudentID','GuardianID','Mobile','Channel','Message','Status','Provider','CreatedAt','SentAt','LastError'],
  VOICE_QUEUE: ['Serial','QueueID','StudentID','GuardianID','Mobile','Message','VoiceKey','Status','Provider','CreatedAt','SentAt','LastError']
};

function smartParentTenantDb2026_(token) {
  const session = auth_(token);
  if (session.accountType === 'madrasa') {
    const account = findBy_(SHEETS.MADRASAS, 'Username', session.username) || {};
    if (String(account.Status || '').toUpperCase() !== 'ACTIVE') {
      throw new Error('মাদ্রাসা অ্যাকাউন্ট সক্রিয় না হওয়া পর্যন্ত এই সুবিধা চালু হবে না।');
    }
  }
  requireFeature_(token, 'attendance');
  return tenantSpreadsheetForToken_(token);
}

function ensureSmartParentSheets2026_(ss) {
  Object.keys(SMART_PARENT_HEADERS_2026).forEach(function(name) {
    let sh = ss.getSheetByName(name);
    if (!sh) sh = ss.insertSheet(name);
    const headers = SMART_PARENT_HEADERS_2026[name];
    if (sh.getLastRow() === 0) sh.appendRow(headers);
    else {
      const current = sh.getRange(1, 1, 1, Math.max(1, sh.getLastColumn())).getValues()[0].map(String);
      if (current.join('|') !== headers.join('|')) {
        throw new Error(name + ' শিটের header অপ্রত্যাশিত; নিরাপত্তার জন্য পরিবর্তন বন্ধ রাখা হয়েছে।');
      }
    }
  });
}

function smartParentHash2026_(value) {
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(value), Utilities.Charset.UTF_8);
  return Utilities.base64EncodeWebSafe(bytes).replace(/=+$/g, '');
}

function smartParentRows2026_(ss, sheetName) {
  const sh = ss.getSheetByName(sheetName);
  if (!sh || sh.getLastRow() < 2) return [];
  const values = sh.getDataRange().getValues();
  const headers = values[0].map(String);
  return values.slice(1).map(function(row) {
    const item = {};
    headers.forEach(function(key, i) { item[key] = row[i]; });
    return item;
  });
}

/** Run manually from the TEST account after confirming the test database. */
function initializeSmartParentTest2026(token) {
  const ss = smartParentTenantDb2026_(token);
  ensureSmartParentSheets2026_(ss);
  return { ok: true, message: 'পরীক্ষামূলক অভিভাবক শিট তৈরি/যাচাই হয়েছে।', spreadsheetName: ss.getName() };
}

/**
 * Admin/teacher creates a guardian link after receiving documented consent.
 * The returned portal code is shown once; store/share it securely in TEST only.
 */
function createGuardianPortalLink2026(token, studentId, mobile, relationship, consentConfirmed) {
  const ss = smartParentTenantDb2026_(token);
  ensureSmartParentSheets2026_(ss);
  if (consentConfirmed !== true) throw new Error('অভিভাবকের সম্মতি নিশ্চিত না হওয়া পর্যন্ত সংযোগ করা যাবে না।');
  const sid = String(studentId || '').trim();
  const phone = normalizeBdMobile_(mobile);
  if (!sid || !phone) throw new Error('সঠিক Student ID ও বাংলাদেশি মোবাইল নম্বর দিন।');

  const student = smartParentRows2026_(ss, SHEETS.STUDENTS).find(function(row) {
    return String(row.StudentID || '').trim() === sid;
  });
  if (!student) throw new Error('এই tenant-এর STUDENTS শিটে শিক্ষার্থী পাওয়া যায়নি।');

  const sh = ss.getSheetByName('GUARDIAN_LINKS');
  const links = smartParentRows2026_(ss, 'GUARDIAN_LINKS');
  const active = links.find(function(row) {
    return String(row.StudentID) === sid && String(row.Mobile) === phone &&
      String(row.Status).toUpperCase() === 'ACTIVE';
  });
  if (active) throw new Error('এই শিক্ষার্থী ও নম্বরের সক্রিয় অভিভাবক সংযোগ আগে থেকেই আছে।');

  const code = 'JBP-' + Utilities.getUuid().replace(/-/g, '').toUpperCase();
  const now = new Date();
  const expires = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000);
  const guardianId = 'GDN-' + Utilities.getUuid().slice(0, 12).toUpperCase();
  sh.appendRow([sh.getLastRow(), guardianId, sid, phone, String(relationship || 'অভিভাবক').slice(0, 40),
    'YES', 'ACTIVE', smartParentHash2026_(code), now, expires]);
  return { ok: true, guardianId: guardianId, portalCode: code,
    expiresAt: Utilities.formatDate(expires, APP.timezone, 'yyyy-MM-dd'),
    message: 'কোডটি একবারই দেখানো হচ্ছে; পরীক্ষামূলক পরিবেশের বাইরে পাঠাবেন না।' };
}

/**
 * Writes to the existing ATTENDANCE sheet. It rejects duplicate student/date
 * entries and queues parent notifications only; it never sends messages/calls.
 * entries format: [{studentId:'STD-...', status:'উপস্থিত'|'অনুপস্থিত', note:''}]
 */
function saveSmartAttendance2026(token, dateText, className, branch, entries) {
  const ss = smartParentTenantDb2026_(token);
  ensureSmartParentSheets2026_(ss);
  const date = String(dateText || '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error('তারিখ YYYY-MM-DD ফরম্যাটে দিন।');
  if (!Array.isArray(entries) || !entries.length || entries.length > 300) throw new Error('১ থেকে ৩০০ জন শিক্ষার্থীর হাজিরা দিন।');

  const studentRows = smartParentRows2026_(ss, SHEETS.STUDENTS);
  const attendance = ss.getSheetByName(SHEETS.ATTENDANCE);
  if (!attendance) throw new Error('ATTENDANCE শিট পাওয়া যায়নি।');
  const attValues = attendance.getDataRange().getValues();
  const attHeaders = attValues.length ? attValues[0].map(String) : [];
  ['Serial','AttendanceID','StudentID','Date','Status','Class','Branch','Note','CreatedAt'].forEach(function(key) {
    if (attHeaders.indexOf(key) < 0) throw new Error('ATTENDANCE header-এ ' + key + ' নেই; নিরাপদে বন্ধ রাখা হয়েছে।');
  });

  const seen = {};
  const prepared = [];
  entries.forEach(function(entry) {
    const sid = String(entry && entry.studentId || '').trim();
    const status = String(entry && entry.status || '').trim();
    if (!sid || seen[sid]) throw new Error('একই তালিকায় খালি বা duplicate Student ID আছে।');
    seen[sid] = true;
    if (['উপস্থিত','অনুপস্থিত','ছুটি'].indexOf(status) < 0) throw new Error('হাজিরার অবস্থা গ্রহণযোগ্য নয়: ' + sid);
    const student = studentRows.find(function(row) { return String(row.StudentID || '').trim() === sid; });
    if (!student) throw new Error('এই tenant-এ শিক্ষার্থী পাওয়া যায়নি: ' + sid);
    if (className && String(student.Class || '').trim() !== String(className).trim()) throw new Error('শ্রেণি মেলেনি: ' + sid);
    if (branch && String(student.Branch || '').trim() !== String(branch).trim()) throw new Error('শাখা মেলেনি: ' + sid);
    const duplicate = attValues.slice(1).some(function(row) {
      const item = {}; attHeaders.forEach(function(key, i) { item[key] = row[i]; });
      return String(item.StudentID || '').trim() === sid && String(item.Date || '').slice(0, 10) === date;
    });
    if (duplicate) throw new Error('এই তারিখে আগে হাজিরা দেওয়া হয়েছে: ' + sid);
    prepared.push({ student: student, sid: sid, status: status, note: String(entry.note || '').slice(0, 250) });
  });

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const current = attendance.getDataRange().getValues();
    prepared.forEach(function(item) {
      const duplicateNow = current.slice(1).some(function(row) {
        const obj = {}; attHeaders.forEach(function(key, i) { obj[key] = row[i]; });
        return String(obj.StudentID || '').trim() === item.sid && String(obj.Date || '').slice(0, 10) === date;
      });
      if (duplicateNow) throw new Error('একই সময়ে অন্য ব্যবহারকারী হাজিরা দিয়েছেন: ' + item.sid);
    });
    const created = new Date();
    prepared.forEach(function(item) {
      const record = {
        Serial: attendance.getLastRow(),
        AttendanceID: 'ATT-' + Utilities.getUuid(),
        StudentID: item.sid, Date: date, Status: item.status,
        Class: String(className || item.student.Class || ''),
        Branch: String(branch || item.student.Branch || ''),
        Note: item.note, CreatedAt: created
      };
      attendance.appendRow(attHeaders.map(function(key) { return record[key] == null ? '' : record[key]; }));

      if (item.status === 'অনুপস্থিত') {
        const links = smartParentRows2026_(ss, 'GUARDIAN_LINKS').filter(function(link) {
          return String(link.StudentID) === item.sid && String(link.Status).toUpperCase() === 'ACTIVE' &&
            String(link.Consent).toUpperCase() === 'YES' && new Date(link.ExpiresAt).getTime() > Date.now();
        });
        const q = ss.getSheetByName('PARENT_NOTIFY_QUEUE');
        links.forEach(function(link) {
          q.appendRow([q.getLastRow(), 'PNQ-' + Utilities.getUuid(), item.sid, link.GuardianID,
            link.Mobile, 'SMS', 'আপনার সন্তান ' + String(item.student.NameBN || '') +
            ' আজ ' + date + ' তারিখে অনুপস্থিত হিসেবে চিহ্নিত হয়েছে। অনুগ্রহ করে মাদ্রাসার সঙ্গে যোগাযোগ করুন।',
            'PENDING_PROVIDER', '', created, '', '']);
        });
      }
    });
  } finally {
    lock.releaseLock();
  }
  return { ok: true, saved: prepared.length, notificationsQueued: true,
    message: 'হাজিরা সংরক্ষিত হয়েছে; অভিভাবক বার্তা শুধু queue-তে রাখা হয়েছে, পাঠানো হয়নি।' };
}

/** Parent lookup is tenant-bound by the madrasa username and hashed one-time code. */
function getParentStudentSummary2026(tenantUsername, portalCode) {
  const user = String(tenantUsername || '').trim();
  const code = String(portalCode || '').trim();
  if (!user || !/^JBP-[A-F0-9]{32}$/.test(code)) throw new Error('প্রতিষ্ঠান ইউজারনেম বা অভিভাবক কোড সঠিক নয়।');
  const account = findBy_(SHEETS.MADRASAS, 'Username', user);
  if (!account || String(account.Status || '').toUpperCase() !== 'ACTIVE' ||
      String(account.TenantDatabaseStatus || '').toUpperCase() !== 'ACTIVE' ||
      !String(account.TenantSpreadsheetId || '').trim()) throw new Error('প্রতিষ্ঠানের পোর্টাল এখন সক্রিয় নয়।');

  const ss = SpreadsheetApp.openById(String(account.TenantSpreadsheetId).trim());
  ensureSmartParentSheets2026_(ss);
  const hash = smartParentHash2026_(code);
  const link = smartParentRows2026_(ss, 'GUARDIAN_LINKS').find(function(row) {
    return String(row.PortalCodeHash || '') === hash && String(row.Status).toUpperCase() === 'ACTIVE' &&
      String(row.Consent).toUpperCase() === 'YES' && new Date(row.ExpiresAt).getTime() > Date.now();
  });
  if (!link) throw new Error('অভিভাবক কোড মেয়াদোত্তীর্ণ বা বাতিল।');
  const student = smartParentRows2026_(ss, SHEETS.STUDENTS).find(function(row) {
    return String(row.StudentID || '').trim() === String(link.StudentID || '').trim();
  });
  if (!student) throw new Error('শিক্ষার্থীর তথ্য পাওয়া যায়নি।');

  const attendance = smartParentRows2026_(ss, SHEETS.ATTENDANCE)
    .filter(function(row) { return String(row.StudentID || '') === String(link.StudentID || ''); })
    .sort(function(a,b) { return String(b.Date || '').localeCompare(String(a.Date || '')); }).slice(0, 30);
  const results = smartParentRows2026_(ss, SHEETS.RESULTS)
    .filter(function(row) { return String(row.StudentID || '') === String(link.StudentID || ''); }).slice(0, 20);
  const notices = smartParentRows2026_(ss, SHEETS.NOTICES)
    .filter(function(row) { return !row.Status || String(row.Status).toUpperCase() === 'PUBLISHED'; }).slice(0, 20);

  return {
    ok: true,
    student: { StudentID: student.StudentID, NameBN: student.NameBN, Class: student.Class, Branch: student.Branch, Photo: student.Photo },
    attendance: attendance, results: results, notices: notices,
    note: 'পরীক্ষামূলক পোর্টাল: বেতন/পেমেন্ট তথ্য এখনো সংযুক্ত নয়।'
  };
}

/*
 * Voice provider adapter is intentionally not implemented yet.
 * Next phase: choose a licensed Bengali TTS/voice-call provider, store credentials
 * only in Script Properties, add explicit guardian consent and delivery receipts,
 * then connect VOICE_QUEUE. No speaker voice cloning without documented consent.
 */
