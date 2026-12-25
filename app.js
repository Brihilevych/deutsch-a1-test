const test1ReadingText = `Lena Müller ist 28 Jahre alt und wohnt in München. Jeden Morgen fährt sie mit der U-Bahn zur Arbeit. Sie arbeitet als Lehrerin in einer Schule. Um 16 Uhr ist sie zu Hause. Danach kauft sie oft Gemüse und Brot im Supermarkt. Am Samstag geht sie manchmal ins Kino. Ihren Freund Paul kennt sie seit einem Jahr. Sie möchten am Sonntag zusammen einen Kuchen backen.`;

const test1Questions = [
  {category:"Лексика", type:"Множинний вибір", text:"Wählen Sie das passende Wort: Ich brauche einen ___ für meine Zähne.", options:["Kamm","Wecker","Zahnbürste","Löffel"], answer:2},
  {category:"Лексика", type:"Множинний вибір", text:"Was gehört nicht in die Küche?", options:["der Herd","die Waschmaschine","der Kühlschrank","die Mikrowelle"], answer:1},
  {category:"Лексика", type:"Множинний вибір", text:"Das Gegenteil von „laut“ ist:", options:["groß","leise","hell","früh"], answer:1},
  {category:"Лексика", type:"Множинний вибір", text:"Wo kauft man Brot und Brötchen?", options:["Apotheke","Bäckerei","Bank","Post"], answer:1},
  {category:"Лексика", type:"Множинний вибір", text:"„Die Ausstellung“ bedeutet:", options:["виставка","подорож","зустріч","відпустка"], answer:0},
  {category:"Лексика", type:"Множинний вибір", text:"Welches Wort passt? Ich habe ___ zu meinem Geburtstag.", options:["Geburtstag","Geschenk","Urlaub","Beruf"], answer:1},
  {category:"Лексика", type:"Множинний вибір", text:"Die Person, die in einem Geschäft Waren verkauft:", options:["der Fahrer","der Verkäufer","der Student","der Nachbar"], answer:1},
  {category:"Лексика", type:"Множинний вибір", text:"„einmal in der Woche“ bedeutet:", options:["щотижня","щодня","щомісяця","щороку"], answer:0},
  {category:"Лексика", type:"Множинний вибір", text:"Welches Wort passt zu „gesund“?", options:["krank","müde","fit","traurig"], answer:2},
  {category:"Лексика", type:"Множинний вибір", text:"Der Platz vor dem Haus heißt:", options:["Garten","Treppenhaus","Bad","Zimmer"], answer:0},
  {category:"Лексика", type:"Множинний вибір", text:"„die Stelle“ bedeutet:", options:["сцена","посада","вулиця","погода"], answer:1},
  {category:"Лексика", type:"Множинний вибір", text:"Was zeigt die Uhr?", options:["die Zeit","den Preis","das Wetter","die Größe"], answer:0},

  {category:"Переклад", type:"Німецька → українська", text:"Что означає слово «der Bahnhof»?", options:["аеропорт","залізничний вокзал","автовокзал","вулиця"], answer:1},
  {category:"Переклад", type:"Німецька → українська", text:"Перекладіть: „Ich habe Durst.“", options:["Я голодний.","Я хочу спати.","Мені хочеться пити.","Мені холодно."], answer:2},
  {category:"Переклад", type:"Німецька → українська", text:"Что означає „neben“?", options:["попереду","біля","під","між"], answer:1},
  {category:"Переклад", type:"Українська → німецька", text:"Як німецькою буде «лікарня»?", options:["die Schule","das Krankenhaus","die Praxis","das Hotel"], answer:1},
  {category:"Переклад", type:"Українська → німецька", text:"Перекладіть «Щодня я читаю газету».", options:["Jeden Tag lese ich Zeitung.","Gestern lese ich eine Zeitung.","Heute lese ich keine Zeitung.","Nächste Woche lese ich die Zeitung."], answer:0},
  {category:"Переклад", type:"Німецька → українська", text:"„Die Rechnung, bitte!“ означає:", options:["Рахунок, будь ласка!","Меню, будь ласка!","Карту, будь ласка!","Змінити, будь ласка!"], answer:0},
  {category:"Переклад", type:"Українська → німецька", text:"«Моє ім’я...» німецькою:", options:["Ich komme aus…","Ich heiße…","Ich wohne in…","Ich habe…"], answer:1},
  {category:"Переклад", type:"Німецька → українська", text:"„der Ansprechpartner“ — це:", options:["керівник","контактна особа","співробітник","сусід"], answer:1},
  {category:"Переклад", type:"Українська → німецька", text:"Як сказати «праворуч»?", options:["rechts","links","vorne","unten"], answer:0},
  {category:"Переклад", type:"Німецька → українська", text:"„öffentliche Verkehrsmittel“ — це:", options:["особисті речі","громадський транспорт","кур’єрська служба","парковка"], answer:1},
  {category:"Переклад", type:"Українська → німецька", text:"«Я навчаюся німецької».", options:["Ich lerne Deutsch.","Ich arbeite Deutsch.","Ich spreche Morgen.","Ich esse Deutsch."], answer:0},
  {category:"Переклад", type:"Німецька → українська", text:"„bis bald“ означає:", options:["до зустрічі","до побачення назавжди","вже пізно","зараз"], answer:0},

  {category:"Минулий час", type:"Perfekt", text:"Ich ___ gestern einen Kuchen gebacken.", options:["habe","bin","hat","hattest"], answer:0},
  {category:"Минулий час", type:"Perfekt", text:"Wir ___ am Montag nach Berlin gefahren.", options:["haben","seid","sind","bin"], answer:2},
  {category:"Минулий час", type:"Perfekt", text:"Er ___ um 7 Uhr aufgestanden.", options:["hat","ist","bin","sind"], answer:1},
  {category:"Минулий час", type:"Perfekt", text:"Sie (она) ___ das Fenster geöffnet.", options:["hat","ist","hast","haben"], answer:0},
  {category:"Минулий час", type:"Perfekt", text:"Gestern ___ wir lange geschlafen.", options:["seid","haben","sind","ist"], answer:1},
  {category:"Минулий час", type:"Perfekt", text:"Meine Eltern ___ letztes Jahr geheiratet.", options:["haben","sind","seid","hat"], answer:0},
  {category:"Минулий час", type:"Perfekt", text:"Ich ___ in den Park gegangen.", options:["habe","bin","haben","war"], answer:1},
  {category:"Минулий час", type:"Partizip II", text:"Wählen Sie die richtige Form: lesen", options:["gelesen","geleset","gelesst","lesen"], answer:0},
  {category:"Минулий час", type:"Partizip II", text:"Wählen Sie die richtige Form: anrufen", options:["angeruft","angerufen","angrufen","gerufen"], answer:1},
  {category:"Минулий час", type:"Претеритум", text:"Gestern ___ ich müde.", options:["bin","war","hatte","habe"], answer:1},
  {category:"Минулий час", type:"Претеритум", text:"Früher ___ wir in Wien.", options:["haben","wohnen","lebten","lebten wir"], answer:2},
  {category:"Минулий час", type:"Perfekt", text:"Hast du den Brief ___?", options:["geschreiben","geschrieben","schrieb","schreibt"], answer:1},

  {category:"Lesen", type:"Текст для читання", text:"Lena Müller ist 28 Jahre alt und wohnt in München. Sie fährt jeden Morgen mit der U-Bahn zur Arbeit. Wie alt ist Lena?", options:["18","28","38","48"], answer:1, reading:true},
  {category:"Lesen", type:"Текст для читання", text:"Womit fährt Lena jeden Morgen zur Arbeit?", options:["mit dem Auto","mit dem Fahrrad","mit der U-Bahn","zu Fuß"], answer:2, reading:true},
  {category:"Lesen", type:"Текст для читання", text:"Was macht Lena beruflich?", options:["Sie arbeitet als Ärztin.","Sie arbeitet als Lehrerin.","Sie studiert.","Sie arbeitet im Supermarkt."], answer:1, reading:true},
  {category:"Lesen", type:"Текст для читання", text:"Wann ist Lena zu Hause?", options:["Um 6 Uhr","Um 16 Uhr","Um 20 Uhr","Um Mitternacht"], answer:1, reading:true},
  {category:"Lesen", type:"Текст для читання", text:"Was kauft Lena oft nach der Arbeit?", options:["Kleider und Schuhe","Gemüse und Brot","Bücher und Blumen","Autos und Fahrräder"], answer:1, reading:true},
  {category:"Lesen", type:"Текст для читання", text:"Was macht Lena am Samstag manchmal?", options:["Sie geht ins Kino.","Sie arbeitet.","Sie fährt nach Wien.","Sie backt einen Kuchen."], answer:0, reading:true},
  {category:"Lesen", type:"Текст для читання", text:"Seit wann kennt Lena ihren Freund?", options:["Seit einem Monat","Seit einem Jahr","Seit drei Jahren","Seit heute"], answer:1, reading:true},
  {category:"Lesen", type:"Текст для читання", text:"Was möchten Lena und Paul am Sonntag machen?", options:["Ins Kino gehen","Einkaufen gehen","Zusammen einen Kuchen backen","Nach München fahren"], answer:2, reading:true},

  {category:"Граматика", type:"Артиклі", text:"Ich kaufe ___ Buch.", options:["ein","eine","einen","einem"], answer:0},
  {category:"Граматика", type:"Артиклі", text:"Ich sehe ___ Mann.", options:["der","den","dem","die"], answer:1},
  {category:"Граматика", type:"Місцевий відмінок", text:"Das Bild hängt ___ Wand.", options:["in der","an der","auf dem","unter den"], answer:1},
  {category:"Граматика", type:"Дієвідмінювання", text:"Meine Schwester ___ gern am Fenster.", options:["sitzt","sitze","sitzen","sitzt ihr"], answer:0},
  {category:"Граматика", type:"Модальні дієслова", text:"Ich ___ heute früher nach Hause gehen.", options:["kann","muss","will","dürfen"], answer:1},
  {category:"Граматика", type:"Модальні дієслова", text:"Hier ___ man nicht rauchen.", options:["dürft","darf","kann","muss"], answer:1},
  {category:"Граматика", type:"Особові займенники", text:"Das ist Anna. ___ ist Lehrerin.", options:["Er","Sie","Wir","Ihr"], answer:1},
  {category:"Граматика", type:"Прийменники", text:"Wir fahren ___ 8 Uhr nach Wien.", options:["am","im","um","in"], answer:2},
  {category:"Граматика", type:"Прийменники", text:"Ich komme ___ Deutschland.", options:["aus","bei","nach","auf"], answer:0},
  {category:"Граматика", type:"Заперечення", text:"Ich habe ___ Schwester.", options:["nicht","kein","keine","nichts"], answer:2},
  {category:"Граматика", type:"Заперечення", text:"Heute ist ___ Wetter schön.", options:["kein","keine","nicht","nichts"], answer:0},
  {category:"Граматика", type:"Роздільні дієслова", text:"Ich ___ jeden Morgen um 7 Uhr ___.", options:["stehe … auf","stehen … auf","stehst … auf","stehe … an"], answer:0},
  {category:"Граматика", type:"Зворотний порядок", text:"Am Morgen ___ ich Kaffee.", options:["trinken","trinkt","trinke","trinkst"], answer:2},
  {category:"Граматика", type:"Питальне слово", text:"___ wohnen Sie?", options:["Was","Wo","Wann","Wie"], answer:1},
  {category:"Граматика", type:"Присвійні займенники", text:"Das ist Peter. Das ist ___ Bruder.", options:["sein","ihr","meine","unsere"], answer:0},
  {category:"Граматика", type:"Порядок слів", text:"Wählen Sie den richtigen Satz:", options:["Gestern ich habe gearbeitet.","Ich gestern habe gearbeitet.","Gestern habe ich gearbeitet.","Ich habe gestern arbeiten."], answer:2}
];

const test2ReadingText = `Die Familie Schneider plant eine Reise nach Süddeutschland. Weil Frau Schneider in ihrer Firma viel Überstunden gemacht hat, bekommt sie zehn Tage Urlaub. Herr Schneider möchte zuerst Freiburg besuchen, aber ihre Tochter Lena interessiert sich für Salzburg. Deshalb haben sie beschlossen, Salzburg und München zu kombinieren. Sie fahren mit dem Zug, weil ihnen das entspannter erscheint als das Auto. Vor der Abreise müssen sie noch die Unterkunft bestätigen, eine passende Reisetasche kaufen und den Reiseplan ausdrucken.`;

const test2Questions = [
  {category:"Лексика", type:"Слова й значення", text:"„die Unterkunft“ bedeutet:", options:["поїздка","житло","бронювання","багаж"], answer:1},
  {category:"Лексика", type:"Слова й значення", text:"„Überstunden machen“ bedeutet:", options:["працювати позмінно","працювати понад норму","змінити роботу","взяти відпустку"], answer:1},
  {category:"Лексика", type:"Слова й значення", text:"Welches Wort passt? Ich habe eine ___ für das Hotel erhalten.", options:["Bestätigung","Bewerbung","Entschuldigung","Erfahrung"], answer:0},
  {category:"Лексика", type:"Слова й значення", text:"„rechtzeitig“ bedeutet:", options:["вчасно","нещодавно","завжди","на довгий час"], answer:0},
  {category:"Лексика", type:"Слова й значення", text:"„sich entscheiden“ bedeutet:", options:["зустрітися","прийняти рішення","потиснути руку","заперечити"], answer:1},
  {category:"Лексика", type:"Слова й значення", text:"Die opposite von „entspannt“ ist:", options:["gestresst","zufrieden","ruhig","fröhlich"], answer:0},
  {category:"Лексика", type:"Слова й значення", text:"„die Umgebung“ bedeutet:", options:["середовище","пункт призначення","власник","відстань"], answer:0},
  {category:"Лексика", type:"Слова й значення", text:"Welche Tätigkeit passt zu „ausdrucken“?", options:["друкувати документ","завантажувати файл","надсилати лист","закривати вкладку"], answer:0},
  {category:"Лексика", type:"Слова й значення", text:"„die Verabredung“ bedeutet:", options:["домовленість","канікули","розклад","інструкція"], answer:0},
  {category:"Лексика", type:"Слова й значення", text:"„allerdings“ bedeutet:", options:["однак","тому","аж ніяк","наприклад"], answer:0},
  {category:"Лексика", type:"Слова й значення", text:"„die Beschwerde“ bedeutet:", options:["скарга","порада","бронювання","рекомендація"], answer:0},
  {category:"Лексика", type:"Слова й значення", text:"Welches Wort passt zu „umweltschonend“?", options:["екологічно безпечний","надзвичайно дорогий","дуже швидкий","тимчасовий"], answer:0},

  {category:"Переклад", type:"Німецька → українська", text:"„Ich habe mich verspätet.“", options:["Я спізнився.","Я заблукав.","Я скасував зустріч.","Я прийшов рано."], answer:0},
  {category:"Переклад", type:"Німецька → українська", text:"„Das Angebot ist zeitlich begrenzt.“", options:["Пропозиція обмежена в часі.","Пропозицію неможливо оплатити.","Розклад змінено.","Термін вже минув."], answer:0},
  {category:"Переклад", type:"Німецька → українська", text:"„eine Gelegenheit nutzen“", options:["скористатися нагодою","пропустити можливість","обговорити умови","зарезервувати місце"], answer:0},
  {category:"Переклад", type:"Українська → німецька", text:"Як сказати «Я хотів би скасувати бронювання»?", options:["Ich möchte die Bestellung bezahlen.","Ich möchte die Reservierung stornieren.","Ich möchte die Fahrkarte verlängern.","Ich möchte die Rechnung prüfen."], answer:1},
  {category:"Переклад", type:"Українська → німецька", text:"«Це залежить від погоди».", options:["Es kommt auf das Wetter an.","Es geht ohne Wetter.","Es hängt am Wetterhaus.","Es liegt vor dem Wetter."], answer:0},
  {category:"Переклад", type:"Німецька → українська", text:"„Trotz des Regens gingen sie spazieren.“", options:["Через дощ вони залишились вдома.","Попри дощ вони пішли гуляти.","Перед дощем вони повернулися.","Дощ не дозволив їм йти."], answer:1},
  {category:"Переклад", type:"Українська → німецька", text:"«Мені подобається проводити час на природі».", options:["Ich verbringe gerne Zeit in der Natur.","Ich bin gerne spät nach Hause.","Ich brauche Zeit für die Arbeit.","Ich fahre gerne mit dem Zug."], answer:0},
  {category:"Переклад", type:"Німецька → українська", text:"„Der Termin wurde verschoben.“", options:["Зустріч перенесли.","Зустріч скасували назавжди.","Зустріч підтвердили.","Зустріч відбулася раніше."], answer:0},
  {category:"Переклад", type:"Українська → німецька", text:"«На вашому місці я б звернувся до лікаря».", options:["An deiner Stelle würde ich zum Arzt gehen.","Bei dir Stelle muss ich zum Arzt.","Wenn du Arzt bist, gehe ich.","Weil du möchtest, gehe ich zum Arzt."], answer:0},
  {category:"Переклад", type:"Німецька → українська", text:"„Die Ware ist nicht verfügbar.“", options:["Товарів не вистачає.","Товар пошкоджено.","Товар доставили.","Товар уже оплачено."], answer:0},
  {category:"Переклад", type:"Українська → німецька", text:"«Я маю на увазі зовсім іншу проблему».", options:["Ich meine ein ganz anderes Problem.","Ich meine keine anderen Probleme.","Ich meine immer dieselbe Frage.","Ich habe einen anderen Weg."], answer:0},
  {category:"Переклад", type:"Німецька → українська", text:"„Er hat sich gut auf die Prüfung vorbereitet.“", options:["Він гарно готувався до іспиту.","Він провалив іспит.","Він забув про іспит.","Він складав іспит пізно."], answer:0},

  {category:"Минулий час", type:"Perfekt", text:"Wir haben den Ausflug wegen des schlechten Wetters ___.", options:["abgesagt","gesagt ab","absagen","gesagen"], answer:0},
  {category:"Минулий час", type:"Perfekt", text:"Als Kind ___ ich jeden Sommer bei meinen Großeltern.", options:["habe gewohnt","wohnte","bin gewohnt","wohnt"], answer:1},
  {category:"Минулий час", type:"Perfekt", text:"Sie ___ gestern Abend die Waschmaschine repariert.", options:["ist","hat","wird","war"], answer:1},
  {category:"Минулий час", type:"Plusquamperfekt", text:"Bevor wir ankamen, ___ der Zug bereits abgefahren.", options:["ist","hat","war","hatte"], answer:2},
  {category:"Минулий час", type:"Plusquamperfekt", text:"Nachdem sie alles erledigt ___, gingen sie ins Kino.", options:["hat","haben","hatte","hatten"], answer:2},
  {category:"Минулий час", type:"Perfekt", text:"Die Bank hat die Überweisung ___.", options:["gestreicht","überweisen","überwiesen","überwies"], answer:2},
  {category:"Минулий час", type:"Präteritum", text:"Damals ___ ich noch in einem kleinen Dorf.", options:["lebte","lebe","habe gelebt","bin gelebt"], answer:0},
  {category:"Минулий час", type:"Präteritum", text:"Im Urlaub ___ wir jeden Tag lange spazieren.", options:["haben","waren","gingen","gehen"], answer:2},
  {category:"Минулий час", type:"Futur I", text:"Nächstes Jahr ___ wir nach Dänemark reisen.", options:["werden","haben","sind","wollen"], answer:0},
  {category:"Минулий час", type:"Perfekt", text:"Hast du die Nachricht schon ___?", options:["bekommt","bekommen","bekam","bekomme"], answer:1},
  {category:"Минулий час", type:"Perfekt", text:"Die Kinder ___ im Garten eingeschlafen.", options:["haben","werden","sind","war"], answer:2},
  {category:"Минулий час", type:"Partizip II", text:"Wählen Sie die richtige Form: empfehlen.", options:["empfohlen","empfahlen","empfielt","empfehlte"], answer:0},

  {category:"Lesen", type:"Текст для читання", text:"Die Familie Schneider plant eine Reise nach Süddeutschland. Wohin möchte Herr Schneider zuerst fahren?", options:["Nach Salzburg","Nach Freiburg","Nach München","Nach Wien"], answer:1, reading:true},
  {category:"Lesen", type:"Текст для читання", text:"Warum bekommt Frau Schneider zehn Tage Urlaub?", options:["Sie hat viel Überstunden gemacht.","Sie wurde krank.","Sie hat gekündigt.","Sie gewinnt eine Reise."], answer:0, reading:true},
  {category:"Lesen", type:"Текст для читання", text:"Für welche Stadt interessiert sich Lena?", options:["Freiburg","Berlin","Salzburg","Hamburg"], answer:2, reading:true},
  {category:"Lesen", type:"Текст для читання", text:"Welche beiden Städte möchten sie kombinieren?", options:["Salzburg und München","Freiburg und Wien","Berlin und Salzburg","München und Hamburg"], answer:0, reading:true},
  {category:"Lesen", type:"Текст для читання", text:"Warum fahren sie lieber mit dem Zug?", options:["Weil das billiger ist.","Weil ihnen das entspannter erscheint.","Weil sie kein Gepäck haben.","Weil das Auto kaputt ist."], answer:1, reading:true},
  {category:"Lesen", type:"Текст для читання", text:"Was müssen sie vor der Abreise noch tun?", options:["Den Urlaub verlängern","Die Unterkunft bestätigen","Das Auto verkaufen","Die Schule anrufen"], answer:1, reading:true},
  {category:"Lesen", type:"Текст для читання", text:"Welche drei Dinge stehen noch auf ihrer Liste?", options:["Unterkunft, Reisetasche, Reiseplan","Fahrrad, Kamera, Schlüssel","Hotel, Flugticket, Pass","Arbeit, Schule, Garten"], answer:0, reading:true},
  {category:"Lesen", type:"Текст для читання", text:"Wie soll der Reiseplan vorbereitet werden?", options:["Er soll ausgedruckt werden.","Er soll vergessen werden.","Er soll verkauft werden.","Er soll übersetzt werden."], answer:0, reading:true},

  {category:"Граматика", type:"Порядок слів", text:"Wählen Sie den richtigen Satz:", options:["Wenn er viel arbeitet, er müde ist.","Wenn er viel arbeitet, ist er müde.","Er ist müde, wenn arbeitet viel er.","Wenn viel er arbeitet, ist müde er."], answer:1},
  {category:"Граматика", type:"Підрядне речення", text:"Ich weiß nicht, ___ er heute kommt.", options:["wann","wenn","wer","welcher"], answer:0},
  {category:"Граматика", type:"Датив", text:"Der Vortrag gehört ___ Professor Müller.", options:["die","dem","den","der"], answer:1},
  {category:"Граматика", type:"Акузатив", text:"Ich habe ___ neuen Kollegen gefragt.", options:["der","den","dem","des"], answer:1},
  {category:"Граматика", type:"Родовий відмінок", text:"Das ist die Meinung ___ Lehrerin.", options:["der","die","dem","den"], answer:0},
  {category:"Граматика", type:"Двоскладові прийменники", text:"Das Paket liegt ___ Tisch.", options:["unter dem","unter den","unter der","unter des"], answer:0},
  {category:"Граматика", type:"Прийменники з дативом", text:"Wir fahren am Wochenende ___ unseren Freunden.", options:["zu","nach","gegen","für"], answer:0},
  {category:"Граматика", type:"Konjunktiv II", text:"An Ihrer Stelle ___ ich früher losfahren.", options:["würde","werde","würdest","würden"], answer:0},
  {category:"Граматика", type:"Пасив", text:"Das Formular ___ morgen bearbeitet.", options:["wird","werden","wurde","war"], answer:0},
  {category:"Граматика", type:"Прийменникові займенники", text:"Ich warte auf die Antwort. Hast du ___ bekommen?", options:["sie","es","ihn","darauf"], answer:3},
  {category:"Граматика", type:"Відносне речення", text:"Das Hotel, ___ ich gebucht habe, liegt am Meer.", options:["das","den","dem","dessen"], answer:0},
  {category:"Граматика", type:"Інфінітив з zu", text:"Er hat beschlossen, früher ___ .", options:["anzufangen","anfangen","anfängt","geanfangen"], answer:0},
  {category:"Граматика", type:"Порівняльний ступінь", text:"Dieser Zug fährt ___ als der Bus.", options:["schneller","schnellste","am schnell","der schnelle"], answer:0},
  {category:"Граматика", type:"Передположення с Dat./Akk.", text:"Ich stelle den Koffer ___ Bett.", options:["neben das","neben dem","neben den","neben die"], answer:0},
  {category:"Граматика", type:"Непряме заперечення", text:"Wir haben ___ genug Zeit für diesen Termin.", options:["nicht","kein","keine","keinen"], answer:0},
  {category:"Граматика", type:"Віддієслівний іменник", text:"Die Entscheidung, ___ zu fahren, war richtig.", options:["mit dem Zug","dem Zug","zum Zug","durch Zug"], answer:0}
];

let questions = test1Questions;
let currentIndex = 0;
let answers = new Array(questions.length).fill(null);
let checked = false;
let secondsLeft = 60 * 60;
let timerId = null;
let reviewing = false;
let activeTest = 1;

const a1GrammarSections = [
  {
    title:"Артиклі",
    rule:"Der Nominativ відповідає на wer/was. Akkusativ уживається для прямого додатка. Dativ — для непрямого додатка.",
    table:[["Рід","Nominativ","Akkusativ","Dativ"],["Maskulin","der/ein","den/einen","dem/einem"],["Feminin","die/eine","die/eine","der/einer"],["Neutrum","das/ein","das/ein","dem/einem"],["Plural","die","die","den + -n"]],
    examples:["Ich habe ein Buch.","Ich sehe den Mann.","Ich helfe der Frau."]
  },
  {
    title:"Особові займенники",
    rule:"Особові займенники змінюються за відмінком і позначають особу.",
    table:[["Особa","Nominativ","Akkusativ","Dativ"],["ich","ich","mich","mir"],["du","du","dich","dir"],["er/sie/es","er/sie/es","ihn/sie/es","ihm/ihr/ihm"],["wir","wir","uns","uns"],["ihr","ihr","euch","euch"],["sie/Sie","sie/Sie","sie/Sie","ihnen/Ihnen"]],
    examples:["Ich sehe dich.","Ich helfe ihm.","Sie kommt mit uns."]
  },
  {
    title:"Дієслово sein і haben",
    rule:"sein позначає стан, існування або рух до місця; haben переважно утворює Perfekt і виражає володіння.",
    table:[["Особа","sein","haben"],["ich","bin","habe"],["du","bist","hast"],["er/sie/es","ist","hat"],["wir","sind","haben"],["ihr","seid","habt"],["sie/Sie","sind/haben","haben"]],
    examples:["Ich bin zu Hause.","Ich habe einen Hund.","Wir sind müde."]
  },
  {
    title:"Perfekt",
    rule:"haben/sein у теперішньому часі стоїть на другому місці, Partizip II — у кінці. sein уживають з рухом і зміною стану.",
    table:[["Допоміжне","Форма","Приклад"],["haben","ge- + основа + -t","Ich habe gelernt."],["sein","ge- + основа + -en","Ich bin gegangen."],["sein","зміна стану","Sie ist eingeschlafen."]],
    examples:["Wir haben Pizza gegessen.","Er ist nach Berlin gefahren."]
  },
  {
    title:"Präteritum",
    rule:"Präteritum уживають переважно для розповіді в минулому. sein має форми war/waren, haben — hatte/hatten.",
    table:[["Дієслово","ich","wir"],["sein","war","waren"],["haben","hatte","hatten"],["leben","lebte","lebten"],["machen","machte","machten"]],
    examples:["Gestern war ich müde.","Früher lebten wir in Wien."]
  },
  {
    title:"Модальні дієслова",
    rule:"Модальне дієслово змінюється за особою і стоїть на другому місці; повнозначне дієслово лишається в інфінітиві в кінці.",
    table:[["Модальне","Значення","Приклад"],["können","можу","Ich kann schwimmen."],["müssen","мушу","Ich muss gehen."],["wollen","хочу","Ich will lernen."],["dürfen","можна/дозволено","Hier darf man nicht rauchen."],["möchten","хотів би","Ich möchte Tee."]],
    examples:["Wir müssen heute arbeiten.","Sie kann gut Deutsch sprechen."]
  },
  {
    title:"Порядок слів",
    rule:"У простому Hauptsatz присудок стоїть на другому місці. У підрядному реченні відокремлений присудок переходить у кінець.",
    table:[["Тип речення","Структура","Приклад"],["Прямий","Підмет — присудок — ...","Ich fahre heute."],["Інверсія","Обставина — присудок — підмет","Heute fahre ich nach Wien."],["Підрядне","Hauptsatz, ... — присудок","Ich weiß, dass er kommt."]],
    examples:["Am Morgen trinke ich Kaffee.","Wenn ich Zeit habe, lese ich."]
  },
  {
    title:"Прийменники",
    rule:"Прийменник керує відмінком. aus/von/zu/bеi/mit/nach використовують з Dativ; für/ohne/gegen/um — з Akkusativ.",
    table:[["Прийменник","Відмінок","Приклад"],["aus, von, zu, bei, mit, nach","Dativ","Ich komme aus Wien."],["für, ohne, gegen, um","Akkusativ","Ich kaufe einen Kuchen für dich."],["in, an, auf, unter, über, neben, vor, hinter","Dativ для Wo?; Akkusativ для Wohin?","Ich wohne in der Stadt."]],
    examples:["Wir fahren um 8 Uhr.","Ich gehe zu meiner Schwester."]
  },
  {
    title:"Заперечення",
    rule:"nicht заперечує дію або групу/весь зміст речення. kein/keine стоїть перед іменником замість неозначеного артикля.",
    table:[["Форма","Використання","Приклад"],["nicht","дія/означення","Ich trinke nicht."],["kein","чоловічий/середній рід","Ich habe kein Geld."],["keine","жіночий рід і множина","Ich habe keine Schwester."]],
    examples:["Heute ist das Wetter nicht schön.","Ich habe keinen Bruder."]
  },
  {
    title:"Роздільні дієслова",
    rule:"У теперішньому часі префікс відокремлюється й стоїть наприкінці речення.",
    table:[["Дієслово","Префікс","Приклад"],["aufstehen","auf","Ich stehe um 7 Uhr auf."],["einkaufen","ein","Sie kauft am Markt ein."],["anrufen","an","Er ruft seine Mutter an."]],
    examples:["Wir fahren morgen ab.","Das Geschäft macht um 18 Uhr zu."]
  },
  {
    title:"Присвійні займенники",
    rule:"Присвійний займенник узгоджується з власником за особою; у реченні змінюється за рід і відмінок іменника.",
    table:[["Власник","Pronomen","Приклад"],["ich","mein/meine","mein Bruder; meine Schwester"],["du","dein/deine","dein Auto"],["er","sein/seine","sein Haus"],["sie","ihr/ihre","ihr Kind"],["wir","unser/unsere","unsere Familie"]],
    examples:["Das ist mein Buch.","Peter sucht seinen Schlüssel."]
  },
  {
    title:"Теперішній час",
    rule:"У Präsens дієслово змінюється за особою. Ich/du/er/sie/es мають найчастіші типи закінчень.",
    table:[["Особа","machen","kommen"],["ich","mache","komme"],["du","machst","kommst"],["er/sie/es","macht","kommt"],["wir","machen","kommen"],["ihr","macht","kommt"],["sie/Sie","machen/kommen","kommen"]],
    examples:["Ich lerne Deutsch.","Du kommst heute.","Wir wohnen in Wien."]
  },
  {
    title:"Неправильні дієслова",
    rule:"У du/er/sie/es коренева голосна може змінюватися, а особові закінчення зберігаються.",
    table:[["Дієслово","ich","du","er/sie/es"],["sehen","sehe","siehst","sieht"],["lesen","lese","liest","liest"],["fahren","fahre","fährst","fährt"],["essen","esse","isst","isst"],["nehmen","nehme","nimmst","nimmt"]],
    examples:["Er fährt mit dem Bus.","Sie liest ein Buch.","Wir essen zusammen."]
  },
  {
    title:"Дієслова з -ieren",
    rule:"Дієслова на -ieren утворюють Perfekt без ge-. У теперішньому часі відмінюються за звичайною схемою.",
    table:[["Форма","Приклад"],["studieren","Ich studiere Deutsch."],["telefonieren","Er telefoniert. / Ich habe telefoniert."],["reparieren","Wir haben das Fahrrad repariert."]],
    examples:["Ich habe heute studiert.","Sie telefoniert mit ihrer Mutter."]
  },
  {
    title:"Питальні речення",
    rule:"Без питального слова присудок стоїть першим. З питальним словом W-Wort — перше, присудок — друге.",
    table:[["Тип","Структура","Приклад"],["Ja/Nein","Verb — Subjekt","Wohnst du in Wien?"],["W-Frage","W-Wort — Verb — Subjekt","Wo wohnst du?"],["Відповідь","Повне речення","Ja, ich wohne hier."]],
    examples:["Wie heißt du?","Kommst du heute?","Was machst du?"]
  },
  {
    title:"Наказовий спосіб",
    rule:"Для du найчастіше основа без -st; для ihr — основа з -t; для ввічливого Sie — інфінітив перед Sie.",
    table:[["Форма","Приклад"],["du","Komm! / Lies!"],["ihr","Kommt! / Lest!"],["Sie","Kommen Sie! / Lesen Sie!"]],
    examples:["Bitte öffne das Fenster.","Fahren Sie bitte geradeaus.","Ruft mich morgen an."]
  },
  {
    title:"Множина іменників",
    rule:"Множина A1 не має єдиного універсального правила, тому вчіть артикль і форму множини разом.",
    table:[["Тип","Зразок","Приклад"],["-e","der Tag → die Tage","die Tage"],["-er","das Kind → die Kinder","die Kinder"],["-n/-en","die Frau → die Frauen","die Frauen"],["без змін","das Fenster → die Fenster","die Fenster"],["Umlaute","der Mann → die Männer","die Männer"]],
    examples:["Das Kind — die Kinder.","Die Wohnung — die Wohnungen.","Der Tisch — die Tische."]
  },
  {
    title:"Числа, час і дата",
    rule:"Години вчіть із Uhr і um. Дати відповідають am + порядковому числу.",
    table:[["Тема","Форма","Приклад"],["Час","um + годину","Um 8 Uhr."],["Дата","am + порядкове число","Am 5. Mai."],["Період","von … bis …","von 9 bis 17 Uhr"],["Кількість","числівник + іменник","drei Tage"]],
    examples:["Heute ist der 25. Dezember.","Ich bin um halb acht wach."]
  },
  {
    title:"Ступені порівняння",
    rule:"Вищий ступінь утворюють через -er, найвищий — am ...-sten. Порівняння двох об’єктів уживають з als.",
    table:[["Ступінь","Приклад"],["Positiv","groß"],["Komparativ","größer"],["Superlativ","am größten"],["Порівняння","Heute ist es wärmer als gestern"]],
    examples:["Berlin ist größer als Wien.","Das ist das schönste Haus."]
  },
  {
    title:"Місце і напрямок",
    rule:"Wo? означає місцезнаходження; Wohin? — напрямок або переміщення.",
    table:[["Питання","Відмінок","Приклад"],["Wo?","Dativ","Das Buch liegt auf dem Tisch."],["Wohin?","Akkusativ","Ich lege das Buch auf den Tisch."],["zu Hause","статичне місце","Ich bin zu Hause"]],
    examples:["Ich gehe in die Schule.","Ich bin in der Schule."]
  },
  {
    title:"Прийменники часу",
    rule:"Am уживають із днем, im — із місяцем/порою року, um — із точним часом.",
    table:[["Прийменник","Вживання","Приклад"],["am","день","am Montag"],["im","місяць/пора року","im Dezember"],["um","час","um 8 Uhr"],["von … bis","період","von Montag bis Freitag"]],
    examples:["Am Samstag gehe ich ins Kino.","Ich habe im Sommer Urlaub."]
  },
  {
    title:"Рефлексивні займенники",
    rule:"Рефлексивні займенники вказують на діяча самого себе.",
    table:[["Особа","Akkusativ","Dativ"],["ich","mich","mir"],["du","dich","dir"],["er/sie/es","sich","sich"],["wir","uns","uns"],["ihr","euch","euch"],["sie/Sie","sich","sich"]],
    examples:["Ich freue mich.","Ich wasche mir die Hände."]
  },
  {
    title:"Іменник і артикль",
    rule:"Означений артикль уживають для відомого предмета, неозначений — для нового або одного предмета.",
    table:[["Форма","Maskulin","Feminin","Neutrum"],["означений","der","die","das"],["неозначений","ein","eine","ein"],["заперечення","kein","keine","kein"]],
    examples:["Das ist ein Haus.","Das Haus ist groß.","Ich habe kein Geld."]
  },
  {
    title:"zu + Infinitiv",
    rule:"Після багатьох дієслів можна вживати zu + Infinitiv. У роздільних дієсловах zu стоїть всередині слова.",
    table:[["Конструкція","Приклад"],["Ich habe vor,","Ich habe vor, Deutsch zu lernen."],["Es ist wichtig,","Es ist wichtig, jeden Tag zu üben."],["роздільне","Ich beginne anzufangen."]],
    examples:["Ich möchte mit dem Lernen anfangen.","Ich bin froh, dich zu sehen."]
  }
];

const a2GrammarSections = [
  {
    title:"Родовий відмінок",
    rule:"Genitiv виражає належність або уживається після окремих прийменників.",
    table:[["Рід","Означений артикль","Неозначений артикль"],["Maskulin","des …-s","eines …-s"],["Neutrum","des …-s","eines …-s"],["Feminin","der","einer"],["Plural","der","—"]],
    examples:["Das ist das Auto meines Bruders.","Wegen des Wetters bleiben wir zu Hause."]
  },
  {
    title:"Сильне відмінювання прикметників",
    rule:"Після нульового артикля прикметник сам показує рід, число і відмінок.",
    table:[["Відмінок","Maskulin","Feminin","Neutrum"],["Nominativ","alter Wein","kalte Milch","frisches Wasser"],["Akkusativ","alten Wein","kalte Milch","frisches Wasser"],["Dativ","altem Wein","kalter Milch","frischem Wasser"]],
    examples:["Mit gutem Essen.","Für kleine Kinder."]
  },
  {
    title:"Слабке відмінювання прикметників",
    rule:"Після der/die/das прикметник переважно отримує слабкі закінчення.",
    table:[["Відмінок","Maskulin","Feminin","Neutrum","Plural"],["Nominativ","der alte Mann","die neue Frau","das kleine Kind","die guten Bücher"],["Akkusativ","den alten Mann","die neue Frau","das kleine Kind","die guten Bücher"],["Dativ","dem alten Mann","der neuen Frau","dem kleinen Kind","den guten Büchern"]],
    examples:["Der alte Mann wartet.","Ich sehe die neue Lehrerin."]
  },
  {
    title:"Змішане відмінювання прикметників",
    rule:"Після ein/eine/ein або kein/keine/kein прикметник показує відмінок там, де артикль має слабке закінчення.",
    table:[["Відмінок","Maskulin","Feminin","Neutrum"],["Nominativ","ein guter Mann","eine gute Frau","ein gutes Kind"],["Akkusativ","einen guten Mann","eine gute Frau","ein gutes Kind"],["Dativ","einem guten Mann","einer guten Frau","einem guten Kind"]],
    examples:["Ich habe einen schönen Platz.","Mit einer guten Freundin."]
  },
  {
    title:"Wechselpräpositionen",
    rule:"Wo? вимагає Dativ, Wohin? — Akkusativ.",
    table:[["Прийменник","Wo? Dativ","Wohin? Akkusativ"],["in","im Zimmer","ins Zimmer"],["an","am Tisch","ans Fenster"],["auf","auf dem Tisch","auf den Tisch"],["unter","unter dem Tisch","unter den Tisch"]],
    examples:["Die Vase steht auf dem Tisch.","Ich stelle die Vase auf den Tisch."]
  },
  {
    title:"weil і da",
    rule:"weil вводить причину з присудком у кінці. da уживають для відомої або очевидної причини.",
    table:[["Конструкція","Структура","Приклад"],["Hauptsatz + weil","присудок у кінці","Ich bleibe, weil es regnet."],["Weil-Satz zuerst","присудок у кінці","Weil es regnet, bleibe ich."],["da","Причина відома","Da es spät ist, fahren wir."]],
    examples:["Ich lerne, weil ich die Prüfung bestehen möchte.","Da du müde bist, ruh dich aus."]
  },
  {
    title:"Konjunktiv II",
    rule:"würde + Infinitiv виражає умову, ввічливу пропозицію або нереальну ситуацію.",
    table:[["Форма","Приклад"],["würde","Ich würde gern reisen."],["hätte","Ich hätte gern Zeit."],["wäre","Ich wäre froh."],["könnte","Ich könnte helfen"]],
    examples:["Wenn ich mehr Zeit hätte, würde ich reisen.","Hätten Sie einen Moment?"]
  },
  {
    title:"Plusquamperfekt",
    rule:"Plusquamperfekt описує минулу дію, що відбулася раніше за іншу минулу дію.",
    table:[["Допоміжне","Приклад"],["haben","Nachdem ich gegessen hatte, ging ich."],["sein","Der Zug war abgefahren, bevor wir kamen."]],
    examples:["Sie hatte das Buch gelesen.","Wir waren schon angekommen."]
  },
  {
    title:"Пасив Präsens/Präteritum/Perfekt",
    rule:"У пасиві міняється роль підмета: werden + Partizip II.",
    table:[["Час","Конструкція","Приклад"],["Präsens","wird + PII","Der Brief wird geschrieben."],["Präteritum","wurde + PII","Der Brief wurde geschrieben."],["Perfekt","ist ... worden","Der Brief ist geschrieben worden."]],
    examples:["Das Haus wird renoviert.","Der Fehler wurde korrigiert."]
  },
  {
    title:"Відносні речення",
    rule:"Відносне займенник узгоджується з іменником за родом і числом та змінюється за відмінком.",
    table:[["Функція","Займенник","Приклад"],["Nominativ","der/die/das/die","Der Mann, der dort steht."],["Akkusativ","den/die/das/die","Das Buch, das ich lese."],["Dativ","dem/der/dem/denen","Die Frau, der ich helfe."]],
    examples:["Das Hotel, das wir gebucht haben.","Der Student, dessen Arbeit gut ist."]
  },
  {
    title:"Пасив із модальними дієсловами",
    rule:"У модальному пасиві вживають werden + Partizip II + модальний інфінітив у кінці.",
    table:[["Активний пасив","Модальний пасив"],["Das Formular wird bearbeitet.","Das Formular muss bearbeitet werden."],["Die Aufgabe wird kontrolliert.","Die Aufgabe kann kontrolliert werden."]],
    examples:["Das Fenster soll geöffnet werden.","Die Rechnung kann heute bezahlt werden."]
  },
  {
    title:"Інфінітивні конструкції",
    rule:"um … zu виражає мету, ohne … zu — відсутність дії, statt … zu — заміну.",
    table:[["Конструкція","Значення","Приклад"],["um … zu","мета","Ich lerne, um besser zu sprechen."],["ohne … zu","без дії","Er ging, ohne etwas zu sagen."],["statt … zu","замість","Sie fährt, statt zu laufen."]],
    examples:["Er fährt früher los, um den Zug zu erreichen.","Sie ging weg, ohne sich zu verabschieden."]
  },
  {
    title:"Дієслова з прийменниками",
    rule:"Деякі дієслова й прикметники вимагають певного прийменника. Його відмінок учіть разом із словом.",
    table:[["Дієслово","Прийменник","Приклад"],["warten auf","Akkusativ","Ich warte auf dich."],["sich interessieren für","Akkusativ","Sie interessiert sich für Kunst."],["denken an","Akkusativ","Ich denke an dich."],["sprechen über","Akkusativ","Wir sprechen über das Problem."]],
    examples:["Ich freue mich auf das Wochenende.","Sie träumt von einer Reise."]
  },
  {
    title:"Da-/wo-прийменникові займенники",
    rule:"Для речей або абстрактних понять уживають da-/wo- + прийменник замість повторення речової конструкції.",
    table:[["Форма","Приклад"],["worauf","Worauf wartest du?"],["darauf","Ich warte darauf."],["womit","Womit fährt er?"],["damit","Er fährt damit."]],
    examples:["Ich interessiere mich dafür.","Woran denkst du?"]
  },
  {
    title:"Непряма мова",
    rule:"У непрямій мові Konjunktiv I уживають для нейтрального відтворення чиєїсь фрази.",
    table:[["Пряма мова","Непряма мова"],["Ich komme.","Er sagt, er komme."],["Wir haben Zeit.","Sie sagt, sie hätten Zeit."],["Ich werde helfen.","Er meint, er werde helfen."]],
    examples:["Sie sagt, sie habe keine Zeit.","Der Arzt erklärt, der Patient müsse Ruhe haben."]
  },
  {
    title:"Підрядні сполучники",
    rule:"obwohl, während, als, damit змінюють зв’язок речень. У підрядному присудок стоїть наприкінці.",
    table:[["Сполучник","Значення","Порядок"],["obwohl","хоча","присудок у кінці"],["während","поки","присудок у кінці"],["als","коли в минулому","присудок у кінці"],["damit","щоб","присудок у кінці"]],
    examples:["Obwohl es regnet, gehen wir.","Ich lerne, damit ich bestehe."]
  },
  {
    title:"Іменникові похідні",
    rule:"Дієслова й прикметники можуть переходити в іменникові конструкції; артикль визначає відмінок.",
    table:[["Дієслово","Іменник","Приклад"],["reisen","die Reise","Die Reise war lang."],["wohnen","die Wohnung","Die Wohnung ist klein."],["arbeiten","die Arbeit","Die Arbeit macht Spaß."]],
    examples:["Ich bereite mich auf die Prüfung vor.","Nach der Arbeit gehen wir essen."]
  }
];

const els = {
  startScreen: document.getElementById("startScreen"),
  quizScreen: document.getElementById("quizScreen"),
  resultScreen: document.getElementById("resultScreen"),
  grammarScreen: document.getElementById("grammarScreen"),
  startButton: document.getElementById("startButton"),
  test1Button: document.getElementById("test1Button"),
  test2Button: document.getElementById("test2Button"),
  homeButton: document.getElementById("homeButton"),
  themeButton: document.getElementById("themeButton"),
  timer: document.getElementById("timer"),
  categoryLabel: document.getElementById("categoryLabel"),
  categoryTitle: document.getElementById("categoryTitle"),
  progressBar: document.getElementById("progressBar"),
  progressNumber: document.getElementById("progressNumber"),
  totalNumber: document.getElementById("totalNumber"),
  navGrid: document.getElementById("navGrid"),
  questionType: document.getElementById("questionType"),
  pointsLabel: document.getElementById("pointsLabel"),
  questionText: document.getElementById("questionText"),
  answerArea: document.getElementById("answerArea"),
  prevButton: document.getElementById("prevButton"),
  nextButton: document.getElementById("nextButton"),
  finishButton: document.getElementById("finishButton"),
  retryButton: document.getElementById("retryButton"),
  reviewButton: document.getElementById("reviewButton"),
  grammarA1Button: document.getElementById("grammarA1Button"),
  grammarA2Button: document.getElementById("grammarA2Button"),
  grammarBackButton: document.getElementById("grammarBackButton"),
  grammarList: document.getElementById("grammarList"),
  toast: document.getElementById("toast")
};

function showScreen(screen) {
  document.querySelectorAll(".screen").forEach(el => el.classList.remove("active"));
  screen.classList.add("active");
  window.scrollTo({top:0, behavior:"smooth"});
}

function renderGrammar(level) {
  const sections = level === "A2" ? a2GrammarSections : a1GrammarSections;
  document.getElementById("grammarEyebrow").textContent = level === "A2"
    ? "Повний довідник рівня A2"
    : "Повний довідник рівня A1";
  document.getElementById("grammarTitle").textContent = `Граматика ${level}`;
  els.grammarList.innerHTML = sections.map(section => {
    const table = section.table
      ? `<div class="grammar-table-wrap"><table class="grammar-table">${section.table.map((row, rowIndex) =>
          `<tr>${row.map(cell => rowIndex === 0 ? `<th>${cell}</th>` : `<td>${cell}</td>`).join("")}</tr>`
        ).join("")}</table></div>`
      : "";
    const examples = section.examples.map(example => `<li>${example}</li>`).join("");
    return `
      <article class="grammar-card">
        <h2>${section.title}</h2>
        <p>${section.rule}</p>
        ${table}
        <div class="grammar-examples"><strong>Приклади:</strong><ul>${examples}</ul></div>
      </article>
    `;
  }).join("");
}

function startTest(testNumber = 1) {
  activeTest = testNumber;
  questions = testNumber === 2 ? test2Questions : test1Questions;
  currentIndex = 0;
  answers = new Array(questions.length).fill(null);
  checked = false;
  reviewing = false;
  secondsLeft = 60 * 60;
  els.categoryLabel.textContent = "Розділ";
  els.categoryTitle.textContent = testNumber === 2 ? "Тест 2 · A2/A1" : "Тест 1 · A1";
  document.querySelector(".brand strong").textContent = testNumber === 2 ? "Deutsch A2/A1" : "Deutsch A1";
  showScreen(els.quizScreen);
  renderQuestion();
  startTimer();
}

function startTimer() {
  clearInterval(timerId);
  updateTimer();
  timerId = setInterval(() => {
    secondsLeft--;
    updateTimer();
    if (secondsLeft <= 0) finishTest();
  }, 1000);
}

function updateTimer() {
  const min = Math.floor(secondsLeft / 60);
  const sec = secondsLeft % 60;
  els.timer.textContent = `${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;
  els.timer.style.color = secondsLeft < 300 ? "var(--wrong)" : "";
}

function getQuestionRule(q) {
  const text = q.text;
  const type = q.type || "";
  const category = q.category || "";
  const correct = q.options[q.answer];
  let rule = "";
  let example1 = "";
  let example2 = "";

  if (category === "Минулий час" || /Perfekt|Präteritum|Plusquamperfekt|Futur/.test(type)) {
    if (type.includes("Perfekt")) {
      rule = "Для Perfekt оберіть допоміжне дієслово haben або sein та дієприкметник II у кінці речення. Sein уживають переважно з дієсловами руху та зміни стану.";
      example1 = "Ich habe gestern Deutsch gelernt.";
      example2 = "Ich bin heute früh nach Hause gegangen.";
    } else if (type.includes("Präteritum") || type.includes("Претеритум")) {
      rule = "Präteritum — це форма минулого часу, часта в розповіді та письмі. Сильні дієслова змінюють корінь, а sein/ haben мають особливі форми.";
      example1 = "Gestern war ich müde.";
      example2 = "Früher lebten wir in Wien.";
    } else if (type.includes("Plusquamperfekt")) {
      rule = "Plusquamperfekt показує минулу дію, що відбулася раніше за іншу минулу дію: haben/sein у Präteritum + Partizip II.";
      example1 = "Nachdem ich gegessen hatte, ging ich spazieren.";
      example2 = "Der Zug war abgefahren, bevor wir ankamen.";
    } else {
      rule = "Futur I утворюється з werden у теперішньому часі та інфінітива в кінці речення.";
      example1 = "Wir werden morgen nach Berlin fahren.";
      example2 = "Er wird später anrufen.";
    }
  } else if (category === "Lesen") {
    rule = "Перед вибором знайдіть у тексті ключову особу, час, місце або дію. Відповідь має бути прямо підтверджена текстом, а не лише припущенням.";
    example1 = "Питання: Wie alt ist Lena? Ключ: „28 Jahre alt“ → 28.";
    example2 = "Питання: Womit fährt Lena? Ключ: „mit der U-Bahn“ → mit der U-Bahn.";
  } else if (category === "Переклад") {
    rule = "Спершу визначте головне значення слова або речення, потім перевірте граматичний рід, час і порядок слів у німецькому варіанті.";
    example1 = `Правильне значення цього прикладу: ${correct}`;
    example2 = "Перевіряйте цілий контекст, а не переклад окремого слова.";
  } else if (category === "Лексика") {
    rule = "Визначте контекст речення та семантичну різницю між схожими словами. Увагу зверніть на рід іменників, протилежності та характер дії.";
    example1 = `Правильний варіант у цьому випадку: ${correct}`;
    example2 = "Альтернатива перевіряється контекстом: слово не має відповідати предмету чи дії.";
  } else if (/Артиклі|Датив|Акузатив|Родовий/.test(type)) {
    rule = "Артиклі змінюються за відмінком: Nominativ — хто/що, Akkusativ — прямий додаток, Dativ — непрямий додаток, Genitiv — належність.";
    example1 = "Ich sehe den Mann. → Akkusativ Maskulinum: den.";
    example2 = "Das Bild hängt an der Wand. → Dativ: der.";
  } else if (/Прийменники/.test(type)) {
    rule = "Прийменник визначає відмінок іменника. Einige прийменники завжди вимагають Akkusativ або Dativ; динаміка/місце потребує іноді Wechselpräposition.";
    example1 = "Ich komme aus Deutschland. → aus + Dativ.";
    example2 = "Ich fahre zu meinen Freunden. → zu + Dativ.";
  } else if (/Пасив/.test(type)) {
    rule = "У теперішньому часі пасив утворюється з werden + Partizip II. Дієслово werden змінюється за особою.";
    example1 = "Das Formular wird bearbeitet.";
    example2 = "Die Briefe werden geschrieben.";
  } else if (/Підрядне|Відносне/.test(type) || type.includes("Порядок слів") || type.includes("Зворотний")) {
    rule = "У підрядному реченні відокремлений присудок стоїть у кінці: Hauptsatz, Verb an Position 2; Nebensatz, Verb am Ende.";
    example1 = "Ich weiß nicht, wann er kommt.";
    example2 = "Wenn er viel arbeitet, ist er müde.";
  } else if (/Konjunktiv/.test(type)) {
    rule = "Для ввічливої поради або нереальної умови вживайте würde + Infinitiv; для якомога ввічливішої німецької рекомендації часто кажуть An Ihrer Stelle würde ich...";
    example1 = "An Ihrer Stelle würde ich früher losfahren.";
    example2 = "Ich würde lieber zu Hause bleiben.";
  } else if (/Інфінітив/.test(type)) {
    rule = "Після певних дієслів можна вживати zu + Infinitiv. Роздільні дієслова поєднуються всередині слова: anzufangen.";
    example1 = "Ich habe beschlossen, früher anzufangen.";
    example2 = "Es ist wichtig, regelmäßig zu üben.";
  } else if (/Заперечення/.test(type) || type.includes("Непряме")) {
    rule = "nicht заперечує дію/означення або весь зміст речення; kein/keine стоять перед іменником і відмінюються як неозначений артикль.";
    example1 = "Ich habe keine Schwester.";
    example2 = "Heute ist das Wetter nicht schön.";
  } else if (/Модальні/.test(type)) {
    rule = "Модальні дієслова змінюють присудок: правильна форма модального дієслова стоїть на другому місці, а повнозначне дієслово — в кінці.";
    example1 = "Ich muss heute früher gehen.";
    example2 = "Hier darf man nicht rauchen.";
  } else if (/Присвійні/.test(type) || /Особові/.test(type)) {
    rule = "Особові та присвійні займенники змінюються за граматичною роллю й відмінком. Однина/множина визначаються власником.";
    example1 = "Das ist Peter. Sein Bruder wohnt hier.";
    example2 = "Das ist Anna. Sie ist Lehrerin.";
  } else if (/Роздільні/.test(type)) {
    rule = "У теперішньому часі префікс роздільного дієслова відокремлюється й стоїть у кінці речення.";
    example1 = "Ich stehe jeden Morgen um 7 Uhr auf.";
    example2 = "Er ruft seine Mutter an.";
  } else if (/Порівняльний/.test(type)) {
    rule = "Вищий ступінь утворюється переважно додаванням -er; для порівняння двох об’єктів уживають als.";
    example1 = "Dieser Zug ist schneller als der Bus.";
    example2 = "Heute ist es wärmer als gestern.";
  } else if (/Передположення/.test(type) || /двоскладові/.test(type)) {
    rule = "Wechselpräpositionen вимагають Akkusativ при русі до мети і Dativ при місцезнаходженні.";
    example1 = "Ich stelle den Koffer neben das Bett. → Wohin?";
    example2 = "Der Koffer steht neben dem Bett. → Wo?";
  } else if (/Іменник/.test(type) || /Віддієслівний/.test(type)) {
    rule = "Заумовні іменникові конструкції називають наслідок або мету. Утримуйте дієвідміну: zu fahren = інфінітив з прийменником zu.";
    example1 = "Die Entscheidung, mit dem Zug zu fahren, war richtig.";
    example2 = "Die Möglichkeit, früher zu kommen, ist wichtig.";
  } else {
    rule = "Для цього завдання визначте граматичну роль слова, відмінок і позицію присудка. Потім порівняйте обидва варіанти у повному реченні.";
    example1 = `Правильний варіант: ${correct}.`;
    example2 = "Перевірте артикль, відмінок, час і порядок слів.";
  }

  return {rule, example1, example2};
}

function renderQuestion() {
  const q = questions[currentIndex];
  els.categoryLabel.textContent = reviewing
    ? "Перегляд відповідей"
    : `Розділ ${getCategoryIndex()}`;
  els.categoryTitle.textContent = q.category;
  els.progressNumber.textContent = currentIndex + 1;
  els.totalNumber.textContent = questions.length;
  els.progressBar.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;
  els.questionType.textContent = q.type;
  els.questionText.textContent = q.text;
  els.answerArea.innerHTML = "";

  if (q.reading) {
    const box = document.createElement("div");
    box.className = "reading-box";
    box.textContent = questions === test2Questions ? test2ReadingText : test1ReadingText;
    els.answerArea.appendChild(box);
  }

  q.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-option";
    button.innerHTML = `<span class="option-letter">${String.fromCharCode(65 + index)}</span><span>${option}</span>`;
    if (answers[currentIndex] === index) {
      button.classList.add("selected", index === q.answer ? "correct" : "wrong");
    }
    if (answers[currentIndex] !== null && index === q.answer) {
      button.classList.add("correct");
    }
    if (reviewing) {
      if (index === q.answer) button.classList.add("correct");
    }
    if (answers[currentIndex] !== null || reviewing) {
      button.disabled = true;
    }
    button.addEventListener("click", () => {
      if (reviewing || answers[currentIndex] !== null) return;
      answers[currentIndex] = index;
      renderQuestion();
    });
    els.answerArea.appendChild(button);
  });

  if (answers[currentIndex] !== null || reviewing) {
    const rule = getQuestionRule(q);
    const box = document.createElement("aside");
    box.className = "rule-card";
    box.innerHTML = `
      <p class="rule-label">Правило для цього питання</p>
      <p class="rule-text">${rule.rule}</p>
      <div class="rule-examples">
        <div><span>Приклад 1</span><strong>${rule.example1}</strong></div>
        <div><span>Приклад 2</span><strong>${rule.example2}</strong></div>
      </div>
    `;
    els.answerArea.appendChild(box);
  }

  els.prevButton.disabled = currentIndex === 0;
  els.prevButton.style.opacity = currentIndex === 0 ? ".45" : "1";
  if (reviewing) {
    els.nextButton.style.display = currentIndex === questions.length - 1 ? "none" : "block";
    els.finishButton.style.display = currentIndex === questions.length - 1 ? "block" : "none";
  } else {
    els.nextButton.style.display = currentIndex === questions.length - 1 ? "none" : "block";
    els.finishButton.style.display = currentIndex === questions.length - 1 ? "block" : "none";
  }
  renderNav();
}

function getCategoryIndex() {
  const names = [...new Set(questions.map(q => q.category))];
  return names.indexOf(questions[currentIndex].category) + 1;
}

function renderNav() {
  els.navGrid.innerHTML = "";
  questions.forEach((q, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = index + 1;
    if (index === currentIndex) button.classList.add("current");
    if (answers[index] !== null) {
      if (reviewing) button.classList.add(answers[index] === q.answer ? "correct" : "wrong");
      else button.classList.add("answered");
    }
    button.addEventListener("click", () => {
      currentIndex = index;
      renderQuestion();
    });
    els.navGrid.appendChild(button);
  });
}

function finishTest() {
  clearInterval(timerId);
  const correct = questions.reduce((sum, q, i) => sum + (answers[i] === q.answer ? 1 : 0), 0);
  const percent = Math.round(correct / questions.length * 100);
  document.getElementById("scoreValue").textContent = `${percent}%`;
  document.getElementById("correctCount").textContent = correct;
  document.getElementById("wrongCount").textContent = questions.length - correct;
  const elapsed = 3600 - secondsLeft;
  document.getElementById("timeUsed").textContent = `${Math.floor(elapsed / 60)} хв`;
  document.getElementById("scoreRing").style.setProperty("--score", `${percent}%`);

  let title = "Weiter üben!";
  let description = "Є над чим попрацювати. Повторіть розділи з помилками.";
  if (percent >= 90) {
    title = "Ausgezeichnet!";
    description = "Відмінний рівень для завершення A1. Ви впевнено володієте основами.";
  } else if (percent >= 75) {
    title = "Gut gemacht!";
    description = "Дуже гарний результат. Ще трохи практики — і A1 буде міцним.";
  } else if (percent >= 60) {
    title = "Ganz gut!";
    description = "Базу засвоєно, але є прогалини в окремих темах.";
  }
  document.getElementById("resultTitle").textContent = title;
  document.getElementById("resultDescription").textContent = description;
  showScreen(els.resultScreen);
}

els.startButton?.addEventListener("click", () => startTest(1));
els.test1Button?.addEventListener("click", () => startTest(1));
els.test2Button?.addEventListener("click", () => startTest(2));
els.retryButton.addEventListener("click", () => startTest(activeTest));
els.homeButton.addEventListener("click", () => {
  clearInterval(timerId);
  document.querySelector(".brand strong").textContent = "Deutsch A1/A2";
  document.querySelector(".hero .eyebrow").textContent = "A1 — A2";
  document.querySelector(".hero h1").textContent = "Виберіть тест";
  showScreen(els.startScreen);
});
els.themeButton.addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme === "dark";
  document.documentElement.dataset.theme = dark ? "light" : "dark";
  localStorage.setItem("theme", dark ? "light" : "dark");
});
els.prevButton.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
  }
});
els.nextButton.addEventListener("click", () => {
  if (answers[currentIndex] === null) {
    els.toast.textContent = "Виберіть відповідь";
    els.toast.classList.add("show");
    setTimeout(() => els.toast.classList.remove("show"), 1800);
    return;
  }
  if (currentIndex < questions.length - 1) {
    currentIndex++;
    renderQuestion();
  }
});
els.finishButton.addEventListener("click", () => {
  if (reviewing) {
    showScreen(els.resultScreen);
    return;
  }
  if (answers[currentIndex] === null) {
    els.toast.textContent = "Виберіть відповідь";
    els.toast.classList.add("show");
    setTimeout(() => els.toast.classList.remove("show"), 1800);
    return;
  }
  if (answers.some(answer => answer === null)) {
    const unanswered = answers.reduce((count, answer) => count + (answer === null ? 1 : 0), 0);
    if (!confirm(`Залишилося невідповідених питань: ${unanswered}. Завершити тест?`)) return;
  }
  finishTest();
});
els.reviewButton.addEventListener("click", () => {
  reviewing = true;
  currentIndex = questions.findIndex((q, i) => answers[i] !== q.answer);
  if (currentIndex < 0) currentIndex = 0;
  showScreen(els.quizScreen);
  els.nextButton.textContent = "Далі →";
  els.nextButton.onclick = null;
  els.finishButton.textContent = "До результату";
  els.finishButton.style.display = "none";
  els.categoryLabel.textContent = "Перегляд помилок";
  renderQuestion();
});

els.grammarA1Button.addEventListener("click", () => {
  renderGrammar("A1");
  showScreen(els.grammarScreen);
});

els.grammarA2Button.addEventListener("click", () => {
  renderGrammar("A2");
  showScreen(els.grammarScreen);
});

els.grammarBackButton.addEventListener("click", () => {
  showScreen(els.resultScreen);
});

const savedTheme = localStorage.getItem("theme");
if (savedTheme) document.documentElement.dataset.theme = savedTheme;
