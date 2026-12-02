// NEUROQUEST | Web Development I — Lab 4
(() => {
  const quizQuestions = [
    {question:'Which planet has the shortest day?', options:['Earth','Jupiter','Mars'], answer:'Jupiter', explanation:'Jupiter rotates in roughly 10 hours.'},
    {question:'What is binary 1010 in decimal?', options:['8','10','12'], answer:'10', explanation:'8 + 2 = 10.'},
    {question:'Which language adds behavior to web pages?', options:['CSS','HTML','JavaScript'], answer:'JavaScript', explanation:'JavaScript provides programmable behavior.'},
    {question:'What is the next number: 2, 4, 8, 16?', options:['24','30','32'], answer:'32', explanation:'Each number doubles.'},
    {question:'Which material conducts electricity best among these?', options:['Rubber','Copper','Glass'], answer:'Copper', explanation:'Copper has low electrical resistivity.'},
    {question:'Which organ uses electrical signals to process thoughts?', options:['Brain','Liver','Stomach'], answer:'Brain', explanation:'Neurons communicate using electrical and chemical signals.'},
    {question:'Which logic gate outputs 1 only when both inputs are 1?', options:['OR','AND','XOR'], answer:'AND', explanation:'AND requires both inputs to be true.'},
    {question:'What does CPU stand for?', options:['Central Processing Unit','Computer Power Unit','Core Program Utility'], answer:'Central Processing Unit', explanation:'The CPU executes instructions.'},
    {question:'Which travels fastest in a vacuum?', options:['Sound','Light','Both equally'], answer:'Light', explanation:'Sound cannot propagate through a vacuum.'},
    {question:'What is the output of 7 % 3 in JavaScript?', options:['1','2','3'], answer:'1', explanation:'The remainder after dividing 7 by 3 is 1.'}
  ];
  const normalize = value => value.toLowerCase().trim();
  const total = quizQuestions.length;
  let best = 0;
  try { best = Number(localStorage.getItem('neuroquest.best.v1')) || 0; } catch (_) { /* Storage may be unavailable. */ }
  function runQuiz() {
    let score = 0;
    console.log('%c NEUROQUEST // CHALLENGE YOUR INTELLIGENCE ', 'background:#101827;color:#67e8f9;font-size:20px;padding:12px;font-weight:bold');
    for (let i = 0; i < total; i++) {
      const item = quizQuestions[i];
      const progress = '■'.repeat(i) + '□'.repeat(total-i);
      const choices = item.options.map((option,j) => `${String.fromCharCode(65+j)}. ${option}`).join('\n');
      const input = prompt(`NEUROQUEST  •  ${i+1}/${total}\n${progress}  |  Score: ${score}\n\n${item.question}\n\n${choices}\n\nEnter A, B, C or the answer. Cancel to exit.`);
      if (input === null) { alert(`Mission ended. Score: ${score}/${total} (${i} questions answered).`); return false; }
      const response = normalize(input);
      const correctLetter = String.fromCharCode(97 + item.options.indexOf(item.answer));
      if (response === normalize(item.answer) || response === correctLetter) {
        score++;
        alert(`✓ CORRECT  +1\n\n${item.explanation}\n\nScore: ${score}/${total}`);
      } else {
        alert(`✕ NOT QUITE\n\nCorrect answer: ${item.answer}\n${item.explanation}\n\nScore: ${score}/${total}`);
      }
      console.log(`Question ${i+1}: ${score}/${i+1} correct so far`);
    }
    const rank = score === total ? 'NEURAL MASTER' : score >= 8 ? 'ELITE EXPLORER' : score >= 5 ? 'CURIOUS THINKER' : 'ROOKIE EXPLORER';
    best = Math.max(best,score);
    try { localStorage.setItem('neuroquest.best.v1',String(best)); } catch (_) { /* Keep session best. */ }
    const report = `MISSION COMPLETE\n${'■'.repeat(score)}${'□'.repeat(total-score)}\n\nScore: ${score}/${total} (${score/total*100}%)\nRank: ${rank}\nPersonal best: ${best}/${total}`;
    alert(report);
    console.log('%c'+report,'color:#0891b2;font-size:16px;font-weight:bold');
    return confirm('Play NEUROQUEST again?');
  }
  if (confirm('NEUROQUEST\nChallenge your intelligence\n\n10 questions • 1 point each\nReady to begin?')) {
    while (runQuiz()) { /* Replay only when requested. */ }
  }
})();
