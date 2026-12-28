/**
 * JANYX EDU HUB — Shared Curriculum, Grade, Resource Type & Subject Taxonomy
 * Used by both index.html (Drawer + Study Materials Explorer) and admin/index.html (Upload + Filters).
 */

export const SUBJECT_GROUPS = [
  { label: 'Maths & Science', items: ['Maths 1', 'Maths 2', 'Science 1', 'Science 2', 'Physics', 'Chemistry', 'Biology'] },
  { label: 'Languages', items: ['English', 'Hindi', 'Marathi'] },
  { label: 'Social Studies', items: ['History', 'Civics', 'Geography'] },
  { label: 'Commerce', items: ['Account', 'Secretarial Practice', 'Organisation & Cooperation', 'Economy'] },
  { label: 'Other', items: ['Other'] }
];

export const SUBJECTS = SUBJECT_GROUPS.flatMap(g => g.items);

const BOARD_BASE_TYPES = ['Textbooks', 'Textbook Solution', 'Workbook Solution', 'Notes', 'Paper', 'Paper Solution'];
const BOARD_MODEL_TYPES = ['Textbooks', 'Textbook Solution', 'Workbook Solution', 'Notes', 'Model Paper', 'Paper Solution'];
const BOARD_FULL_TYPES = ['Textbooks', 'Textbook Solution', 'Workbook Solution', 'Notes', 'Past Year Paper', 'Model Paper', 'Paper Solution'];

export const CURRICULA = [
  {
    id: 'IB',
    label: 'IB',
    shortLabel: 'IB',
    drawerLabel: 'IB',
    gradeLabel: 'Program / Grade',
    grades: [
      { id: 'MYP1', label: 'MYP1', types: ['Textbooks', 'Textbook Solution', 'Workbook Solution', 'Notes', 'Worksheet', 'Paper Solution'] },
      { id: 'MYP2', label: 'MYP2', types: ['Textbooks', 'Textbook Solution', 'Workbook Solution', 'Notes', 'Worksheet', 'Paper Solution'] },
      { id: 'MYP3', label: 'MYP3', types: ['Textbooks', 'Textbook Solution', 'Workbook Solution', 'Notes', 'Worksheet', 'Paper Solution'] },
      { id: 'MYP4&5', label: 'MYP4&5', types: ['Textbooks', 'Textbook Solution', 'Workbook Solution', 'Notes', 'Worksheet', 'Model Paper', 'Past Year Paper', 'Paper Solution'] }
    ]
  },
  {
    id: 'IGCSE',
    label: 'IGCSE',
    shortLabel: 'IGCSE',
    drawerLabel: 'IGCSE',
    gradeLabel: 'Grade',
    grades: [
      { id: 'All Grades', label: 'All Grades (General)', types: BOARD_BASE_TYPES },
      { id: 'Grade 5', label: 'Grade 5', types: BOARD_BASE_TYPES },
      { id: 'Grade 6', label: 'Grade 6', types: BOARD_BASE_TYPES },
      { id: 'Grade 7', label: 'Grade 7', types: BOARD_BASE_TYPES },
      { id: 'Grade 8', label: 'Grade 8', types: BOARD_MODEL_TYPES },
      { id: 'Grade 9', label: 'Grade 9', types: BOARD_MODEL_TYPES },
      { id: 'Grade 10', label: 'Grade 10', types: BOARD_FULL_TYPES }
    ]
  },
  {
    id: 'ISC',
    label: 'ISC',
    shortLabel: 'ISC',
    drawerLabel: 'ISC',
    gradeLabel: 'Grade / Stream',
    grades: [
      { id: 'All Grades', label: 'All Grades (General)', types: BOARD_FULL_TYPES },
      { id: 'Grade 11 (Science)', label: 'Grade 11 (Science)', types: BOARD_FULL_TYPES },
      { id: 'Grade 11 (Commerce)', label: 'Grade 11 (Commerce)', types: BOARD_FULL_TYPES },
      { id: 'Grade 12 (Science)', label: 'Grade 12 (Science)', types: BOARD_FULL_TYPES },
      { id: 'Grade 12 (Commerce)', label: 'Grade 12 (Commerce)', types: BOARD_FULL_TYPES }
    ]
  },
  {
    id: 'ICSE',
    label: 'ICSE',
    shortLabel: 'ICSE',
    drawerLabel: 'ICSE',
    gradeLabel: 'Grade / Stream',
    grades: [
      { id: 'All Grades', label: 'All Grades (General)', types: BOARD_BASE_TYPES },
      { id: 'Grade 5', label: 'Grade 5', types: BOARD_BASE_TYPES },
      { id: 'Grade 6', label: 'Grade 6', types: BOARD_BASE_TYPES },
      { id: 'Grade 7', label: 'Grade 7', types: BOARD_BASE_TYPES },
      { id: 'Grade 8', label: 'Grade 8', types: BOARD_MODEL_TYPES },
      { id: 'Grade 9', label: 'Grade 9', types: BOARD_MODEL_TYPES },
      { id: 'Grade 10', label: 'Grade 10', types: BOARD_FULL_TYPES },
      { id: 'Grade 11 (Science)', label: 'Grade 11 (Science)', types: BOARD_MODEL_TYPES },
      { id: 'Grade 11 (Commerce)', label: 'Grade 11 (Commerce)', types: BOARD_MODEL_TYPES },
      { id: 'Grade 12 (Science)', label: 'Grade 12 (Science)', types: BOARD_FULL_TYPES },
      { id: 'Grade 12 (Commerce)', label: 'Grade 12 (Commerce)', types: BOARD_FULL_TYPES }
    ]
  },
  {
    id: 'CBSE',
    label: 'CBSE',
    shortLabel: 'CBSE',
    drawerLabel: 'CBSE',
    gradeLabel: 'Grade / Stream',
    grades: [
      { id: 'All Grades', label: 'All Grades (General)', types: BOARD_BASE_TYPES },
      { id: 'Grade 5', label: 'Grade 5', types: BOARD_BASE_TYPES },
      { id: 'Grade 6', label: 'Grade 6', types: BOARD_BASE_TYPES },
      { id: 'Grade 7', label: 'Grade 7', types: BOARD_BASE_TYPES },
      { id: 'Grade 8', label: 'Grade 8', types: BOARD_MODEL_TYPES },
      { id: 'Grade 9', label: 'Grade 9', types: BOARD_MODEL_TYPES },
      { id: 'Grade 10', label: 'Grade 10', types: BOARD_FULL_TYPES },
      { id: 'Grade 11 (Science)', label: 'Grade 11 (Science)', types: BOARD_MODEL_TYPES },
      { id: 'Grade 11 (Commerce)', label: 'Grade 11 (Commerce)', types: BOARD_MODEL_TYPES },
      { id: 'Grade 12 (Science)', label: 'Grade 12 (Science)', types: BOARD_FULL_TYPES },
      { id: 'Grade 12 (Commerce)', label: 'Grade 12 (Commerce)', types: BOARD_FULL_TYPES }
    ]
  },
  {
    id: 'STATE BOARD',
    label: 'State Board',
    shortLabel: 'State Board',
    drawerLabel: 'State Board',
    gradeLabel: 'Grade / Stream',
    grades: [
      { id: 'All Grades', label: 'All Grades (General)', types: BOARD_BASE_TYPES },
      { id: 'Grade 5', label: 'Grade 5', types: BOARD_BASE_TYPES },
      { id: 'Grade 6', label: 'Grade 6', types: BOARD_BASE_TYPES },
      { id: 'Grade 7', label: 'Grade 7', types: BOARD_BASE_TYPES },
      { id: 'Grade 8', label: 'Grade 8', types: BOARD_MODEL_TYPES },
      { id: 'Grade 9', label: 'Grade 9', types: BOARD_MODEL_TYPES },
      { id: 'Grade 10', label: 'Grade 10', types: BOARD_FULL_TYPES },
      { id: 'Grade 11 (Science)', label: 'Grade 11 (Science)', types: BOARD_MODEL_TYPES },
      { id: 'Grade 11 (Commerce)', label: 'Grade 11 (Commerce)', types: BOARD_MODEL_TYPES },
      { id: 'Grade 12 (Science)', label: 'Grade 12 (Science)', types: BOARD_FULL_TYPES },
      { id: 'Grade 12 (Commerce)', label: 'Grade 12 (Commerce)', types: BOARD_FULL_TYPES }
    ]
  },
  {
    id: 'AMC',
    label: 'AMC',
    shortLabel: 'AMC',
    drawerLabel: 'AMC',
    gradeLabel: 'Level',
    flatTypes: true,
    grades: [
      { id: 'All Levels', label: 'All AMC Levels', types: ['Textbooks', 'Textbook Solution', 'Workbook Solution', 'Notes', 'Past Year Paper', 'Paper Solution'] }
    ]
  },
  {
    id: 'SAT',
    label: 'SAT',
    shortLabel: 'SAT',
    drawerLabel: 'SAT',
    gradeLabel: 'Level',
    flatTypes: true,
    grades: [
      { id: 'All Levels', label: 'All SAT Sections', types: ['Textbooks', 'Textbook Solution', 'Workbook Solution', 'Notes', 'Past Year Paper', 'Booklet', 'Paper Solution'] }
    ]
  },
  {
    id: 'ENTRANCE EXAM',
    label: 'Entrance Exam',
    shortLabel: 'Entrance Exam',
    drawerLabel: 'Entrance Exam',
    gradeLabel: 'Exam',
    grades: [
      { id: 'MH CET', label: 'MH CET', types: ['Notes & Tricks', 'Textbooks', 'Textbook Solution', 'Workbook Solution', 'Model Paper', 'Past Year Paper', 'Paper Solution'] },
      { id: 'JEE', label: 'JEE', types: ['Notes & Tricks', 'Textbooks', 'Textbook Solution', 'Workbook Solution', 'Model Paper', 'Past Year Paper', 'Paper Solution'] },
      { id: 'NEET', label: 'NEET', types: ['Notes & Tricks', 'Textbooks', 'Textbook Solution', 'Workbook Solution', 'Model Paper', 'Past Year Paper', 'Paper Solution'] }
    ]
  }
];

export function getCurriculumById(id) {
  const norm = String(id || '').trim().toUpperCase();
  return CURRICULA.find(c => c.id === norm) || null;
}

export function getGradesForCurriculum(curriculumId) {
  const curr = getCurriculumById(curriculumId);
  return curr ? curr.grades : [];
}

export function getResourceTypesForGrade(curriculumId, gradeId) {
  const curr = getCurriculumById(curriculumId);
  if (!curr) return [];
  if (!gradeId || gradeId === 'all') {
    const all = new Set();
    curr.grades.forEach(g => g.types.forEach(t => all.add(t)));
    return Array.from(all);
  }
  const match = curr.grades.find(g => g.id.toLowerCase() === String(gradeId).trim().toLowerCase());
  if (match) return match.types;
  const all = new Set();
  curr.grades.forEach(g => g.types.forEach(t => all.add(t)));
  return Array.from(all);
}

/**
 * Normalizes both newly saved Firestore materials and legacy starter items
 * into canonical { curriculumId, gradeId, resourceTypeId } for accurate filtering.
 */
export function normalizeMaterial(doc = {}) {
  const rawBoard = String(doc.board || '').trim();
  const bLower = rawBoard.toLowerCase();
  const rawGrade = String(doc.grade || '').trim();
  const gLower = rawGrade.toLowerCase();
  const rawType = String(doc.resourceType || '').trim();

  // 1. Canonical Curriculum ID
  let curriculumId = 'STATE BOARD';
  if (bLower === 'ib' || bLower.includes('international baccalaureate')) {
    curriculumId = 'IB';
  } else if (bLower.includes('igcse') || bLower.includes('cambridge')) {
    curriculumId = 'IGCSE';
  } else if (bLower === 'isc') {
    curriculumId = 'ISC';
  } else if (bLower.includes('icse') && !bLower.includes('cbse')) {
    curriculumId = 'ICSE';
  } else if (bLower.includes('cbse')) {
    curriculumId = 'CBSE';
  } else if (bLower.includes('amc')) {
    curriculumId = 'AMC';
  } else if (bLower === 'sat' || bLower.includes('sat ')) {
    curriculumId = 'SAT';
  } else if (
    bLower.includes('entrance') ||
    bLower.includes('jee') ||
    bLower.includes('neet') ||
    bLower.includes('cet') ||
    bLower.includes('mht')
  ) {
    curriculumId = 'ENTRANCE EXAM';
  } else if (bLower.includes('state') || bLower.includes('ssc') || bLower.includes('hsc')) {
    curriculumId = 'STATE BOARD';
  } else if (getCurriculumById(rawBoard)) {
    curriculumId = getCurriculumById(rawBoard).id;
  }

  // 2. Canonical Grade / Track ID
  let gradeId = rawGrade;
  if (curriculumId === 'ENTRANCE EXAM') {
    if (bLower.includes('mh') || bLower.includes('cet') || gLower.includes('mh') || gLower.includes('cet')) {
      gradeId = 'MH CET';
    } else if (bLower.includes('jee') || gLower.includes('jee')) {
      gradeId = 'JEE';
    } else if (bLower.includes('neet') || gLower.includes('neet')) {
      gradeId = 'NEET';
    }
  } else if (curriculumId === 'IB') {
    const mypSource = `${gLower} ${String(doc.title || '').toLowerCase()}`;
    if (mypSource.includes('myp1') || mypSource.includes('myp 1')) gradeId = 'MYP1';
    else if (mypSource.includes('myp2') || mypSource.includes('myp 2')) gradeId = 'MYP2';
    else if (mypSource.includes('myp3') || mypSource.includes('myp 3')) gradeId = 'MYP3';
    else if (mypSource.includes('myp4') || mypSource.includes('myp5') || mypSource.includes('myp 4') || mypSource.includes('myp 5')) gradeId = 'MYP4&5';
  } else if (curriculumId === 'AMC' || curriculumId === 'SAT') {
    gradeId = 'All Levels';
  } else {
    const hasSci = gLower.includes('science');
    const hasCom = gLower.includes('commerce');
    const numMatch = gLower.match(/\b(5|6|7|8|9|10|11|12)\b/);
    if (numMatch && !gLower.includes('&')) {
      const n = numMatch[1];
      if ((n === '11' || n === '12') && hasSci) gradeId = `Grade ${n} (Science)`;
      else if ((n === '11' || n === '12') && hasCom) gradeId = `Grade ${n} (Commerce)`;
      else gradeId = `Grade ${n}`;
    } else if (gLower.includes('ssc') && !gLower.includes('hsc')) {
      gradeId = 'Grade 10';
    } else if (gLower.includes('hsc') && !gLower.includes('ssc')) {
      gradeId = hasCom ? 'Grade 12 (Commerce)' : hasSci ? 'Grade 12 (Science)' : 'Grade 12';
    } else if (!rawGrade || gLower.includes('textbook') || gLower.includes('all')) {
      gradeId = 'All Grades';
    }
  }

  // 3. Canonical Resource Type
  let resourceTypeId = rawType;
  if (!resourceTypeId) {
    const titleLower = String(doc.title || '').toLowerCase();
    if (titleLower.includes('workbook') && titleLower.includes('solution')) {
      resourceTypeId = 'Workbook Solution';
    } else if (titleLower.includes('textbook') && titleLower.includes('solution')) {
      resourceTypeId = 'Textbook Solution';
    } else if (titleLower.includes('solution') || titleLower.includes('solved')) {
      resourceTypeId = 'Paper Solution';
    } else if (titleLower.includes('past') || titleLower.includes('pyq')) {
      resourceTypeId = 'Past Year Paper';
    } else if (titleLower.includes('model') || titleLower.includes('practice test')) {
      resourceTypeId = 'Model Paper';
    } else if (titleLower.includes('worksheet')) {
      resourceTypeId = 'Worksheet';
    } else if (titleLower.includes('booklet')) {
      resourceTypeId = 'Booklet';
    } else if (titleLower.includes('trick') || (curriculumId === 'ENTRANCE EXAM' && titleLower.includes('formula'))) {
      resourceTypeId = 'Notes & Tricks';
    } else if (titleLower.includes('note')) {
      resourceTypeId = 'Notes';
    } else if (titleLower.includes('paper')) {
      resourceTypeId = 'Paper';
    } else {
      resourceTypeId = 'Textbooks';
    }
  }

  return {
    curriculumId,
    gradeId,
    resourceTypeId
  };
}

export function matchesMaterialFilter(doc, { curriculum = 'all', grade = 'all', resourceType = 'all', subject = 'all' } = {}) {
  const norm = normalizeMaterial(doc);

  if (curriculum && curriculum !== 'all' && norm.curriculumId !== curriculum) {
    return false;
  }

  if (grade && grade !== 'all') {
    const gNorm = norm.gradeId.toLowerCase();
    const targetNorm = grade.toLowerCase();
    const rawGradeLower = String(doc.grade || '').toLowerCase();

    if (targetNorm === 'all grades') {
      if (gNorm !== 'all grades') return false;
    } else {
      const targetStream = targetNorm.includes('science') ? 'science' : targetNorm.includes('commerce') ? 'commerce' : null;
      const docStream = gNorm.includes('science') || rawGradeLower.includes('science')
        ? 'science'
        : gNorm.includes('commerce') || rawGradeLower.includes('commerce')
          ? 'commerce'
          : null;

      // If both specify different streams (Science vs Commerce), do not cross-match
      if (targetStream && docStream && targetStream !== docStream) {
        return false;
      }

      const gradeNum = targetNorm.match(/\b(5|6|7|8|9|10|11|12)\b/)?.[1];
      const matchesExact = gNorm === targetNorm || rawGradeLower === targetNorm;
      const matchesComboGrade = gradeNum ? new RegExp(`\\b${gradeNum}\\b`).test(rawGradeLower) || new RegExp(`\\b${gradeNum}\\b`).test(gNorm) : false;
      if (!matchesExact && !matchesComboGrade) {
        return false;
      }
    }
  }

  if (resourceType && resourceType !== 'all') {
    const rTarget = resourceType.toLowerCase();
    const rNorm = norm.resourceTypeId.toLowerCase();
    if (rNorm !== rTarget) {
      // Backward compatibility for existing docs saved as "Textbooks & Notes"
      const isLegacyCombo = rNorm === 'textbooks & notes' && (rTarget === 'textbooks' || rTarget === 'notes');
      const isSolutionAlias = rTarget === 'paper solution' && rNorm.includes('solution') && !rNorm.includes('textbook') && !rNorm.includes('workbook');
      const isPaperAlias = rTarget === 'paper' && rNorm.includes('paper') && !rNorm.includes('solution');
      if (!isLegacyCombo && !isSolutionAlias && !isPaperAlias) {
        return false;
      }
    }
  }

  if (subject && subject !== 'all') {
    const sTarget = subject.toLowerCase().trim();
    const docSub = String(doc.subject || '').toLowerCase().trim();
    const docTitle = String(doc.title || '').toLowerCase();
    if (sTarget === 'other') {
      const knownLower = SUBJECTS.filter(s => s !== 'Other').map(s => s.toLowerCase());
      const matchesKnown = knownLower.some(k => docSub === k || docSub.includes(k));
      if (docSub && matchesKnown) return false;
    } else {
      const matchesDirect = docSub === sTarget || docSub.includes(sTarget) || docTitle.includes(sTarget);
      const matchesAlias =
        (sTarget.startsWith('maths') && (docSub.includes('math') || docTitle.includes('math'))) ||
        (sTarget.startsWith('science') && (docSub.includes('science') || docTitle.includes('science'))) ||
        (sTarget === 'economy' && (docSub.includes('econ') || docTitle.includes('econ'))) ||
        (sTarget === 'account' && (docSub.includes('account') || docTitle.includes('account')));
      if (!matchesDirect && !matchesAlias) {
        return false;
      }
    }
  }

  return true;
}
