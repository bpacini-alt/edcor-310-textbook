(() => {
  'use strict';

  const bankId = 'edcor-310-ch01';
  const storageKey = 'etb:chapter-mastery:learning:1:v1';
  const levels = ['Not Started', 'Attempted', 'Familiar', 'Proficient', 'Mastered'];
  const quizSize = 10;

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
    if (evidence.quiz || evidence.independent.length >= 2) return 3;
    if (evidence.familiar || evidence.independent.length) return 2;
    return evidence.attempted ? 1 : 0;
  }

  function mount({chapter, practiceList, list, progressSummary, wallet, frq}) {
    const bank = window.PP_BANKS?.[bankId];
    const concepts = bank?.concepts.map(concept => ({
      number: concept.number,
      name: concept.name,
      questions: concept.activities
        .filter(activity => activity.tier === 2 && activity.type === 'choice')
        .flatMap(activity => activity.items)
        .filter(item => !item.figure)
    }));
    if (concepts?.length !== 6 || concepts.some(concept => concept.questions.length < 2)) return null;

    let state = read(storageKey) || {concepts: {}, seen: [], paninis: []};
    const currentState = () => { state = read(storageKey) || state; };
    const engineKey = `pp:${bankId}:${bank.storage_version || 1}`;
    const practiceButtons = new Map();
    for (const concept of concepts) {
      const button = list.querySelector(`button[data-practice-concept="${concept.number}"]`);
      if (!button) return null;
      const badge = element('span', '', {class: 'concept-practice-status', id: `concept-practice-status-${concept.number}`});
      button.setAttribute('aria-label', button.textContent);
      button.setAttribute('aria-describedby', badge.id);
      button.append(badge);
      practiceButtons.set(concept.number, {button, badge});
    }

    const guide = element('details', '', {class: 'mastery-note'});
    guide.append(element('summary', 'How progress works'),
      element('p', 'Earn Proficient with two fresh Tier 2 or Tier 3 successes, or by getting your fresh quiz questions for the concept right. Two fresh Tier 3 successes earn Mastered.'),
      element('p', 'This pilot saves progress in this browser from practice done in the chapter.'));
    progressSummary.after(guide);
    progressSummary.setAttribute('role', 'status');
    const oldWalletCopy = wallet.querySelector('.progress-summary');
    oldWalletCopy.textContent = 'Earn one Mini Panini for each distinct Tier 3 question you solve and one for a self-checked final reasoning task.';
    wallet.querySelector('.paninis-counts').remove();

    function renderProgress() {
      const scores = concepts.map(concept => {
        const score = levelFor(stateFor(state, concept.number));
        const {badge} = practiceButtons.get(concept.number);
        badge.textContent = levels[score];
        badge.dataset.level = score;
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
      evidence.attempted = true;
      if (correct) evidence.familiar = true;
      if (correct && fresh && tier >= 2) evidence.independent.push(unit);
      if (correct && tier === 3) {
        if (fresh) evidence.advanced.push(unit);
        if (!state.paninis.includes(unit)) state.paninis.push(unit);
      }
      if (!state.seen.includes(unit)) state.seen.push(unit);
      save();
    }

    const quiz = element('details', '', {class: 'panel-block chapter-practice-quiz'});
    const quizSummary = element('summary', 'Practice Quiz · 10 questions');
    const quizBody = element('div');
    quiz.append(quizSummary, quizBody);
    practiceList.before(quiz);

    function alreadyTried() {
      const prior = read(engineKey)?.attempts || {};
      return id => state.seen.includes(id) || prior[id] > 0;
    }

    function drawQuestions() {
      currentState();
      const seen = alreadyTried();
      const pools = concepts.map(concept => ({
        concept,
        items: shuffle(concept.questions).sort((a, b) => Number(seen(a.id)) - Number(seen(b.id)))
      }));
      const extra = shuffle(pools).sort((a, b) => Number(seen(a.items[1].id)) - Number(seen(b.items[1].id)))
        .slice(0, quizSize - concepts.length);
      const questions = pools.map(({concept, items}) => ({concept, item: items[0]}));
      questions.push(...extra.map(({concept, items}) => ({concept, item: items[1]})));
      return shuffle(questions);
    }

    function showQuizStart() {
      const start = element('button', 'Start the Practice Quiz', {type: 'button', class: 'dialog-done'});
      start.addEventListener('click', startQuiz);
      quizBody.replaceChildren(
        element('p', 'Try this at any time. Answer all ten questions independently and get feedback at the end. Each round covers all six concepts.'),
        start
      );
    }

    function startQuiz() {
      const questions = drawQuestions();
      const form = element('form');
      for (const [index, {item}] of questions.entries()) {
        const fieldset = element('fieldset');
        fieldset.append(element('legend', `${index + 1}. ${item.prompt}`));
        for (const option of shuffle(item.options.map((_, i) => i))) {
          const radio = element('input', '', {type: 'radio', name: `question-${index}`, value: option, required: ''});
          const label = element('label');
          label.append(radio, document.createTextNode(item.options[option]));
          fieldset.append(label);
        }
        form.append(fieldset);
      }
      form.append(element('button', 'Check the Practice Quiz', {type: 'submit', class: 'dialog-done'}));
      form.addEventListener('submit', event => {
        event.preventDefault();
        const answers = new FormData(form);
        if (!questions.every((_, index) => answers.has(`question-${index}`))) return;
        scoreQuiz(questions.map((question, index) => ({...question, option: Number(answers.get(`question-${index}`))})));
      });
      quizBody.replaceChildren(form);
      form.querySelector('input').focus();
    }

    function scoreQuiz(answers) {
      currentState();
      const seen = alreadyTried();
      const results = answers.map(answer => ({
        ...answer,
        correct: answer.option === answer.item.answer,
        fresh: !seen(answer.item.id)
      }));
      for (const concept of concepts) {
        const evidence = stateFor(state, concept.number);
        const group = results.filter(result => result.concept.number === concept.number);
        evidence.attempted = true;
        if (group.some(result => result.correct)) evidence.familiar = true;
        if (group.every(result => result.correct && result.fresh)) evidence.quiz = true;
        for (const {item, correct, fresh} of group) {
          if (correct && fresh) evidence.independent.push(item.id);
          if (!state.seen.includes(item.id)) state.seen.push(item.id);
        }
      }
      save();
      const heading = element('h3', `${results.filter(result => result.correct).length} of ${quizSize} correct`, {tabindex: '-1'});
      const review = element('ul');
      for (const {item, correct, option} of results) {
        if (correct) continue;
        const row = element('li');
        row.append(element('strong', item.prompt), element('p', `Your answer: ${item.options[option]}`),
          element('p', `Best answer: ${item.options[item.answer]}`), element('p', item.why));
        review.append(row);
      }
      const next = element('ul', '', {class: 'practice-list'});
      for (const concept of concepts) {
        if (levelFor(stateFor(state, concept.number)) >= 3) continue;
        const button = element('button', `Practice ${concept.name}`, {type: 'button'});
        button.addEventListener('click', () => practiceButtons.get(concept.number).button.click());
        const row = element('li');
        row.append(button);
        next.append(row);
      }
      const restart = element('button', 'Try another Practice Quiz', {type: 'button', class: 'dialog-done'});
      restart.addEventListener('click', startQuiz);
      quizBody.replaceChildren(heading);
      if (results.some(result => !result.fresh)) quizBody.append(element('p', 'This round included review questions. Fresh answers can add new proficiency evidence.'));
      if (next.childElementCount) quizBody.append(element('p', 'Keep practicing these concepts:'), next);
      if (review.childElementCount) quizBody.append(review);
      quizBody.append(restart);
      heading.focus();
    }

    const quizLink = element('a', 'Try the 10-question Practice Quiz', {href: '#practice'});
    quizLink.addEventListener('click', () => { quiz.open = true; });
    const invitation = element('p');
    invitation.append(quizLink);
    chapter.querySelector('.pp-ready')?.replaceWith(invitation);
    list.querySelector('button[data-practice-concept="ready"]')?.closest('li').remove();
    showQuizStart();

    if (frq) {
      const task = frq.querySelector('.etb-frq') || frq;
      const rubric = task.querySelector('details');
      const criteria = [...(rubric?.querySelectorAll('li') || [])];
      document.addEventListener('DOMContentLoaded', () => {
        frq.classList.remove('pp-frq-locked');
        frq.querySelector('.pp-frq-lock')?.remove();
      }, {once: true});
      if (task.lastElementChild?.textContent.startsWith("Your homework isn't done")) task.lastElementChild.remove();
      if (criteria.length) addReasoningSelfCheck(task, rubric, criteria);
    }

    function addReasoningSelfCheck(task, rubric, criteria) {
      const id = 'chapter1-reasoning-self-check';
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
        if (!state.paninis.includes(id)) return;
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
        if (!state.paninis.includes(id)) state.paninis.push(id);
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
    });
    renderProgress();
    return {record};
  }

  window.ETBChapterMastery = {mount};
})();
