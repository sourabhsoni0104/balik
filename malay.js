// Malay text for Balik. Each line is [English, Malay]. {a}, {b} and so on stand for names, numbers and dates.
// To fix a translation, change only the Malay half.
const WORDS=[
// menu and footer
['I found a pet','Saya jumpa haiwan'],
['I lost a pet','Haiwan saya hilang'],
['My notices','Notis saya'],
['Gifts','Sumbangan'],
['How it works','Cara ia berfungsi'],
['Hackathon demo. Payments are simulated and no money moves. Not run by PetFinder.my. Photos stay on this device unless you share a link.','Demo hackathon. Bayaran hanyalah simulasi dan tiada wang bertukar tangan. Tidak dikendalikan oleh PetFinder.my. Gambar kekal dalam peranti ini melainkan anda berkongsi pautan.'],
// front page and notices
['Lost pets come home. Unclaimed rewards go to a rescue.','Haiwan hilang pulang ke rumah. Ganjaran yang tidak dituntut disalurkan kepada penyelamat haiwan.'],
['Post a lost pet, or check an animal you have found. The photo check runs on this device.','Siarkan notis haiwan hilang, atau semak haiwan yang anda jumpa. Semakan gambar dibuat pada peranti ini.'],
['No lost pets on the wall yet','Belum ada notis haiwan hilang'],
['To try it, post a photo of your own pet. Then check a different photo of the same pet, taken on another day.','Untuk mencuba, siarkan gambar haiwan peliharaan anda sendiri. Kemudian semak gambar lain haiwan yang sama, yang diambil pada hari lain.'],
['Post a pet','Siarkan notis'],
['Add the sample pets','Tambah haiwan contoh'],
['Lost cat, {a}, since {d}. {n}','Kucing hilang di {a} sejak {d}. {n}'],
['Lost cat, {a}, since {d}.','Kucing hilang di {a} sejak {d}.'],
['Lost dog, {a}, since {d}. {n}','Anjing hilang di {a} sejak {d}. {n}'],
['Lost dog, {a}, since {d}.','Anjing hilang di {a} sejak {d}.'],
['{a}, the lost cat','{a}, kucing yang hilang'],
['{a}, the lost dog','{a}, anjing yang hilang'],
['Reward offered.','Ganjaran ditawarkan.'],
['Keep it, or pass it on to a rescue.','Simpan, atau serahkan kepada penyelamat haiwan.'],
['No reward offered.','Tiada ganjaran ditawarkan.'],
['Give to a rescue in {a}’s name','Derma kepada penyelamat haiwan atas nama {a}'],
['Share','Kongsi'],
['I found {a}','Saya jumpa {a}'],
// checking a found animal
['Check an animal you found','Semak haiwan yang anda jumpa'],
['You picked {a}. Your photo will be compared with every open notice ({n} now).','Anda memilih {a}. Gambar anda akan dibandingkan dengan semua notis yang masih dibuka ({n} sekarang).'],
['Your photo will be compared with every open notice ({n} now).','Gambar anda akan dibandingkan dengan semua notis yang masih dibuka ({n} sekarang).'],
['Photo of the animal','Gambar haiwan itu'],
['Use a new photo with one animal in it, close and in good light.','Gunakan gambar baharu yang menunjukkan seekor haiwan sahaja, dari jarak dekat dan cukup cahaya.'],
['No animal nearby?','Tiada haiwan berdekatan?'],
['Pick a sample photo.','Pilih gambar contoh.'],
['Sample photo {n}','Gambar contoh {n}'],
['Try to cheat it','Cuba tipu semakan ini'],
['Scammers crop, mirror and re-save the owner’s own photo. This button does the same and runs the check.','Penipu memotong, membalikkan dan menyimpan semula gambar pemilik. Butang ini melakukan perkara yang sama dan menjalankan semakan.'],
['Notice','Notis'],
['Send a doctored copy','Hantar salinan yang diubah suai'],
['Take one more photo','Ambil satu gambar lagi'],
['You picked {a}. Photograph the animal you found now, {t}.','Anda memilih {a}. Ambil gambar haiwan yang anda jumpa sekarang, {t}.'],
['with your open hand beside it','dengan tapak tangan anda di sebelahnya'],
['from its left side','dari sebelah kirinya'],
['with a shoe beside it','dengan sebelah kasut di sisinya'],
['New photo','Gambar baharu'],
['On a phone, this opens the camera.','Pada telefon, kamera akan dibuka.'],
['Go back','Kembali'],
// answers
['Your photo','Gambar anda'],
['{a}, from the notice','{a}, daripada notis'],
['Why this answer','Kenapa jawapan ini?'],
['Same-pet scores: {s}. Alerts start at {a}. Notices below {b} are left out. Copy score {c}, blocked from {e}.','Skor haiwan sama: {s}. Makluman bermula pada {a}. Notis di bawah {b} tidak ditunjukkan. Skor salinan {c}, disekat mulai {e}.'],
['Same-pet scores: {s}. Alerts start at {a}. Notices below {b} are left out.','Skor haiwan sama: {s}. Makluman bermula pada {a}. Notis di bawah {b} tidak ditunjukkan.'],
['No notice scored high enough to show. Alerts start at {a}. Notices below {b} are left out.','Tiada notis yang mendapat skor cukup tinggi. Makluman bermula pada {a}. Notis di bawah {b} tidak ditunjukkan.'],
['Is it one of these?','Adakah ia salah satu daripada ini?'],
['These notices look closest. Compare the face, markings and tail, then pick one.','Notis ini kelihatan paling hampir. Bandingkan muka, corak bulu dan ekor, kemudian pilih satu.'],
['None of these','Tiada satu pun'],
['Same pet, new photo','Haiwan sama, gambar baharu'],
['This looks like {a}. The owner decides for certain when you meet.','Ini kelihatan seperti {a}. Pemilik akan mengesahkannya apabila anda berjumpa.'],
['Tell the owner','Beritahu pemilik'],
['It is a different pet','Ini haiwan lain'],
['Check another photo','Semak gambar lain'],
['Still not sure','Masih belum pasti'],
['Send your photo and let {a}’s owner decide.','Hantar gambar anda dan biarkan pemilik {a} membuat keputusan.'],
['Send to the owner','Hantar kepada pemilik'],
['The owner’s own photo','Gambar pemilik sendiri'],
['This matches a picture in {a}’s notice, so it cannot show that you have {b}. Take a new photo of the animal in front of you.','Gambar ini sepadan dengan gambar dalam notis {a}, jadi ia tidak membuktikan bahawa {b} ada bersama anda. Ambil gambar baharu haiwan di hadapan anda.'],
['No match','Tiada padanan'],
['No open notice looks like this animal. A vet or shelter can scan it for a microchip.','Tiada notis yang menyerupai haiwan ini. Doktor haiwan atau pusat perlindungan haiwan boleh mengimbas mikrocipnya.'],
['I still think it is {a}','Saya masih rasa ini {a}'],
// posting a lost pet
['Post a lost pet','Siarkan notis haiwan hilang'],
['Photos, up to four','Gambar, maksimum empat'],
['Clear photos with only this pet in them. Different angles help.','Gambar jelas yang menunjukkan haiwan ini sahaja. Sudut yang berbeza membantu.'],
['Name','Nama'],
['Lost on','Tarikh hilang'],
['Animal','Haiwan'],
['Cat','Kucing'],
['Dog','Anjing'],
['Area','Kawasan'],
['Reward, RM','Ganjaran, RM'],
['Finders see that there is a reward, not how much. The limit is RM1,000.','Orang yang menjumpainya akan tahu ada ganjaran, tetapi bukan jumlahnya. Had ganjaran ialah RM1,000.'],
['Anything that helps','Maklumat lain yang membantu'],
['Red collar, shy with strangers','Kolar merah, takut dengan orang asing'],
['Keep one detail to yourself, so you can test a finder.','Rahsiakan satu ciri supaya anda boleh menguji orang yang mendakwa menjumpainya.'],
['Rescue to support if the reward is passed on','Penyelamat haiwan yang akan disokong jika ganjaran diserahkan'],
['Post the notice','Siarkan notis'],
// my notices
['You have not posted a lost pet from this device.','Anda belum menyiarkan notis haiwan hilang daripada peranti ini.'],
['In this demo you play both sides, so photos you send as a finder arrive here for the owner.','Dalam demo ini anda memainkan kedua-dua peranan, jadi gambar yang anda hantar akan muncul di sini untuk pemilik.'],
['Home.','Sudah pulang.'],
['Notice taken down.','Notis telah diturunkan.'],
['The check says this is the same pet.','Semakan mendapati ini haiwan yang sama.'],
['The check was not sure. You decide.','Semakan tidak pasti. Anda yang menentukan.'],
['Photo from a finder','Gambar daripada orang yang menjumpainya'],
['This finder has returned several pets this month, so a reviewer checks first.','Orang ini telah memulangkan beberapa haiwan bulan ini, jadi penyemak akan memeriksa dahulu.'],
['Meet in a public place. Pay nothing until {a} is with you.','Berjumpa di tempat awam. Jangan bayar apa-apa sehingga {a} ada bersama anda.'],
['{a} is home with me','{a} sudah bersama saya'],
['Not my pet','Bukan haiwan saya'],
['No photos from finders yet.','Belum ada gambar daripada orang yang menjumpainya.'],
['Share this notice','Kongsi notis ini'],
['{a} came home alone','{a} pulang sendiri'],
['Take the notice down','Turunkan notis'],
// the reward
['{a} is home','{a} sudah pulang'],
['For the finder: the owner offered','Untuk orang yang menjumpainya: pemilik menawarkan'],
['. What would you like to do with it?','. Apa yang anda mahu lakukan dengannya?'],
['Keep it','Simpan semuanya'],
['Keep half and give half to a rescue','Simpan separuh dan beri separuh kepada penyelamat haiwan'],
['Give all of it to a rescue','Beri semuanya kepada penyelamat haiwan'],
['Rescue','Penyelamat haiwan'],
['Confirm','Sahkan'],
['Your {a} reward was not needed. Would you like to give some of it to a rescue?','Ganjaran {a} anda tidak diperlukan. Mahukah anda memberikan sebahagiannya kepada penyelamat haiwan?'],
['Would you like to thank a rescue?','Mahukah anda menderma kepada penyelamat haiwan sebagai tanda terima kasih?'],
['Not this time','Tidak kali ini'],
['Give in {a}’s name','Derma atas nama {a}'],
['This goes to {a}. It never goes to the owner or the finder.','Wang ini disalurkan kepada {a}, dan tidak sekali-kali kepada pemilik atau orang yang menjumpainya.'],
['Continue','Teruskan'],
['Settle up','Selesaikan bayaran'],
['To the finder','Kepada orang yang menjumpainya'],
['To {a}','Kepada {a}'],
['At launch, the payer would send this straight to each of them by DuitNow QR. Balik never holds the money.','Apabila dilancarkan kelak, pembayar akan menghantarnya terus kepada kedua-duanya melalui DuitNow QR. Balik tidak memegang wang itu.'],
['At launch, the payer would send this straight to the rescue by DuitNow QR. Balik never holds the money.','Apabila dilancarkan kelak, pembayar akan menghantarnya terus kepada penyelamat haiwan melalui DuitNow QR. Balik tidak memegang wang itu.'],
['At launch, the payer would send this straight to the finder by DuitNow QR. Balik never holds the money.','Apabila dilancarkan kelak, pembayar akan menghantarnya terus kepada orang yang menjumpainya melalui DuitNow QR. Balik tidak memegang wang itu.'],
['Pay {a} (simulated)','Bayar {a} (simulasi)'],
// receipts
['No gifts yet','Belum ada sumbangan'],
['When a finder passes on a reward, or a friend gives in a pet’s name, the receipt appears here.','Apabila seseorang menyerahkan ganjarannya, atau rakan menderma atas nama haiwan, resitnya akan muncul di sini.'],
['{a} for rescues','{a} untuk penyelamat haiwan'],
['Simulated. No money has moved.','Simulasi sahaja. Tiada wang bertukar tangan.'],
['To','Kepada'],
['Amount','Jumlah'],
['In the name of','Atas nama'],
['From','Daripada'],
['Date','Tarikh'],
['Reward passed on by the finder','Ganjaran yang diserahkan oleh orang yang menjumpainya'],
['Thank-you from the owner','Tanda terima kasih daripada pemilik'],
['Gift from a friend','Sumbangan rakan'],
// how it works
['One photo, four answers','Satu gambar, empat jawapan'],
['The owner’s own photo, even cropped or mirrored','Gambar pemilik sendiri, walaupun dipotong atau dibalikkan'],
['Blocked','Disekat'],
['Same animal, new photo','Haiwan sama, gambar baharu'],
['The owner is told','Pemilik dimaklumkan'],
['Hard to tell','Sukar dipastikan'],
['You pick from the five closest notices, then take a live photo','Anda memilih daripada lima notis paling hampir, kemudian mengambil gambar baharu'],
['Different animal','Haiwan lain'],
['How often it is right','Sejauh mana ketepatannya'],
['These numbers come from a short trial run.','Angka ini daripada percubaan ringkas.'],
['Right pet in the top 5 of {n}, backgrounds removed','Haiwan yang betul dalam 5 teratas daripada {n}, tanpa latar belakang'],
['Same test, photos from different places','Ujian sama, gambar dari tempat berbeza'],
['Same pet: owner told straight away','Haiwan sama: pemilik terus dimaklumkan'],
['Same pet: shown among the closest notices','Haiwan sama: ditunjukkan antara notis paling hampir'],
['Lookalike: owner told by mistake','Haiwan serupa: pemilik tersilap dimaklumkan'],
['Doctored copies caught','Salinan diubah suai yang dikesan'],
['Real photos blocked by mistake','Gambar sebenar yang tersilap disekat'],
['Not measured','Tidak diukur'],
['Measured on pets from rescuers the model never saw.','Diukur pada haiwan daripada penyelamat yang tidak pernah dilihat oleh model.'],
['This copy runs on starter settings that have not been tested. Add the notebook’s model.json for real ones.','Salinan ini menggunakan tetapan permulaan yang belum diuji. Tambah model.json daripada notebook untuk tetapan sebenar.'],
['What 1,000 monthly users could raise','Anggaran sumbangan bagi 1,000 pengguna sebulan'],
['Lost-pet posts','Notis haiwan hilang'],
['Owners who offer a reward, %','Pemilik yang menawarkan ganjaran, %'],
['Pets that get home, %','Haiwan yang pulang, %'],
['Average reward, RM','Purata ganjaran, RM'],
['Share that reaches a rescue, %','Bahagian yang sampai kepada penyelamat haiwan, %'],
['Hosting, RM a month','Pengehosan, RM sebulan'],
['Our assumption','Andaian kami'],
['39 of 187 owners, Ohio, 2005','39 daripada 187 pemilik, Ohio, 2005'],
['Ohio, 2005: cats 53%, dogs 71%','Ohio, 2005: kucing 53%, anjing 71%'],
['Our survey, cut by 30%','Tinjauan kami, ditolak 30%'],
['Our assumption until the survey is in','Andaian kami sehingga tinjauan siap'],
['Allowance','Peruntukan'],
['About {a} a month for rescues, against {b} of hosting.','Kira-kira {a} sebulan untuk penyelamat haiwan, berbanding {b} untuk pengehosan.'],
['What it cannot do','Batasannya'],
['An AI-made picture of the right animal can pass the photo check, and so can some pets pasted onto a new background. That is why nobody pays until the owner has the pet. Pets with one plain colour cause more false alerts, and two photos taken seconds apart can look like a copy.','Gambar haiwan yang betul yang dijana AI boleh melepasi semakan gambar, begitu juga sesetengah haiwan yang ditampal pada latar belakang baharu. Sebab itu tiada siapa membayar sehingga pemilik mendapat semula haiwannya. Haiwan dengan satu warna menyebabkan lebih banyak makluman palsu, dan dua gambar yang diambil selang beberapa saat boleh kelihatan seperti salinan.'],
['Checks','Ujian sistem'],
['Compare this browser with the notebook','Bandingkan pelayar ini dengan notebook'],
['Clear this demo','Kosongkan demo ini'],
['Agreement with the notebook: {a}%. The browser and the notebook match.','Persamaan dengan notebook: {a}%. Pelayar dan notebook sepadan.'],
['Agreement with the notebook: {a}%. That is too low, so the scores here cannot be trusted.','Persamaan dengan notebook: {a}%. Ini terlalu rendah, jadi skor di sini tidak boleh dipercayai.'],
// messages at the bottom of the screen
['Downloading the photo checker. This happens once.','Memuat turun penyemak gambar. Ini berlaku sekali sahaja.'],
['Downloading the photo checker, once: {a} of {b} MB','Memuat turun penyemak gambar, sekali sahaja: {a} daripada {b} MB'],
['The photo checker did not download. Check your connection and try again.','Penyemak gambar gagal dimuat turun. Semak sambungan anda dan cuba lagi.'],
['That file did not open as a photo. Use a JPG or PNG.','Fail itu tidak dapat dibuka sebagai gambar. Gunakan JPG atau PNG.'],
['No cat or dog found in {w}. Move closer, add light, and keep one animal in the picture.','Tiada kucing atau anjing dijumpai dalam {w}. Ambil dari jarak lebih dekat, tambah cahaya, dan pastikan ada seekor haiwan sahaja.'],
['There is more than one animal in {w}. Use a photo with just one.','Ada lebih daripada seekor haiwan dalam {w}. Gunakan gambar yang ada seekor sahaja.'],
['that photo','gambar itu'],
['photo {n}','gambar {n}'],
['That is 30 checks in an hour, which is the limit. Try again later.','Anda telah mencapai had 30 semakan sejam. Cuba lagi nanti.'],
['Looking for a cat or dog…','Mencari kucing atau anjing…'],
['Comparing with the notices…','Membandingkan dengan notis…'],
['Checking for copied photos…','Menyemak gambar yang disalin…'],
['Reading {a}, photo {n} of {m}…','Membaca {a}, gambar {n} daripada {m}…'],
['Link copied. Paste it into WhatsApp or Facebook.','Pautan disalin. Tampalkannya di WhatsApp atau Facebook.'],
['That link is damaged. Ask for it again.','Pautan itu rosak. Minta sekali lagi.'],
['Open this link on the device that posted the notice.','Buka pautan ini pada peranti yang menyiarkan notis.'],
['This browser is full or blocks saving, so notices will vanish when you close the page.','Pelayar ini penuh atau menyekat simpanan, jadi notis akan hilang apabila anda menutup halaman ini.'],
['Something went wrong. Try again.','Ada masalah. Cuba lagi.'],
['Running the test picture…','Menjalankan gambar ujian…'],
['Add the notebook’s model.json first.','Tambah model.json daripada notebook dahulu.'],
// pop-ups and shared messages
['Remove every notice, claim and receipt from this device?','Padam semua notis, tuntutan dan resit daripada peranti ini?'],
['Copy this link:','Salin pautan ini:'],
['{a} is lost in {b}. If you see them, check a photo here:','{a} hilang di {b}. Jika anda ternampak, semak gambarnya di sini:'],
['I may have found {a}. Open this on the device that posted the notice:','Saya mungkin telah menjumpai {a}. Buka pautan ini pada peranti yang menyiarkan notis:'],
];
const MONTHS={January:'Januari',February:'Februari',March:'Mac',May:'Mei',June:'Jun',July:'Julai',August:'Ogos',October:'Oktober',December:'Disember'};

let malay=false;
try{const saved=localStorage.getItem('balik-lang');malay=saved?saved==='ms':(navigator.language||'').startsWith('ms')}catch{}

// the language button: switching reloads the page
const button=document.createElement('button');
Object.assign(button,{type:'button',className:'link',lang:malay?'en':'ms',textContent:malay?'English':'Bahasa Melayu'});
button.addEventListener('click',()=>{try{localStorage.setItem('balik-lang',malay?'en':'ms')}catch{}location.reload()});
document.querySelector('header').append(button);

if(malay){
  const exact=new Map(WORDS.filter(([en])=>!en.includes('{')));
  const patterns=WORDS.filter(([en])=>en.includes('{')).map(([en,ms])=>[
    new RegExp('^'+en.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/\\\{(\w)\\\}/g,'(?<$1>.+?)')+'$'),ms]);
  const months=s=>s.replace(/[A-Z][a-z]+/g,m=>MONTHS[m]||m);
  const toMalay=text=>{
    const t=text.trim();let out=exact.get(t);
    if(out===undefined)for(const [rule,ms] of patterns){
      const m=t.match(rule);if(!m)continue;
      out=ms.replace(/\{(\w)\}/g,(_,k)=>k==='d'?months(m.groups[k]):k==='w'||k==='t'?toMalay(m.groups[k]):m.groups[k]);
      break;
    }
    if(out===undefined&&/^\d{1,2} [A-Z][a-z]+ \d{4}$/.test(t))out=months(t);
    return out===undefined?text:text.replace(t,()=>out);
  };
  const translate=node=>{
    if(node.nodeType===3){const t=toMalay(node.data);if(t!==node.data)node.data=t;return}
    if(node.nodeType!==1||node.tagName==='SCRIPT'||node.tagName==='STYLE')return;
    for(const a of ['placeholder','aria-label','alt'])if(node.hasAttribute(a)){const v=node.getAttribute(a),t=toMalay(v);if(t!==v)node.setAttribute(a,t)}
    node.childNodes.forEach(n=>translate(n));
  };
  document.documentElement.lang='ms';
  document.title='Balik: haiwan hilang pulang ke rumah';
  translate(document.body);
  new MutationObserver(list=>{
    for(const m of list)m.type==='characterData'?translate(m.target):m.addedNodes.forEach(n=>translate(n));
  }).observe(document.body,{childList:true,subtree:true,characterData:true});
  const ask=window.confirm.bind(window),type=window.prompt.bind(window);
  window.confirm=m=>ask(toMalay(m));
  window.prompt=(m,v)=>type(toMalay(m),v);
  if(navigator.share){const send=navigator.share.bind(navigator);navigator.share=d=>send({...d,text:toMalay(d.text||'')})}
  if(navigator.clipboard){
    const copy=navigator.clipboard.writeText.bind(navigator.clipboard);
    navigator.clipboard.writeText=s=>{const i=s.lastIndexOf(' ');return copy(i<0?s:toMalay(s.slice(0,i))+s.slice(i))};
  }
}