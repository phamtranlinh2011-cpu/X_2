import questions, { QUESTION_BANK_META } from './questions.js';
import { COURSE_META, THEORY_OUTLINE, PRACTICE_TASKS } from './content.js';

const app = document.querySelector('#app');
const topicOrder = QUESTION_BANK_META.topics.map((topic) => topic.id);
const topicById = Object.fromEntries(QUESTION_BANK_META.topics.map((topic) => [topic.id, topic]));
const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
const QUESTION_COUNT = 50;
const eligibleQuestions = questions.filter((question) => question.answerIndices.length > 0);

let settings = { durationMinutes: 60 };
let session = null;
let timerHandle = null;

const icon = (name, size = 18) => {
  const paths = {
    code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16"/>',
    play: '<path d="m8 5 12 7-12 7z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    arrowLeft: '<path d="M19 12H5m6 6-6-6 6-6"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    x: '<path d="m18 6-12 12M6 6l12 12"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
    alert: '<path d="m10.3 3.9-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3.1l-8-14a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4m0 4h.01"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M4 5.5v14A2.5 2.5 0 0 1 6.5 17H20M8 7h8m-8 4h8"/>',
    trophy: '<path d="M8 21h8m-4-4v4M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4v2a4 4 0 0 0 4 4m9-6h3v2a4 4 0 0 1-4 4"/>',
    chart: '<path d="M4 19V5m0 14h17M8 15l3-4 3 2 5-7"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.5 9A7 7 0 0 1 18 6l2 2M4 16l2 2a7 7 0 0 0 12.5-3"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3m6 0h4"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.info}</svg>`;
};

const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

const shuffle = (input) => {
  const arr = [...input];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
};

const sourceLabel = (question) => {
  const duplicate = question.sourceOccurrence > 1 ? ` · lần xuất hiện ${question.sourceOccurrence}` : '';
  return `Câu ${question.sourceNumber}${duplicate}`;
};

const topicName = (id) => topicById[id]?.title || 'Nội dung C';

function stopTimer() {
  if (timerHandle) window.clearInterval(timerHandle);
  timerHandle = null;
}

function topicCards() {
  return QUESTION_BANK_META.topics.map((topic, index) => `
    <article class="chapter-card ${topic.scope === 'supplementary' ? 'supplementary-card' : ''}">
      <span class="chapter-number">${topic.scope === 'core' ? 'THEO ĐỀ CƯƠNG' : 'BỔ TRỢ'}</span>
      <h3>${escapeHTML(topic.title)}</h3>
      <p>${escapeHTML(topic.description)}</p>
      <div class="chapter-bottom"><span>${topic.scope === 'core' ? 'Nhóm trọng tâm' : 'Nhóm mở rộng'}</span><strong>${topic.count} câu</strong></div>
      <button class="topic-start-button" type="button" data-topic="${topic.id}">Ôn nhóm này ${icon('arrow', 13)}</button>
    </article>
  `).join('');
}

function theoryCards() {
  return THEORY_OUTLINE.map((item, index) => `
    <details class="outline-card">
      <summary><span class="outline-index">${String(index + 1).padStart(2, '0')}</span><span class="outline-summary-text"><strong>${escapeHTML(item.title)}</strong><small>Đề cương · trang ${item.sourcePage}</small></span><span class="outline-chevron">⌄</span></summary>
      <div class="outline-body">
        <ul>${item.points.map((point) => `<li>${escapeHTML(point)}</li>`).join('')}</ul>
        ${item.code ? `<pre class="code-block"><code>${escapeHTML(item.code)}</code></pre>` : ''}
      </div>
    </details>
  `).join('');
}

function exerciseCards() {
  return PRACTICE_TASKS.map((task, index) => `
    <details class="task-card">
      <summary><span class="task-index">${String(index + 1).padStart(2, '0')}</span><span class="task-summary-text"><strong>${escapeHTML(task.title)}</strong><small>${escapeHTML(task.topic)} · đề cương trang ${task.sourcePage}</small></span><span class="outline-chevron">⌄</span></summary>
      <div class="task-body"><pre class="code-block"><code>${escapeHTML(task.code)}</code></pre><p class="task-note">Đây là đoạn mã trích từ đề cương, không phải chương trình hoàn chỉnh có sẵn phần nhập/xuất.</p></div>
    </details>
  `).join('');
}

function renderHome() {
  stopTimer();
  session = null;
  const coreCount = questions.filter((q) => q.scope === 'core').length;
  const extraCount = questions.filter((q) => q.scope === 'supplementary').length;
  const coreTopicCount = QUESTION_BANK_META.topics.filter((t) => t.scope === 'core').length;

  app.innerHTML = `
    <header class="topbar">
      <a class="brand" href="#home" aria-label="CodeLab trang chủ">
        <span class="brand-mark">${icon('code', 23)}</span>
        <span><span class="brand-name">CODELAB</span><span class="brand-sub">TDTU · PHƯƠNG PHÁP LẬP TRÌNH</span></span>
      </a>
      <div class="topbar-right"><span class="eyebrow-pill"><i class="pulse-dot"></i> Ôn tập cuối kỳ · Ngôn ngữ C</span></div>
    </header>

    <section class="hero">
      <div class="hero-copy">
        <div class="kicker">C programming · final review</div>
        <h1>Hiểu cách chạy, <span class="gradient-word">viết code chắc tay.</span></h1>
        <p class="hero-lede">Không chỉ học thuộc đáp án. Luyện trắc nghiệm C, rà soát 10 mảng lý thuyết cuối kỳ và xem lại 14 bài tập củng cố theo đúng hai tài liệu bạn đã lưu.</p>
        <div class="hero-tags"><span>245 câu trong ngân hàng</span><span>10 mục lý thuyết</span><span>14 bài tập củng cố</span><span>Ngôn ngữ C · ${escapeHTML(COURSE_META.code)}</span></div>
      </div>
      <div class="hero-visual" aria-hidden="true">
        <div class="orbit-card code-orbit">
          <div class="orbit-lines"></div><div class="orbit-path"></div>
          <span class="orbit-label label-a">BIẾN & KIỂU</span><span class="orbit-label label-b">VÒNG LẶP</span><span class="orbit-label label-c">MẢNG & CHUỖI</span><span class="orbit-label label-d">CON TRỎ</span>
          <div class="node node-main">${icon('terminal', 31)}</div>
          <div class="node node-small node-a">${icon('code', 20)}</div>
          <div class="node node-small node-b">${icon('refresh', 20)}</div>
          <div class="node node-small node-c">${icon('layers', 20)}</div>
          <div class="node node-small node-d">${icon('target', 20)}</div>
        </div>
        <div class="float-chip">C LANGUAGE<small>Practice · Trace · Review</small></div>
      </div>
    </section>

    <section aria-labelledby="setup-title">
      <div class="section-heading"><div><h2 id="setup-title">Chọn cách ôn tập</h2><p>Đề trộn lấy từ các câu có đáp án được đánh dấu trong PDF; ôn toàn bộ vẫn giữ cả câu chưa có khóa.</p></div><span class="source-pill">${icon('shield', 13)} Học tập cá nhân</span></div>
      <div class="setup-layout">
        <div class="panel setup-panel">
          <div class="panel-title"><span class="panel-icon">${icon('terminal', 17)}</span> Kho đề Phương pháp lập trình · C</div>
          <div class="mode-grid">
            <button class="mode-card active" id="start-exam" type="button">
              <span class="mode-symbol">🧩</span><strong>Đề trộn 50 câu</strong>
              <small>Chọn ngẫu nhiên từ các câu có dấu đáp án trong PDF. Không lặp trong cùng lượt; câu nhiều đáp án yêu cầu chọn đủ.</small>
              <span class="mode-meta">50 CÂU · CÓ CHẤM ĐIỂM</span>
            </button>
            <button class="mode-card" id="start-all" type="button">
              <span class="mode-symbol">📚</span><strong>Ôn toàn bộ ngân hàng</strong>
              <small>Làm toàn bộ 245 khối câu hỏi theo thứ tự tài liệu, bao gồm cả câu chưa có đáp án đánh dấu. Câu đó sẽ không tính điểm.</small>
              <span class="mode-meta">245 CÂU · KHÔNG GIỚI HẠN</span>
            </button>
            <button class="mode-card" id="start-core" type="button">
              <span class="mode-symbol">🎯</span><strong>Ôn theo đề cương</strong>
              <small>Lọc các nhóm kiến thức bám vào 10 mục lý thuyết cuối kỳ. Số câu phụ thuộc cách phân nhóm ngân hàng.</small>
              <span class="mode-meta">${coreCount} CÂU · NHÓM TRỌNG TÂM</span>
            </button>
            <button class="mode-card" id="start-extra" type="button">
              <span class="mode-symbol">🧠</span><strong>Ôn phần bổ trợ</strong>
              <small>Tập tin, cấp phát bộ nhớ, danh sách liên kết, cây/queue và đồ họa Turbo C trong PDF trắc nghiệm.</small>
              <span class="mode-meta">${extraCount} CÂU · MỞ RỘNG</span>
            </button>
          </div>
          <div class="setup-divider"></div>
          <div class="time-row">
            <div class="time-label"><strong>Thời gian luyện đề 50 câu</strong><span>Cài đặt tự luyện; tài liệu không xác nhận thời lượng thi chính thức.</span></div>
            <div class="segmented" role="group" aria-label="Chọn thời gian làm bài">
              <button type="button" data-time="45" class="${settings.durationMinutes === 45 ? 'active' : ''}">45 phút</button>
              <button type="button" data-time="60" class="${settings.durationMinutes === 60 ? 'active' : ''}">60 phút</button>
              <button type="button" data-time="0" class="${settings.durationMinutes === 0 ? 'active' : ''}">∞</button>
            </div>
          </div>
          <p class="fine-print">Câu trắc nghiệm được giữ theo thứ tự phương án trong PDF · Có thể nộp bài sớm</p>
        </div>
        <aside class="panel info-panel">
          <div><h3>Thông tin tài liệu:</h3><p>Dữ liệu được tách từ ngân hàng trắc nghiệm và đề cương cuối kỳ trong gói Library.</p></div>
          <div class="info-stat-grid">
            <div class="info-stat"><b>${questions.length}</b><span>Câu trong ngân hàng</span></div>
            <div class="info-stat"><b>${eligibleQuestions.length}</b><span>Câu có dấu đáp án</span></div>
            <div class="info-stat"><b>${THEORY_OUTLINE.length}</b><span>Mục lý thuyết</span></div>
            <div class="info-stat"><b>${PRACTICE_TASKS.length}</b><span>Bài tập củng cố</span></div>
          </div>
          <div class="info-foot">${icon('info', 14)} <span>PDF trắc nghiệm không kèm khóa đáp án chính thức được xác nhận bởi TDTU. Website lấy dấu in đậm/gạch chân làm dấu nguồn và ghi chú các câu bất thường.</span></div>
        </aside>
      </div>
    </section>

    <section class="coverage-section">
      <div class="section-heading"><div><h2>Ôn theo nhóm kiến thức</h2><p>${coreTopicCount} nhóm được gắn nhãn theo đề cương; những chủ đề không có trong đề cương được tách thành phần bổ trợ.</p></div></div>
      <div class="chapter-grid">${topicCards()}</div>
    </section>

    <section class="content-section">
      <div class="section-heading"><div><h2>10 mục lý thuyết cuối kỳ</h2><p>Nội dung và ví dụ được giữ theo đề cương, không tự bổ sung phần lý thuyết ngoài nguồn.</p></div><span class="source-pill">${icon('book', 13)} PDF đề cương · 6 trang</span></div>
      <div class="outline-grid">${theoryCards()}</div>
    </section>

    <section class="content-section">
      <div class="section-heading"><div><h2>14 bài tập củng cố</h2><p>Mở từng bài để xem đoạn mã minh họa trong tài liệu nguồn.</p></div><span class="source-pill">${icon('terminal', 13)} C · Code snippets</span></div>
      <div class="task-grid">${exerciseCards()}</div>
      <div class="disclaimer task-disclaimer">${icon('info', 15)} <span><strong>Lưu ý khi dùng code:</strong> Các đoạn mã được trích theo đề cương và không phải chương trình hoàn chỉnh. Nguồn không cung cấp đầy đủ bộ test, đầu vào/đầu ra mẫu hoặc xử lý mọi trường hợp biên; website không tự tạo đáp án bổ sung. Một số hàm dùng thư viện như ctype.h/string.h nhưng phần include không được ghi kèm trong đoạn trích.</span></div>
    </section>

    <section class="content-section source-audit-section">
      <div class="section-heading"><div><h2>Ghi chú chất lượng ngân hàng</h2><p>Các điểm bất thường được giữ công khai để tránh chấm sai do dữ liệu nguồn.</p></div></div>
      <div class="audit-grid">
        <div class="audit-item">${icon('alert', 16)}<div><strong>2 câu không có đáp án đánh dấu</strong><span>Câu gốc 96 và 101 vẫn có thể xem/luyện, nhưng không được tính điểm.</span></div></div>
        <div class="audit-item">${icon('alert', 16)}<div><strong>1 câu có hai đáp án đánh dấu</strong><span>Câu gốc 112 có cả A và D được nhấn mạnh trong PDF; chế độ luyện yêu cầu chọn cả hai.</span></div></div>
        <div class="audit-item">${icon('info', 16)}<div><strong>1 câu có dấu nguồn chưa rõ</strong><span>Câu gốc 195: phương án B được gạch chân/in nghiêng nhưng có ký hiệu “(?)”.</span></div></div>
        <div class="audit-item">${icon('info', 16)}<div><strong>Số câu và số lựa chọn không đồng nhất</strong><span>Số thứ tự câu bị lặp ở 20, 91, 97, 99; có câu 3 hoặc 5 phương án. Website không tự sửa số gốc.</span></div></div>
      </div>
      <div class="disclaimer">${icon('info', 15)} <span><strong>Phạm vi:</strong> PDF trắc nghiệm gồm 34 trang và đề cương cuối kỳ gồm 6 trang. Một tệp khác có đuôi .pdf trong RAR thực tế là bản lưu HTML của trang Studocu, không có nội dung câu hỏi độc lập nên không được dùng làm nguồn ngân hàng. Các câu về file, danh sách liên kết, cây và đồ họa được để ở phần bổ trợ vì không nằm trong 10 mục lý thuyết của đề cương bạn gửi.</span></div>
    </section>

    <footer class="footer"><span>CODELAB · PHƯƠNG PHÁP LẬP TRÌNH C</span><span>Website tự học · Triển khai static trên Vercel</span></footer>
  `;

  app.querySelectorAll('[data-time]').forEach((button) => button.addEventListener('click', () => {
    settings.durationMinutes = Number(button.dataset.time);
    renderHome();
  }));
  app.querySelector('#start-exam').addEventListener('click', startExam);
  app.querySelector('#start-all').addEventListener('click', startAllQuestions);
  app.querySelector('#start-core').addEventListener('click', startCoreQuestions);
  app.querySelector('#start-extra').addEventListener('click', startSupplementaryQuestions);
  app.querySelectorAll('[data-topic]').forEach((button) => button.addEventListener('click', () => startTopic(button.dataset.topic)));
}

function beginSession(list, label, mode, durationSeconds = 0, topicKey = null) {
  const questionsForSession = [...list];
  session = {
    questions: questionsForSession,
    label,
    mode,
    topicKey,
    index: 0,
    answers: Array(questionsForSession.length).fill(null),
    pendingSelection: [],
    timed: durationSeconds > 0,
    durationSeconds,
    remainingSeconds: durationSeconds > 0 ? durationSeconds : null,
    startedAt: Date.now(),
    deadlineAt: durationSeconds > 0 ? Date.now() + durationSeconds * 1000 : null,
    timeExpired: false,
    result: null
  };
  renderExam();
  if (session.timed) timerHandle = window.setInterval(tickTimer, 1000);
}

function startExam() {
  const list = shuffle(eligibleQuestions).slice(0, Math.min(QUESTION_COUNT, eligibleQuestions.length));
  const duration = settings.durationMinutes > 0 ? settings.durationMinutes * 60 : 0;
  beginSession(list, `Đề trộn · ${list.length} câu`, 'random', duration);
}

function startAllQuestions() {
  beginSession(questions, `Toàn bộ ngân hàng · ${questions.length} câu`, 'all', 0);
}

function startCoreQuestions() {
  const list = shuffle(questions.filter((question) => question.scope === 'core'));
  beginSession(list, `Theo đề cương · ${list.length} câu`, 'core', 0);
}

function startSupplementaryQuestions() {
  const list = shuffle(questions.filter((question) => question.scope === 'supplementary'));
  beginSession(list, `Phần bổ trợ · ${list.length} câu`, 'supplementary', 0);
}

function startTopic(topicKey) {
  const selectedTopic = topicById[topicKey];
  if (!selectedTopic) return;
  const list = shuffle(questions.filter((question) => question.chapter === topicKey));
  beginSession(list, `${selectedTopic.title} · ${list.length} câu`, 'topic', 0, topicKey);
}

function restartCurrentSession() {
  if (!session) return;
  if (session.mode === 'all') return startAllQuestions();
  if (session.mode === 'core') return startCoreQuestions();
  if (session.mode === 'supplementary') return startSupplementaryQuestions();
  if (session.mode === 'topic') return startTopic(session.topicKey);
  return startExam();
}

function tickTimer() {
  if (!session || session.result || !session.timed) return;
  session.remainingSeconds = Math.max(0, Math.ceil((session.deadlineAt - Date.now()) / 1000));
  const timer = document.querySelector('#timer-value');
  const chip = document.querySelector('#timer-chip');
  if (timer) timer.textContent = formatTime(Math.max(0, session.remainingSeconds));
  if (chip) chip.classList.toggle('urgent', session.remainingSeconds <= 300);
  if (session.remainingSeconds <= 0) {
    session.timeExpired = true;
    finishExam();
  }
}

function getTopicProgress() {
  return topicOrder.map((topicKey) => {
    const total = session.questions.filter((question) => question.chapter === topicKey).length;
    const done = session.questions.reduce((count, question, index) => count + (question.chapter === topicKey && session.answers[index] ? 1 : 0), 0);
    return { topicKey, total, done };
  }).filter((item) => item.total > 0);
}

function renderAnswerOptions(question, answer) {
  const multiple = question.answerIndices.length > 1;
  const selected = answer?.selectedIndices || (multiple ? session.pendingSelection : []);
  const isUnmarked = question.answerIndices.length === 0;
  return `
    <div class="options-list ${multiple ? 'multi-options' : ''}">
      ${question.options.map((option, index) => {
        const isSelected = selected.includes(index);
        const isCorrectOption = question.answerIndices.includes(index);
        let className = 'option-button';
        let status = '';
        if (answer && !isUnmarked) {
          if (isSelected && isCorrectOption) { className += ' selected-correct'; status = '✓'; }
          else if (isSelected && !isCorrectOption) { className += ' selected-wrong'; status = '×'; }
          else if (isCorrectOption) { className += ' reveal-correct'; status = '✓'; }
        } else if (isSelected) {
          className += answer && isUnmarked ? ' selected-neutral' : ' selected-pending';
        }
        const disabled = answer ? 'disabled' : '';
        return `<button class="${className}" data-option="${index}" type="button" ${disabled} aria-pressed="${isSelected}"><span class="option-letter">${letters[index] || index + 1}</span><span class="option-text">${escapeHTML(option)}</span>${status ? `<span class="option-status">${status}</span>` : ''}</button>`;
      }).join('')}
    </div>
    ${multiple && !answer ? `<div class="multi-confirm-row"><span>Chọn đủ các phương án được đánh dấu trong tài liệu.</span><button class="next-button enabled" id="confirm-multiple" type="button" ${selected.length ? '' : 'disabled'}>Xác nhận lựa chọn ${icon('check', 14)}</button></div>` : ''}
  `;
}

function renderFeedback(question, answer) {
  if (!answer) return '';
  if (!answer.scoreable) {
    return `<div class="feedback neutral"><div class="feedback-heading">${icon('info', 16)} Đã lưu lựa chọn để bạn tự đối chiếu.</div><p>PDF nguồn không đánh dấu đáp án cho câu này, vì vậy website không xác nhận đúng/sai và không tính điểm.</p>${question.sourceNote ? `<p><strong>Ghi chú nguồn:</strong> ${escapeHTML(question.sourceNote)}</p>` : ''}</div>`;
  }
  const isCorrect = answer.isCorrect;
  const correctLabels = question.answerIndices.map((i) => letters[i] || String(i + 1)).join(' + ');
  const answerText = question.answerIndices.map((i) => `${letters[i] || i + 1}. ${question.options[i]}`).join(' | ');
  const selectedText = answer.selectedIndices.map((i) => `${letters[i] || i + 1}. ${question.options[i]}`).join(' | ');
  return `
    <div class="feedback ${isCorrect ? 'correct' : 'wrong'}">
      <div class="feedback-heading">${icon(isCorrect ? 'check' : 'x', 16)} ${isCorrect ? 'Khớp với phương án được đánh dấu trong PDF.' : 'Chưa khớp với phương án được đánh dấu trong PDF.'}</div>
      ${!isCorrect ? `<p class="answer-line">Bạn chọn: ${escapeHTML(selectedText || 'Chưa chọn')}</p>` : ''}
      <p class="answer-line"><strong>Đáp án theo dấu nguồn (${correctLabels}):</strong> ${escapeHTML(answerText)}</p>
      <p><strong>Đối chiếu nguồn:</strong> ${escapeHTML(question.sourceKeyNote)}</p>
      ${question.sourceNote ? `<p><strong>Ghi chú:</strong> ${escapeHTML(question.sourceNote)}</p>` : ''}
    </div>
  `;
}

function renderExam() {
  if (!session) return;
  const question = session.questions[session.index];
  const answer = session.answers[session.index];
  const totalQuestions = session.questions.length;
  const completed = session.answers.filter(Boolean).length;
  const shownProgress = Math.min(100, Math.round((session.index + (answer ? 1 : 0)) / totalQuestions * 100));
  const topicProgress = getTopicProgress();
  const isUnmarked = question.answerIndices.length === 0;
  const isMultiple = question.answerIndices.length > 1;
  const statusPill = isUnmarked ? '<span class="status-pill status-warning">Chưa có đáp án nguồn</span>' : isMultiple ? '<span class="status-pill status-multiple">Nhiều đáp án</span>' : '<span class="status-pill status-source">Một đáp án</span>';

  app.innerHTML = `
    <div class="exam-shell">
      <header class="exam-top">
        <div class="exam-brand">
          <button class="back-button" id="back-home" title="Về trang chủ" aria-label="Về trang chủ">${icon('arrowLeft', 17)}</button>
          <span class="brand-mark">${icon('code', 22)}</span>
          <div class="exam-title"><strong>CODELAB <span style="color:var(--cyan)">/</span> LUYỆN TẬP C</strong><span>${escapeHTML(session.label)}</span></div>
        </div>
        <div class="exam-tools">
          ${session.timed ? `<div class="timer-chip ${session.remainingSeconds <= 300 ? 'urgent' : ''}" id="timer-chip">${icon('clock', 15)}<span id="timer-value">${formatTime(session.remainingSeconds)}</span></div>` : '<div class="timer-chip">∞ <span>Không giới hạn</span></div>'}
          <button class="submit-small" id="submit-early" type="button">Nộp bài</button>
        </div>
      </header>

      <div class="exam-progress-panel">
        <div class="progress-top"><div class="progress-label">Tiến độ bài làm <strong>${completed}/${totalQuestions} câu</strong></div><span class="progress-percent">${shownProgress}%</span></div>
        <div class="progress-track"><div class="progress-fill" style="width:${shownProgress}%"></div></div>
      </div>

      <div class="exam-layout">
        <main class="panel question-panel">
          <div class="question-meta">
            <span class="chapter-tag">${icon('book', 13)} ${escapeHTML(topicName(question.chapter))}</span>
            <div class="question-meta-right"><span class="question-number">CÂU ${String(session.index + 1).padStart(2, '0')} / ${totalQuestions}</span>${statusPill}</div>
          </div>
          <h1 class="question-text">${escapeHTML(question.question)}</h1>
          <p class="question-hint">${isMultiple ? 'Chọn tất cả các phương án được đánh dấu.' : isUnmarked ? 'Chọn một phương án để tự ghi nhớ; PDF không có đáp án đánh dấu cho câu này.' : 'Chọn một phương án. Thứ tự lựa chọn được giữ theo PDF.'} · Nguồn: trang ${question.sourcePage}, ${sourceLabel(question)}.</p>
          ${question.sourceNote ? `<div class="source-warning">${icon('alert', 14)} <span>${escapeHTML(question.sourceNote)}</span></div>` : ''}
          ${renderAnswerOptions(question, answer)}
          ${renderFeedback(question, answer)}
          <div class="question-footer">
            <span class="question-footer-note">${answer ? 'Đã lưu câu trả lời.' : isUnmarked ? 'Câu không có đáp án nguồn sẽ không tính điểm.' : isMultiple ? 'Cần xác nhận đủ các lựa chọn trước khi sang câu tiếp.' : 'Đáp án được đối chiếu theo dấu trên tài liệu nguồn.'}</span>
            <button class="next-button ${answer ? 'enabled' : ''}" id="next-question" type="button" ${answer ? '' : 'disabled'}>${session.index === totalQuestions - 1 ? 'Xác nhận nộp bài' : 'Câu tiếp theo'} ${icon('arrow', 15)}</button>
          </div>
        </main>

        <aside class="question-aside">
          <div class="panel aside-card">
            <h3>Tiến độ theo nhóm</h3>
            <div class="chapter-progress">
              ${topicProgress.map((item, index) => `<div class="chapter-progress-row"><span class="chapter-mini">${index + 1}</span><div><div class="chapter-progress-name">${escapeHTML(topicById[item.topicKey].short)}</div><div class="chapter-mini-track"><div class="chapter-mini-fill" style="width:${item.total ? item.done / item.total * 100 : 0}%"></div></div></div><span class="chapter-progress-count">${item.done}/${item.total}</span></div>`).join('')}
            </div>
          </div>
          <div class="panel aside-card tip-card"><h3>💡 Cách tự luyện</h3><p>Với câu hỏi có đoạn code, hãy chạy từng lệnh theo thứ tự, ghi lại giá trị biến sau mỗi bước, rồi mới chọn kết quả. Với câu chưa có đáp án đánh dấu, hãy kiểm tra lại tài liệu lớp thay vì xem suy đoán là đáp án.</p></div>
        </aside>
      </div>
    </div>
  `;

  document.querySelector('#back-home').addEventListener('click', showExitModal);
  document.querySelector('#submit-early').addEventListener('click', openSubmitModal);
  document.querySelectorAll('[data-option]').forEach((button) => button.addEventListener('click', () => selectOption(Number(button.dataset.option))));
  document.querySelector('#confirm-multiple')?.addEventListener('click', confirmMultiple);
  document.querySelector('#next-question').addEventListener('click', nextQuestion);
}

function selectOption(optionIndex) {
  if (!session || session.answers[session.index]) return;
  const question = session.questions[session.index];
  if (!Number.isInteger(optionIndex) || optionIndex < 0 || optionIndex >= question.options.length) return;
  if (question.answerIndices.length > 1) {
    const current = session.pendingSelection;
    session.pendingSelection = current.includes(optionIndex) ? current.filter((i) => i !== optionIndex) : [...current, optionIndex].sort((a, b) => a - b);
    renderExam();
    return;
  }
  const scoreable = question.answerIndices.length > 0;
  const selectedIndices = [optionIndex];
  session.answers[session.index] = {
    selectedIndices,
    isCorrect: scoreable ? selectedIndices[0] === question.answerIndices[0] : null,
    scoreable
  };
  session.pendingSelection = [];
  renderExam();
}

function confirmMultiple() {
  if (!session || session.answers[session.index]) return;
  const question = session.questions[session.index];
  if (question.answerIndices.length <= 1 || !session.pendingSelection.length) return;
  const selectedIndices = [...session.pendingSelection].sort((a, b) => a - b);
  const expected = [...question.answerIndices].sort((a, b) => a - b);
  const isCorrect = selectedIndices.length === expected.length && selectedIndices.every((index, pos) => index === expected[pos]);
  session.answers[session.index] = { selectedIndices, isCorrect, scoreable: true };
  session.pendingSelection = [];
  renderExam();
}

function nextQuestion() {
  if (!session || !session.answers[session.index]) return;
  if (session.index >= session.questions.length - 1) {
    openSubmitModal();
    return;
  }
  session.index += 1;
  session.pendingSelection = [];
  renderExam();
}

function openSubmitModal() {
  if (!session) return;
  const done = session.answers.filter(Boolean).length;
  const blank = session.answers.length - done;
  const scoreable = session.questions.filter((q) => q.answerIndices.length > 0).length;
  const unmarked = session.questions.length - scoreable;
  showModal({
    title: 'Xác nhận nộp lượt ôn tập?',
    message: blank ? `Bạn đã trả lời ${done}/${session.questions.length} câu. Còn ${blank} câu chưa làm. Có ${unmarked} câu trong lượt này không có đáp án đánh dấu nên sẽ không tính vào điểm.` : `Bạn đã hoàn thành toàn bộ ${session.questions.length} câu. Có ${unmarked} câu không có đáp án nguồn và sẽ được loại khỏi mẫu số tính điểm.`,
    stats: `<span>Đã trả lời <strong>${done}/${session.questions.length}</strong></span><span>Có khóa <strong>${scoreable}</strong></span>`,
    confirmText: 'Nộp bài ngay',
    onConfirm: finishExam
  });
}

function showExitModal() {
  showModal({
    title: 'Thoát lượt ôn tập?',
    message: 'Tiến độ của lượt làm bài hiện tại sẽ bị xóa. Bạn có muốn quay về trang chủ không?',
    confirmText: 'Thoát bài',
    onConfirm: renderHome
  });
}

function showModal({ title, message, stats = '', confirmText = 'Xác nhận', onConfirm }) {
  document.querySelector('.modal-backdrop')?.remove();
  const overlay = document.createElement('div');
  overlay.className = 'modal-backdrop';
  overlay.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div class="modal-symbol">${icon('alert', 22)}</div>
      <h2 id="modal-title">${escapeHTML(title)}</h2>
      <p>${escapeHTML(message)}</p>
      ${stats ? `<div class="modal-stats">${stats}</div>` : ''}
      <div class="modal-actions"><button class="modal-cancel" id="modal-cancel" type="button">Tiếp tục làm</button><button class="modal-confirm" id="modal-confirm" type="button">${escapeHTML(confirmText)}</button></div>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.querySelector('#modal-cancel').addEventListener('click', () => overlay.remove());
  overlay.querySelector('#modal-confirm').addEventListener('click', () => { overlay.remove(); onConfirm?.(); });
  overlay.addEventListener('click', (event) => { if (event.target === overlay) overlay.remove(); });
}

function finishExam() {
  if (!session || session.result) return;
  stopTimer();
  document.querySelector('.modal-backdrop')?.remove();
  const scoreableTotal = session.questions.filter((q) => q.answerIndices.length > 0).length;
  const correct = session.answers.reduce((sum, answer) => sum + (answer?.scoreable && answer.isCorrect ? 1 : 0), 0);
  const wrong = session.answers.reduce((sum, answer) => sum + (answer?.scoreable && answer.isCorrect === false ? 1 : 0), 0);
  const attempted = session.answers.filter(Boolean).length;
  const unmarked = session.questions.filter((q) => q.answerIndices.length === 0).length;
  const unanswered = session.questions.reduce((sum, q, index) => sum + (q.answerIndices.length > 0 && !session.answers[index] ? 1 : 0), 0);
  const neutralAttempted = session.answers.reduce((sum, answer) => sum + (answer && !answer.scoreable ? 1 : 0), 0);
  session.result = {
    correct, wrong, attempted, unanswered, unmarked, neutralAttempted,
    scoreableTotal,
    score: scoreableTotal ? Math.round(correct / scoreableTotal * 100) : 0,
    elapsedSeconds: session.timed ? session.durationSeconds - Math.max(0, session.remainingSeconds) : Math.round((Date.now() - session.startedAt) / 1000)
  };
  renderResult();
}

function renderResult() {
  const result = session.result;
  const totalQuestions = session.questions.length;
  const reviewItems = session.questions.map((question, index) => ({ question, answer: session.answers[index], index })).filter((item) => {
    if (item.question.answerIndices.length === 0) return true;
    return !item.answer || item.answer.isCorrect === false;
  });
  const timeText = session.timeExpired ? 'Đã hết giờ' : session.timed ? `Còn lại ${formatTime(Math.max(0, session.remainingSeconds))} khi nộp` : `Thời gian làm ${formatTime(result.elapsedSeconds)}`;
  const heading = result.score >= 85 ? 'Làm tốt lắm!' : result.score >= 65 ? 'Bạn đang tiến bộ.' : result.score >= 50 ? 'Cần ôn thêm một chút.' : 'Hãy xem lại từng bước chạy code.';

  app.innerHTML = `
    <div class="result-shell">
      <header class="result-header">
        <a class="brand" href="#home"><span class="brand-mark">${icon('code', 22)}</span><span><span class="brand-name">CODELAB</span><span class="brand-sub">KẾT QUẢ ÔN TẬP C</span></span></a>
        <span class="source-pill">${icon('trophy', 13)} Hoàn thành lượt ôn tập</span>
      </header>
      <section class="panel result-hero">
        <div class="result-kicker">${escapeHTML(session.label)} · ${session.timeExpired ? 'Hết giờ' : 'Đã nộp bài'}</div>
        <div class="score-ring" style="--score:${result.score}"><div class="score-inner"><div class="score-value">${result.score}<span>/100</span></div><div class="score-caption">ĐIỂM TRÊN CÂU CÓ KHÓA</div></div></div>
        <h1>${heading}</h1><p>${timeText} · ${result.attempted}/${totalQuestions} câu đã trả lời · tính điểm trên ${result.scoreableTotal} câu có đáp án nguồn</p>
      </section>
      <section class="result-stats">
        <div class="result-stat good"><strong>${result.correct}</strong><span>${icon('check', 10)} Câu khớp đáp án</span></div>
        <div class="result-stat bad"><strong>${result.wrong}</strong><span>${icon('x', 10)} Câu chưa khớp</span></div>
        <div class="result-stat blank"><strong>${result.unanswered}</strong><span>Câu có khóa bỏ trống</span></div>
        <div class="result-stat"><strong>${result.unmarked}</strong><span>Câu không có khóa nguồn</span></div>
      </section>
      <section>
        <div class="result-section-title"><div><h2>Các câu cần đối chiếu</h2><p>${reviewItems.length ? `${reviewItems.length} câu sai, bỏ trống hoặc không có đáp án nguồn.` : 'Bạn đã khớp tất cả câu có đáp án đánh dấu.'}</p></div></div>
        ${reviewItems.length ? `<div class="review-list">${reviewItems.map(({ question, answer, index }) => `
          <details class="review-item" open>
            <summary class="review-head"><span class="review-index">${String(index + 1).padStart(2, '0')}</span><div><div class="review-question">${escapeHTML(question.question)}</div><div class="review-chapter">${escapeHTML(topicName(question.chapter))} · nguồn ${escapeHTML(sourceLabel(question))} · trang ${question.sourcePage}</div></div></summary>
            <div class="review-body">
              ${answer ? `<p class="review-line"><strong>Bạn chọn:</strong> ${answer.selectedIndices.map((i) => `${letters[i] || i + 1}. ${escapeHTML(question.options[i])}`).join(' | ')}</p>` : '<p class="review-line"><strong>Bạn chọn:</strong> Chưa trả lời.</p>'}
              ${question.answerIndices.length ? `<p class="review-line answer"><strong>Đáp án được đánh dấu:</strong> ${question.answerIndices.map((i) => `${letters[i] || i + 1}. ${escapeHTML(question.options[i])}`).join(' | ')}</p>` : '<p class="review-explanation source-warning-inline">PDF không đánh dấu đáp án; câu này không được tính điểm và website không tự suy đoán.</p>'}
              ${question.sourceNote ? `<p class="review-explanation source-warning-inline">${escapeHTML(question.sourceNote)}</p>` : ''}
            </div>
          </details>
        `).join('')}</div>` : '<div class="empty-review"><strong>🌟 Tốt lắm!</strong>Bạn đã khớp tất cả phương án có đáp án nguồn trong lượt này.</div>'}
      </section>
      <div class="result-actions"><button class="start-button" id="new-exam" type="button">Làm lượt mới ${icon('refresh', 16)}</button><button class="secondary-button" id="back-to-top" type="button">Về trang chủ</button></div>
      <footer class="footer"><span>CODELAB · PHƯƠNG PHÁP LẬP TRÌNH C</span><span>Đáp án theo dấu PDF, không phải khóa chính thức đã xác nhận.</span></footer>
    </div>
  `;
  document.querySelector('#new-exam').addEventListener('click', restartCurrentSession);
  document.querySelector('#back-to-top').addEventListener('click', renderHome);
}

renderHome();
