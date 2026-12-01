/* A2 · Bài 16 · Alles Gute! */
(function () {
  const q = (fd, fv, ad, av, note) => ({ frage: { de: fd, vi: fv }, antwort: { de: ad, vi: av }, note });
  const s = (d, v) => ({ satz: { de: d, vi: v } });
  window.lessonContent = window.lessonContent || {};
  window.lessonContent["a2-l16"] = {
    grammatik: [
      { id: "konjunktion-als", titleDe: "🔗 Sätze: Konjunktion als",
        blocks: [
          { type: "text", html: "<strong>als</strong> = khi, lúc (trong <strong>quá khứ</strong>, một sự kiện xảy ra <strong>một lần</strong> hoặc một giai đoạn). Trong mệnh đề <strong>als</strong>, động từ đứng <strong>ở cuối</strong>." },
          { type: "table", head: ["Mệnh đề als", "Mệnh đề chính"], rows: [
            ["Als ich zehn Jahre alt war,", "bin ich nach Deutschland gekommen."],
            ["Als ich ankam,", "hat es geregnet."],
            ["Als wir Kinder waren,", "haben wir oft im Garten gespielt."] ] },
          { type: "table", head: ["Mệnh đề chính", "Mệnh đề als"], rows: [
            ["Ich habe ihn kennengelernt,", "als ich in Berlin gewohnt habe."],
            ["Wir waren glücklich,", "als wir das Haus gekauft haben."] ] },
          { type: "note", html: "Khi có Perfekt, trong mệnh đề <strong>als</strong> trợ động từ đứng <strong>cuối cùng</strong>: <em>…, als ich nach Deutschland gekommen <strong>bin</strong>.</em> Nếu mệnh đề <strong>als</strong> đứng đầu, mệnh đề chính bắt đầu bằng <strong>động từ</strong>." }
        ] },
      { id: "wenn-und-als", titleDe: "⚖️ Sätze: wenn und als",
        blocks: [
          { type: "table", head: ["Từ nối", "Thời gian", "Nghĩa", "Ví dụ"], rows: [
            ["als", "Quá khứ", "một lần, một giai đoạn", "Als ich klein war, habe ich viel gespielt."],
            ["wenn", "Hiện tại / tương lai", "khi, nếu", "Wenn ich Zeit habe, rufe ich dich an."],
            ["wenn", "Quá khứ", "lặp lại nhiều lần (mỗi khi)", "Immer wenn wir Ferien hatten, sind wir zur Oma gefahren."] ] },
          { type: "note", html: "Mẹo: <strong>als</strong> = chuyện đã xảy ra <em>một lần</em>; <strong>wenn</strong> = chuyện <em>lặp lại</em> hoặc ở hiện tại / tương lai. Cả hai đều đẩy động từ ra <strong>cuối mệnh đề</strong>." }
        ] },
      { id: "wiederholung-konnektoren", titleDe: "🔁 Wiederholung: Konnektoren und Verbposition",
        blocks: [
          { type: "table", head: ["Từ nối", "Nghĩa", "Động từ", "Ví dụ"], rows: [
            ["und, oder, aber, denn", "và, hoặc, nhưng, vì", "vị trí 2 (không đổi)", "Ich bleibe zu Hause, denn ich bin krank."],
            ["weil", "vì", "cuối mệnh đề", "Ich bleibe zu Hause, weil ich krank bin."],
            ["dass", "rằng", "cuối mệnh đề", "Ich glaube, dass er kommt."],
            ["ob", "liệu", "cuối mệnh đề", "Weißt du, ob er kommt?"],
            ["wenn / als", "khi / nếu", "cuối mệnh đề", "Wenn ich Zeit habe, …"],
            ["deshalb, trotzdem", "vì vậy, tuy vậy", "ngay sau từ nối (vị trí 2)", "Ich bin krank. Deshalb bleibe ich zu Hause."] ] }
        ] }
    ],
    kommunikation: [
      { id: "feste-und-feiertage", titleDe: "🎊 Über Feste und Feiertage sprechen",
        groups: [ { label: "Lễ hội", items: [
          q("Welche Feste feiert man in deinem Land?", "Ở đất nước bạn người ta ăn mừng những lễ nào?", "Bei uns feiert man im Februar das Neujahrsfest.", "Ở chỗ chúng tôi người ta ăn Tết vào tháng Hai."),
          s("Man isst viel, schenkt Blumen und besucht die Familie.", "Người ta ăn nhiều, tặng hoa và thăm gia đình."),
          s("Ich mag Weihnachten am liebsten, weil die ganze Familie zusammen ist.", "Tôi thích Giáng sinh nhất vì cả gia đình sum họp.") ] } ] },
      { id: "von-vergangenem-erzaehlen", titleDe: "📖 Von Vergangenem erzählen",
        groups: [
          { label: "Kể chuyện", items: [
            s("Als ich ein Kind war, haben wir immer zusammen gefeiert.", "Hồi tôi còn nhỏ, chúng tôi luôn cùng nhau ăn mừng."),
            q("Weißt du noch, als wir in Hamburg waren?", "Bạn còn nhớ lúc chúng ta ở Hamburg không?", "Ja, das war ein toller Tag!", "Có chứ, đó là một ngày tuyệt vời!") ] },
          { label: "Trình tự câu chuyện", items: [
            s("Zuerst ... Dann ... Danach ... Am Ende ...", "Đầu tiên ... Sau đó ... Rồi ... Cuối cùng ...") ] }
        ] },
      { id: "absprachen-treffen", titleDe: "🤝 Absprachen treffen",
        groups: [ { label: "Thống nhất công việc cho buổi tiệc", items: [
          q("Wer macht was?", "Ai làm gì?", "Ich kümmere mich um das Essen.", "Tôi lo phần đồ ăn."),
          s("Ich bringe die Getränke mit.", "Tôi mang đồ uống đến."),
          s("Okay, einverstanden!", "Được, đồng ý!"),
          s("Wir treffen uns um 17 Uhr vor dem Haus.", "Chúng ta gặp nhau lúc 17 giờ trước nhà.") ] } ] },
      { id: "wuensche-und-glueckwuensche", titleDe: "🎉 Wünsche und Glückwünsche aussprechen",
        groups: [
          { label: "Lời chúc theo dịp", items: [
            s("Alles Gute zum Geburtstag!", "Chúc mừng sinh nhật!"),
            s("Frohe Weihnachten! / Frohe Ostern!", "Giáng sinh vui vẻ! / Lễ Phục sinh vui vẻ!"),
            s("Ein frohes neues Jahr!", "Chúc mừng năm mới!"),
            s("Herzlichen Glückwunsch zur Hochzeit!", "Chúc mừng đám cưới!"),
            s("Viel Glück! / Viel Erfolg!", "Chúc may mắn! / Chúc thành công!"),
            s("Gute Besserung! / Schöne Ferien!", "Chúc mau khỏe! / Kỳ nghỉ vui vẻ!") ] },
          { label: "Đáp lại lời chúc", items: [
            q("Frohe Weihnachten!", "Giáng sinh vui vẻ!", "Danke, gleichfalls! / Danke, dir auch!", "Cảm ơn, bạn cũng vậy!") ] }
        ] },
      { id: "einladung-schreiben", titleDe: "💌 Eine Einladung schreiben",
        groups: [ { label: "Thiệp mời", items: [
          s("Liebe Anna, wir laden dich herzlich zu unserer Feier ein.", "Anna thân mến, chúng mình trân trọng mời bạn đến buổi tiệc."),
          s("Die Feier findet am Samstag um 18 Uhr statt.", "Buổi tiệc diễn ra lúc 18 giờ thứ Bảy."),
          s("Bitte sag bis Freitag Bescheid, ob du kommen kannst.", "Bạn nhớ báo trước thứ Sáu là có đến được hay không nhé."),
          s("Wir freuen uns auf dich! Liebe Grüße", "Chúng mình rất mong bạn! Thân ái") ] } ] }
    ],
    woerter: []
  };
})();
