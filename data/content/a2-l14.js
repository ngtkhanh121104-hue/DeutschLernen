/* A2 · Bài 14 · Wir bleiben in Kontakt! */
(function () {
  const q = (fd, fv, ad, av, note) => ({ frage: { de: fd, vi: fv }, antwort: { de: ad, vi: av }, note });
  const s = (d, v) => ({ satz: { de: d, vi: v } });
  window.lessonContent = window.lessonContent || {};
  window.lessonContent["a2-l14"] = {
    grammatik: [
      { id: "konjunktiv-ii-sollte", titleDe: "⚙️ Verben: Konjunktiv II von sollen (sollte)",
        blocks: [
          { type: "text", html: "<strong>sollte</strong> dùng để <strong>khuyên nhủ</strong> nhẹ nhàng: “nên …”. Đi cùng động từ nguyên mẫu ở cuối câu." },
          { type: "table", head: ["", "sollen (Präsens)", "sollte (Konjunktiv II)"], rows: [
            ["ich", "soll", "sollte"], ["du", "sollst", "solltest"], ["er / sie", "soll", "sollte"],
            ["wir", "sollen", "sollten"], ["ihr", "sollt", "solltet"], ["sie / Sie", "sollen", "sollten"] ] },
          { type: "table", head: ["Mức độ", "Ví dụ"], rows: [
            ["Lời khuyên nhẹ", "Du solltest mehr schlafen."],
            ["Lời khuyên (Sie)", "Sie sollten das Gerät ausschalten."],
            ["Mạnh hơn (bắt buộc)", "Du musst mehr schlafen."] ] },
          { type: "note", html: "<strong>sollte</strong> giống dạng Präteritum <em>sollte</em> (Bài 9) nhưng ở đây mang nghĩa <strong>khuyên nhủ</strong> (Konjunktiv II). Ngữ cảnh quyết định nghĩa." }
        ] },
      { id: "verben-mit-akkusativ-und-dativ", titleDe: "🎁 Verben mit Akkusativ und Dativ",
        blocks: [
          { type: "text", html: "Một số động từ có <strong>hai tân ngữ</strong>: <strong>Dativ</strong> = người nhận, <strong>Akkusativ</strong> = vật được cho. Ví dụ: <strong>geben, schenken, zeigen, schicken, erklären, empfehlen, bringen, schreiben, leihen</strong>." },
          { type: "table", head: ["Chủ ngữ", "Động từ", "Dativ (người)", "Akkusativ (vật)"], rows: [
            ["Ich", "gebe", "meinem Bruder", "das Handy."],
            ["Sie", "schickt", "ihrer Freundin", "einen Brief."],
            ["Er", "erklärt", "dem Kunden", "die Funktion."],
            ["Wir", "schenken", "unserer Oma", "Blumen."] ] },
          { type: "table", head: ["Trường hợp", "Thứ tự", "Ví dụ"], rows: [
            ["Cả hai là danh từ", "Dativ → Akkusativ", "Ich gebe meinem Bruder das Handy."],
            ["Akkusativ là đại từ", "Akkusativ → Dativ", "Ich gebe es meinem Bruder."],
            ["Dativ là đại từ", "Dativ → Akkusativ", "Ich gebe ihm das Handy."],
            ["Cả hai là đại từ", "Akkusativ → Dativ", "Ich gebe es ihm."] ] },
          { type: "note", html: "Quy tắc: <strong>đại từ đứng trước danh từ</strong>; nếu cả hai là đại từ thì <strong>Akkusativ trước, Dativ sau</strong>." }
        ] }
    ],
    kommunikation: [
      { id: "ratschlaege-geben", titleDe: "💡 Ratschläge geben",
        groups: [ { label: "Cho lời khuyên", items: [
          s("Du solltest mehr Pausen machen.", "Bạn nên nghỉ giải lao nhiều hơn."),
          s("Ich würde dir raten, das Handy auszuschalten.", "Tôi khuyên bạn nên tắt điện thoại."),
          s("Am besten schreibst du ihm eine E-Mail.", "Tốt nhất là bạn viết cho anh ấy một email."),
          s("Probier doch mal die neue App aus!", "Thử dùng ứng dụng mới xem!") ] } ] },
      { id: "geraet-erklaeren", titleDe: "📱 Ein Gerät erklären",
        groups: [
          { label: "Hỏi cách dùng", items: [
            q("Wie funktioniert das?", "Cái này hoạt động thế nào?", "Zuerst drückst du auf den grünen Knopf.", "Đầu tiên bạn nhấn nút xanh."),
            s("Wie kann ich das Gerät ausschalten?", "Làm sao để tắt thiết bị này?") ] },
          { label: "Giải thích từng bước", items: [
            s("Zuerst musst du das Gerät einschalten.", "Đầu tiên bạn phải bật thiết bị."),
            s("Dann wählst du die Sprache aus.", "Sau đó bạn chọn ngôn ngữ."),
            s("Hier steht: Bitte nicht drücken.", "Ở đây có ghi: Xin đừng nhấn.") ] }
        ] },
      { id: "freude-ausdruecken", titleDe: "😊 Freude ausdrücken",
        groups: [ { label: "Bày tỏ niềm vui", items: [
          s("Ich freue mich sehr über dein Geschenk!", "Mình rất vui về món quà của bạn!"),
          s("Das ist ja toll! / Wie schön!", "Tuyệt quá! / Thật tuyệt!"),
          s("Das freut mich!", "Mình rất vui!") ] } ] },
      { id: "dank-ausdruecken", titleDe: "🙏 Dank ausdrücken",
        groups: [ { label: "Cảm ơn", items: [
          s("Vielen Dank für alles!", "Cảm ơn bạn về tất cả!"),
          s("Ich bin dir sehr dankbar.", "Mình rất biết ơn bạn."),
          q("Das war wirklich sehr nett von dir.", "Bạn thật sự rất tử tế.", "Gern geschehen. / Das habe ich gern gemacht.", "Không có gì. / Mình rất sẵn lòng.") ] } ] },
      { id: "in-kontakt-bleiben", titleDe: "💌 In Kontakt bleiben und sich verabschieden",
        groups: [ { label: "Giữ liên lạc và chào tạm biệt", items: [
          s("Wir bleiben in Kontakt!", "Chúng ta giữ liên lạc nhé!"),
          s("Schreib mir mal! / Ruf mich an! / Melde dich!", "Nhắn cho mình nhé! / Gọi cho mình nhé! / Nhớ liên lạc nhé!"),
          s("Ich schicke dir ein Foto.", "Mình sẽ gửi cho bạn một tấm ảnh."),
          s("Bis bald! Pass auf dich auf!", "Hẹn sớm gặp lại! Bạn giữ gìn sức khỏe nhé!") ] } ] }
    ],
    woerter: []
  };
})();
