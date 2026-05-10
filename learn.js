let facts = [
  { fact: '60 k.gram የሚመዝን ሰው ጨረቃ ላይ 10 k.gram ብቻ ይመዝናል።' },
  { fact: 'ፀሀይ ከ ምድር 109 እጥፍ ትልቅ ናት።' },
  { fact: 'የ ጂፒተር አንድ ቀን 9 ሰአት ከ 55 ደቂቃ ብቻ ነው።' },
  { fact: 'ብርሀን በ second 300,000 k.meter ይጓዛል።' },
  { fact: 'ኦክቶፐስ 3 ልብ አለው።' },
  { fact: 'ንብ 5 አይኖች አላት።' },
  { fact: 'ጉንዳን ከ ራሱ ክብደት 50 እጥፍ መሸከም ይችላል።' },
  { fact: 'በ ሰው ሰውነት 206 አጥንቶች አሉ።' },
  { fact: 'ሰማያዊ ዓሣ የ አለም ትልቁ እንስሳ ነው።' },
  { fact: 'ኩላሊት በየ ቀኑ 500 ጋሎን ደም ያጣራል።' },
  { fact: 'የ ሰው ልብ በቀን 100,000 ግዜ ይመታል።' },
  { fact: 'ጨረቃ በየ አመቱ 3.8 c.meter ከ ምድር ትርቃለች።' },
  { fact: 'በ ምድር 70% ውሃ ነው።' },
  { fact: 'የ ሰው ቆዳ በየ 27 ቀኑ ይቀየራል።' },
  { fact: 'ግመል ከ 40 ቀን በላይ ውሃ ሳይጠጣ ሊኖር ይችላል።' },
  { fact: 'ሻርኮች ከ 400 million አመት በፊት ነበሩ።' },
  { fact: 'ቀጭኔ ልቡ 11 k.gram ይመዝናል።' },
  { fact: 'የ ሰው አፍንጫ ከ 1 trillion በላይ ሽታ ማወቅ ይችላል።' },
  { fact: 'ውሻ የ ሰውን ስሜት መለየት ይችላል።' },
  { fact: 'ድመት 100 ድምፅ ማውጣት ትችላለች።' },
  { fact: 'በ ቬነስ ላይ አንድ ቀን ከ አንድ አመት ይረዝማል።' },
  { fact: 'የ ሰው ጥፍር ከ እግር ጥፍር ፈጣን ያድጋል።' },
  { fact: 'ሙዝ radioactive ንጥረ ነገር አለው።' },
  { fact: 'አይጥ ከብረት እንኳ ማሳረፍ ይችላል።' },
  { fact: 'በ ማርስ ላይ Olympus Mons ትልቁ ተራራ ነው።' },
  { fact: 'ፔንግዊን መብረር አይችልም።' },
  { fact: 'አንበሳ በ ቀን 20 ሰአት ሊተኛ ይችላል።' },
  { fact: 'የ ሰው ጆሮ ሕይወት ሙሉ ያድጋል።' },
  { fact: 'የ ምድር እምብርት ከ ፀሀይ ይሞቃል።' },
  { fact: 'ኮአላ በ ቀን 22 ሰአት ይተኛል።' },
  { fact: 'ዶልፊን ስማቸውን ያውቃሉ።' },
  { fact: 'ቀንድ አውጣ 25,000 ጥርሶች አሉት።' },
  { fact: 'የ ሰው አንጀት 7 meter ይረዝማል።' },
  { fact: 'በ ጨረቃ ላይ እግር አሻራ ለ million አመት ሊቆይ ይችላል።' },
  { fact: 'ነጎድጓድ ከ መብረቅ በኋላ ስለሚሰማ ብርሀን ከድምፅ ፈጣን ነው።' },
  { fact: 'የ ሰው ፀጉር በ ቀን 0.3 m.meter ያድጋል።' },
  { fact: 'እባብ የ አፍንጫ ቦታ በ ምላሱ ይጠቀማል።' },
  { fact: 'ነብር በ ሌሊት 6 እጥፍ ይሻላል ማየት።' },
  { fact: 'ጉማሬ ሮዝ ቀለም ያለው ላብ ያወጣል።' },
  { fact: 'የ ሰው አይን 10 million ቀለሞች ማየት ይችላል።' },
  { fact: 'ምድር በ 24 ሰአት አንድ ግዜ ትዞራለች።' },
  { fact: 'በ ሳተርን ላይ ውሃ ቢኖር ትንሽ ይንሳፈፋል።' },
  { fact: 'የ ሰው አጥንት ራሱን ማደስ ይችላል።' },
  { fact: 'አቦሸማኔ በ second 80 ግዜ ክንፉን ይመታል።' },
  { fact: 'የ አለም ትልቁ በረሃ አንታርክቲካ ነው።' },
  { fact: 'ንብ ሰውን ፊት ማስታወስ ትችላለች።' },
  { fact: 'የ ዝሆን ልብ በ minute 30 ግዜ ብቻ ይመታል።' },
  { fact: 'በ ሰው ሰውነት 37 trillion cell አሉ።' },
  { fact: 'በ ማርስ ላይ ፀሀይ ሰማያዊ ትታያለች።' },
  { fact: 'በ ፀሀይ ውስጥ million ምድሮች ሊገቡ ይችላሉ።' },
  { fact: 'በ ጁፒተር ላይ 79 ጨረቃዎች አሉ።' },
  { fact: 'የ አዞ እንባ እውነተኛ ነው።' },
  { fact: 'የ አዞ ደም አንቲባዮቲክ ባህሪ አለው።' },
  { fact: 'በ አለም ላይ ከ 8 million በላይ የእንስሳት አይነቶች አሉ።' },
  { fact: 'ውሃ በ 0°C ይቀዘቅዛል።' },
  { fact: 'በ ሰው ሰውነት ትልቁ አካል ቆዳ ነው።' },
  { fact: 'የ ሰው አንጎል ኤሌክትሪክ ማመንጨት ይችላል።' },
  { fact: 'እንቁራሪት በ ቆዳዋ መተንፈስ ትችላለች።' },
  { fact: 'የ ሰው ምላስ ጠንካራ ጡንቻ ነው።' },
  { fact: 'ቀበሮ የ ምድር ማግኔቲክ ኃይል ይጠቀማል።' },
  { fact: 'አይን ከ camera በላይ ፍጥነት ያለው መረጃ ይቀበላል።' },
  { fact: 'የ Neutron ኮኮቦች በ second 500 ግዜ ይሽከረከራሉ።' },
  { fact: 'ጁፒተር በ ሰአት 50,000 k.meter በ ፀሀይ ዙርያ ይዞራል።' },
  { fact: 'በ 1916 55% ቱ የመኪና model TFord ነበር።' },
  { fact: 'የ አለም ንጹህ አየር ታስማንያ ውስጥ ይገኛል።' },
  { fact: 'ሰው ከ አንድ ወር በላይ ምግብ ሳይበላ ሊኖር ይችላል።' },
  { fact: 'በ ሰአት 50,000 k.meter ብትጓዙ ቅርብ ኮኮብ ለመድረስ 90,000 አመት ይፈጃል።' },
  { fact: 'በ ምድር ላይ ያለው ከባድ እንስሳ ሰማያዊ ዓሣ ነው።' },
  { fact: 'የ ሰው ደም በ ሰውነት ውስጥ 96,000 k.meter ይጓዛል።' },
  { fact: 'በ ማርስ ላይ ያለ አንድ አመት 687 ቀን ነው።' },
  { fact: 'ምድር ብቻ ውሃ ያለባት ፕላኔት አይደለችም።' },
  { fact: 'በ አለም ላይ በጣም ፈጣን ወፍ Peregrine Falcon ነው።' },
  { fact: 'በ ሰው አካል ውስጥ ያለው ትንሹ አጥንት በ ጆሮ ውስጥ ነው።' }
]
let cur = 0
let ht = [0, 1, 2, 3, 4, 5, 6, 7 , 8 , 9, 'A', 'B', 'C', 'D', 'E', 'F']
let start = document.querySelector('#sta')
start.addEventListener('click',
function sta(param) {
  document.querySelector('#all').style.display = 'none'
  document.querySelector('h2').style.display = 'none'
  document.querySelector('h3').style.display = 'block'
  document.querySelector('#gen').style.display = 'block'
  let t = document.querySelector('#text')
  let ci = '#'
  t.style.display = 'block'
  let ran = Math.floor(Math.random() * facts.length)
  let het = ht[Math.floor(Math.random() * ht.length)]
  ci += het
  document.body.style.background = ci
  t.innerText = facts[ran].fact
  document.body.style.background = 'white'
  document.querySelector('#abo').style.display = 'block'
  
  sh()
}
)

document.querySelector('#gen').addEventListener('click', function (param) {
    cur++
    if (cur >= facts.length) {
      cur = 0
    }
    sh()
  
})
  function sh(param) {
    // Tab to edit
    let t = document.querySelector('#text')
t.innerText = facts[cur].fact
let ci = '#'
for (var i = 0; i < 6; i++) {
  // Tab to edit

let het = ht[Math.floor(Math.random() * ht.length)]
ci += het}
document.body.style.background = ci
document.body.style.transform = '0.5s'
}


document.querySelector('#about').addEventListener('click', function (param) {
  document.querySelector('#all').style.display = 'none'
document.querySelector('h2').style.display = 'none'
document.querySelector('#cont').style.display = 'block'
document.body.style.background = 'white'
})
document.querySelector('#abo').addEventListener('click', function (param) {
  
})
document.querySelector('#abo').addEventListener('touchstart', function (param) {
  document.querySelector('#cb').style.display = 'block'
})

document.querySelector('#conta').addEventListener('touchstart', function (param) {
  document.querySelector('#cont').style.display = 'block'
  document.querySelector('h3').style.display = 'none'
  document.querySelector('#gen').style.display = 'none'
  document.querySelector('#text').style.display = 'none'
  document.querySelector('#cb').style.display = 'none'
  document.querySelector('#abo').style.display = 'none'
})

document.querySelector('#exi').addEventListener('click', function (param) {
location.reload()
})

 document.querySelector('#exz').addEventListener('click', function (param) {
   location.reload()
 })
 
 document.querySelector('#exit').addEventListener('click', function (param) {
   location.reload()
 })
 
