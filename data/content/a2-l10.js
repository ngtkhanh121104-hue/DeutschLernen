/* A2 · Bài 10 · Die Bewerbung */
(function () {
  const q = (fd, fv, ad, av, note) => ({ frage: { de: fd, vi: fv }, antwort: { de: ad, vi: av }, note });
  const s = (d, v) => ({ satz: { de: d, vi: v } });
  window.lessonContent = window.lessonContent || {};
  window.lessonContent["a2-l10"] = {
    grammatik: [
      { id: "konjunktiv-ii-koennte", titleDe: "⚙️ Verben: Konjunktiv II von können (könnte)",
        blocks: [
          { type: "text", html: "<strong>könnte</strong> dùng để <strong>đề nghị lịch sự</strong>, <strong>gợi ý</strong> hoặc nói về <strong>khả năng</strong>. Đi cùng động từ chính ở dạng nguyên mẫu (đứng cuối câu)." },
          { type: "table", head: ["", "können (Präsens)", "könnte (Konjunktiv II)"], rows: [
            ["ich", "kann", "könnte"], ["du", "kannst", "könntest"], ["er / sie", "kann", "könnte"],
            ["wir", "können", "könnten"], ["ihr", "könnt", "könntet"], ["sie / Sie", "können", "könnten"] ] },
          { type: "table", head: ["Mục đích", "Ví dụ"], rows: [
            ["Nhờ lịch sự", "Könnten Sie mir bitte helfen?"],
            ["Gợi ý", "Du könntest dich bei der Firma bewerben."],
            ["Khả năng", "Ich könnte ab Montag anfangen."] ] },
          { type: "note", html: "<strong>Könnten Sie …?</strong> lịch sự hơn <strong>Können Sie …?</strong>. Các dạng chia giống Präteritum nhưng thêm <strong>Umlaut ö</strong> (konnte → könnte)." }
        ] },
      { id: "reflexive-verben", titleDe: "🔄 Verben: reflexive Verben",
        blocks: [
          { type: "text", html: "Động từ phản thân đi với <strong>đại từ phản thân</strong> (Reflexivpronomen). Ở Akkusativ: <strong>mich, dich, sich, uns, euch, sich</strong>. Đại từ phản thân đứng <strong>ngay sau động từ đã chia</strong>." },
          { type: "table", head: ["", "sich bewerben", "sich interessieren"], rows: [
            ["ich", "bewerbe mich", "interessiere mich"], ["du", "bewirbst dich", "interessierst dich"], ["er / sie", "bewirbt sich", "interessiert sich"],
            ["wir", "bewerben uns", "interessieren uns"], ["ihr", "bewerbt euch", "interessiert euch"], ["sie / Sie", "bewerben sich", "interessieren sich"] ] },
          { type: "table", head: ["Động từ", "Giới từ đi kèm", "Ví dụ"], rows: [
            ["sich bewerben", "um / bei", "Ich bewerbe mich um die Stelle bei Ramaldt-IT."],
            ["sich interessieren", "für + Akkusativ", "Er interessiert sich für Technik."],
            ["sich vorstellen", "—", "Darf ich mich vorstellen?"],
            ["sich freuen", "—", "Ich freue mich auf das Gespräch."],
            ["sich treffen", "—", "Wir treffen uns um zehn Uhr."],
            ["sich ausruhen", "—", "Du musst dich ausruhen."] ] },
          { type: "note", html: "Với động từ <strong>sein</strong> và <strong>haben</strong> không dùng đại từ phản thân. <strong>Sich bewerben</strong> là động từ bất quy tắc: e → i ở <em>du</em> và <em>er / sie</em> (bewirbst, bewirbt)." }
        ] },
      { id: "satzstellung-reflexiv", titleDe: "📍 Sätze: Position des Reflexivpronomens",
        blocks: [
          { type: "table", head: ["Loại câu", "Vị trí 1", "Vị trí 2", "Đại từ phản thân + phần còn lại"], rows: [
            ["Aussage", "Ich", "bewerbe", "mich bei einer Firma."],
            ["Aussage", "Morgen", "stelle", "ich mich vor."],
            ["W-Frage", "Wofür", "interessieren", "Sie sich?"],
            ["Ja-/Nein-Frage", "—", "Freust", "du dich auf die Arbeit?"] ] },
          { type: "note", html: "Khi chủ ngữ là danh từ, đại từ phản thân thường đứng <strong>sau chủ ngữ</strong>: <em>Heute stellt sich Herr Meier vor.</em>" }
        ] }
    ],
    kommunikation: [
      { id: "im-vorstellungsgespraech", titleDe: "💼 Im Vorstellungsgespräch",
        groups: [
          { label: "Câu hỏi của nhà tuyển dụng", items: [
            q("Warum möchten Sie bei uns arbeiten?", "Tại sao ông/bà muốn làm việc ở chỗ chúng tôi?", "Ich interessiere mich sehr für Ihre Firma.", "Tôi rất quan tâm đến công ty của ông/bà."),
            q("Was sind Ihre Stärken?", "Điểm mạnh của ông/bà là gì?", "Ich arbeite gern im Team und bin zuverlässig.", "Tôi thích làm việc nhóm và đáng tin cậy."),
            q("Wann könnten Sie bei uns anfangen?", "Khi nào ông/bà có thể bắt đầu làm ở chỗ chúng tôi?", "Ich könnte schon ab dem ersten Oktober anfangen.", "Tôi có thể bắt đầu từ ngày 1 tháng 10.") ] },
          { label: "Kết thúc buổi phỏng vấn", items: [
            s("Haben Sie noch Fragen?", "Ông/bà còn câu hỏi nào không?"),
            s("Vielen Dank für das Gespräch. Wir melden uns bei Ihnen.", "Cảm ơn về cuộc trò chuyện. Chúng tôi sẽ liên lạc với ông/bà.") ] }
        ] },
      { id: "faehigkeiten-erfahrungen", titleDe: "💪 Über Fähigkeiten und Erfahrungen sprechen",
        groups: [ { label: "Kỹ năng và kinh nghiệm", items: [
          s("Ich kann gut mit dem Computer umgehen.", "Tôi sử dụng máy tính tốt."),
          s("Ich spreche fließend Deutsch und Englisch.", "Tôi nói tiếng Đức và tiếng Anh trôi chảy."),
          s("Ich habe eine Ausbildung als ... gemacht.", "Tôi đã học nghề ..."),
          s("Ich habe zwei Jahre Erfahrung als ...", "Tôi có hai năm kinh nghiệm làm ..."),
          q("Haben Sie schon Erfahrung in diesem Bereich?", "Ông/bà đã có kinh nghiệm trong lĩnh vực này chưa?", "Ja, ich habe drei Jahre in einem Restaurant gearbeitet.", "Rồi, tôi đã làm ba năm ở một nhà hàng.") ] } ] },
      { id: "um-rat-bitten-rat-geben", titleDe: "💡 Um Rat bitten und Ratschläge geben",
        groups: [
          { label: "Xin lời khuyên", items: [
            s("Was würdest du an meiner Stelle machen?", "Nếu ở vị trí của tôi bạn sẽ làm gì?"),
            s("Hast du einen Tipp für mich?", "Bạn có lời khuyên nào cho tôi không?") ] },
          { label: "Cho lời khuyên", items: [
            s("Ich würde dir raten, dich zu bewerben.", "Tôi khuyên bạn nên nộp đơn."),
            s("An deiner Stelle würde ich ...", "Nếu ở vị trí của bạn, tôi sẽ ..."),
            s("Du könntest dich auch bei einer anderen Firma bewerben.", "Bạn cũng có thể nộp đơn vào một công ty khác.") ] }
        ] },
      { id: "bewerbung-schreiben", titleDe: "✉️ Eine Bewerbung schreiben",
        groups: [ { label: "Cụm từ trong thư xin việc", items: [
          s("Sehr geehrte Damen und Herren,", "Kính gửi quý ông bà,"),
          s("hiermit bewerbe ich mich um die Stelle als ...", "tôi xin nộp đơn ứng tuyển vị trí ..."),
          s("Ich interessiere mich für diese Stelle, weil ...", "Tôi quan tâm đến vị trí này vì ..."),
          s("Meine Unterlagen finden Sie im Anhang.", "Hồ sơ của tôi ông/bà xem trong tệp đính kèm."),
          s("Ich freue mich auf eine Einladung zu einem Vorstellungsgespräch.", "Tôi rất mong nhận được lời mời phỏng vấn."),
          s("Mit freundlichen Grüßen", "Trân trọng") ] } ] }
    ],
    woerter: []
  };
})();
