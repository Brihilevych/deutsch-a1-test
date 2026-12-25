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

const els = {
  startScreen: document.getElementById("startScreen"),
  quizScreen: document.getElementById("quizScreen"),
  resultScreen: document.getElementById("resultScreen"),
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
  toast: document.getElementById("toast")
};

function showScreen(screen) {
  document.querySelectorAll(".screen").forEach(el => el.classList.remove("active"));
  screen.classList.add("active");
  window.scrollTo({top:0, behavior:"smooth"});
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

const savedTheme = localStorage.getItem("theme");
if (savedTheme) document.documentElement.dataset.theme = savedTheme;
