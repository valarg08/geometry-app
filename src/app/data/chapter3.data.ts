import { Chapter } from '../models/curriculum.model';

export const CHAPTER_3: Chapter = {
  id: 'ch3',
  number: 3,
  title: 'Parallel and Perpendicular Lines',
  sections: [
    {
      id: 'ch3-s1',
      sectionNumber: '3.1',
      sectionTitle: 'Pairs of Lines and Angles',
      lesson: {
        objectives: [
          'Identify parallel, perpendicular, and skew lines',
          'Identify angles formed by a transversal',
          'Classify angle pairs as corresponding, alternate interior, alternate exterior, or co-interior',
        ],
        keyTerms: [
          { term: 'Parallel Lines', definition: 'Coplanar lines that do not intersect; denoted with the symbol ∥.' },
          { term: 'Perpendicular Lines', definition: 'Lines that intersect at a right angle (90°); denoted with the symbol ⊥.' },
          { term: 'Skew Lines', definition: 'Lines that do not intersect and are not coplanar.' },
          { term: 'Transversal', definition: 'A line that intersects two or more coplanar lines at different points.' },
          { term: 'Corresponding Angles', definition: 'Angles that lie on the same side of the transversal and in the same position relative to each parallel line.' },
          { term: 'Alternate Interior Angles', definition: 'Nonadjacent angles that lie between the parallel lines on opposite sides of the transversal.' },
          { term: 'Alternate Exterior Angles', definition: 'Angles that lie outside the parallel lines on opposite sides of the transversal.' },
          { term: 'Co-interior Angles', definition: 'Also called consecutive interior or same-side interior angles; they lie between the parallel lines on the same side of the transversal.' },
        ],
        theorems: [
          { name: 'Parallel Postulate', statement: 'Through a point not on a line, there is exactly one line parallel to the given line.' },
          { name: 'Perpendicular Postulate', statement: 'Through a point not on a line, there is exactly one line perpendicular to the given line.' },
        ],
        workedExamples: [
          {
            problem: 'Line t crosses parallel lines m and n. Angle 1 (above m, right of t) and angle 5 (above n, right of t) are in the same position. Classify this angle pair.',
            steps: [
              'Both angles are on the right side of transversal t.',
              'Both are above their respective parallel lines.',
              'Angles in the same position at each intersection are corresponding angles.',
            ],
            solution: '∠1 and ∠5 are corresponding angles.',
          },
          {
            problem: 'Identify which lines are parallel, perpendicular, or skew in a rectangular prism.',
            steps: [
              'Parallel edges: opposite edges of the same face never meet and are coplanar — they are parallel.',
              'Perpendicular edges: edges meeting at a corner form 90° angles — they are perpendicular.',
              'Skew edges: edges on different faces that do not intersect and are not in the same plane — they are skew.',
            ],
            solution: 'In a rectangular prism: opposite edges are parallel; edges at the same corner are perpendicular; non-intersecting, non-parallel edges on different faces are skew.',
          },
        ],
      },
      quiz: [
        { id: 'ch3-s1-q1', type: 'multiple-choice', question: 'Lines that never intersect and are in the same plane are called:', options: ['Skew', 'Perpendicular', 'Parallel', 'Transversal'], correctAnswer: 'Parallel', explanation: 'Parallel lines are coplanar and never intersect. Skew lines are noncoplanar.' },
        { id: 'ch3-s1-q2', type: 'multiple-choice', question: 'Angles on opposite sides of a transversal and between two parallel lines are:', options: ['Corresponding', 'Co-interior', 'Alternate interior', 'Alternate exterior'], correctAnswer: 'Alternate interior', explanation: 'Alternate interior angles are between (interior to) the parallel lines and on opposite (alternate) sides of the transversal.' },
        { id: 'ch3-s1-q3', type: 'multiple-choice', question: 'Which lines intersect at exactly 90°?', options: ['Parallel', 'Skew', 'Perpendicular', 'Coplanar'], correctAnswer: 'Perpendicular', explanation: 'Perpendicular lines intersect at a right angle (90°).' },
        { id: 'ch3-s1-q4', type: 'multiple-choice', question: 'Co-interior angles (same-side interior) are always:', options: ['Congruent', 'Supplementary', 'Complementary', 'Vertical'], correctAnswer: 'Supplementary', explanation: 'When lines are parallel, co-interior angles sum to 180° (they are supplementary).' },
        { id: 'ch3-s1-q5', type: 'short-answer', question: 'What is the difference between parallel lines and skew lines?', correctAnswer: 'Parallel lines are coplanar and never intersect. Skew lines are noncoplanar and also never intersect, but they cannot be parallel because they lie in different planes.', keywords: ['coplanar', 'skew', 'parallel', 'noncoplanar', 'intersect'], explanation: 'Both never intersect, but parallel lines share a plane while skew lines do not.' },
        { id: 'ch3-s1-q6', type: 'short-answer', question: 'A transversal crosses two parallel lines. Name all four types of angle pairs formed and state whether each pair is congruent or supplementary.', correctAnswer: 'Corresponding angles: congruent. Alternate interior angles: congruent. Alternate exterior angles: congruent. Co-interior (same-side interior) angles: supplementary.', keywords: ['corresponding', 'alternate interior', 'alternate exterior', 'co-interior', 'congruent', 'supplementary'], explanation: 'The three "alternate/corresponding" pairs are congruent; the co-interior pair is supplementary (sums to 180°).' },
      ],
    },
    {
      id: 'ch3-s2',
      sectionNumber: '3.2',
      sectionTitle: 'Parallel Lines and Transversals',
      lesson: {
        objectives: [
          'Use properties of parallel lines to find angle measures',
          'Apply the Corresponding Angles Theorem',
          'Apply the Alternate Interior and Alternate Exterior Angles Theorems',
        ],
        keyTerms: [
          { term: 'Corresponding Angles Theorem', definition: 'If two parallel lines are cut by a transversal, then corresponding angles are congruent.' },
          { term: 'Alternate Interior Angles Theorem', definition: 'If two parallel lines are cut by a transversal, then alternate interior angles are congruent.' },
          { term: 'Alternate Exterior Angles Theorem', definition: 'If two parallel lines are cut by a transversal, then alternate exterior angles are congruent.' },
          { term: 'Co-interior Angles Theorem', definition: 'If two parallel lines are cut by a transversal, then co-interior (same-side interior) angles are supplementary.' },
        ],
        theorems: [
          { name: 'Corresponding Angles Theorem', statement: 'If two parallel lines are cut by a transversal, then corresponding angles are congruent.' },
          { name: 'Alternate Interior Angles Theorem', statement: 'If two parallel lines are cut by a transversal, then alternate interior angles are congruent.' },
          { name: 'Alternate Exterior Angles Theorem', statement: 'If two parallel lines are cut by a transversal, then alternate exterior angles are congruent.' },
          { name: 'Co-interior Angles Theorem', statement: 'If two parallel lines are cut by a transversal, then co-interior angles are supplementary (sum to 180°).' },
        ],
        workedExamples: [
          {
            problem: 'Parallel lines m ∥ n cut by transversal t. Angle 1 = 65°. Find all eight angles.',
            steps: [
              '∠1 = 65° (given).',
              '∠2 = 180° − 65° = 115° (linear pair with ∠1).',
              '∠3 = 65° (vertical to ∠1).',
              '∠4 = 115° (vertical to ∠2).',
              '∠5 = 65° (corresponding to ∠1 since m ∥ n).',
              '∠6 = 115° (linear pair with ∠5).',
              '∠7 = 65° (vertical to ∠5).',
              '∠8 = 115° (vertical to ∠6).',
            ],
            solution: 'Angles 1, 3, 5, 7 = 65°; Angles 2, 4, 6, 8 = 115°.',
          },
          {
            problem: 'Parallel lines cut by a transversal. Co-interior angles measure (2x + 40)° and (3x + 20)°. Find x.',
            steps: [
              'Co-interior angles are supplementary: sum to 180°.',
              '(2x + 40) + (3x + 20) = 180.',
              '5x + 60 = 180.',
              '5x = 120, x = 24.',
            ],
            solution: 'x = 24.',
          },
        ],
      },
      quiz: [
        { id: 'ch3-s2-q1', type: 'multiple-choice', question: 'Parallel lines cut by a transversal. If one alternate interior angle is 72°, the other alternate interior angle is:', options: ['18°', '72°', '108°', '180°'], correctAnswer: '72°', explanation: 'Alternate Interior Angles Theorem: alternate interior angles are congruent when lines are parallel.' },
        { id: 'ch3-s2-q2', type: 'multiple-choice', question: 'Parallel lines cut by a transversal. Co-interior angles are (x + 30)° and (2x + 30)°. Find x.', options: ['20', '30', '40', '60'], correctAnswer: '40', explanation: 'Co-interior angles are supplementary: (x+30)+(2x+30)=180 → 3x+60=180 → x=40.' },
        { id: 'ch3-s2-q3', type: 'multiple-choice', question: 'If corresponding angles are congruent, you can conclude the lines are:', options: ['Skew', 'Perpendicular', 'Parallel', 'Intersecting'], correctAnswer: 'Parallel', explanation: 'The converse of the Corresponding Angles Theorem: if corresponding angles are congruent, the lines are parallel.' },
        { id: 'ch3-s2-q4', type: 'multiple-choice', question: 'Two parallel lines are cut by a transversal. Which angle pair is NOT congruent?', options: ['Corresponding angles', 'Alternate interior angles', 'Co-interior angles', 'Alternate exterior angles'], correctAnswer: 'Co-interior angles', explanation: 'Co-interior angles are supplementary (sum to 180°), not congruent — unless both are 90°.' },
        { id: 'ch3-s2-q5', type: 'short-answer', question: 'Parallel lines are cut by a transversal. An alternate exterior angle measures 3x + 15 and its alternate exterior counterpart measures 5x − 25. Find x and both angle measures.', correctAnswer: 'x = 20; both angles = 75°.', keywords: ['20', '75', 'alternate exterior', 'congruent'], explanation: '3x+15=5x−25 → 40=2x → x=20. Each angle = 3(20)+15 = 75°.' },
        { id: 'ch3-s2-q6', type: 'short-answer', question: 'State the Co-interior Angles Theorem. Why do these angles sum to 180° when lines are parallel?', correctAnswer: 'When two parallel lines are cut by a transversal, co-interior (same-side interior) angles are supplementary (sum to 180°). This is because one co-interior angle and a corresponding angle are supplementary (linear pair), and corresponding angles are congruent.', keywords: ['supplementary', '180', 'co-interior', 'parallel', 'linear pair'], explanation: 'A co-interior angle and the alternate interior angle on the other side form a linear pair with the corresponding angle, linking back to 180°.' },
      ],
    },
    {
      id: 'ch3-s3',
      sectionNumber: '3.3',
      sectionTitle: 'Proofs with Parallel Lines',
      lesson: {
        objectives: [
          'Prove theorems about parallel lines cut by a transversal',
          'Use converses to prove lines are parallel',
          'Write paragraph and two-column proofs involving parallel lines',
        ],
        keyTerms: [
          { term: 'Converse of Corresponding Angles', definition: 'If corresponding angles are congruent, then the lines are parallel.' },
          { term: 'Converse of Alternate Interior Angles', definition: 'If alternate interior angles are congruent, then the lines are parallel.' },
          { term: 'Converse of Co-interior Angles', definition: 'If co-interior angles are supplementary, then the lines are parallel.' },
        ],
        theorems: [
          { name: 'Corresponding Angles Converse', statement: 'If two lines are cut by a transversal so that corresponding angles are congruent, then the lines are parallel.' },
          { name: 'Alternate Interior Angles Converse', statement: 'If two lines are cut by a transversal so that alternate interior angles are congruent, then the lines are parallel.' },
          { name: 'Co-interior Angles Converse', statement: 'If two lines are cut by a transversal so that co-interior angles are supplementary, then the lines are parallel.' },
        ],
        workedExamples: [
          {
            problem: 'Given ∠1 ≅ ∠5 (corresponding angles), prove that line m ∥ line n.',
            steps: [
              'Statement 1: ∠1 ≅ ∠5 | Reason: Given.',
              'Statement 2: Lines m and n are cut by transversal t. | Reason: Given (from diagram).',
              'Statement 3: m ∥ n | Reason: Corresponding Angles Converse.',
            ],
            solution: 'Lines m and n are parallel by the Corresponding Angles Converse.',
          },
          {
            problem: 'Alternate interior angles are (4x)° and (3x + 20)°. Prove lines are parallel and find x.',
            steps: [
              'If alternate interior angles are congruent, the lines are parallel.',
              'Set them equal: 4x = 3x + 20.',
              'Solve: x = 20.',
              'Each angle = 4(20) = 80°.',
              'Since alternate interior angles are congruent, the lines are parallel by the Alternate Interior Angles Converse.',
            ],
            solution: 'x = 20; the lines are parallel.',
          },
        ],
      },
      quiz: [
        { id: 'ch3-s3-q1', type: 'multiple-choice', question: 'If alternate interior angles formed by a transversal are congruent, the lines are:', options: ['Perpendicular', 'Skew', 'Parallel', 'Intersecting at 45°'], correctAnswer: 'Parallel', explanation: 'The Alternate Interior Angles Converse states that congruent alternate interior angles imply parallel lines.' },
        { id: 'ch3-s3-q2', type: 'multiple-choice', question: 'Co-interior angles measure 115° and 65°. Are the lines parallel?', options: ['Yes, because they are congruent', 'Yes, because they sum to 180°', 'No, because they are not equal', 'No, because they are supplementary'], correctAnswer: 'Yes, because they sum to 180°', explanation: '115° + 65° = 180°, so they are supplementary. By the Co-interior Angles Converse, the lines are parallel.' },
        { id: 'ch3-s3-q3', type: 'multiple-choice', question: 'What reason would you use to prove lines parallel when corresponding angles are equal?', options: ['Alternate Interior Angles Theorem', 'Corresponding Angles Converse', 'Linear Pair Postulate', 'Vertical Angles Theorem'], correctAnswer: 'Corresponding Angles Converse', explanation: 'The converse states: equal corresponding angles → parallel lines.' },
        { id: 'ch3-s3-q4', type: 'multiple-choice', question: 'Alternate interior angles are (2x + 10)° and (4x − 30)°. Find x to prove lines parallel.', options: ['10', '20', '25', '30'], correctAnswer: '20', explanation: '2x+10=4x−30 → 40=2x → x=20. Each angle = 50°, so they are congruent and the lines are parallel.' },
        { id: 'ch3-s3-q5', type: 'short-answer', question: 'What is the Converse of the Corresponding Angles Theorem? How is it different from the theorem itself?', correctAnswer: 'The theorem states: if lines are parallel, then corresponding angles are congruent. The converse reverses this: if corresponding angles are congruent, then the lines are parallel.', keywords: ['converse', 'reverse', 'parallel', 'corresponding', 'congruent'], explanation: 'The original theorem uses parallel lines as a given to prove angle congruence. The converse uses angle congruence as a given to prove lines are parallel.' },
        { id: 'ch3-s3-q6', type: 'short-answer', question: 'Write a two-column proof: Given ∠3 and ∠5 are supplementary. Prove m ∥ n. (∠3 and ∠5 are co-interior angles cut by transversal t.)', correctAnswer: 'Statement 1: ∠3 and ∠5 are supplementary | Given. Statement 2: m ∥ n | Co-interior Angles Converse.', keywords: ['supplementary', 'co-interior', 'converse', 'parallel', 'given'], explanation: 'Since the co-interior angles are supplementary, the Co-interior Angles Converse directly proves the lines are parallel.' },
      ],
    },
    {
      id: 'ch3-s4',
      sectionNumber: '3.4',
      sectionTitle: 'Parallel and Perpendicular Lines',
      lesson: {
        objectives: [
          'Identify and prove lines are parallel using theorems',
          'Identify and prove lines are perpendicular',
          'Apply the Transitive Property of Parallel Lines',
        ],
        keyTerms: [
          { term: 'Transitive Property of Parallel Lines', definition: 'If line a ∥ line b and line b ∥ line c, then line a ∥ line c.' },
          { term: 'Lines Perpendicular to a Transversal', definition: 'In a plane, if two lines are each perpendicular to the same transversal, then they are parallel to each other.' },
        ],
        theorems: [
          { name: 'Transitive Property of Parallel Lines', statement: 'If a ∥ b and b ∥ c, then a ∥ c.' },
          { name: 'Lines Perpendicular to a Transversal Theorem', statement: 'In a plane, if two lines are perpendicular to the same line, then they are parallel to each other.' },
          { name: 'Perpendicular Transversal Theorem', statement: 'If a transversal is perpendicular to one of two parallel lines, then it is perpendicular to the other.' },
        ],
        workedExamples: [
          {
            problem: 'Line a ∥ line b and line b ∥ line c. What can you conclude about lines a and c?',
            steps: [
              'We are given a ∥ b and b ∥ c.',
              'Apply the Transitive Property of Parallel Lines: if a ∥ b and b ∥ c, then a ∥ c.',
            ],
            solution: 'Line a ∥ line c by the Transitive Property of Parallel Lines.',
          },
          {
            problem: 'Lines m and n are both perpendicular to line t. Are m and n parallel?',
            steps: [
              'Both m and n are perpendicular to the same line t.',
              'Apply the Lines Perpendicular to a Transversal Theorem.',
              'Therefore, m ∥ n.',
            ],
            solution: 'Yes, m ∥ n because both are perpendicular to the same line t.',
          },
        ],
      },
      quiz: [
        { id: 'ch3-s4-q1', type: 'multiple-choice', question: 'If a ∥ b and b ∥ c, then:', options: ['a ⊥ c', 'a ∥ c', 'a and c intersect', 'a and c are skew'], correctAnswer: 'a ∥ c', explanation: 'Transitive Property of Parallel Lines: a ∥ b and b ∥ c implies a ∥ c.' },
        { id: 'ch3-s4-q2', type: 'multiple-choice', question: 'If lines m and n are each perpendicular to line t, then m and n are:', options: ['Perpendicular to each other', 'Skew', 'Parallel', 'Intersecting'], correctAnswer: 'Parallel', explanation: 'Lines Perpendicular to a Transversal Theorem: two lines both perpendicular to the same line are parallel.' },
        { id: 'ch3-s4-q3', type: 'multiple-choice', question: 'Transversal t ⊥ m and m ∥ n. Is t ⊥ n?', options: ['Yes', 'No', 'Only sometimes', 'Cannot determine'], correctAnswer: 'Yes', explanation: 'Perpendicular Transversal Theorem: if a transversal is perpendicular to one of two parallel lines, it is perpendicular to the other.' },
        { id: 'ch3-s4-q4', type: 'multiple-choice', question: 'Which theorem is used when concluding a ∥ c from a ∥ b and b ∥ c?', options: ['Corresponding Angles Theorem', 'Perpendicular Transversal Theorem', 'Transitive Property of Parallel Lines', 'Alternate Interior Angles Theorem'], correctAnswer: 'Transitive Property of Parallel Lines', explanation: 'The Transitive Property chains two parallel relationships to conclude a third.' },
        { id: 'ch3-s4-q5', type: 'short-answer', question: 'State the Transitive Property of Parallel Lines and give a real-world example.', correctAnswer: 'If line a is parallel to line b, and line b is parallel to line c, then line a is parallel to line c. Example: three horizontal shelves — if shelf 1 is parallel to shelf 2 and shelf 2 is parallel to shelf 3, then shelf 1 is parallel to shelf 3.', keywords: ['transitive', 'parallel', 'a ∥ b', 'b ∥ c', 'a ∥ c'], explanation: 'Transitivity lets us chain parallel relationships without needing direct comparison.' },
        { id: 'ch3-s4-q6', type: 'short-answer', question: 'Explain how the Perpendicular Transversal Theorem helps prove lines are perpendicular without measuring the angle.', correctAnswer: 'If we already know two lines are parallel (using one of the parallel line theorems), and we know the transversal is perpendicular to one of them, we can conclude by the Perpendicular Transversal Theorem that it is also perpendicular to the other — no angle measurement needed.', keywords: ['parallel', 'perpendicular', 'transversal', 'theorem', 'conclude'], explanation: 'The theorem transfers perpendicularity across parallel lines logically, so measurement is unnecessary.' },
      ],
    },
    {
      id: 'ch3-s5',
      sectionNumber: '3.5',
      sectionTitle: 'Equations of Parallel and Perpendicular Lines',
      lesson: {
        objectives: [
          'Write equations of lines parallel to a given line',
          'Write equations of lines perpendicular to a given line',
          'Find the distance from a point to a line',
        ],
        keyTerms: [
          { term: 'Slope', definition: 'The ratio of the vertical change (rise) to the horizontal change (run) between two points: m = (y₂−y₁)/(x₂−x₁).' },
          { term: 'Slope-Intercept Form', definition: 'y = mx + b, where m is the slope and b is the y-intercept.' },
          { term: 'Negative Reciprocal', definition: 'The slope of a line perpendicular to a line with slope m is −1/m.' },
          { term: 'Distance from Point to Line', definition: 'The length of the perpendicular segment from the point to the line.' },
        ],
        theorems: [
          { name: 'Slopes of Parallel Lines', statement: 'In a coordinate plane, two nonvertical lines are parallel if and only if they have the same slope.' },
          { name: 'Slopes of Perpendicular Lines', statement: 'In a coordinate plane, two nonvertical lines are perpendicular if and only if their slopes are negative reciprocals of each other (product = −1).' },
        ],
        workedExamples: [
          {
            problem: 'Write the equation of a line parallel to y = 3x − 2 passing through (0, 5).',
            steps: [
              'Parallel lines have the same slope. Slope of given line = 3.',
              'Use slope-intercept form with m = 3 and point (0, 5): y = 3x + b.',
              'Since the y-intercept is 5 (point is on y-axis): b = 5.',
              'Equation: y = 3x + 5.',
            ],
            solution: 'y = 3x + 5.',
          },
          {
            problem: 'Write the equation of a line perpendicular to y = 2x + 1 passing through (4, 3).',
            steps: [
              'Slope of given line = 2. Perpendicular slope = −1/2.',
              'Use point-slope form: y − 3 = −½(x − 4).',
              'Simplify: y − 3 = −½x + 2.',
              'y = −½x + 5.',
            ],
            solution: 'y = −½x + 5.',
          },
        ],
      },
      quiz: [
        { id: 'ch3-s5-q1', type: 'multiple-choice', question: 'What is the slope of a line parallel to y = −4x + 7?', options: ['4', '−4', '1/4', '−1/4'], correctAnswer: '−4', explanation: 'Parallel lines have equal slopes. The slope of y = −4x + 7 is −4.' },
        { id: 'ch3-s5-q2', type: 'multiple-choice', question: 'What is the slope of a line perpendicular to y = 2x − 3?', options: ['2', '−2', '1/2', '−1/2'], correctAnswer: '−1/2', explanation: 'Perpendicular slopes are negative reciprocals. Reciprocal of 2 is 1/2; negate: −1/2.' },
        { id: 'ch3-s5-q3', type: 'multiple-choice', question: 'Which line is parallel to y = 3x + 1?', options: ['y = −3x + 1', 'y = 3x − 5', 'y = (1/3)x + 1', 'y = −(1/3)x + 1'], correctAnswer: 'y = 3x − 5', explanation: 'Same slope (3) means parallel. Only y = 3x − 5 has slope 3.' },
        { id: 'ch3-s5-q4', type: 'multiple-choice', question: 'A line through (0, 0) perpendicular to y = (1/3)x + 4 has equation:', options: ['y = (1/3)x', 'y = 3x', 'y = −3x', 'y = −(1/3)x'], correctAnswer: 'y = −3x', explanation: 'Perpendicular slope to 1/3 is −3. Line through origin: y = −3x.' },
        { id: 'ch3-s5-q5', type: 'short-answer', question: 'Write the equation of a line parallel to y = −2x + 4 that passes through (3, 1).', correctAnswer: 'y = −2x + 7', keywords: ['−2', '7', 'parallel', 'slope'], explanation: 'Same slope −2. Use y − 1 = −2(x − 3) → y = −2x + 6 + 1 = −2x + 7.' },
        { id: 'ch3-s5-q6', type: 'short-answer', question: 'Explain why parallel lines have the same slope and perpendicular lines have slopes that are negative reciprocals.', correctAnswer: 'Parallel lines go in the exact same direction, so they rise and run at the same rate — identical slopes. Perpendicular lines meet at 90°; rotating a line 90° swaps rise and run and reverses sign, giving slope −1/m (the negative reciprocal).', keywords: ['same slope', 'negative reciprocal', 'direction', 'perpendicular', '90'], explanation: 'The negative reciprocal relationship comes from the geometric fact that a 90° rotation exchanges and negates the slope components.' },
      ],
    },
  ],
  unitTest: [
    { id: 'ch3-ut-q1', type: 'multiple-choice', question: 'Lines that are noncoplanar and do not intersect are called:', options: ['Parallel', 'Perpendicular', 'Skew', 'Transversal'], correctAnswer: 'Skew', explanation: 'Skew lines are noncoplanar and never intersect.' },
    { id: 'ch3-ut-q2', type: 'multiple-choice', question: 'Parallel lines cut by a transversal: alternate exterior angle is 110°. The other alternate exterior angle is:', options: ['70°', '80°', '110°', '180°'], correctAnswer: '110°', explanation: 'Alternate exterior angles are congruent when lines are parallel.' },
    { id: 'ch3-ut-q3', type: 'multiple-choice', question: 'Co-interior angles are (3x + 5)° and (2x + 15)°. Find x so lines are parallel.', options: ['20', '25', '32', '40'], correctAnswer: '32', explanation: '(3x+5)+(2x+15)=180 → 5x+20=180 → 5x=160 → x=32.' },
    { id: 'ch3-ut-q4', type: 'multiple-choice', question: 'What is the slope of a line perpendicular to y = (2/3)x − 1?', options: ['2/3', '3/2', '−2/3', '−3/2'], correctAnswer: '−3/2', explanation: 'Negative reciprocal of 2/3 is −3/2.' },
    { id: 'ch3-ut-q5', type: 'multiple-choice', question: 'Which converse theorem proves lines are parallel when alternate interior angles are congruent?', options: ['Corresponding Angles Converse', 'Alternate Interior Angles Converse', 'Co-interior Angles Converse', 'Perpendicular Transversal Theorem'], correctAnswer: 'Alternate Interior Angles Converse', explanation: 'This converse states: congruent alternate interior angles → parallel lines.' },
    { id: 'ch3-ut-q6', type: 'short-answer', question: 'Write the equation of a line perpendicular to y = 4x − 3 passing through (8, 2).', correctAnswer: 'y = −(1/4)x + 4', keywords: ['−1/4', '4', 'perpendicular', 'slope'], explanation: 'Perpendicular slope = −1/4. y − 2 = −(1/4)(x − 8) → y = −(1/4)x + 2 + 2 = −(1/4)x + 4.' },
    { id: 'ch3-ut-q7', type: 'short-answer', question: 'If a ∥ b and t ⊥ a, what can you conclude about t and b? Which theorem applies?', correctAnswer: 't ⊥ b. The Perpendicular Transversal Theorem states that if a transversal is perpendicular to one of two parallel lines, it is perpendicular to the other.', keywords: ['perpendicular', 'transversal', 'parallel', 'theorem'], explanation: 'Since a ∥ b, any transversal that is perpendicular to a must also be perpendicular to b.' },
  ],
};
