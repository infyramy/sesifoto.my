// Standalone Google Apps Script. Run setup once to verify access.
const headers = ["Nama studio","WhatsApp / contact","PIC","Status","Follow-up seterusnya","Tamat langganan","Minit demo (jumlah)","Nota / tindakan"];

function customers() {
  const sheet = SpreadsheetApp.openById('1RO8xp2vDhq7ePjYRS1bVGlx6NXbYxDoMZhJDcu6uXDs').getSheetByName('Customers');
  if (!sheet || sheet.getSheetId() !== 1521746436) throw Error('Customers tab not found');
  const actual = sheet.getRange('A2:H2').getDisplayValues()[0];
  if (headers.some((title, i) => actual[i] !== title)) throw Error('Customers columns changed');
  return sheet;
}

function setup() {
  console.log(customers().getName() + ' ready');
}

const fields = ['name','studio','phone','email','interests','date','time','consent','requestId'];
function doPost(e) {
  const reply = obj => ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
  const lock = LockService.getScriptLock();
  try {
    if (e.postData.length > 8000) return reply({ok:false});
    const data = JSON.parse(e.postData.contents);
    if (data.website !== '' || !Number.isSafeInteger(data.elapsed) || data.elapsed < 3000)
      return reply({ok:false});
    if (!fields.every(k => typeof data[k] === 'string' && data[k].length <= 300)
        || !data.name.trim() || !data.studio.trim() || !data.interests.trim()
        || data.consent !== 'Yes' || !/^[a-f0-9-]{32,36}$/i.test(data.requestId)
        || !/^(?:\+?60|0)1\d{8,9}$/.test(data.phone.replace(/[\s()-]/g,''))
        || (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
        || ((data.date || data.time) && (!/^\d{4}-\d{2}-\d{2}$/.test(data.date)
          || !/^\d\d:\d\d - \d\d:\d\d$/.test(data.time)))) return reply({ok:false});
    lock.waitLock(10000);
    const cache = CacheService.getScriptCache();
    const phone = data.phone.replace(/[\s()-]/g,'').replace(/^\+?60/, '0');
    const phoneKey = 'phone:' + phone;
    const bucket = 'requests:' + Math.floor(Date.now() / 600000);
    const recentId = cache.get(phoneKey);
    const count = Number(cache.get(bucket) || 0);
    if (recentId !== data.requestId && (recentId || count >= 30))
      return reply({ok:false, code:'limited'});
    const sheet = customers();
    const last = Math.max(2, sheet.getLastRow());
    const marker = 'demo:' + data.requestId;
    // Keep retry IDs in cell notes, outside the team's editable columns.
    const duplicate = last > 2 && sheet.getRange(3, 8, last - 2, 1)
      .getNotes().some(([note]) => note === marker);
    if (!duplicate) {
      const clean = value => value.replace(/[\r\n\t]+/g, ' ').trim();
      const timestamp = Utilities.formatDate(new Date(), 'Asia/Kuala_Lumpur', 'dd MMM yyyy HH:mm');
      const notes = [
        'SesiFoto /demo · ' + timestamp + ' MYT',
        'Nama untuk dihubungi: ' + clean(data.name),
        data.email && 'E-mel: ' + clean(data.email),
        'Jenis bisnes: ' + clean(data.interests),
        data.date ? 'Masa pilihan demo: ' + data.date + ' ' + data.time.slice(0, 5) + ' MYT (belum disahkan)' : 'Demo: belum dipilih',
        'Setuju dihubungi: Ya'
      ].filter(Boolean).join('\n');
      if (last === sheet.getMaxRows()) sheet.insertRowAfter(last);
      const row = last + 1;
      const literal = value => SpreadsheetApp.newRichTextValue().setText(value).build();
      sheet.getRange(row, 1, 1, 2).setRichTextValues([[literal(clean(data.studio)), literal(clean(data.phone))]]);
      sheet.getRange(row, 4).setValue('Baru');
      sheet.getRange(row, 8).setValue(notes).setNote(marker);
      SpreadsheetApp.flush();
      cache.put(phoneKey, data.requestId, 600);
      cache.put(bucket, String(count + 1), 600);
    }
    return reply({ok:true, requestId:data.requestId});
  } catch {
    return reply({ok:false});
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}
