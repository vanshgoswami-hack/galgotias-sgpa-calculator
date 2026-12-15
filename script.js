(() => {
  const subjects = document.querySelector('#subjects');
  const template = document.querySelector('#subjectTemplate');
  const countLabel = document.querySelector('#subjectCount');

  const number = (input) => input.value === '' ? null : Number(input.value);
  const fmt = (value, digits = 1) => Number(value).toFixed(digits).replace(/\.0$/, '');
  const getGrade = (mark, ete, internalSubtotal) => {
    if (mark === null) return null;
    if (mark < 40 || (ete !== null && ete < 25) || (internalSubtotal !== null && internalSubtotal < 40)) return { grade: 'F', points: 0, cls: 'grade-f', failed: true };
    if (mark >= 90) return { grade: 'O', points: 10, cls: 'grade-o' };
    if (mark >= 80) return { grade: 'A+', points: 9, cls: 'grade-aplus' };
    if (mark >= 70) return { grade: 'A', points: 8, cls: 'grade-a' };
    if (mark >= 60) return { grade: 'B+', points: 7, cls: 'grade-bplus' };
    if (mark >= 50) return { grade: 'B', points: 6, cls: 'grade-b' };
    if (mark >= 45) return { grade: 'C', points: 5, cls: 'grade-c' };
    return { grade: 'P', points: 4, cls: 'grade-p' };
  };

  function rowData(card) {
    const isLab = card.querySelector('.subject-type').value === 'lab';
    const value = (key) => number(card.querySelector(`[data-key="${key}"]`));
    const credits = number(card.querySelector('.credits'));
    let raw = [], exam = null, internalSubtotal = null, marksReady = false, final = null;
    if (isLab) {
      const internal = value('labInternal'), mte = value('labMte'), ete = value('labEte');
      raw = [internal, mte, ete]; exam = ete;
      internalSubtotal = internal !== null && mte !== null ? internal + mte : null;
      marksReady = raw.every(v => v !== null);
      if (marksReady) final = (internal + mte + ete) / 2;
    } else {
      const ia1 = value('ia1'), ia2 = value('ia2'), mte = value('mte'), ete = value('ete');
      raw = [ia1, ia2, mte, ete]; exam = ete;
      internalSubtotal = [ia1, ia2, mte].every(v => v !== null) ? ia1 + ia2 + mte : null;
      marksReady = raw.every(v => v !== null);
      if (marksReady) final = (ia1 + ia2 + mte + ete) / 2;
    }
    const ready = marksReady && credits !== null;
    const grade = marksReady ? getGrade(final, exam, internalSubtotal) : null;
    return { isLab, credits, raw, ready, marksReady, final, grade, exam, internalSubtotal };
  }

  function breakdown(data) {
    const v = data.raw.map(n => n === null ? '—' : fmt(n / 2));
    const labels = data.isLab ? ['Lab Int/2', 'MTE/2', 'ETE/2'] : ['IA-1/2', 'IA-2/2', 'MTE/2', 'ETE/2'];
    return `${labels.map((label, index) => `${label} ${v[index]}`).join(' + ')} = ${data.ready ? fmt(data.final) : '—'} / 100`;
  }

  function refreshRow(card) {
    const data = rowData(card);
    const badge = card.querySelector('.grade-badge');
    badge.className = `grade-badge ${data.grade ? data.grade.cls : 'grade-empty'}`;
    badge.textContent = data.grade ? data.grade.grade : '—';
    card.querySelector('.break-value').textContent = data.raw.some(x => x !== null) ? breakdown(data) : 'Enter marks to see your breakdown';
    const status = card.querySelector('.row-status');
    if (!data.marksReady) { status.textContent = 'Awaiting marks'; status.className = 'row-status'; }
    else if (data.grade.failed) { status.textContent = 'Fail · 0 points'; status.className = 'row-status fail'; }
    else { status.textContent = `${fmt(data.final)} / 100`; status.className = 'row-status pass'; }
    updateCriterion(card.querySelector('.internal-check'), data.internalSubtotal, 40, '/ 100', data.isLab ? 'Lab Internal + MTE' : 'Internal + MTE');
    updateCriterion(card.querySelector('.ete-check'), data.exam, 25, '/ 100');
    const official = card.querySelector('.official-status');
    if (!data.marksReady) {
      official.textContent = 'Add all marks to confirm official result';
      official.className = 'official-status pending';
    } else if (data.grade.failed) {
      official.textContent = 'OFFICIAL RESULT · FAIL';
      official.className = 'official-status fail';
    } else {
      official.textContent = 'OFFICIAL RESULT · PASS';
      official.className = 'official-status pass';
    }
    return data;
  }

  function updateCriterion(element, score, minimum, suffix, label) {
    const state = score === null ? 'pending' : score >= minimum ? 'pass' : 'fail';
    element.className = `criterion ${element.classList.contains('internal-check') ? 'internal-check' : 'ete-check'} ${state}`;
    element.querySelector('i').textContent = state === 'pass' ? '✓' : state === 'fail' ? '×' : '·';
    element.querySelector('span').textContent = `${label || 'ETE'} ≥ ${minimum} · ${score === null ? '—' : fmt(score)}${suffix}`;
  }

  function recalculate() {
    let credits = 0, weightedPoints = 0, weightedMarks = 0, markTotal = 0, complete = 0;
    const cards = [...subjects.querySelectorAll('.subject-card')];
    const rows = cards.map(card => refreshRow(card));
    rows.forEach(data => {
      if (!data.ready || !data.grade || !Number.isFinite(data.credits) || data.credits <= 0) return;
      complete++;
      credits += data.credits;
      weightedPoints += data.credits * data.grade.points;
      weightedMarks += data.credits * data.final;
      markTotal += data.final;
    });
    const sgpa = credits ? weightedPoints / credits : null;
    document.querySelector('#sgpa').innerHTML = `${sgpa === null ? '—' : sgpa.toFixed(2)}<span>/ 10</span>`;
    document.querySelector('#sgpaProgress').style.width = `${sgpa === null ? 0 : sgpa * 10}%`;
    document.querySelector('#totalCredits').textContent = fmt(credits, 0);
    document.querySelector('#totalMarks').innerHTML = `${fmt(markTotal)} <small>/ ${complete * 100}</small>`;
    document.querySelector('#percentage').textContent = credits ? `${fmt(weightedMarks / credits)}%` : '—';
    document.querySelector('#gradePoints').textContent = fmt(weightedPoints, 0);
    document.querySelector('#completedLabel').textContent = `${complete} complete`;
    const overall = document.querySelector('#semesterStatus');
    const anyFail = rows.some(data => data.marksReady && data.grade?.failed);
    const allComplete = rows.length > 0 && rows.every(data => data.ready && data.credits > 0);
    overall.textContent = anyFail ? 'OFFICIAL FAIL' : allComplete ? 'OFFICIAL PASS' : 'IN PROGRESS';
    overall.className = `semester-status ${anyFail ? 'fail' : allComplete ? 'pass' : 'pending'}`;
    countLabel.textContent = String(cards.length).padStart(2, '0');
  }

  function addRow() {
    const card = template.content.firstElementChild.cloneNode(true);
    card.querySelector('.subject-type').addEventListener('change', (event) => {
      const lab = event.target.value === 'lab';
      card.classList.toggle('is-lab', lab);
      card.querySelectorAll('.theory-field input').forEach(input => { input.disabled = lab; input.value = ''; });
      card.querySelectorAll('.lab-field input').forEach(input => { input.disabled = !lab; input.value = ''; });
      recalculate();
    });
    card.querySelectorAll('input').forEach(input => {
      input.addEventListener('input', () => {
        if (input.classList.contains('mark') && input.value !== '') {
          const max = Number(input.max);
          if (Number(input.value) > max) input.value = max;
          if (Number(input.value) < 0) input.value = 0;
        }
        if (input.classList.contains('credits') && input.value !== '') {
          if (Number(input.value) > 10) input.value = 10;
          if (Number(input.value) < 1) input.value = 1;
        }
        recalculate();
      });
    });
    card.querySelector('.remove-subject').addEventListener('click', () => { card.remove(); renumber(); recalculate(); });
    subjects.append(card);
    renumber(); recalculate();
    card.querySelector('.subject-name').focus({ preventScroll: true });
  }

  function renumber() {
    subjects.querySelectorAll('.subject-card').forEach((card, index) => {
      card.querySelector('.subject-index').textContent = String(index + 1).padStart(2, '0');
      card.querySelector('.remove-subject').disabled = subjects.children.length <= 1;
    });
  }

  document.querySelector('#addSubject').addEventListener('click', addRow);
  document.querySelector('#resetAll').addEventListener('click', () => {
    subjects.innerHTML = '';
    for (let i = 0; i < 5; i++) addRow();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.querySelector('#printResult').addEventListener('click', () => window.print());
  document.querySelector('#themeToggle').addEventListener('click', (event) => {
    const dark = document.body.classList.toggle('dark');
    event.currentTarget.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} mode`);
    event.currentTarget.querySelector('.theme-icon').textContent = dark ? '☀' : '☾';
    event.currentTarget.querySelector('.theme-text').textContent = dark ? 'Light mode' : 'Dark mode';
    document.querySelector('meta[name="theme-color"]').content = dark ? '#151722' : '#f4f6fb';
  });

  for (let i = 0; i < 5; i++) addRow();
})();
