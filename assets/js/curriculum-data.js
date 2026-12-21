/**
 * JANYX EDU HUB — Shared Curriculum, Grade & Resource Type Taxonomy
 * Used by both index.html (Drawer + Study Materials Explorer) and admin/index.html (Upload + Filters).
 */

export const CURRICULA = [
  {
    id: 'IB',
    label: 'IB',
    shortLabel: 'IB',
    drawerLabel: 'IB',
    gradeLabel: 'Program / Grade',
    grades: [
      { id: 'MYP1', label: 'MYP1', types: ['Textbooks', 'Worksheet'] },
      { id: 'MYP2', label: 'MYP2', types: ['Textbooks', 'Worksheet'] },
      { id: 'MYP3', label: 'MYP3', types: ['Textbooks', 'Worksheet'] },
      { id: 'MYP4&5', label: 'MYP4&5', types: ['Textbooks', 'Worksheet', 'Model Paper', 'Past Year Paper'] }
    ]
  },
  {
    id: 'IGCSE',
    label: 'IGCSE',
    shortLabel: 'IGCSE',
    drawerLabel: 'IGCSE',
    gradeLabel: 'Grade',
    grades: [
      { id: 'All Grades', label: 'Textbooks & Notes', types: ['Textbooks & Notes'] },
      { id: 'Grade 5', label: 'Grade 5', types: ['Textbooks & Notes'] },
      { id: 'Grade 6', label: 'Grade 6', types: ['Textbooks & Notes'] },
      { id: 'Grade 7', label: 'Grade 7', types: ['Textbooks & Notes'] },
      { id: 'Grade 8', label: 'Grade 8', types: ['Textbooks & Notes', 'Model Paper'] },
      { id: 'Grade 9', label: 'Grade 9', types: ['Textbooks & Notes', 'Model Paper'] },
      { id: 'Grade 10', label: 'Grade 10', types: ['Textbooks & Notes', 'Past Year Paper', 'Model Paper'] }
    ]
  },
  {
    id: 'ISC',
    label: 'ISC',
    shortLabel: 'ISC',
    drawerLabel: 'ISC',
    gradeLabel: 'Grade',
    grades: [
      { id: 'All Grades', label: 'Textbooks & Notes (General)', types: ['Textbooks & Notes', 'Past Year Paper', 'Model Paper'] },
      { id: 'Grade 11', label: 'Grade 11', types: ['Textbooks & Notes', 'Past Year Paper', 'Model Paper'] },
      { id: 'Grade 12', label: 'Grade 12', types: ['Textbooks & Notes', 'Past Year Paper', 'Model Paper'] }
    ]
  },
  {
    id: 'ICSE',
    label: 'ICSE',
    shortLabel: 'ICSE',
    drawerLabel: 'ICSE',
    gradeLabel: 'Grade',
    grades: [
      { id: 'All Grades', label: 'Textbooks & Notes', types: ['Textbooks & Notes'] },
      { id: 'Grade 5', label: 'Grade 5', types: ['Textbooks & Notes'] },
      { id: 'Grade 6', label: 'Grade 6', types: ['Textbooks & Notes'] },
      { id: 'Grade 7', label: 'Grade 7', types: ['Textbooks & Notes'] },
      { id: 'Grade 8', label: 'Grade 8', types: ['Textbooks & Notes', 'Model Paper'] },
      { id: 'Grade 9', label: 'Grade 9', types: ['Textbooks & Notes', 'Model Paper'] },
      { id: 'Grade 10', label: 'Grade 10', types: ['Textbooks & Notes', 'Past Year Paper', 'Model Paper'] },
      { id: 'Grade 11', label: 'Grade 11', types: ['Textbooks & Notes'] },
      { id: 'Grade 12', label: 'Grade 12', types: ['Textbooks & Notes', 'Past Year Paper', 'Model Paper'] }
    ]
  },
  {
    id: 'CBSE',
    label: 'CBSE',
    shortLabel: 'CBSE',
    drawerLabel: 'CBSE',
    gradeLabel: 'Grade',
    grades: [
      { id: 'All Grades', label: 'Textbooks & Notes', types: ['Textbooks & Notes'] },
      { id: 'Grade 5', label: 'Grade 5', types: ['Textbooks & Notes'] },
      { id: 'Grade 6', label: 'Grade 6', types: ['Textbooks & Notes'] },
      { id: 'Grade 7', label: 'Grade 7', types: ['Textbooks & Notes'] },
      { id: 'Grade 8', label: 'Grade 8', types: ['Textbooks & Notes', 'Model Paper'] },
      { id: 'Grade 9', label: 'Grade 9', types: ['Textbooks & Notes', 'Model Paper'] },
      { id: 'Grade 10', label: 'Grade 10', types: ['Textbooks & Notes', 'Past Year Paper', 'Model Paper'] },
      { id: 'Grade 11', label: 'Grade 11', types: ['Textbooks & Notes'] },
      { id: 'Grade 12', label: 'Grade 12', types: ['Textbooks & Notes', 'Past Year Paper', 'Model Paper'] }
    ]
  },
  {
    id: 'STATE BOARD',
    label: 'State Board',
    shortLabel: 'State Board',
    drawerLabel: 'State Board',
    gradeLabel: 'Grade',
    grades: [
      { id: 'All Grades', label: 'Textbooks & Notes', types: ['Textbooks & Notes'] },
      { id: 'Grade 5', label: 'Grade 5', types: ['Textbooks & Notes'] },
      { id: 'Grade 6', label: 'Grade 6', types: ['Textbooks & Notes'] },
      { id: 'Grade 7', label: 'Grade 7', types: ['Textbooks & Notes'] },
      { id: 'Grade 8', label: 'Grade 8', types: ['Textbooks & Notes', 'Model Paper'] },
      { id: 'Grade 9', label: 'Grade 9', types: ['Textbooks & Notes', 'Model Paper'] },
      { id: 'Grade 10', label: 'Grade 10 (SSC)', types: ['Textbooks & Notes', 'Past Year Paper', 'Model Paper'] },
      { id: 'Grade 11', label: 'Grade 11', types: ['Textbooks & Notes'] },
      { id: 'Grade 12', label: 'Grade 12 (HSC)', types: ['Textbooks & Notes', 'Past Year Paper', 'Model Paper'] }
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
      { id: 'All Levels', label: 'All AMC Levels', types: ['Textbooks', 'Past Year Paper'] }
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
      { id: 'All Levels', label: 'All SAT Sections', types: ['Past Year Paper', 'Booklet'] }
    ]
  },
  {
    id: 'ENTRANCE EXAM',
    label: 'Entrance Exam',
    shortLabel: 'Entrance Exam',
    drawerLabel: 'Entrance Exam',
    gradeLabel: 'Exam',
    grades: [
      { id: 'MH CET', label: 'MH CET', types: ['Notes & Tricks', 'Model Paper', 'Past Year Paper'] },
      { id: 'JEE', label: 'JEE', types: ['Notes & Tricks', 'Model Paper', 'Past Year Paper'] },
      { id: 'NEET', label: 'NEET', types: ['Notes & Tricks', 'Model Paper', 'Past Year Paper'] }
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
    const numMatch = gLower.match(/\b(5|6|7|8|9|10|11|12)\b/);
    if (numMatch && !gLower.includes('&')) {
      gradeId = `Grade ${numMatch[1]}`;
    } else if (gLower.includes('ssc') && !gLower.includes('hsc')) {
      gradeId = 'Grade 10';
    } else if (gLower.includes('hsc') && !gLower.includes('ssc')) {
      gradeId = 'Grade 12';
    } else if (!rawGrade || gLower.includes('textbook') || gLower.includes('all')) {
      gradeId = 'All Grades';
    }
  }

  // 3. Canonical Resource Type
  let resourceTypeId = rawType;
  if (!resourceTypeId) {
    const titleLower = String(doc.title || '').toLowerCase();
    if (titleLower.includes('past') || titleLower.includes('pyq') || titleLower.includes('solved paper')) {
      resourceTypeId = 'Past Year Paper';
    } else if (titleLower.includes('model') || titleLower.includes('practice test')) {
      resourceTypeId = 'Model Paper';
    } else if (titleLower.includes('worksheet')) {
      resourceTypeId = 'Worksheet';
    } else if (titleLower.includes('booklet')) {
      resourceTypeId = 'Booklet';
    } else if (titleLower.includes('trick') || (curriculumId === 'ENTRANCE EXAM' && titleLower.includes('formula'))) {
      resourceTypeId = 'Notes & Tricks';
    } else if (curriculumId === 'IB' || curriculumId === 'AMC') {
      resourceTypeId = 'Textbooks';
    } else {
      resourceTypeId = 'Textbooks & Notes';
    }
  }

  return {
    curriculumId,
    gradeId,
    resourceTypeId
  };
}

export function matchesMaterialFilter(doc, { curriculum = 'all', grade = 'all', resourceType = 'all' } = {}) {
  const norm = normalizeMaterial(doc);

  if (curriculum && curriculum !== 'all' && norm.curriculumId !== curriculum) {
    return false;
  }

  if (grade && grade !== 'all') {
    const gNorm = norm.gradeId.toLowerCase();
    const targetNorm = grade.toLowerCase();
    const rawGradeLower = String(doc.grade || '').toLowerCase();

    if (targetNorm === 'all grades') {
      if (gNorm !== 'all grades' && norm.resourceTypeId.toLowerCase() !== 'textbooks & notes') {
        return false;
      }
    } else {
      const gradeNum = targetNorm.match(/\b(5|6|7|8|9|10|11|12)\b/)?.[1];
      const matchesExact = gNorm === targetNorm || rawGradeLower === targetNorm;
      const matchesComboGrade = gradeNum ? new RegExp(`\\b${gradeNum}\\b`).test(rawGradeLower) : false;
      if (!matchesExact && !matchesComboGrade) {
        return false;
      }
    }
  }

  if (resourceType && resourceType !== 'all') {
    const rTarget = resourceType.toLowerCase();
    const rNorm = norm.resourceTypeId.toLowerCase();
    if (rNorm !== rTarget) {
      return false;
    }
  }

  return true;
}
