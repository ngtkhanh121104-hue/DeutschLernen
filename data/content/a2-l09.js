/* A2 · Bài 9 · Gute Nachbarschaft */
(function () {
  const q = (fd, fv, ad, av, note) => ({ frage: { de: fd, vi: fv }, antwort: { de: ad, vi: av }, note });
  const s = (d, v) => ({ satz: { de: d, vi: v } });
  window.lessonContent = window.lessonContent || {};
  window.lessonContent["a2-l09"] = {
    grammatik: [
      { id: "indirekte-fragen", titleDe: "❓ Sätze: Indirekte Fragen (ob und W-Wort)",
        blocks: [
          { type: "text", html: "Câu hỏi gián tiếp giúp hỏi <strong>lịch sự</strong> hơn. Mệnh đề phụ mở đầu bằng <strong>ob</strong> (với câu hỏi Ja-/Nein-Frage) hoặc bằng <strong>từ để hỏi</strong> (với W-Frage). Động từ đã chia đứng <strong>ở cuối</strong>." },
          { type: "table", head: ["Câu hỏi trực tiếp", "Câu hỏi gián tiếp"], rows: [
            ["Wo ist das Bürgeramt?", "Können Sie mir sagen, wo das Bürgeramt ist?"],
            ["Wann kommt der Bus?", "Wissen Sie, wann der Bus kommt?"],
            ["Ist das Büro heute geöffnet?", "Ich möchte wissen, ob das Büro heute geöffnet ist."],
            ["Hat er morgen Zeit?", "Weißt du, ob er morgen Zeit hat?"],
            ["Wann fängt der Kurs an?", "Wissen Sie, wann der Kurs anfängt?"] ] },
          { type: "note", html: "Ja-/Nein-Frage → <strong>ob</strong>. W-Frage → giữ nguyên <strong>từ để hỏi</strong>. Động từ tách <strong>dính liền</strong> khi đứng cuối (… anfängt). Giữa mệnh đề chính và mệnh đề phụ luôn có <strong>dấu phẩy</strong>." }
        ] },
      { id: "praeteritum-modalverben", titleDe: "🕰️ Verben: Präteritum der Modalverben",
        blocks: [
          { type: "text", html: "Khi nói về quá khứ, với động từ khuyết thiếu người ta thường dùng <strong>Präteritum</strong> thay cho Perfekt." },
          { type: "table", head: ["", "können", "müssen", "dürfen", "wollen", "sollen"], rows: [
            ["ich", "konnte", "musste", "durfte", "wollte", "sollte"],
            ["du", "konntest", "musstest", "durftest", "wolltest", "solltest"],
            ["er / sie", "konnte", "musste", "durfte", "wollte", "sollte"],
            ["wir", "konnten", "mussten", "durften", "wollten", "sollten"],
            ["ihr", "konntet", "musstet", "durftet", "wolltet", "solltet"],
            ["sie / Sie", "konnten", "mussten", "durften", "wollten", "sollten"] ] },
          { type: "note", html: "Ở Präteritum <strong>mất Umlaut</strong> (können → konnte, müssen → musste, dürfen → durfte). Dạng của <em>ich</em> và <em>er / sie</em> <strong>giống nhau</strong>." }
        ] },
      { id: "satzklammer-praeteritum-modalverben", titleDe: "📍 Sätze: Satzklammer bei Modalverben im Präteritum",
        blocks: [
          { type: "table", head: ["Loại câu", "Vị trí 1", "Vị trí 2 (modal)", "Giữa câu", "Cuối câu (nguyên mẫu)"], rows: [
            ["W-Frage", "Warum", "konntest", "du gestern nicht", "kommen?"],
            ["Ja-/Nein-Frage", "—", "Musstest", "du am Wochenende", "arbeiten?"],
            ["Aussage", "Ich", "konnte", "gestern leider nicht", "kommen."],
            ["Aussage", "Früher", "durfte", "man hier nicht", "rauchen."] ] },
          { type: "note", html: "Trong mệnh đề <strong>weil</strong>: <em>Ich konnte nicht kommen, weil ich arbeiten <strong>musste</strong>.</em> (modal đã chia đứng cuối cùng)." }
        ] }
    ],
    kommunikation: [
      { id: "um-hilfe-bitten-hilfe-anbieten", titleDe: "🤝 Um Hilfe bitten und Hilfe anbieten",
        groups: [
          { label: "Nhờ giúp đỡ", items: [
            q("Können Sie mir bitte helfen?", "Ông/bà có thể giúp tôi được không?", "Ja, gern. Was kann ich für Sie tun?", "Vâng, rất sẵn lòng. Tôi có thể giúp gì ạ?"),
            s("Hätten Sie vielleicht kurz Zeit für mich?", "Ông/bà có thể dành cho tôi chút thời gian không?") ] },
          { label: "Đề nghị giúp", items: [
            q("Kann ich Ihnen helfen? / Soll ich das für Sie machen?", "Tôi có thể giúp ông/bà không? / Để tôi làm giúp nhé?", "Ja, das ist sehr nett. / Nein, danke. Es geht schon.", "Vâng, bạn tử tế quá. / Không, cảm ơn. Tôi tự làm được.") ] }
        ] },
      { id: "sich-bedanken-reagieren", titleDe: "🙏 Sich bedanken und auf Dank reagieren",
        groups: [ { label: "Cảm ơn và đáp lại", items: [
          q("Vielen Dank für Ihre Hilfe!", "Cảm ơn nhiều vì sự giúp đỡ của ông/bà!", "Gern geschehen. / Keine Ursache. / Kein Problem.", "Không có gì. / Không có chi. / Không vấn đề gì."),
          s("Das ist wirklich nett von Ihnen.", "Ông/bà thật tử tế."),
          s("Ich bedanke mich bei Ihnen für ...", "Tôi xin cảm ơn ông/bà về ...") ] } ] },
      { id: "hoeflich-nachfragen", titleDe: "🗣️ Höflich nach Informationen fragen",
        groups: [ { label: "Câu hỏi gián tiếp", items: [
          q("Entschuldigung, können Sie mir sagen, wo die Post ist?", "Xin lỗi, ông/bà có thể cho tôi biết bưu điện ở đâu không?", "Ja, gleich um die Ecke.", "Vâng, ngay góc đường."),
          q("Wissen Sie, ob das Geschäft heute geöffnet ist?", "Ông/bà có biết hôm nay cửa hàng có mở không?", "Tut mir leid, das weiß ich nicht.", "Rất tiếc, tôi không biết."),
          s("Ich möchte gern wissen, wann ...", "Tôi muốn biết khi nào ...") ] } ] },
      { id: "probleme-mit-nachbarn", titleDe: "🏘️ Sich beschweren und Konflikte lösen",
        groups: [
          { label: "Nêu vấn đề một cách lịch sự", items: [
            s("Entschuldigung, es tut mir leid, aber die Musik ist zu laut.", "Xin lỗi, tôi rất tiếc nhưng nhạc quá ồn."),
            s("Könnten Sie bitte etwas leiser sein?", "Ông/bà có thể nhỏ tiếng hơn một chút không?"),
            s("Ich habe ein Problem mit ...", "Tôi có vấn đề với ...") ] },
          { label: "Phản hồi và tìm giải pháp", items: [
            q("Entschuldigung, das wusste ich nicht.", "Xin lỗi, tôi không biết điều đó.", "Schon gut. Danke für Ihr Verständnis.", "Không sao. Cảm ơn sự thông cảm của ông/bà."),
            s("Wir finden bestimmt eine Lösung.", "Chắc chắn chúng ta sẽ tìm được giải pháp."),
            s("Das kommt nicht wieder vor.", "Chuyện này sẽ không lặp lại.") ] }
        ] },
      { id: "vergangenes-mit-modalverben", titleDe: "🕰️ Gründe in der Vergangenheit nennen",
        groups: [ { label: "Nói lý do trong quá khứ", items: [
          q("Warum konntest du gestern nicht kommen?", "Tại sao hôm qua bạn không đến được?", "Ich musste arbeiten.", "Tôi phải đi làm."),
          s("Ich wollte anrufen, aber ich konnte mein Handy nicht finden.", "Tôi đã muốn gọi điện, nhưng tôi không tìm thấy điện thoại."),
          s("Früher durfte man hier parken.", "Trước đây ở đây được phép đậu xe.") ] } ] }
    ],
    woerter: []
  };
})();
