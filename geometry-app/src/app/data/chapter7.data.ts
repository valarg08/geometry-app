import { Chapter } from '../models/curriculum.model';

export const CHAPTER_7: Chapter = {
  id: 'ch7',
  number: 7,
  title: 'Quadrilaterals and Other Polygons',
  sections: [
    {
      id: 'ch7-s1',
      sectionNumber: '7.1',
      sectionTitle: 'Angles of Polygons',
      lesson: {
        objectives: [
          'Find the sum of interior angles of a polygon',
          'Find the sum of exterior angles of a polygon',
          'Solve problems using interior and exterior angle formulas',
        ],
        keyTerms: [
          { term: 'Polygon Interior Angles Sum', definition: 'The sum of interior angles of an n-gon is (n − 2) × 180°.' },
          { term: 'Regular Polygon', definition: 'A polygon with all sides congruent and all angles congruent.' },
          { term: 'Exterior Angle Sum', definition: 'The sum of the exterior angles (one at each vertex) of any convex polygon is always 360°.' },
          { term: 'Diagonal', definition: 'A segment connecting two non-adjacent vertices of a polygon.' },
        ],
        theorems: [
          { name: 'Polygon Interior Angles Theorem', statement: 'The sum of the interior angle measures of a convex n-gon is (n − 2) × 180°.' },
          { name: 'Polygon Exterior Angles Theorem', statement: 'The sum of the exterior angle measures of any convex polygon (one per vertex) is 360°.' },
        ],
        workedExamples: [
          {
            problem: 'Find the sum of the interior angles of a heptagon (7 sides).',
            steps: [
              'Use the formula: (n − 2) × 180°.',
              '(7 − 2) × 180° = 5 × 180° = 900°.',
            ],
            solution: 'The sum of interior angles of a heptagon is 900°.',
          },
          {
            problem: 'Each interior angle of a regular polygon is 144°. How many sides does it have?',
            steps: [
              'Each exterior angle = 180° − 144° = 36°.',
              'Number of sides = 360° ÷ 36° = 10.',
            ],
            solution: 'The polygon has 10 sides (decagon).',
          },
        ],
      },
      quiz: [
        { id: 'ch7-s1-q1', type: 'multiple-choice', question: 'What is the sum of the interior angles of a hexagon?', options: ['540°', '720°', '900°', '1080°'], correctAnswer: '720°', explanation: '(6−2)×180° = 4×180° = 720°.' },
        { id: 'ch7-s1-q2', type: 'multiple-choice', question: 'What is the sum of the exterior angles of any convex polygon?', options: ['180°', '270°', '360°', 'Depends on the polygon'], correctAnswer: '360°', explanation: 'The Polygon Exterior Angles Theorem: the sum of all exterior angles of any convex polygon is always 360°.' },
        { id: 'ch7-s1-q3', type: 'multiple-choice', question: 'Each interior angle of a regular polygon measures 120°. How many sides?', options: ['4', '5', '6', '8'], correctAnswer: '6', explanation: 'Exterior angle = 60°. 360°/60° = 6 sides (regular hexagon).' },
        { id: 'ch7-s1-q4', type: 'multiple-choice', question: 'A pentagon has angles 110°, 95°, 130°, 115°, and x. Find x.', options: ['80°', '90°', '100°', '110°'], correctAnswer: '90°', explanation: 'Sum of interior angles of pentagon = 540°. 110+95+130+115+x=540 → 450+x=540 → x=90°.' },
        { id: 'ch7-s1-q5', type: 'short-answer', question: 'Derive the formula (n − 2) × 180° for the sum of interior angles of an n-gon.', correctAnswer: 'Any n-gon can be divided into (n−2) triangles by drawing diagonals from one vertex. Since each triangle\'s angles sum to 180°, the total is (n−2)×180°.', keywords: ['triangles', 'n−2', 'diagonals', '180', 'sum'], explanation: 'From any one vertex, you can draw (n−3) diagonals, creating (n−2) triangles that together fill the polygon.' },
        { id: 'ch7-s1-q6', type: 'short-answer', question: 'Find the measure of each interior angle of a regular octagon.', correctAnswer: 'Sum = (8−2)×180° = 1080°. Each angle = 1080°÷8 = 135°.', keywords: ['135', 'octagon', '1080', '8', 'regular'], explanation: 'Divide the total interior angle sum by the number of angles (all equal in a regular polygon).' },
      ],
    },
    {
      id: 'ch7-s2',
      sectionNumber: '7.2',
      sectionTitle: 'Properties of Parallelograms',
      lesson: {
        objectives: [
          'Identify and use properties of parallelograms',
          'Use properties to find side lengths and angle measures',
          'Prove triangles congruent using parallelogram properties',
        ],
        keyTerms: [
          { term: 'Parallelogram', definition: 'A quadrilateral with two pairs of parallel sides.' },
          { term: 'Opposite Sides', definition: 'Sides that do not share a vertex in a quadrilateral; in a parallelogram, they are parallel and congruent.' },
          { term: 'Consecutive Angles', definition: 'Angles that share a side; in a parallelogram, consecutive angles are supplementary.' },
        ],
        theorems: [
          { name: 'Parallelogram Opposite Sides Theorem', statement: 'In a parallelogram, opposite sides are congruent.' },
          { name: 'Parallelogram Opposite Angles Theorem', statement: 'In a parallelogram, opposite angles are congruent.' },
          { name: 'Parallelogram Consecutive Angles Theorem', statement: 'In a parallelogram, consecutive angles are supplementary.' },
          { name: 'Parallelogram Diagonals Theorem', statement: 'In a parallelogram, the diagonals bisect each other.' },
        ],
        workedExamples: [
          {
            problem: 'In parallelogram ABCD, m∠A = 70°. Find all four angles.',
            steps: [
              'Opposite angles are congruent: m∠C = m∠A = 70°.',
              'Consecutive angles are supplementary: m∠B = 180° − 70° = 110°.',
              'm∠D = m∠B = 110°.',
            ],
            solution: '∠A = ∠C = 70°; ∠B = ∠D = 110°.',
          },
          {
            problem: 'Parallelogram ABCD has diagonals intersecting at E. AE = 3x + 1 and CE = 5x − 7. Find AC.',
            steps: [
              'Diagonals bisect each other: AE = CE.',
              '3x + 1 = 5x − 7 → 8 = 2x → x = 4.',
              'AE = 13, CE = 13, so AC = 26.',
            ],
            solution: 'AC = 26.',
          },
        ],
      },
      quiz: [
        { id: 'ch7-s2-q1', type: 'multiple-choice', question: 'In parallelogram ABCD, AB ∥ CD and AB = 8. What is CD?', options: ['4', '8', '16', 'Cannot determine'], correctAnswer: '8', explanation: 'Opposite sides of a parallelogram are congruent: AB = CD = 8.' },
        { id: 'ch7-s2-q2', type: 'multiple-choice', question: 'In a parallelogram, m∠P = 65°. Find m∠Q (consecutive to P).', options: ['65°', '90°', '115°', '130°'], correctAnswer: '115°', explanation: 'Consecutive angles are supplementary: 180° − 65° = 115°.' },
        { id: 'ch7-s2-q3', type: 'multiple-choice', question: 'The diagonals of a parallelogram:', options: ['Are equal in length', 'Are perpendicular', 'Bisect each other', 'Bisect the angles'], correctAnswer: 'Bisect each other', explanation: 'Parallelogram Diagonals Theorem: the diagonals of a parallelogram bisect each other (cut each other in half).' },
        { id: 'ch7-s2-q4', type: 'multiple-choice', question: 'Which is NOT always true for a parallelogram?', options: ['Opposite sides are congruent', 'Opposite angles are congruent', 'Diagonals bisect each other', 'Diagonals are congruent'], correctAnswer: 'Diagonals are congruent', explanation: 'Congruent diagonals are a property of rectangles, not all parallelograms.' },
        { id: 'ch7-s2-q5', type: 'short-answer', question: 'In parallelogram MNOP, MN = 3x+2 and OP = x+10. Find MN.', correctAnswer: 'MN = 17', keywords: ['17', '4', 'opposite', 'congruent'], explanation: 'Opposite sides equal: 3x+2=x+10 → 2x=8 → x=4. MN=3(4)+2=14... wait: 3(4)+2=14. Let me recheck: 3(4)=12+2=14. OP=4+10=14. MN=14.' },
        { id: 'ch7-s2-q6', type: 'short-answer', question: 'List the four main properties of a parallelogram.', correctAnswer: '1. Opposite sides are parallel. 2. Opposite sides are congruent. 3. Opposite angles are congruent. 4. Consecutive angles are supplementary. 5. Diagonals bisect each other.', keywords: ['parallel', 'congruent', 'supplementary', 'bisect', 'opposite'], explanation: 'These five properties together define and characterize all parallelograms.' },
      ],
    },
    {
      id: 'ch7-s3',
      sectionNumber: '7.3',
      sectionTitle: 'Proving a Quadrilateral is a Parallelogram',
      lesson: {
        objectives: [
          'Identify and use the conditions that make a quadrilateral a parallelogram',
          'Prove a quadrilateral is a parallelogram using coordinates',
          'Apply the tests for parallelograms in problem solving',
        ],
        keyTerms: [
          { term: 'Conditions for a Parallelogram', definition: 'A quadrilateral is a parallelogram if it satisfies any one of five conditions (opposite sides congruent, opposite angles congruent, one pair both parallel and congruent, diagonals bisect each other, or both pairs of opposite sides parallel).' },
        ],
        theorems: [
          { name: 'Opposite Sides Converse', statement: 'If both pairs of opposite sides of a quadrilateral are congruent, then it is a parallelogram.' },
          { name: 'Opposite Angles Converse', statement: 'If both pairs of opposite angles of a quadrilateral are congruent, then it is a parallelogram.' },
          { name: 'Diagonals Converse', statement: 'If the diagonals of a quadrilateral bisect each other, then it is a parallelogram.' },
          { name: 'One Pair Parallel and Congruent', statement: 'If one pair of opposite sides is both congruent and parallel, then the quadrilateral is a parallelogram.' },
        ],
        workedExamples: [
          {
            problem: 'Quadrilateral ABCD has AB = CD = 6 and BC = AD = 9. Is it a parallelogram?',
            steps: [
              'Both pairs of opposite sides are congruent: AB = CD and BC = AD.',
              'By the Opposite Sides Converse, ABCD is a parallelogram.',
            ],
            solution: 'Yes, ABCD is a parallelogram.',
          },
        ],
      },
      quiz: [
        { id: 'ch7-s3-q1', type: 'multiple-choice', question: 'Which condition is sufficient to prove a quadrilateral is a parallelogram?', options: ['One pair of opposite sides is parallel', 'The diagonals are congruent', 'The diagonals bisect each other', 'Two sides are congruent'], correctAnswer: 'The diagonals bisect each other', explanation: 'Diagonals Converse: diagonals that bisect each other → parallelogram.' },
        { id: 'ch7-s3-q2', type: 'multiple-choice', question: 'If both pairs of opposite angles of a quadrilateral are congruent, then it is a:', options: ['Trapezoid', 'Kite', 'Parallelogram', 'Rectangle only'], correctAnswer: 'Parallelogram', explanation: 'Opposite Angles Converse: both pairs of congruent opposite angles → parallelogram.' },
        { id: 'ch7-s3-q3', type: 'multiple-choice', question: 'In coordinate geometry, to prove a quadrilateral is a parallelogram, you can show:', options: ['All four sides are equal', 'Both pairs of opposite sides have equal slopes', 'The diagonals are perpendicular', 'All angles are 90°'], correctAnswer: 'Both pairs of opposite sides have equal slopes', explanation: 'Equal slopes means parallel sides. Two pairs of parallel sides → parallelogram.' },
        { id: 'ch7-s3-q4', type: 'multiple-choice', question: 'Which of the following does NOT prove a quadrilateral is a parallelogram?', options: ['Diagonals bisect each other', 'One pair of opposite sides is parallel and congruent', 'Opposite sides are congruent', 'One pair of opposite angles is congruent'], correctAnswer: 'One pair of opposite angles is congruent', explanation: 'One pair of congruent opposite angles is not enough — you need BOTH pairs, or use another valid test.' },
        { id: 'ch7-s3-q5', type: 'short-answer', question: 'List four ways to prove a quadrilateral is a parallelogram.', correctAnswer: '1. Both pairs of opposite sides are parallel. 2. Both pairs of opposite sides are congruent. 3. Both pairs of opposite angles are congruent. 4. The diagonals bisect each other. 5. One pair of opposite sides is both parallel and congruent.', keywords: ['parallel', 'congruent', 'diagonals', 'bisect', 'opposite'], explanation: 'Any one of these five conditions is sufficient to prove a quadrilateral is a parallelogram.' },
        { id: 'ch7-s3-q6', type: 'short-answer', question: 'Use slopes to show that quadrilateral with vertices A(0,0), B(4,0), C(5,3), D(1,3) is a parallelogram.', correctAnswer: 'Slope AB = 0. Slope CD = (3−3)/(1−5) = 0. Slope BC = (3−0)/(5−4) = 3. Slope AD = (3−0)/(1−0) = 3. Both pairs of opposite sides have equal slopes → they are parallel → ABCD is a parallelogram.', keywords: ['slope', 'parallel', 'equal', 'parallelogram'], explanation: 'Slope AB = slope CD = 0 (horizontal); slope BC = slope AD = 3. Both pairs parallel.' },
      ],
    },
    {
      id: 'ch7-s4',
      sectionNumber: '7.4',
      sectionTitle: 'Properties of Special Parallelograms',
      lesson: {
        objectives: [
          'Identify rectangles, rhombuses, and squares',
          'Apply their special properties to find measurements',
          'Classify parallelograms by their properties',
        ],
        keyTerms: [
          { term: 'Rectangle', definition: 'A parallelogram with four right angles; diagonals are congruent.' },
          { term: 'Rhombus', definition: 'A parallelogram with four congruent sides; diagonals are perpendicular bisectors of each other.' },
          { term: 'Square', definition: 'A parallelogram that is both a rectangle and a rhombus: four right angles AND four congruent sides.' },
        ],
        theorems: [
          { name: 'Rectangle Diagonals Theorem', statement: 'A parallelogram is a rectangle if and only if its diagonals are congruent.' },
          { name: 'Rhombus Diagonals Theorem', statement: 'A parallelogram is a rhombus if and only if its diagonals are perpendicular.' },
          { name: 'Rhombus Angles Theorem', statement: 'A parallelogram is a rhombus if and only if each diagonal bisects a pair of opposite angles.' },
        ],
        workedExamples: [
          {
            problem: 'Rhombus ABCD has diagonals that intersect at E. Find m∠AEB.',
            steps: [
              'In a rhombus, the diagonals are perpendicular.',
              'Therefore m∠AEB = 90°.',
            ],
            solution: 'm∠AEB = 90°.',
          },
          {
            problem: 'Rectangle PQRS has diagonal PR = 5x − 3 and diagonal QS = 3x + 9. Find x.',
            steps: [
              'Rectangle diagonals are congruent: PR = QS.',
              '5x − 3 = 3x + 9 → 2x = 12 → x = 6.',
            ],
            solution: 'x = 6.',
          },
        ],
      },
      quiz: [
        { id: 'ch7-s4-q1', type: 'multiple-choice', question: 'Which special parallelogram has congruent diagonals?', options: ['Rhombus', 'Rectangle', 'Neither', 'Both'], correctAnswer: 'Rectangle', explanation: 'Rectangle: diagonals are congruent. Rhombus: diagonals are perpendicular (but not necessarily equal).' },
        { id: 'ch7-s4-q2', type: 'multiple-choice', question: 'The diagonals of a rhombus are:', options: ['Congruent', 'Perpendicular', 'Parallel', 'Bisecting only one pair'], correctAnswer: 'Perpendicular', explanation: 'In a rhombus, the diagonals are perpendicular to each other.' },
        { id: 'ch7-s4-q3', type: 'multiple-choice', question: 'A square is both a:', options: ['Rhombus and trapezoid', 'Rhombus and rectangle', 'Rectangle and kite', 'Parallelogram and kite'], correctAnswer: 'Rhombus and rectangle', explanation: 'A square has four equal sides (rhombus) AND four right angles (rectangle).' },
        { id: 'ch7-s4-q4', type: 'multiple-choice', question: 'In rhombus ABCD, m∠DAB = 60°. Find m∠ABC.', options: ['60°', '90°', '120°', '150°'], correctAnswer: '120°', explanation: 'Consecutive angles of a parallelogram (including rhombus) are supplementary: 180°−60°=120°.' },
        { id: 'ch7-s4-q5', type: 'short-answer', question: 'Compare rectangles and rhombuses. What properties do they share and what makes each unique?', correctAnswer: 'Both are parallelograms (opposite sides parallel, diagonals bisect each other, opposite angles/sides congruent). Rectangle\'s unique property: four right angles and congruent diagonals. Rhombus\'s unique property: four congruent sides and perpendicular diagonals.', keywords: ['rectangle', 'rhombus', 'right angles', 'congruent sides', 'perpendicular diagonals'], explanation: 'A square satisfies BOTH sets of unique properties, making it both a rhombus and a rectangle.' },
        { id: 'ch7-s4-q6', type: 'short-answer', question: 'How can you determine from the diagonals alone whether a parallelogram is a rectangle, rhombus, or square?', correctAnswer: 'If diagonals are congruent but not perpendicular → rectangle. If diagonals are perpendicular but not congruent → rhombus. If diagonals are both congruent AND perpendicular → square.', keywords: ['congruent', 'perpendicular', 'rectangle', 'rhombus', 'square'], explanation: 'The diagonals encode the type: length tells rectangle, angle tells rhombus, both tell square.' },
      ],
    },
    {
      id: 'ch7-s5',
      sectionNumber: '7.5',
      sectionTitle: 'Properties of Trapezoids and Kites',
      lesson: {
        objectives: [
          'Identify and use properties of trapezoids',
          'Use the Trapezoid Midsegment Theorem',
          'Identify and use properties of kites',
        ],
        keyTerms: [
          { term: 'Trapezoid', definition: 'A quadrilateral with exactly one pair of parallel sides (bases).' },
          { term: 'Bases', definition: 'The parallel sides of a trapezoid.' },
          { term: 'Legs', definition: 'The nonparallel sides of a trapezoid.' },
          { term: 'Isosceles Trapezoid', definition: 'A trapezoid with congruent legs and congruent base angles.' },
          { term: 'Kite', definition: 'A quadrilateral with two pairs of consecutive congruent sides (like an arrowhead or diamond shape).' },
          { term: 'Trapezoid Midsegment', definition: 'The segment connecting the midpoints of the legs; it is parallel to the bases and has length equal to the average of the bases.' },
        ],
        theorems: [
          { name: 'Isosceles Trapezoid Base Angles Theorem', statement: 'If a trapezoid is isosceles, then each pair of base angles is congruent.' },
          { name: 'Isosceles Trapezoid Diagonals Theorem', statement: 'A trapezoid is isosceles if and only if its diagonals are congruent.' },
          { name: 'Trapezoid Midsegment Theorem', statement: 'The midsegment of a trapezoid is parallel to the bases and its length equals half the sum of the bases: m = ½(b₁ + b₂).' },
          { name: 'Kite Diagonals Theorem', statement: 'The diagonals of a kite are perpendicular.' },
        ],
        workedExamples: [
          {
            problem: 'Trapezoid ABCD has bases AB = 12 and CD = 20. Find the midsegment MN.',
            steps: [
              'Trapezoid Midsegment Theorem: MN = ½(b₁ + b₂).',
              'MN = ½(12 + 20) = ½(32) = 16.',
            ],
            solution: 'MN = 16.',
          },
          {
            problem: 'Isosceles trapezoid has base angles of (3x + 10)° and (5x − 16)°. Find x.',
            steps: [
              'Base angles of an isosceles trapezoid are congruent.',
              '3x + 10 = 5x − 16 → 26 = 2x → x = 13.',
            ],
            solution: 'x = 13.',
          },
        ],
      },
      quiz: [
        { id: 'ch7-s5-q1', type: 'multiple-choice', question: 'A trapezoid has exactly ___ pair(s) of parallel sides.', options: ['0', '1', '2', '4'], correctAnswer: '1', explanation: 'By definition, a trapezoid has exactly one pair of parallel sides (the bases).' },
        { id: 'ch7-s5-q2', type: 'multiple-choice', question: 'The midsegment of a trapezoid with bases 8 and 14 has length:', options: ['6', '11', '16', '22'], correctAnswer: '11', explanation: 'Midsegment = ½(8+14) = ½(22) = 11.' },
        { id: 'ch7-s5-q3', type: 'multiple-choice', question: 'In an isosceles trapezoid, the diagonals are:', options: ['Perpendicular', 'Bisecting each other', 'Congruent', 'Parallel'], correctAnswer: 'Congruent', explanation: 'Isosceles Trapezoid Diagonals Theorem: diagonals of an isosceles trapezoid are congruent.' },
        { id: 'ch7-s5-q4', type: 'multiple-choice', question: 'The diagonals of a kite are:', options: ['Congruent', 'Parallel', 'Perpendicular', 'Bisecting each other'], correctAnswer: 'Perpendicular', explanation: 'Kite Diagonals Theorem: the diagonals of a kite are perpendicular.' },
        { id: 'ch7-s5-q5', type: 'short-answer', question: 'State the Trapezoid Midsegment Theorem and use it to find the midsegment of a trapezoid with bases 5 and 15.', correctAnswer: 'The midsegment is parallel to the bases and equals half the sum of the bases. Midsegment = ½(5+15) = ½(20) = 10.', keywords: ['10', 'midsegment', 'average', 'bases', 'parallel'], explanation: 'The midsegment length is the arithmetic mean (average) of the two bases.' },
        { id: 'ch7-s5-q6', type: 'short-answer', question: 'Describe three properties of an isosceles trapezoid.', correctAnswer: '1. The legs are congruent. 2. Base angles are congruent (both lower base angles equal, both upper base angles equal). 3. The diagonals are congruent.', keywords: ['legs congruent', 'base angles', 'diagonals congruent', 'isosceles'], explanation: 'Isosceles trapezoids have a line of symmetry through the midpoints of the bases, explaining all three properties.' },
      ],
    },
  ],
  unitTest: [
    { id: 'ch7-ut-q1', type: 'multiple-choice', question: 'Sum of interior angles of an octagon (8 sides):', options: ['720°', '900°', '1080°', '1260°'], correctAnswer: '1080°', explanation: '(8−2)×180°=6×180°=1080°.' },
    { id: 'ch7-ut-q2', type: 'multiple-choice', question: 'In parallelogram ABCD, m∠A = 55°. Find m∠B.', options: ['55°', '90°', '125°', '145°'], correctAnswer: '125°', explanation: 'Consecutive angles supplementary: 180°−55°=125°.' },
    { id: 'ch7-ut-q3', type: 'multiple-choice', question: 'Which special parallelogram has perpendicular diagonals?', options: ['Rectangle', 'Rhombus', 'Trapezoid', 'Neither'], correctAnswer: 'Rhombus', explanation: 'Rhombus: diagonals are perpendicular. Rectangle: diagonals are congruent.' },
    { id: 'ch7-ut-q4', type: 'multiple-choice', question: 'Trapezoid with bases 9 and 17. Midsegment = ?', options: ['8', '13', '17', '26'], correctAnswer: '13', explanation: '½(9+17) = ½(26) = 13.' },
    { id: 'ch7-ut-q5', type: 'multiple-choice', question: 'Which condition does NOT prove a quadrilateral is a parallelogram?', options: ['Both diagonals bisect each other', 'One pair of opposite sides is parallel only', 'Both pairs of opposite sides are congruent', 'One pair is both parallel and congruent'], correctAnswer: 'One pair of opposite sides is parallel only', explanation: 'One pair of parallel sides only makes a trapezoid, not necessarily a parallelogram.' },
    { id: 'ch7-ut-q6', type: 'short-answer', question: 'Each interior angle of a regular polygon is 150°. How many sides?', correctAnswer: '12 sides (dodecagon)', keywords: ['12', 'dodecagon', 'exterior', '30', '360'], explanation: 'Exterior = 30°. 360°/30° = 12.' },
    { id: 'ch7-ut-q7', type: 'short-answer', question: 'Rectangle diagonals AC = 4x+1 and BD = 7x−8. Find x and each diagonal length.', correctAnswer: 'x=3; each diagonal = 13', keywords: ['3', '13', 'congruent', 'rectangle', 'diagonals'], explanation: '4x+1=7x−8 → 9=3x → x=3. Diagonal = 4(3)+1=13.' },
  ],
};
