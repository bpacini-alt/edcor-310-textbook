(() => {
  'use strict';

  const bankId = 'edcor-310-ch01';
  const storageKey = 'etb:chapter-mastery:learning:1:v1';
  const levels = ['Not Started', 'Attempted', 'Familiar', 'Proficient', 'Mastered'];
  const frqReward = 'chapter1-reasoning-self-check';

  function element(tag, text, attributes = {}) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    return node;
  }

  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  }

  function shuffle(items) {
    const order = [...items];
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
  }

  function stateFor(state, concept) {
    return state.concepts[concept] ||= {attempted: false, familiar: false, quiz: false, independent: [], advanced: []};
  }

  function levelFor(evidence) {
    if (evidence.advanced.length >= 2) return 4;
    if (evidence.quiz || (evidence.foundation && evidence.application) || evidence.independent.length >= 2) return 3;
    if (evidence.familiar || evidence.independent.length) return 2;
    return evidence.attempted ? 1 : 0;
  }

  function mount({chapter, practiceList, list, progressSummary, wallet, frq}) {
    const bank = window.PP_BANKS?.[bankId];
    const concepts = bank?.concepts;
    if (concepts?.length !== 6 || !window.ETBChapterOneQuiz) return null;

    let state = read(storageKey) || {concepts: {}, seen: [], paninis: []};
    const currentState = () => { state = read(storageKey) || state; };
    const engineKey = `pp:${bankId}:${bank.storage_version || 1}`;
    const practiceButtons = new Map();
    for (const concept of concepts) {
      const button = list.querySelector(`button[data-practice-concept="${concept.number}"]`);
      if (!button) return null;
      const evidence = element('span', '', {class: 'concept-practice-evidence', id: `concept-practice-status-${concept.number}`});
      const badge = element('span', '', {class: 'concept-practice-status'});
      const correct = element('span', '', {class: 'concept-practice-count'});
      button.setAttribute('aria-label', button.textContent);
      button.setAttribute('aria-describedby', evidence.id);
      evidence.append(badge, correct);
      button.append(evidence);
      practiceButtons.set(concept.number, {button, badge, correct});
    }

    const guide = element('details', '', {class: 'mastery-note'});
    guide.append(element('summary', 'How progress works'),
      element('p', 'Earn Proficient with two fresh Tier 2 or Tier 3 successes, or by passing both a fresh quiz foundation item and a fresh application for the concept. Two fresh Tier 3 successes earn Mastered.'),
      element('p', 'This pilot saves progress in this browser from practice done in the chapter.'));
    progressSummary.after(guide);
    progressSummary.setAttribute('role', 'status');
    const oldWalletCopy = wallet.querySelector('.progress-summary');
    oldWalletCopy.textContent = 'Earn one Mini Panini for each distinct Tier 3 question you solve and one for a self-checked final reasoning task.';
    wallet.querySelector('.paninis-counts').remove();

    function renderProgress() {
      const scores = concepts.map(concept => {
        const evidence = stateFor(state, concept.number);
        const score = levelFor(evidence);
        const {badge, correct} = practiceButtons.get(concept.number);
        const total = evidence.correct?.length ?? evidence.independent.length;
        badge.textContent = levels[score];
        badge.dataset.level = score;
        correct.textContent = total ? `${total} distinct correct` : '';
        correct.hidden = !total;
        return score;
      });
      const ready = scores.filter(score => score >= 3).length;
      const mastered = scores.filter(score => score === 4).length;
      const status = mastered === concepts.length ? 'Chapter mastered. Homework complete.'
        : ready === concepts.length ? 'Homework complete.' : 'Homework in progress.';
      progressSummary.textContent = `${status} ${ready} of ${concepts.length} concepts proficient or mastered.`;
      wallet.querySelector('[data-panini-balance]').textContent = state.paninis.length;
    }

    function save() {
      try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch { /* Progress stays in this page. */ }
      renderProgress();
    }

    function record(event) {
      const {concept, tier, unit, correct, attempt} = event || {};
      if (event?.bank !== bankId || !practiceButtons.has(concept) || !unit || typeof correct !== 'boolean') return;
      currentState();
      const evidence = stateFor(state, concept);
      const fresh = attempt === 1 && !state.seen.includes(unit);
      recordResult(evidence, tier, unit, correct, fresh);
      save();
    }

    function recordResult(evidence, tier, unit, correct, fresh) {
      evidence.attempted = true;
      let credited = false;
      if (correct) {
        evidence.familiar = true;
        evidence.correct ||= [...evidence.independent];
        if (!evidence.correct.includes(unit)) {
          evidence.correct.push(unit);
          credited = true;
        }
      }
      if (correct && fresh && tier >= 2) evidence.independent.push(unit);
      if (correct && tier === 3) {
        if (fresh) evidence.advanced.push(unit);
        if (!state.paninis.includes(unit)) state.paninis.push(unit);
      }
      if (!state.seen.includes(unit)) state.seen.push(unit);
      return credited;
    }

    const quiz = element('section', '', {id: 'chapter-practice-quiz', class: 'panel-block chapter-practice-quiz read-anchor'});
    const quizHeading = element('h2', 'Chapter 1 Practice Quiz');
    const quizBody = element('div', '', {class: 'chapter-quiz-flow'});
    const markers = element('ol', '', {class: 'chapter-quiz-markers', 'aria-label': 'Quiz question results'});
    const quizStage = element('div');
    quizBody.append(markers, quizStage);
    const followUp = element('div');
    const frqShortcut = frq ? list.querySelector(`a[href="#${frq.id}"]`)?.closest('li') : null;
    let quizActive = false;
    const week = element('section', '', {class: 'week-one-prep'});
    const weekLinks = element('ul');
    for (const [label, href] of [
      ['Chapter 1 concept practice', '#practice'],
      ['Chapter 2 concept practice', '/chapter2#practice'],
      ['Chapter 2 review on evidence, values, and brain myths', '/chapter2#week1-quiz-bridge'],
      ['Week 1 Quiz in Canvas', 'https://byui.instructure.com/courses/423438/modules/items/45051504']
    ]) {
      const row = element('li');
      row.append(element('a', label, {href}));
      weekLinks.append(row);
    }
    week.append(element('h3', 'Prepare for the Week 1 Quiz'),
      element('p', 'Rehearse Bloom’s levels and learning domains, corrective instruction and reassessment, and how to judge rigor and educational purpose. Week 1 in Canvas also covers Chapter 2 and its short review on evidence, values, and brain myths.'),
      weekLinks);
    quiz.append(quizHeading, quizBody, followUp, week);
    const synthesis = chapter.querySelector('.etb-synthesis');
    if (synthesis) synthesis.after(quiz);
    else chapter.append(quiz);

    function alreadyTried() {
      const prior = read(engineKey)?.attempts || {};
      return id => state.seen.includes(id) || prior[id] > 0;
    }

    function showQuizStart() {
      const start = element('button', 'Start the Practice Quiz', {type: 'button', class: 'dialog-done'});
      start.addEventListener('click', startQuiz);
      showMarkers(10, []);
      quizStage.replaceChildren(
        element('p', 'Work through ten questions, one at a time. Check each answer for feedback, then try the draft free-response question after your score.'),
        start
      );
    }

    function startQuiz() {
      currentState();
      const questions = window.ETBChapterOneQuiz.draw(bank, alreadyTried(), shuffle);
      quizActive = true;
      followUp.replaceChildren();
      showFrq();
      showQuestion({questions, results: []});
    }

    function showMarkers(total, results, current = -1) {
      const items = Array.from({length: total}, (_, index) => {
        const result = results[index];
        const status = result ? (result.correct ? 'Correct' : 'Missed') : 'Unanswered';
        const marker = element('li', '', {'data-result': status.toLowerCase(), 'aria-label': `Question ${index + 1}: ${status}`});
        if (index === current) marker.setAttribute('aria-current', 'step');
        marker.append(element('span', result ? (result.correct ? '✓' : '×') : '·', {'aria-hidden': 'true'}));
        return marker;
      });
      markers.replaceChildren(...items);
    }

    function showQuestion(round) {
      const index = round.results.length;
      const question = round.questions[index];
      showMarkers(round.questions.length, round.results, index);
      const position = element('p', `Question ${index + 1} of ${round.questions.length}`, {class: 'chapter-quiz-step', tabindex: '-1'});
      const form = element('form');
      const fieldset = element('fieldset', '', {class: 'chapter-quiz-question', 'data-tier': question.tier});
      fieldset.append(element('legend', question.title));
      for (const part of question.parts) {
        fieldset.append(renderPart(part));
      }
      const notice = element('p', '', {role: 'status'});
      const check = element('button', 'Check answer', {type: 'submit', class: 'dialog-done'});
      form.append(fieldset, check, notice);
      form.addEventListener('submit', event => {
        event.preventDefault();
        if (round.results.length !== index) return;
        const answers = new FormData(form);
        if (question.parts[0].kind === 'check' && !question.parts.some(part => answers.has(part.id))) {
          notice.textContent = 'Select at least one answer before checking.';
          form.elements.namedItem(question.parts[0].id).focus();
          return;
        }
        const result = checkQuestion(question, answers);
        round.results.push(result);
        showMarkers(round.questions.length, round.results, index);
        const last = round.results.length === round.questions.length;
        const next = element('button', last ? 'See score and FRQ' : 'Next question', {type: 'button', class: 'dialog-done'});
        next.addEventListener('click', () => last ? finishQuiz(round) : showQuestion(round), {once: true});
        fieldset.disabled = true;
        notice.remove();
        const feedback = questionFeedback(result);
        check.replaceWith(feedback, next);
        feedback.focus();
      });
      quizStage.replaceChildren(position, form);
      position.focus();
    }

    function renderPart(part) {
      if (part.kind === 'match') {
        const label = element('label', part.prompt, {class: 'chapter-quiz-match'});
        const select = element('select', '', {name: part.id, required: ''});
        select.append(element('option', 'Choose a category', {value: ''}));
        part.options.forEach((label, index) => select.append(element('option', label, {value: index})));
        label.append(select);
        return label;
      }
      if (part.kind === 'check') {
        const label = element('label');
        label.append(element('input', '', {type: 'checkbox', name: part.id, value: '1'}), document.createTextNode(part.prompt));
        return label;
      }
      const group = element('fieldset', '', {class: 'chapter-quiz-choice'});
      group.append(element('legend', part.prompt));
      for (const index of shuffle(part.options.map((_, i) => i))) {
        const label = element('label');
        label.append(element('input', '', {type: 'radio', name: part.id, value: index, required: ''}),
          document.createTextNode(part.options[index]));
        group.append(label);
      }
      return group;
    }

    function checkQuestion(question, answers) {
      currentState();
      const seen = alreadyTried();
      const parts = question.parts.map(part => {
        const option = Number(answers.get(part.id));
        return {...part, option, correct: option === part.answer, fresh: !seen(part.id)};
      });
      const credited = new Set();
      for (const {concept, tier, id, correct, fresh} of parts) {
        const evidence = stateFor(state, concept);
        if (recordResult(evidence, tier, id, correct, fresh)) credited.add(concept);
        if (tier === 2 && correct && fresh) evidence.application = true;
      }
      if (question.tier === 1 && parts.every(part => part.correct && part.fresh)) {
        stateFor(state, parts[0].concept).foundation = true;
      }
      save();
      return {parts, correct: parts.every(part => part.correct), credited};
    }

    function questionFeedback(result) {
      const feedback = element('div', '', {class: 'chapter-quiz-feedback', role: 'status', tabindex: '-1', 'data-result': result.correct ? 'correct' : 'missed'});
      feedback.append(element('strong', result.correct ? 'Correct.' : 'Review the parts you missed.'));
      const names = concepts.filter(concept => result.credited.has(concept.number)).map(concept => concept.name);
      if (names.length) feedback.append(element('p', `Progress recorded for ${names.join(' and ')}.`));
      const notes = element('ul');
      for (const {prompt, options, answer, why, correct, kind} of result.parts) {
        if (correct) continue;
        const row = element('li');
        const labels = kind === 'check' ? ['Leave unchecked', 'Select this example'] : options;
        row.append(element('strong', prompt), element('p', `Best answer: ${labels[answer]}`), element('p', why));
        notes.append(row);
      }
      if (notes.childElementCount) feedback.append(notes);
      else if (result.parts.length === 1) feedback.append(element('p', result.parts[0].why));
      return feedback;
    }

    function showFrq() {
      const show = !quizActive && (state.quizFinished || state.paninis.includes(frqReward));
      if (frq) frq.hidden = !show;
      if (frqShortcut) frqShortcut.hidden = !show;
    }

    function finishQuiz({questions, results}) {
      currentState();
      state.quizFinished = true;
      save();
      quizActive = false;
      showFrq();
      showMarkers(questions.length, results);
      const correctCount = results.filter(result => result.correct).length;
      const heading = element('h3', `${correctCount} of ${questions.length} correct`, {tabindex: '-1'});
      quizStage.replaceChildren(heading, element('p', progressSummary.textContent));
      if (frq) quizStage.append(element('p', 'Next, try the draft free-response question below.'));
      if (results.some(result => result.parts.some(part => !part.fresh))) {
        quizStage.append(element('p', 'This round included review questions. Fresh answers can add new proficiency evidence.'));
      }
      const next = element('ul', '', {class: 'practice-list'});
      for (const concept of concepts) {
        if (levelFor(stateFor(state, concept.number)) >= 3) continue;
        const button = element('button', `Practice ${concept.name}`, {type: 'button'});
        button.addEventListener('click', () => {
          addEventListener('hashchange', () => practiceButtons.get(concept.number).button.click(), {once: true});
          location.hash = 'practice';
        });
        const row = element('li');
        row.append(button);
        next.append(row);
      }
      const restart = element('button', 'Try another Practice Quiz', {type: 'button', class: 'dialog-done'});
      restart.addEventListener('click', startQuiz);
      if (next.childElementCount) followUp.append(element('p', 'Keep practicing these concepts:'), next);
      followUp.append(restart);
      heading.focus();
    }

    const invitation = element('p', '', {class: 'panel-block'});
    invitation.append(element('a', 'Take the chapter-end Practice Quiz', {href: '#chapter-practice-quiz'}));
    practiceList.before(invitation);
    chapter.querySelector('.pp-ready')?.remove();
    list.querySelector('button[data-practice-concept="ready"]')?.closest('li').remove();
    showQuizStart();

    if (frq) {
      const task = frq.querySelector('.etb-frq') || frq;
      const rubric = task.querySelector('details');
      const criteria = [...(rubric?.querySelectorAll('li') || [])];
      frq.classList.add('chapter-quiz-frq');
      quiz.insertBefore(frq, followUp);
      task.prepend(element('p', 'Draft free-response question', {class: 'chapter-quiz-step'}));
      document.addEventListener('DOMContentLoaded', () => {
        frq.classList.remove('pp-frq-locked');
        frq.querySelector('.pp-frq-lock')?.remove();
      }, {once: true});
      if (task.lastElementChild?.textContent.startsWith("Your homework isn't done")) task.lastElementChild.remove();
      if (criteria.length) addReasoningSelfCheck(task, rubric, criteria);
    }
    showFrq();

    function addReasoningSelfCheck(task, rubric, criteria) {
      const form = element('form', '', {class: 'chapter-practice-quiz chapter-frq-check'});
      const response = element('textarea', '', {id: 'chapter1-reasoning-response', rows: '6', required: ''});
      form.append(element('label', 'Draft your recommendation', {for: response.id}), response,
        element('p', 'Copy your response before leaving the page. The browser saves your Panini, and the self-check is for practice.'));
      const fieldset = element('fieldset');
      fieldset.append(element('legend', 'Check each criterion you can point to in your response'));
      for (const criterion of criteria) {
        const label = element('label');
        label.append(element('input', '', {type: 'checkbox', required: ''}), document.createTextNode(criterion.textContent));
        fieldset.append(label);
      }
      const submit = element('button', 'Finish the rubric self-check', {type: 'submit', class: 'dialog-done'});
      const message = element('p', '', {role: 'status'});
      function showEarned() {
        if (!state.paninis.includes(frqReward)) return;
        submit.disabled = true;
        message.textContent = 'You earned a Mini Panini for this self-check.';
      }
      form.addEventListener('submit', event => {
        event.preventDefault();
        if (!response.value.trim()) {
          message.textContent = 'Write your recommendation before finishing the self-check.';
          response.focus();
          return;
        }
        currentState();
        if (!state.paninis.includes(frqReward)) state.paninis.push(frqReward);
        save();
        showEarned();
      });
      rubric.querySelector('ol, ul').replaceWith(fieldset);
      rubric.before(form);
      rubric.append(submit, message);
      form.append(rubric);
      showEarned();
    }

    addEventListener('storage', event => {
      if (event.key !== storageKey) return;
      currentState();
      renderProgress();
      showFrq();
    });
    renderProgress();
    return {record};
  }

  window.ETBChapterMastery = {mount};
})();
