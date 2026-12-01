/* A2 · Bài 11 · So ein Stress! */
(function () {
  const q = (fd, fv, ad, av, note) => ({ frage: { de: fd, vi: fv }, antwort: { de: ad, vi: av }, note });
  const s = (d, v) => ({ satz: { de: d, vi: v } });
  window.lessonContent = window.lessonContent || {};
  window.lessonContent["a2-l11"] = {
    grammatik: [
      { id: "verben-mit-praepositionen", titleDe: "🔗 Verben mit Präpositionen",
        blocks: [
          { type: "text", html: "Nhiều động từ luôn đi với <strong>một giới từ cố định</strong> và giới từ đó quyết định <strong>cách (Akkusativ / Dativ)</strong>. Hãy học động từ <strong>cùng giới từ</strong>." },
          { type: "table", head: ["Động từ", "Giới từ + cách", "Ví dụ"], rows: [
            ["warten", "auf + Akkusativ", "Ich warte auf den Arzt."],
            ["sich freuen", "auf + Akk (tương lai)", "Ich freue mich auf das Wochenende."],
            ["sich freuen", "über + Akk (hiện tại / quá khứ)", "Ich freue mich über das Geschenk."],
            ["sich ärgern", "über + Akkusativ", "Er ärgert sich über den Stau."],
            ["sich interessieren", "für + Akkusativ", "Sie interessiert sich für Medizin."],
            ["sich kümmern", "um + Akkusativ", "Ich kümmere mich um die Termine."],
            ["sich vorbereiten", "auf + Akkusativ", "Wir bereiten uns auf die Prüfung vor."],
            ["denken", "an + Akkusativ", "Denk bitte an den Termin!"],
            ["sich erinnern", "an + Akkusativ", "Ich erinnere mich an den Namen."],
            ["Angst haben", "vor + Dativ", "Ich habe Angst vor dem Zahnarzt."],
            ["teilnehmen", "an + Dativ", "Er nimmt an einem Kurs teil."],
            ["träumen", "von + Dativ", "Sie träumt von einem Urlaub."],
            ["sich Sorgen machen", "um + Akkusativ", "Ich mache mir Sorgen um meine Mutter."] ] },
          { type: "note", html: "Học theo cụm: <strong>warten auf + Akk</strong>, <strong>Angst haben vor + Dat</strong>. Không thể đoán giới từ từ tiếng Việt." }
        ] },
      { id: "fragewoerter-wor-pronominaladverbien-dar", titleDe: "❔ Fragewörter wo(r)- und Pronominaladverbien da(r)-",
        blocks: [
          { type: "text", html: "Khi hỏi về <strong>vật / sự việc</strong>, dùng <strong>wo(r) + giới từ</strong>. Khi hỏi về <strong>người</strong>, dùng <strong>giới từ + wen / wem</strong>. Để thay cho vật / sự việc đã nhắc, dùng <strong>da(r) + giới từ</strong>." },
          { type: "table", head: ["Giới từ", "Hỏi về vật (wo-)", "Hỏi về người", "Trả lời bằng da-"], rows: [
            ["auf", "Worauf wartest du?", "Auf wen wartest du?", "Ich warte darauf."],
            ["über", "Worüber ärgerst du dich?", "Über wen ärgerst du dich?", "Ich ärgere mich darüber."],
            ["für", "Wofür interessierst du dich?", "Für wen interessierst du dich?", "Ich interessiere mich dafür."],
            ["an", "Woran denkst du?", "An wen denkst du?", "Ich denke daran."],
            ["um", "Worum kümmerst du dich?", "Um wen kümmerst du dich?", "Ich kümmere mich darum."],
            ["vor", "Wovor hast du Angst?", "Vor wem hast du Angst?", "Ich habe Angst davor."],
            ["von", "Wovon träumst du?", "Von wem träumst du?", "Ich träume davon."],
            ["mit", "Womit fährst du?", "Mit wem fährst du?", "Ich fahre damit."] ] },
          { type: "note", html: "Giới từ bắt đầu bằng <strong>nguyên âm</strong> (auf, über, an, um) thì thêm <strong>-r-</strong>: worauf, darüber, woran, darum. Với <strong>người</strong> không dùng da-: <em>Ich warte auf meinen Freund → Ich warte auf ihn.</em>" }
        ] }
    ],
    kommunikation: [
      { id: "termin-vereinbaren", titleDe: "📅 Einen Termin vereinbaren",
        groups: [ { label: "Hẹn lịch", items: [
          s("Guten Tag, ich möchte gern einen Termin vereinbaren.", "Xin chào, tôi muốn đặt một lịch hẹn."),
          q("Wann haben Sie Zeit?", "Khi nào ông/bà có thời gian?", "Am Dienstag am Vormittag.", "Sáng thứ Ba."),
          q("Passt es Ihnen am Dienstag um 10 Uhr?", "Thứ Ba lúc 10 giờ có tiện với ông/bà không?", "Ja, das passt gut. / Nein, da kann ich leider nicht.", "Vâng, rất tiện. / Không, tiếc là lúc đó tôi không được."),
          s("Dann sehen wir uns am Dienstag um 10 Uhr.", "Vậy chúng ta gặp nhau lúc 10 giờ thứ Ba.") ] } ] },
      { id: "termin-verschieben-absagen", titleDe: "🔁 Einen Termin verschieben oder absagen",
        groups: [ { label: "Dời hoặc hủy lịch hẹn", items: [
          s("Ich kann leider nicht kommen. Kann ich den Termin verschieben?", "Tiếc là tôi không đến được. Tôi dời lịch hẹn được không?"),
          s("Könnten wir einen neuen Termin machen?", "Chúng ta có thể hẹn lịch khác không?"),
          s("Ich muss meinen Termin leider absagen.", "Tiếc là tôi phải hủy lịch hẹn."),
          q("Das ist kein Problem. Wann haben Sie Zeit?", "Không vấn đề gì. Khi nào ông/bà có thời gian?", "Nächste Woche, wenn möglich.", "Tuần sau, nếu được.") ] } ] },
      { id: "beim-arzt", titleDe: "🩺 Beim Arzt: Beschwerden schildern",
        groups: [
          { label: "Bác sĩ hỏi", items: [
            q("Was fehlt Ihnen? / Was kann ich für Sie tun?", "Ông/bà bị làm sao? / Tôi có thể giúp gì?", "Ich habe seit drei Tagen Fieber und Husten.", "Tôi bị sốt và ho đã ba ngày."),
            q("Wo tut es weh?", "Đau ở đâu?", "Mir tut der Rücken weh.", "Tôi bị đau lưng.") ] },
          { label: "Lời dặn của bác sĩ", items: [
            s("Nehmen Sie dreimal täglich eine Tablette.", "Hãy uống ba lần một ngày, mỗi lần một viên."),
            s("Sie müssen viel trinken und sich ausruhen.", "Ông/bà phải uống nhiều nước và nghỉ ngơi."),
            s("Kommen Sie in einer Woche noch einmal.", "Một tuần nữa hãy quay lại.") ] }
        ] },
      { id: "sorgen-mitgefuehl", titleDe: "💬 Sorgen und Mitgefühl ausdrücken",
        groups: [
          { label: "Bày tỏ lo lắng", items: [
            s("Ich mache mir Sorgen um meine Mutter.", "Tôi lo lắng cho mẹ tôi."),
            s("Ich habe Angst vor der Prüfung.", "Tôi sợ kỳ thi."),
            s("So ein Stress!", "Căng thẳng quá!") ] },
          { label: "An ủi, thông cảm", items: [
            s("Keine Sorge! Das wird schon wieder.", "Đừng lo! Rồi sẽ ổn thôi."),
            s("Das tut mir leid. Ich verstehe, dass du gestresst bist.", "Tôi rất tiếc. Tôi hiểu là bạn đang căng thẳng."),
            s("Kann ich dir helfen?", "Tôi giúp bạn được không?") ] }
        ] },
      { id: "gefuehle-ausdruecken", titleDe: "😤 Über Gefühle sprechen",
        groups: [ { label: "Vui, bực, mong chờ", items: [
          q("Worauf freust du dich?", "Bạn mong chờ điều gì?", "Ich freue mich auf den Urlaub.", "Tôi mong kỳ nghỉ."),
          q("Worüber ärgerst du dich?", "Bạn bực mình về điều gì?", "Ich ärgere mich über den Lärm.", "Tôi bực mình vì tiếng ồn."),
          q("Freust du dich über das Geschenk?", "Bạn có vui vì món quà không?", "Ja, ich freue mich sehr darüber.", "Có, tôi rất vui về điều đó.") ] } ] }
    ],
    woerter: []
  };
})();
