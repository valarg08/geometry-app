import { Chapter } from '../models/curriculum.model';

export const CHAPTER_8: Chapter = {
  id: 'ch8',
  number: 8,
  title: 'Similarity',
  sections: [
    {
      id: 'ch8-s1',
      sectionNumber: '8.1',
      sectionTitle: 'Similar Polygons',
      lesson: {
        objectives: [
          'Identify similar polygons and write similarity statements',
          'Find the ratio of perimeters of similar polygons',
          'Use scale factors to find missing measures',
        ],
        keyTerms: [
          { term: 'Similar Polygons', definition: 'Polygons with congruent corresponding angles and proportional corresponding side lengths.' },
          { term: 'Scale Factor', definition: 'The ratio of corresponding side lengths in similar figures; denoted k.' },
          { term: 'Ratio of Perimeters', definition: 'For similar polygons with scale factor k, the ratio of perimeters equals k.' },
          { term: 'Similarity Statement', definition: 'A statement like △ABC ~ △DEF that lists vertices in corresponding order.' },
        ],
        theorems: [
          { name: 'Perimeters of Similar Polygons', statement: 'If two polygons are similar with scale factor k, then their perimeters are in ratio k.' },
          { name: 'Areas of Similar Polygons', statement: 'If two polygons are similar with scale factor k, then their areas are in ratio k².' },
        ],
        workedExamples: [
          {
            problem: '△ABC ~ △DEF with scale factor 3:2. AB = 9. Find DE.',
            steps: [
              'Scale factor AB/DE = 3/2.',
              '9/DE = 3/2.',
              'DE = 9 × 2/3 = 6.',
            ],
            solution: 'DE = 6.',
          },
          {
            problem: '△PQR ~ △XYZ with scale factor 5:3. Perimeter of △PQR = 40. Find perimeter of △XYZ.',
            steps: [
              'Ratio of perimeters = scale factor = 5:3.',
              '40 / P(XYZ) = 5/3.',
              'P(XYZ) = 40 × 3/5 = 24.',
            ],
            solution: 'Perimeter of △XYZ = 24.',
          },
        ],
      },
      quiz: [
        { id: 'ch8-s1-q1', type: 'multiple-choice', question: 'For two polygons to be similar, corresponding angles must be ___ and corresponding sides must be ___.', options: ['Congruent; congruent', 'Proportional; congruent', 'Congruent; proportional', 'Equal; parallel'], correctAnswer: 'Congruent; proportional', explanation: 'Similar polygons have congruent corresponding angles and proportional corresponding sides.' },
        { id: 'ch8-s1-q2', type: 'multiple-choice', question: '△ABC ~ △DEF, AB = 6, DE = 9. What is the scale factor AB:DE?', options: ['2:3', '3:2', '1:3', '3:1'], correctAnswer: '2:3', explanation: 'Scale factor = AB/DE = 6/9 = 2/3, so AB:DE = 2:3.' },
        { id: 'ch8-s1-q3', type: 'multiple-choice', question: 'Similar polygons have scale factor 4:1. The ratio of their areas is:', options: ['4:1', '8:1', '16:1', '2:1'], correctAnswer: '16:1', explanation: 'Ratio of areas = k² = 4² = 16.' },
        { id: 'ch8-s1-q4', type: 'multiple-choice', question: 'Rectangles 3×5 and 6×10 are similar. What is the scale factor (smaller to larger)?', options: ['1:2', '2:1', '3:5', '1:3'], correctAnswer: '1:2', explanation: 'Each side doubles: 3→6 and 5→10. Scale factor = 1:2.' },
        { id: 'ch8-s1-q5', type: 'short-answer', question: '△ABC ~ △DEF with AB=8, DE=12. If perimeter of △ABC = 30, find the perimeter of △DEF.', correctAnswer: '45', keywords: ['45', 'scale factor', '2:3', 'perimeter'], explanation: 'Scale factor = 8/12 = 2/3. Ratio of perimeters = 2:3. P(DEF) = 30 × (3/2) = 45.' },
        { id: 'ch8-s1-q6', type: 'short-answer', question: 'Explain why all squares are similar to each other but not all rectangles are similar.', correctAnswer: 'All squares have equal angles (90° each) and all sides in ratio 1:1 — so any two squares have proportional sides. Rectangles always have 90° angles but their length:width ratio varies, so two rectangles are only similar if their ratios match.', keywords: ['squares', 'rectangles', 'ratio', 'angles', 'proportional'], explanation: 'Squares are the only type of rectangle where the side ratio is fixed (1:1), guaranteeing similarity.' },
      ],
    },
    {
      id: 'ch8-s2',
      sectionNumber: '8.2',
      sectionTitle: 'Proving Triangle Similarity by AA',
      lesson: {
        objectives: [
          'Use the AA Similarity Postulate to prove triangles similar',
          'Apply AA similarity in solving problems',
          'Find missing lengths using similar triangles',
        ],
        keyTerms: [
          { term: 'AA Similarity Postulate', definition: 'If two angles of one triangle are congruent to two angles of another triangle, then the triangles are similar.' },
          { term: 'Indirect Measurement', definition: 'Using similar triangles and proportions to measure distances that are difficult to measure directly.' },
        ],
        theorems: [
          { name: 'AA Similarity Postulate', statement: 'If two angles of one triangle are congruent to two angles of another triangle, then the triangles are similar.' },
        ],
        workedExamples: [
          {
            problem: '△ABC has ∠A = 40° and ∠B = 60°. △DEF has ∠D = 40° and ∠E = 60°. Prove they are similar.',
            steps: [
              '∠A = ∠D = 40° and ∠B = ∠E = 60° (Given).',
              'By AA Similarity Postulate, △ABC ~ △DEF.',
              '(Third angles ∠C = ∠F = 80° by Triangle Sum Theorem.)',
            ],
            solution: '△ABC ~ △DEF by AA Similarity.',
          },
          {
            problem: 'A 6-ft person casts a 4-ft shadow. A nearby tree casts a 22-ft shadow. Find the tree\'s height.',
            steps: [
              'The sun\'s rays create similar triangles (person:shadow = tree:shadow).',
              'Set up proportion: 6/4 = h/22.',
              'Cross multiply: 4h = 132.',
              'h = 33 ft.',
            ],
            solution: 'The tree is 33 feet tall.',
          },
        ],
      },
      quiz: [
        { id: 'ch8-s2-q1', type: 'multiple-choice', question: 'AA Similarity requires ___ congruent angles to prove triangles similar.', options: ['1', '2', '3', '4'], correctAnswer: '2', explanation: 'AA = Angle-Angle. Only two angles are needed; the third is automatically determined by the Triangle Sum Theorem.' },
        { id: 'ch8-s2-q2', type: 'multiple-choice', question: 'If ∠A ≅ ∠D and ∠B ≅ ∠E, then △ABC ~ △DEF by:', options: ['SSS', 'AA', 'SAS', 'HL'], correctAnswer: 'AA', explanation: 'Two pairs of congruent angles → AA Similarity Postulate.' },
        { id: 'ch8-s2-q3', type: 'multiple-choice', question: 'A 5-ft person has a 3-ft shadow. A pole has a 18-ft shadow. How tall is the pole?', options: ['10 ft', '25 ft', '30 ft', '54 ft'], correctAnswer: '30 ft', explanation: '5/3 = h/18 → h = 5×18/3 = 30 ft.' },
        { id: 'ch8-s2-q4', type: 'multiple-choice', question: 'Two triangles both have a 90° angle. They also share one other angle. They are similar by:', options: ['SSS', 'SAS', 'AA', 'AAS'], correctAnswer: 'AA', explanation: 'Same 90° angle + same additional angle → two pairs of congruent angles → AA.' },
        { id: 'ch8-s2-q5', type: 'short-answer', question: 'Why does AA work for similarity but AAA is redundant?', correctAnswer: 'AA works because once two angles are known, the third is automatically determined by the Triangle Sum Theorem (180°). So specifying all three angles (AAA) is just repeating what AA already guarantees — it provides no extra information.', keywords: ['Triangle Sum Theorem', '180', 'third angle', 'redundant', 'AA'], explanation: 'Two angles fix all three angles of a triangle, making the third one implicit.' },
        { id: 'ch8-s2-q6', type: 'short-answer', question: 'Describe a real-world situation where you could use similar triangles to measure an inaccessible distance.', correctAnswer: 'Example: measuring the height of a building using its shadow. Set up at a known distance, measure your height and shadow length, then measure the building\'s shadow. The two triangles (you and your shadow, building and its shadow) are similar by AA, so you can find the building\'s height by proportion.', keywords: ['shadow', 'proportion', 'similar triangles', 'height', 'indirect measurement'], explanation: 'AA similarity justifies the proportion because the sun\'s angle is constant, giving matching angles in both triangles.' },
      ],
    },
    {
      id: 'ch8-s3',
      sectionNumber: '8.3',
      sectionTitle: 'Proving Triangle Similarity by SSS and SAS',
      lesson: {
        objectives: [
          'Use SSS Similarity to prove triangles similar',
          'Use SAS Similarity to prove triangles similar',
          'Distinguish between similarity and congruence shortcuts',
        ],
        keyTerms: [
          { term: 'SSS Similarity Theorem', definition: 'If the corresponding sides of two triangles are proportional, then the triangles are similar.' },
          { term: 'SAS Similarity Theorem', definition: 'If two sides of one triangle are proportional to two sides of another triangle and the included angles are congruent, then the triangles are similar.' },
        ],
        theorems: [
          { name: 'SSS Similarity Theorem', statement: 'If the ratios of the corresponding side lengths of two triangles are equal (proportional), then the triangles are similar.' },
          { name: 'SAS Similarity Theorem', statement: 'If an angle of one triangle is congruent to an angle of a second triangle and the sides including these angles are proportional, then the triangles are similar.' },
        ],
        workedExamples: [
          {
            problem: '△ABC: AB=4, BC=6, AC=8. △DEF: DE=6, EF=9, DF=12. Are they similar?',
            steps: [
              'Find ratios of corresponding sides: DE/AB=6/4=1.5; EF/BC=9/6=1.5; DF/AC=12/8=1.5.',
              'All ratios equal → by SSS Similarity, △ABC ~ △DEF.',
            ],
            solution: '△ABC ~ △DEF by SSS Similarity (scale factor 3:2).',
          },
          {
            problem: '△PQR and △XYZ: PQ/XY = 2, QR/YZ = 2, and ∠Q ≅ ∠Y. Are they similar?',
            steps: [
              'Two pairs of sides are proportional (ratio 2) and the included angles ∠Q and ∠Y are congruent.',
              'By SAS Similarity, △PQR ~ △XYZ.',
            ],
            solution: '△PQR ~ △XYZ by SAS Similarity.',
          },
        ],
      },
      quiz: [
        { id: 'ch8-s3-q1', type: 'multiple-choice', question: 'SSS Similarity requires all corresponding sides to be:', options: ['Congruent', 'Proportional', 'Parallel', 'Right angles'], correctAnswer: 'Proportional', explanation: 'SSS Similarity: all three pairs of corresponding sides must be proportional (same ratio).' },
        { id: 'ch8-s3-q2', type: 'multiple-choice', question: 'SAS Similarity requires proportional sides AND:', options: ['A right angle', 'Congruent included angles', 'Parallel sides', 'Congruent non-included angles'], correctAnswer: 'Congruent included angles', explanation: 'SAS Similarity: two proportional sides AND the INCLUDED angle must be congruent.' },
        { id: 'ch8-s3-q3', type: 'multiple-choice', question: 'Triangles with sides 3,4,5 and 6,8,10 are similar by:', options: ['AA', 'SSS Similarity', 'SAS Similarity', 'HL'], correctAnswer: 'SSS Similarity', explanation: '6/3=8/4=10/5=2. All ratios equal → SSS Similarity.' },
        { id: 'ch8-s3-q4', type: 'multiple-choice', question: 'What is the key difference between SSS (congruence) and SSS Similarity?', options: ['SSS congruence has equal sides; SSS similarity has proportional sides', 'They are the same', 'SSS similarity requires angles; SSS congruence does not', 'SSS congruence is only for right triangles'], correctAnswer: 'SSS congruence has equal sides; SSS similarity has proportional sides', explanation: 'For congruence, corresponding sides must be equal. For similarity, they must have a constant ratio (proportional).' },
        { id: 'ch8-s3-q5', type: 'short-answer', question: '△ABC has sides 5, 10, 15. △DEF has sides 3, 6, 9. Are they similar? Identify the shortcut.', correctAnswer: '5/3 = 10/6 = 15/9 = 5/3. All ratios equal → similar by SSS Similarity with scale factor 5:3.', keywords: ['SSS Similarity', '5/3', 'proportional', 'equal ratio'], explanation: 'Consistent ratio across all three side pairs confirms SSS Similarity.' },
        { id: 'ch8-s3-q6', type: 'short-answer', question: 'Compare the three similarity shortcuts (AA, SSS, SAS) — when would you use each?', correctAnswer: 'AA: use when you know two pairs of congruent angles. SSS Similarity: use when you know all three pairs of sides are proportional. SAS Similarity: use when two pairs of sides are proportional and the included angles are congruent.', keywords: ['AA', 'SSS', 'SAS', 'angles', 'proportional'], explanation: 'Choose the shortcut based on which information is given: angles → AA, sides → SSS, mixed → SAS.' },
      ],
    },
    {
      id: 'ch8-s4',
      sectionNumber: '8.4',
      sectionTitle: 'Proportionality Theorems',
      lesson: {
        objectives: [
          'Apply the Triangle Proportionality Theorem',
          'Use the Converse of the Triangle Proportionality Theorem',
          'Apply proportionality theorems to find missing lengths',
        ],
        keyTerms: [
          { term: 'Triangle Proportionality Theorem', definition: 'If a line is parallel to one side of a triangle and intersects the other two sides, it divides those sides proportionally.' },
          { term: 'Three Parallel Lines Theorem', definition: 'If three parallel lines intersect two transversals, they divide the transversals proportionally.' },
        ],
        theorems: [
          { name: 'Triangle Proportionality Theorem', statement: 'If a line parallel to one side of a triangle intersects the other two sides, then it divides the sides proportionally.' },
          { name: 'Converse of Triangle Proportionality Theorem', statement: 'If a line divides two sides of a triangle proportionally, then it is parallel to the third side.' },
          { name: 'Three Parallel Lines Theorem', statement: 'If three parallel lines intersect two transversals, then they divide the transversals proportionally.' },
        ],
        workedExamples: [
          {
            problem: 'In △ABC, DE ∥ BC, where D is on AB and E is on AC. AD = 4, DB = 6, AE = 5. Find EC.',
            steps: [
              'Triangle Proportionality Theorem: AD/DB = AE/EC.',
              '4/6 = 5/EC.',
              'EC = 5 × 6/4 = 7.5.',
            ],
            solution: 'EC = 7.5.',
          },
          {
            problem: 'In △PQR, a line divides PQ so that PX/XQ = 3/5, and PR so that PY/YR = 3/5. Is XY ∥ QR?',
            steps: [
              'The ratios PX/XQ = PY/YR = 3/5 are equal.',
              'By the Converse of the Triangle Proportionality Theorem, XY ∥ QR.',
            ],
            solution: 'Yes, XY ∥ QR by the Converse of the Triangle Proportionality Theorem.',
          },
        ],
      },
      quiz: [
        { id: 'ch8-s4-q1', type: 'multiple-choice', question: 'In △ABC, DE ∥ BC with D on AB and E on AC. If AD=3, DB=5, AE=6, find EC.', options: ['5', '8', '10', '18'], correctAnswer: '10', explanation: 'AD/DB = AE/EC → 3/5 = 6/EC → EC = 10.' },
        { id: 'ch8-s4-q2', type: 'multiple-choice', question: 'The Triangle Proportionality Theorem applies when a line is parallel to:', options: ['The transversal', 'One side of the triangle', 'The hypotenuse', 'An altitude'], correctAnswer: 'One side of the triangle', explanation: 'The line must be parallel to one side and intersect the other two sides to create proportional segments.' },
        { id: 'ch8-s4-q3', type: 'multiple-choice', question: 'If a line divides two sides of a triangle proportionally, what can you conclude?', options: ['The triangles are congruent', 'The line is parallel to the third side', 'The line is an altitude', 'The line is a median'], correctAnswer: 'The line is parallel to the third side', explanation: 'Converse of Triangle Proportionality Theorem: proportional division → parallel to third side.' },
        { id: 'ch8-s4-q4', type: 'multiple-choice', question: 'Three parallel lines cut two transversals. If they divide one transversal into segments of 4 and 6, they divide the other in the same ratio. If one segment is 10, find the other.', options: ['6', '10', '15', '24'], correctAnswer: '15', explanation: '4/6 = 10/x → x = 60/4 = 15.' },
        { id: 'ch8-s4-q5', type: 'short-answer', question: 'State the Triangle Proportionality Theorem and give the equation it produces.', correctAnswer: 'If a line is parallel to one side of a triangle and intersects the other two sides at points D and E, then AD/DB = AE/EC (the two sides are divided proportionally).', keywords: ['parallel', 'proportional', 'AD/DB', 'AE/EC', 'two sides'], explanation: 'The key equation relates the four segments created on the two sides of the triangle.' },
        { id: 'ch8-s4-q6', type: 'short-answer', question: 'In △ABC, D is on AB and E is on AC. AD/DB = 4/5 and AE/EC = 4/5. Is DE ∥ BC? Which theorem applies?', correctAnswer: 'Yes, DE ∥ BC. By the Converse of the Triangle Proportionality Theorem, if a line divides two sides proportionally (same ratio), it is parallel to the third side.', keywords: ['converse', 'proportional', 'parallel', 'equal ratio', 'third side'], explanation: 'Equal ratios on both sides → the dividing line must be parallel to the base.' },
      ],
    },
  ],
  unitTest: [
    { id: 'ch8-ut-q1', type: 'multiple-choice', question: '△ABC ~ △DEF with AB=5, DE=10. If BC=7, find EF.', options: ['3.5', '7', '14', '35'], correctAnswer: '14', explanation: 'Scale factor 5:10 = 1:2. EF = 7 × 2 = 14.' },
    { id: 'ch8-ut-q2', type: 'multiple-choice', question: 'Two triangles share a 90° angle and another equal angle. They are similar by:', options: ['SSS', 'SAS', 'AA', 'HL'], correctAnswer: 'AA', explanation: 'Two congruent angles → AA Similarity.' },
    { id: 'ch8-ut-q3', type: 'multiple-choice', question: 'Triangles with sides 6,9,12 and 8,12,16 — are they similar?', options: ['Yes, AA', 'Yes, SSS Similarity', 'Yes, SAS Similarity', 'No'], correctAnswer: 'Yes, SSS Similarity', explanation: '8/6 = 12/9 = 16/12 = 4/3. All ratios equal → SSS Similarity.' },
    { id: 'ch8-ut-q4', type: 'multiple-choice', question: 'In △ABC, DE ∥ BC, AD=6, DB=4, AE=9. Find EC.', options: ['4', '6', '8', '16'], correctAnswer: '6', explanation: '6/4 = 9/EC → EC = 9×4/6 = 6.' },
    { id: 'ch8-ut-q5', type: 'multiple-choice', question: 'Similar polygons have scale factor 3:1. Ratio of areas?', options: ['3:1', '6:1', '9:1', '1:3'], correctAnswer: '9:1', explanation: 'Ratio of areas = k² = 3² = 9:1.' },
    { id: 'ch8-ut-q6', type: 'short-answer', question: '△ABC ~ △DEF, AB=8, BC=12, DE=6. Find EF and the scale factor.', correctAnswer: 'Scale factor = 8/6 = 4/3. EF = 12 ÷ (4/3) = 9.', keywords: ['9', '4/3', 'scale factor', 'proportional'], explanation: 'AB/DE = 8/6 = 4/3. EF = BC × (DE/AB) = 12 × (6/8) = 9.' },
    { id: 'ch8-ut-q7', type: 'short-answer', question: 'A 4-ft stick casts a 3-ft shadow. At the same time, a building casts a 45-ft shadow. How tall is the building?', correctAnswer: '60 ft', keywords: ['60', 'similar triangles', 'proportion', 'shadow'], explanation: '4/3 = h/45 → h = 4×45/3 = 60 ft.' },
  ],
};
