import questions, { QUESTION_BANK_META } from '../questions.js';
import { THEORY_OUTLINE, PRACTICE_TASKS } from '../content.js';

const errors = [];
const assert = (condition, message) => { if (!condition) errors.push(message); };
const ids = new Set(questions.map((item) => item.id));

assert(Array.isArray(questions), 'questions phải là một mảng');
assert(questions.length === 245, `Ngân hàng phải có 245 khối câu hỏi nguồn, hiện có ${questions.length}`);
assert(QUESTION_BANK_META?.questionCount === questions.length, 'questionCount không khớp');
assert(QUESTION_BANK_META?.sourceQuizPages === 34, 'Số trang PDF trắc nghiệm phải là 34');
assert(QUESTION_BANK_META?.sourceOutlinePages === 6, 'Số trang PDF đề cương phải là 6');
assert(QUESTION_BANK_META?.version === '1.0.0', 'Phiên bản ngân hàng chưa cập nhật');
assert(THEORY_OUTLINE.length === 10, `Đề cương phải có 10 mục lý thuyết, hiện có ${THEORY_OUTLINE.length}`);
assert(PRACTICE_TASKS.length === 14, `Đề cương phải có 14 bài tập, hiện có ${PRACTICE_TASKS.length}`);
assert(ids.size === questions.length, 'ID câu hỏi bị trùng');

const topics = QUESTION_BANK_META.topics || [];
const topicIds = new Set(topics.map((topic) => topic.id));
assert(topics.length === 13, `Phải có 13 nhóm phân loại, hiện có ${topics.length}`);
for (const topic of topics) {
  const items = questions.filter((item) => item.chapter === topic.id);
  assert(items.length === topic.count, `${topic.id}: count metadata không khớp (${topic.count} so với ${items.length})`);
  assert(items.every((item) => item.topic && item.topicDescription), `${topic.id}: có câu thiếu mô tả chủ đề`);
  assert(['core', 'supplementary'].includes(topic.scope), `${topic.id}: scope không hợp lệ`);
}

const optionsHistogram = {};
const duplicateCounts = new Map();
let graded = 0;
let unmarked = 0;
let multiple = 0;
for (const item of questions) {
  assert(typeof item.id === 'string' && item.id.length > 0, 'Câu hỏi thiếu ID');
  assert(topicIds.has(item.chapter), `${item.id}: chủ đề không tồn tại (${item.chapter})`);
  assert(typeof item.question === 'string' && item.question.trim().length >= 8, `${item.id}: nội dung câu hỏi quá ngắn hoặc rỗng`);
  assert(Array.isArray(item.options) && item.options.length >= 3 && item.options.length <= 5, `${item.id}: số phương án ngoài phạm vi 3–5`);
  optionsHistogram[item.options.length] = (optionsHistogram[item.options.length] || 0) + 1;
  assert(item.options.every((option) => typeof option === 'string' && option.trim()), `${item.id}: có phương án trống`);
  assert(Array.isArray(item.answerIndices), `${item.id}: thiếu answerIndices`);
  assert(item.answerIndices.every((index) => Number.isInteger(index) && index >= 0 && index < item.options.length), `${item.id}: answerIndices ngoài phạm vi`);
  assert(Array.isArray(item.optionSourceLabels) && item.optionSourceLabels.length === item.options.length, `${item.id}: thiếu nhãn lựa chọn gốc`);
  assert(Array.isArray(item.sourceAnswerLetters), `${item.id}: thiếu sourceAnswerLetters`);
  assert(item.sourceAnswerLetters.length === item.answerIndices.length, `${item.id}: số nhãn đáp án nguồn không khớp số đáp án được đánh dấu`);
  assert(['marked', 'unmarked', 'multiple-marked', 'visual-marked-with-note'].includes(item.answerStatus), `${item.id}: answerStatus không hợp lệ`);
  assert(Number.isInteger(item.sourcePage) && item.sourcePage >= 2 && item.sourcePage <= 34, `${item.id}: trang nguồn không hợp lệ`);
  assert(Number.isInteger(item.sourceEndPage) && item.sourceEndPage >= item.sourcePage && item.sourceEndPage <= 34, `${item.id}: trang kết thúc nguồn không hợp lệ`);
  assert(Number.isInteger(item.sourceOrdinal) && item.sourceOrdinal >= 1 && item.sourceOrdinal <= 245, `${item.id}: sourceOrdinal không hợp lệ`);
  assert(Number.isInteger(item.sourceNumber) && item.sourceNumber >= 1 && item.sourceNumber <= 241, `${item.id}: số câu in trong PDF ngoài phạm vi đã thấy`);
  assert(item.id === `PPLT-C-${String(item.sourceOrdinal).padStart(3, '0')}`, `${item.id}: ID không khớp thứ tự trích xuất`);
  assert(typeof item.sourceKeyNote === 'string' && item.sourceKeyNote.length > 10, `${item.id}: thiếu ghi chú nguồn đáp án`);
  duplicateCounts.set(item.sourceNumber, (duplicateCounts.get(item.sourceNumber) || 0) + 1);
  if (item.answerIndices.length) graded++;
  else unmarked++;
  if (item.answerIndices.length > 1) multiple++;
}

const duplicateNumbers = [...duplicateCounts.entries()].filter(([, count]) => count > 1).map(([number]) => number).sort((a,b)=>a-b);
assert(JSON.stringify(duplicateNumbers) === JSON.stringify([20, 91, 97, 99]), `Số thứ tự lặp không đúng: ${duplicateNumbers.join(', ')}`);
assert(graded === 243, `Số câu có dấu đáp án phải là 243, hiện có ${graded}`);
assert(unmarked === 2, `Số câu không có dấu đáp án phải là 2, hiện có ${unmarked}`);
assert(multiple === 1, `Số câu đánh dấu nhiều đáp án phải là 1, hiện có ${multiple}`);
assert(QUESTION_BANK_META.gradedQuestionCount === graded, 'gradedQuestionCount không khớp');
assert(QUESTION_BANK_META.unmarkedQuestionCount === unmarked, 'unmarkedQuestionCount không khớp');
assert(QUESTION_BANK_META.multiAnswerQuestionCount === multiple, 'multiAnswerQuestionCount không khớp');

const q96 = questions.find((q) => q.sourceNumber === 96);
const q101 = questions.find((q) => q.sourceNumber === 101);
const q112 = questions.find((q) => q.sourceNumber === 112);
const q195 = questions.find((q) => q.sourceNumber === 195);
assert(q96?.answerStatus === 'unmarked', 'Câu 96 cần giữ trạng thái không có đáp án nguồn');
assert(q101?.answerStatus === 'unmarked', 'Câu 101 cần giữ trạng thái không có đáp án nguồn');
assert(q112?.answerIndices.length === 2 && q112.sourceAnswerLetters.includes('A') && q112.sourceAnswerLetters.includes('D'), 'Câu 112 phải giữ cả dấu A và D');
assert(q195?.answerStatus === 'visual-marked-with-note' && q195.answerIndices.length === 1, 'Câu 195 cần ghi chú dấu gạch chân/in nghiêng');
assert(questions.find((q) => q.sourceNumber === 138)?.options.length === 5, 'Câu 138 phải giữ 5 lựa chọn');
assert(questions.find((q) => q.sourceNumber === 190)?.options.length === 3, 'Câu 190 phải giữ 3 lựa chọn');
assert(questions.find((q) => q.sourceNumber === 10)?.options.length === 4, 'Câu 10 cần tách đúng phần phương án bị ngắt dòng');

const shuffle = (input) => {
  const result = [...input];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};
const scoreable = questions.filter((question) => question.answerIndices.length > 0);
for (let run = 0; run < 100; run++) {
  const picked = shuffle(scoreable).slice(0, 50);
  assert(picked.length === 50, `Lượt random ${run + 1}: không đủ 50 câu`);
  assert(new Set(picked.map((item) => item.id)).size === 50, `Lượt random ${run + 1}: bị lặp câu`);
  assert(picked.every((item) => scoreable.some((source) => source.id === item.id)), `Lượt random ${run + 1}: có câu ngoài ngân hàng`);
}

if (errors.length) {
  console.error('FAIL — Có lỗi trong ngân hàng Phương pháp lập trình:');
  for (const error of errors) console.error(`• ${error}`);
  process.exit(1);
}

console.log('PASS — Ngân hàng Phương pháp lập trình C hợp lệ.');
console.log(`• ${questions.length} khối câu hỏi từ PDF 34 trang; số thứ tự lặp được giữ nguyên: ${duplicateNumbers.join(', ')}.`);
console.log(`• ${graded} câu có dấu đáp án, ${unmarked} câu không đánh dấu, ${multiple} câu có nhiều đáp án được đánh dấu.`);
console.log(`• Phân bố lựa chọn: ${Object.entries(optionsHistogram).sort((a,b)=>Number(a[0])-Number(b[0])).map(([n,count]) => `${count} câu có ${n} lựa chọn`).join('; ')}.`);
console.log(`• ${THEORY_OUTLINE.length} mục lý thuyết và ${PRACTICE_TASKS.length} bài tập được lấy từ PDF đề cương 6 trang.`);
console.log('• 100 lượt mô phỏng đề trộn có đúng 50 câu, không lặp.');
