(() => {
  'use strict';

  // Public Practice Quiz blueprint. All stems and keys come from the published
  // Precise Practice bank. Each item keeps its original ID for tracking freshness.
  const foundations = [
    {concept: 1, activity: 'c1-sort', title: 'Classify what happened after each challenge'},
    {concept: 2, activity: 'c3-domains-sort', title: 'Match each goal to its learning domain'},
    {concept: 3, activity: 'c3-sort', title: 'Match each classroom rule to what controls advancement'},
    {concept: 4, activity: 'c4-sort', title: 'Select every example that keeps an ambitious goal within reach', select: 0},
    {concept: 5, activity: 'c5-sort', title: 'Classify how each lesson treats needed subject knowledge'},
    {concept: 6, activity: 'c6-sort', title: 'Select every case where the work itself shows cognitive demand', select: 0},
  ];
  const applications = [
    ['Challenge and support', [[1, '03', '04', '05', '07'], [4, '01', '02', '04', '06']]],
    ['Learning targets and evidence of readiness', [[2, '04', '05', '06', '07'], [3, '01', '02', '03', '05']]],
    ['Knowledge, purpose, and rigor', [[5, '01', '02', '04', '05'], [6, '01', '03', '04', '07']]],
  ];
  const judgment = ['03', '04', '07', '11', '12', '14'];

  function draw(bank, tried, shuffle) {
    const activities = new Map(bank.concepts.flatMap(concept => concept.activities.map(activity => [activity.id, activity])));
    function pick(items) {
      const fresh = items.filter(item => !tried(item.id));
      return shuffle(fresh.length ? fresh : items)[0];
    }

    function choice(concept, tier, numbers) {
      const pool = activities.get(`c${concept}-t${tier}`).items;
      const ids = numbers.map(number => `L01-C${concept}-T${tier}-${number}`);
      const item = pick(pool.filter(candidate => ids.includes(candidate.id)));
      return {...item, concept, tier, kind: 'choice'};
    }

    const tierOne = foundations.map(({concept, activity, title, select}) => {
      const {bins, cards} = activities.get(activity);
      const subset = bins.map((_, index) => pick(cards.filter(card => card.bin === index)));
      if (select !== undefined) {
        subset.push(pick(cards.filter(card => card.bin === select && !subset.includes(card))));
      }
      const parts = shuffle(subset).map(card => ({
        id: card.id, concept, tier: 1, prompt: card.text, options: bins, why: card.why,
        answer: select === undefined ? card.bin : Number(card.bin === select),
        kind: select === undefined ? 'match' : 'check'
      }));
      return {title, tier: 1, parts};
    });
    const tierTwo = applications.map(([title, groups]) => ({
      title, tier: 2, parts: groups.map(([concept, ...numbers]) => choice(concept, 2, numbers))
    }));

    return [...tierOne, ...tierTwo, {title: 'Evaluate the claim or choose a defensible next step', tier: 3, parts: [choice(6, 3, judgment)]}];
  }

  window.ETBChapterOneQuiz = {draw};
})();
