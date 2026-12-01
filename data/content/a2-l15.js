/* A2 · Bài 15 · Stadtbank Neuberg */
(function () {
  const q = (fd, fv, ad, av, note) => ({ frage: { de: fd, vi: fv }, antwort: { de: ad, vi: av }, note });
  const s = (d, v) => ({ satz: { de: d, vi: v } });
  window.lessonContent = window.lessonContent || {};
  window.lessonContent["a2-l15"] = {
    grammatik: [
      { id: "passiv-praesens", titleDe: "🔧 Verben: Passiv Präsens",
        blocks: [
          { type: "text", html: "<strong>Passiv</strong> nhấn mạnh <strong>hành động hoặc kết quả</strong>, không cần nói ai làm. Cấu tạo: <strong>werden</strong> (đã chia) + <strong>Partizip II</strong> (cuối câu)." },
          { type: "table", head: ["", "werden"], rows: [
            ["ich", "werde"], ["du", "wirst"], ["er / sie / es", "wird"], ["wir", "werden"], ["ihr", "werdet"], ["sie / Sie", "werden"] ] },
          { type: "table", head: ["Aktiv", "Passiv"], rows: [
            ["Die Bank eröffnet das Konto.", "Das Konto wird eröffnet."],
            ["Man schickt die Karte per Post.", "Die Karte wird per Post geschickt."],
            ["Man überweist das Geld.", "Das Geld wird überwiesen."],
            ["Die Mitarbeiter prüfen die Anträge.", "Die Anträge werden geprüft."] ] },
          { type: "table", head: ["Loại câu", "Vị trí 1", "Vị trí 2 (werden)", "Giữa câu", "Cuối câu (Partizip II)"], rows: [
            ["Aussage", "Das Konto", "wird", "sofort", "eröffnet."],
            ["W-Frage", "Wann", "wird", "die Karte", "geschickt?"],
            ["Ja-/Nein-Frage", "—", "Werden", "die Anträge heute", "geprüft?"] ] },
          { type: "note", html: "Chủ ngữ Passiv = tân ngữ Akkusativ của câu Aktiv. Động từ chia theo chủ ngữ: <em>Das Konto <strong>wird</strong>…</em>, <em>Die Karten <strong>werden</strong>…</em>. Động từ tách: Partizip II dính liền (<em>wird abgeholt</em>)." }
        ] },
      { id: "lassen", titleDe: "🛠️ Verben: lassen",
        blocks: [
          { type: "text", html: "<strong>lassen</strong> + nguyên mẫu = <strong>nhờ người khác làm</strong> việc gì (thuê, nhờ), hoặc <strong>cho phép</strong>." },
          { type: "table", head: ["", "lassen"], rows: [
            ["ich", "lasse"], ["du", "lässt"], ["er / sie", "lässt"], ["wir", "lassen"], ["ihr", "lasst"], ["sie / Sie", "lassen"] ] },
          { type: "table", head: ["Loại câu", "Vị trí 1", "Vị trí 2 (lassen)", "Giữa câu", "Cuối câu (nguyên mẫu)"], rows: [
            ["Aussage", "Ich", "lasse", "mein Handy", "reparieren."],
            ["Aussage", "Er", "lässt", "sich die Haare", "schneiden."],
            ["W-Frage", "Wo", "lässt", "du dein Auto", "reparieren?"],
            ["Ja-/Nein-Frage", "—", "Lassen", "Sie die Karte", "sperren?"] ] },
          { type: "note", html: "<strong>lassen</strong> đổi nguyên âm <strong>a → ä</strong> ở <em>du</em> và <em>er / sie</em> (lässt). Động từ chính ở <strong>nguyên mẫu</strong> đứng cuối giống như Modalverb." }
        ] }
    ],
    kommunikation: [
      { id: "bankgeschaefte", titleDe: "🏦 Bankgeschäfte erledigen",
        groups: [
          { label: "Mở tài khoản và thẻ", items: [
            s("Guten Tag, ich möchte ein Konto eröffnen.", "Xin chào, tôi muốn mở tài khoản."),
            q("Brauche ich eine Bankkarte?", "Tôi có cần thẻ ngân hàng không?", "Ja, die Karte wird per Post geschickt.", "Có, thẻ sẽ được gửi qua bưu điện."),
            q("Was kostet die Kontoführung?", "Phí duy trì tài khoản là bao nhiêu?", "Das Konto ist kostenlos.", "Tài khoản miễn phí.") ] },
          { label: "Giao dịch", items: [
            s("Ich möchte Geld abheben / einzahlen / überweisen.", "Tôi muốn rút / nộp / chuyển tiền."),
            s("Wie hoch ist die Gebühr?", "Mức phí là bao nhiêu?"),
            s("Ich möchte meine Karte sperren lassen.", "Tôi muốn khóa thẻ của mình.") ] }
        ] },
      { id: "ablauf-beschreiben", titleDe: "📋 Einen Ablauf beschreiben",
        groups: [ { label: "Mô tả quy trình (Passiv)", items: [
          q("Wie läuft das ab?", "Việc này diễn ra như thế nào?", "Zuerst wird das Formular ausgefüllt, dann wird die Karte bestellt.", "Đầu tiên đơn được điền, sau đó thẻ được đặt."),
          s("Das Konto wird sofort eröffnet.", "Tài khoản sẽ được mở ngay."),
          s("Die Karte wird in fünf Tagen geliefert.", "Thẻ sẽ được giao trong năm ngày.") ] } ] },
      { id: "zufriedenheit-unzufriedenheit", titleDe: "😊😠 Zufriedenheit und Unzufriedenheit ausdrücken",
        groups: [
          { label: "Hài lòng", items: [
            s("Ich bin (sehr) zufrieden mit dem Service.", "Tôi (rất) hài lòng với dịch vụ."),
            s("Die Beratung war ausgezeichnet.", "Việc tư vấn rất xuất sắc.") ] },
          { label: "Không hài lòng", items: [
            s("Ich bin nicht zufrieden mit ...", "Tôi không hài lòng với ..."),
            s("Das finde ich nicht gut. Ich möchte mich beschweren.", "Tôi thấy như vậy không tốt. Tôi muốn khiếu nại."),
            s("Ich habe lange gewartet, das ist nicht in Ordnung.", "Tôi đã đợi lâu, như vậy là không ổn.") ] }
        ] },
      { id: "formelles-telefonat", titleDe: "☎️ Ein formelles Telefonat führen",
        groups: [
          { label: "Bắt đầu cuộc gọi", items: [
            q("Stadtbank Neuberg, mein Name ist Müller. Was kann ich für Sie tun?", "Ngân hàng Stadtbank Neuberg, tôi là Müller. Tôi có thể giúp gì ạ?", "Guten Tag, hier spricht Nguyen. Ich möchte mit Frau Meier sprechen.", "Xin chào, tôi là Nguyen. Tôi muốn nói chuyện với bà Meier.") ] },
          { label: "Chuyển máy, để lại lời nhắn", items: [
            s("Einen Moment bitte, ich verbinde Sie.", "Xin chờ một chút, tôi nối máy cho ông/bà."),
            s("Frau Meier ist leider nicht da. Kann ich etwas ausrichten?", "Tiếc là bà Meier không có đây. Tôi có thể nhắn lại gì không?"),
            s("Könnten Sie mir bitte Ihre Telefonnummer geben?", "Ông/bà có thể cho tôi số điện thoại được không?"),
            s("Ich rufe später noch einmal an.", "Tôi sẽ gọi lại sau.") ] },
          { label: "Kết thúc", items: [ s("Vielen Dank für Ihren Anruf. Auf Wiederhören!", "Cảm ơn ông/bà đã gọi. Xin chào tạm biệt!") ] }
        ] },
      { id: "etwas-machen-lassen", titleDe: "🔧 Sagen, was man machen lässt",
        groups: [ { label: "Nhờ người khác làm", items: [
          s("Ich lasse mein Handy reparieren.", "Tôi mang điện thoại đi sửa."),
          q("Wo kann man hier ein Fahrrad reparieren lassen?", "Ở đây có thể sửa xe đạp ở đâu?", "Gleich neben der Bank.", "Ngay cạnh ngân hàng."),
          s("Ich lasse mir die Haare schneiden.", "Tôi đi cắt tóc.") ] } ] }
    ],
    woerter: []
  };
})();
