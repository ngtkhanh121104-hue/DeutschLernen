/* A2 · Bài 12 · Der große Tag */
(function () {
  const q = (fd, fv, ad, av, note) => ({ frage: { de: fd, vi: fv }, antwort: { de: ad, vi: av }, note });
  const s = (d, v) => ({ satz: { de: d, vi: v } });
  window.lessonContent = window.lessonContent || {};
  window.lessonContent["a2-l12"] = {
    grammatik: [
      { id: "adjektivdeklination-bestimmter-artikel", titleDe: "🎨 Adjektive: Deklination nach dem bestimmten Artikel",
        blocks: [
          { type: "text", html: "Tính từ đứng <strong>trước danh từ</strong> thì có đuôi. Sau <strong>mạo từ xác định</strong> (der / das / die), đuôi chỉ có hai loại: <strong>-e</strong> và <strong>-en</strong>." },
          { type: "table", head: ["Cách", "der (đực)", "das (trung)", "die (cái)", "die (số nhiều)"], rows: [
            ["Nominativ", "der neue Mantel", "das schöne Kleid", "die rote Jacke", "die blauen Schuhe"],
            ["Akkusativ", "den neuen Mantel", "das schöne Kleid", "die rote Jacke", "die blauen Schuhe"],
            ["Dativ", "dem neuen Mantel", "dem schönen Kleid", "der roten Jacke", "den blauen Schuhen"] ] },
          { type: "table", head: ["Cách", "der", "das", "die", "Số nhiều"], rows: [
            ["Nominativ", "-e", "-e", "-e", "-en"],
            ["Akkusativ", "-en", "-e", "-e", "-en"],
            ["Dativ", "-en", "-en", "-en", "-en"] ] },
          { type: "note", html: "Nhớ nhanh: đuôi <strong>-e</strong> ở Nominativ (cả ba giống) và ở Akkusativ của <em>das / die</em>. Tất cả các trường hợp còn lại là <strong>-en</strong>. Tính từ đứng <strong>sau sein</strong> thì <strong>không có đuôi</strong>: <em>Der Mantel ist neu.</em>" }
        ] },
      { id: "adjektive-im-satz", titleDe: "📍 Adjektive im Satz: vor dem Nomen und nach sein",
        blocks: [
          { type: "table", head: ["Vị trí", "Có đuôi?", "Ví dụ"], rows: [
            ["Trước danh từ", "Có", "Ich mag den blauen Pullover."],
            ["Sau sein / werden", "Không", "Der Pullover ist blau."],
            ["Hỏi chọn với welch-", "Có", "Welche rote Jacke gefällt dir?"] ] },
          { type: "table", head: ["Câu", "Cách"], rows: [
            ["Der neue Mantel gefällt mir.", "Nominativ"],
            ["Ich kaufe den neuen Mantel.", "Akkusativ"],
            ["Ich gehe mit dem neuen Mantel zur Hochzeit.", "Dativ (mit)"] ] }
        ] }
    ],
    kommunikation: [
      { id: "sich-verabreden", titleDe: "📆 Sich verabreden",
        groups: [ { label: "Hẹn gặp", items: [
          s("Hast du Lust auf einen Kaffee?", "Bạn có hứng uống cà phê không?"),
          s("Wollen wir uns am Samstag treffen?", "Thứ Bảy chúng ta gặp nhau nhé?"),
          q("Wo treffen wir uns? Und um wie viel Uhr?", "Chúng ta gặp ở đâu? Và lúc mấy giờ?", "Vor dem Kino, um 18 Uhr.", "Trước rạp chiếu phim, lúc 18 giờ."),
          s("Ich freue mich auf dich! / Ich freue mich auf Samstag!", "Mình mong gặp bạn! / Mình mong đến thứ Bảy!") ] } ] },
      { id: "bedauern-ausdruecken", titleDe: "😔 Bedauern ausdrücken",
        groups: [ { label: "Nói tiếc nuối", items: [
          s("Schade! / Das ist wirklich schade.", "Tiếc quá! / Thật đáng tiếc."),
          s("Leider kann ich nicht kommen.", "Tiếc là tôi không đến được."),
          s("Das tut mir sehr leid.", "Tôi rất tiếc."),
          s("Ich wäre gern dabei.", "Tôi rất muốn có mặt.") ] } ] },
      { id: "wetter-beschreiben", titleDe: "🌦️ Das Wetter beschreiben",
        groups: [
          { label: "Hỏi và nói dự báo thời tiết", items: [
            q("Wie wird das Wetter morgen?", "Ngày mai thời tiết thế nào?", "Morgen scheint die Sonne. Es wird warm.", "Ngày mai trời nắng. Trời sẽ ấm."),
            q("Wie warm wird es?", "Trời sẽ ấm cỡ nào?", "Es wird bis zu 25 Grad warm.", "Trời lên đến 25 độ.") ] },
          { label: "Cụm từ hay dùng", items: [
            s("Es regnet den ganzen Tag.", "Trời mưa cả ngày."),
            s("Am Nachmittag gibt es ein Gewitter.", "Buổi chiều có giông."),
            s("Es wird kälter / wärmer.", "Trời sẽ lạnh hơn / ấm hơn."),
            s("Es ist sonnig, aber windig.", "Trời nắng nhưng có gió.") ] }
        ] },
      { id: "sachen-beschreiben", titleDe: "👗 Kleidung und Dinge beschreiben",
        groups: [ { label: "Mô tả và chọn", items: [
          q("Welche Jacke gefällt dir?", "Bạn thích chiếc áo khoác nào?", "Die rote Jacke gefällt mir.", "Tôi thích chiếc áo khoác đỏ."),
          q("Welchen Pullover nimmst du?", "Bạn lấy chiếc áo len nào?", "Ich nehme den blauen Pullover.", "Tôi lấy chiếc áo len xanh."),
          s("Ich finde die schwarzen Schuhe schöner.", "Tôi thấy đôi giày đen đẹp hơn."),
          s("Zur Hochzeit ziehe ich das lange Kleid an.", "Đi đám cưới tôi sẽ mặc chiếc váy dài.") ] } ] },
      { id: "neuigkeiten-mitteilen", titleDe: "🎉 Gute Nachrichten mitteilen und gratulieren",
        groups: [ { label: "Báo tin vui và chúc mừng", items: [
          s("Ich habe tolle Neuigkeiten! Wir heiraten im Mai.", "Mình có tin vui! Chúng mình sẽ cưới vào tháng Năm."),
          q("Herzlichen Glückwunsch!", "Chúc mừng nồng nhiệt!", "Vielen Dank! Das ist lieb von dir.", "Cảm ơn nhiều! Bạn thật tốt."),
          s("Das freut mich für euch!", "Mình mừng cho các bạn!") ] } ] }
    ],
    woerter: []
  };
})();
