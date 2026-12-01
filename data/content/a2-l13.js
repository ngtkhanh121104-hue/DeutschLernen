/* A2 · Bài 13 · Eine blaue Tasche */
(function () {
  const q = (fd, fv, ad, av, note) => ({ frage: { de: fd, vi: fv }, antwort: { de: ad, vi: av }, note });
  const s = (d, v) => ({ satz: { de: d, vi: v } });
  window.lessonContent = window.lessonContent || {};
  window.lessonContent["a2-l13"] = {
    grammatik: [
      { id: "adjektivdeklination-unbestimmter-artikel", titleDe: "🎨 Adjektive: Deklination nach dem unbestimmten Artikel",
        blocks: [
          { type: "text", html: "Sau <strong>ein- / kein- / mein-</strong>, tính từ mang đuôi để <strong>thể hiện giống</strong> ở những chỗ mạo từ không có đuôi (der → <em>ein</em>… <strong>-er</strong>, das → <em>ein</em>… <strong>-es</strong>)." },
          { type: "table", head: ["Cách", "der (đực)", "das (trung)", "die (cái)", "Số nhiều"], rows: [
            ["Nominativ", "ein neuer Mantel", "ein schönes Kleid", "eine rote Jacke", "blaue Schuhe"],
            ["Akkusativ", "einen neuen Mantel", "ein schönes Kleid", "eine rote Jacke", "blaue Schuhe"],
            ["Dativ", "einem neuen Mantel", "einem schönen Kleid", "einer roten Jacke", "blauen Schuhen"] ] },
          { type: "table", head: ["Cách", "der", "das", "die", "Số nhiều"], rows: [
            ["Nominativ", "-er", "-es", "-e", "-e"],
            ["Akkusativ", "-en", "-es", "-e", "-e"],
            ["Dativ", "-en", "-en", "-en", "-en"] ] },
          { type: "note", html: "So với mạo từ xác định (Bài 12): chỉ thêm khác biệt ở <strong>Nominativ der → -er</strong>, <strong>das → -es</strong> (Nominativ và Akkusativ). Số nhiều không có mạo từ: <strong>-e</strong> (Nom / Akk) và <strong>-en</strong> (Dativ, danh từ thêm -n)." }
        ] },
      { id: "praepositionen-von-bei", titleDe: "📌 Präpositionen: von und bei + Dativ",
        blocks: [
          { type: "table", head: ["Giới từ", "Ý nghĩa", "Ví dụ"], rows: [
            ["von", "của ai, từ ai (người cho / gửi)", "Die Tasche ist von meiner Schwester."],
            ["von", "tác giả, nguồn gốc", "Das Geschenk ist von meinem Bruder."],
            ["bei", "ở chỗ ai, ở công ty", "Ich wohne bei meiner Tante."],
            ["bei", "ở nơi đang làm việc / sinh hoạt", "Er arbeitet bei einer großen Firma."],
            ["bei", "ở tại (cơ quan, bác sĩ)", "Ich war beim Arzt."] ] },
          { type: "table", head: ["Giống", "von", "bei"], rows: [
            ["der / das", "von dem → vom / von einem", "bei dem → beim / bei einem"],
            ["die", "von der / von einer", "bei der / bei einer"],
            ["Số nhiều", "von den + -n", "bei den + -n"] ] },
          { type: "note", html: "Rút gọn: <strong>von + dem = vom</strong>, <strong>bei + dem = beim</strong>. Cả hai luôn đi với <strong>Dativ</strong>." }
        ] }
    ],
    kommunikation: [
      { id: "einkaufen", titleDe: "🛍️ Beim Einkaufen",
        groups: [
          { label: "Tìm món đồ", items: [
            q("Was für eine Tasche suchen Sie?", "Ông/bà tìm loại túi nào?", "Eine kleine blaue Tasche.", "Một chiếc túi nhỏ màu xanh."),
            q("Haben Sie die auch in Schwarz?", "Chỗ ông/bà có cái này màu đen không?", "Ja, hier. / Leider nicht.", "Có, đây ạ. / Tiếc là không có.") ] },
          { label: "Thử và quyết định", items: [
            s("Kann ich das anprobieren?", "Tôi mặc thử được không?"),
            s("Die Jacke passt mir nicht. Sie ist zu groß.", "Chiếc áo khoác không vừa với tôi. Nó quá rộng."),
            s("Ich nehme die.", "Tôi lấy cái này."),
            s("Das ist mir zu teuer.", "Cái này đắt quá với tôi.") ] }
        ] },
      { id: "sich-entschuldigen", titleDe: "🙇 Sich entschuldigen und Entschuldigungen annehmen",
        groups: [ { label: "Xin lỗi và đáp lại", items: [
          s("Entschuldigung, das war keine Absicht.", "Xin lỗi, tôi không cố ý."),
          s("Tut mir leid, ich habe ... vergessen.", "Tôi xin lỗi, tôi đã quên ..."),
          q("Es tut mir wirklich leid.", "Tôi thật sự xin lỗi.", "Das macht nichts. / Schon gut. / Kein Problem.", "Không sao. / Được rồi. / Không vấn đề gì.") ] } ] },
      { id: "umtausch-reklamation", titleDe: "🔄 Etwas umtauschen",
        groups: [ { label: "Đổi trả hàng", items: [
          s("Ich möchte das umtauschen. Es passt nicht.", "Tôi muốn đổi món này. Nó không vừa."),
          s("Der Reißverschluss ist kaputt.", "Khóa kéo bị hỏng."),
          q("Haben Sie den Kassenbon dabei?", "Ông/bà có mang hóa đơn không?", "Ja, hier bitte.", "Có, đây ạ.") ] } ] },
      { id: "ratschlaege-beim-kauf", titleDe: "💡 Beim Kauf beraten",
        groups: [ { label: "Khuyên khi mua", items: [
          s("Ich würde die blaue Tasche nehmen.", "Tôi sẽ chọn chiếc túi xanh."),
          s("Die rote Jacke steht dir besser.", "Chiếc áo khoác đỏ hợp với bạn hơn."),
          s("Nimm doch den schwarzen Mantel!", "Lấy chiếc áo choàng đen đi!") ] } ] },
      { id: "verlorenes-beschreiben", titleDe: "🔍 Verlorene Sachen beschreiben",
        groups: [ { label: "Ở phòng đồ thất lạc", items: [
          s("Ich habe meine Tasche verloren.", "Tôi đã làm mất túi của tôi."),
          q("Wie sieht die Tasche aus?", "Chiếc túi trông thế nào?", "Sie ist groß, blau und aus Leder.", "Nó to, màu xanh và làm bằng da."),
          q("Was war in der Tasche?", "Trong túi có gì?", "Mein Geldbeutel und ein Schlüssel.", "Ví tiền và một chiếc chìa khóa."),
          s("Die Tasche ist von meiner Mutter.", "Chiếc túi là của mẹ tôi tặng.") ] } ] }
    ],
    woerter: []
  };
})();
