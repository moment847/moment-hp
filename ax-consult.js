// Consultation preparation only. The full AX-Engine assessment is run in the meeting.
(() => {
  const byId = id => document.getElementById(id);
  const form = byId('inquiry-form');
  const service = byId('service');
  const note = byId('message');
  const check = byId('ax-check');
  const fields = check.querySelector('fieldset');
  const step = byId('ax-step');
  const count = byId('ax-count');
  const minutes = byId('ax-minutes');
  const topic = byId('ax-topic');
  const load = byId('ax-load');
  const originalPlaceholder = note.placeholder;
  const aiServices = new Set(['development', 'training', 'advisory', 'fde']);
  // AX-Engine scenarios. Never infer time savings from the current workload.
  const prompts = new Map([
    ['システム間の転記や再入力', '転記元と転記先の項目を見比べ、既存の取込機能で処理できる範囲と、人が確認すべき例外を整理します。'],
    ['資料や過去の対応履歴の検索', 'よくある質問を一つ選び、閲覧権限を守りながらAIが根拠のある資料と該当箇所を示せるか検討します。'],
    ['メールや提案書の下書き', '過去の完成例をもとに、AIが下書きできる部分と、金額や納期など担当者が確認する項目を分けます。'],
    ['AIが作った文章の確認や修正', '修正が多い箇所を元の資料と照合し、AIに渡す情報や確認の手順をどう変えると手戻りが減るか検討します。'],
    ['承認の催促や進捗の確認', '担当者と期限、承認状況を一覧にして、未回答の人だけに通知できるか確認します。承認の判断は人が行います。'],
    ['申請の受付や記入漏れの確認', '差し戻しの多い項目を特定し、入力時に不備を知らせる方法と、担当者に引き継ぐ条件を整理します。'],
    ['どこに時間がかかるか分からない', '最近の仕事を一つ取り上げ、依頼から完了までをたどります。作業時間と待ち時間を分け、何を測れば負担が分かるかを決めます。']
  ]);
  function calculate() {
    fields.disabled = service.value !== 'ax-engine' || !check.open;
    const valid = count.value && minutes.value && count.validity.valid && minutes.validity.valid;
    let duration = '';
    if (valid) {
      const total = count.valueAsNumber * Math.round(minutes.valueAsNumber * 10);
      const hours = Math.floor(total / 600);
      const remainder = total % 600 / 10;
      duration = (hours ? hours.toLocaleString('ja-JP') + '時間' : '') + (remainder ? remainder + '分' : '');
    }
    load.value = duration;
    load.disabled = !duration;
    byId('ax-total').textContent = duration ? '現在の月間作業時間　約' + duration :
      '回数と時間から現在の月間作業時間を計算します。';
    topic.value = prompts.get(step.value) || '';
    topic.disabled = !topic.value;
    byId('ax-advice').hidden = !topic.value;
    byId('ax-advice').querySelector('p').textContent = topic.value;
  }
  function selectMode() {
    const ax = service.value === 'ax-engine';
    byId('regular-intro').hidden = ax;
    byId('ax-intro').hidden = byId('ax-prep').hidden = !ax;
    byId('ax-invite').hidden = !!service.value && !aiServices.has(service.value) && service.value !== 'other';
    byId('inquiry-title').textContent = ax ? 'AI活用の無料相談' : 'お問い合わせ';
    byId('ax-label').textContent = ax ? '相談したい業務やお困りのこと' : 'ご相談内容';
    note.placeholder = ax ? '例　毎週、各店舗から届くExcelの売上を本部の集計表に手で写しています。転記ミスを減らしたいです。' : originalPlaceholder;
    form.querySelector('button[type=submit]').firstChild.textContent = ax ? '無料相談を申し込む ' : 'この内容で送信する ';
    calculate();
  }
  byId('ax-switch').addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    service.value = 'ax-engine';
    selectMode();
    byId('inquiry-title').focus({preventScroll:true});
    window.scrollTo(0,0);
  });
  service.addEventListener('change', selectMode);
  check.addEventListener('toggle', calculate);
  fields.addEventListener('input', calculate);
  form.addEventListener('submit', calculate);
  window.addEventListener('pageshow', selectMode);
  selectMode();
})();
