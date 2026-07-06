import { Chapter } from '../models/curriculum.model';

export const CHAPTER_5: Chapter = {
  id: 'ch5',
  number: 5,
  title: 'Congruent Triangles',
  sections: [
    {
      id: 'ch5-s1',
      sectionNumber: '5.1',
      sectionTitle: 'Angles of Triangles',
      lesson: {
        objectives: [
          'Apply the Triangle Sum Theorem',
          'Apply the Exterior Angle Theorem',
          'Classify triangles by angles and by sides',
        ],
        keyTerms: [
          { term: 'Triangle Sum Theorem', definition: 'The sum of the interior angle measures of a triangle is 180°.' },
          { term: 'Exterior Angle', definition: 'An angle formed by one side of a triangle and the extension of an adjacent side.' },
          { term: 'Exterior Angle Theorem', definition: 'The measure of an exterior angle equals the sum of the two nonadjacent interior (remote interior) angles.' },
          { term: 'Acute Triangle', definition: 'A triangle with all three angles measuring less than 90°.' },
          { term: 'Right Triangle', definition: 'A triangle with exactly one 90° angle.' },
          { term: 'Obtuse Triangle', definition: 'A triangle with exactly one angle greater than 90°.' },
          { term: 'Equiangular Triangle', definition: 'A triangle with all three angles equal (each 60°).' },
        ],
        theorems: [
          { name: 'Triangle Sum Theorem', statement: 'The sum of the measures of the interior angles of a triangle is 180°.' },
          { name: 'Exterior Angle Theorem', statement: 'The measure of an exterior angle of a triangle equals the sum of the measures of the two nonadjacent interior angles.' },
          { name: 'Third Angle Theorem', statement: 'If two angles of one triangle are congruent to two angles of another triangle, then the third angles are also congruent.' },
        ],
        workedExamples: [
          {
            problem: 'A triangle has angles 47° and 68°. Find the third angle.',
            steps: [
              'Triangle Sum Theorem: all three angles sum to 180°.',
              '47 + 68 + x = 180.',
              '115 + x = 180.',
              'x = 65°.',
            ],
            solution: 'The third angle is 65°.',
          },
          {
            problem: 'An exterior angle of a triangle measures 130°. One remote interior angle is 75°. Find the other remote interior angle.',
            steps: [
              'Exterior Angle Theorem: exterior angle = sum of two remote interior angles.',
              '130 = 75 + x.',
              'x = 55°.',
            ],
            solution: 'The other remote interior angle is 55°.',
          },
        ],
      },
      quiz: [
        { id: 'ch5-s1-q1', type: 'multiple-choice', question: 'What is the sum of the interior angles of any triangle?', options: ['90°', '180°', '270°', '360°'], correctAnswer: '180°', explanation: 'Triangle Sum Theorem: the three interior angles of any triangle always sum to 180°.' },
        { id: 'ch5-s1-q2', type: 'multiple-choice', question: 'A triangle has angles 35° and 85°. What is the third angle?', options: ['50°', '60°', '70°', '80°'], correctAnswer: '60°', explanation: '35 + 85 + x = 180 → x = 60°.' },
        { id: 'ch5-s1-q3', type: 'multiple-choice', question: 'An exterior angle of a triangle is 115°. Its remote interior angles are (3x)° and (2x + 5)°. Find x.', options: ['18', '22', '24', '26'], correctAnswer: '22', explanation: '3x + 2x + 5 = 115 → 5x = 110 → x = 22.' },
        { id: 'ch5-s1-q4', type: 'multiple-choice', question: 'A triangle with all angles equal to 60° is classified as:', options: ['Scalene and acute', 'Equilateral and equiangular', 'Isosceles and right', 'Equilateral and obtuse'], correctAnswer: 'Equilateral and equiangular', explanation: 'Three equal angles of 60° make the triangle equiangular; three equal sides make it equilateral.' },
        { id: 'ch5-s1-q5', type: 'short-answer', question: 'State the Exterior Angle Theorem and explain why it is true using the Triangle Sum Theorem.', correctAnswer: 'The exterior angle of a triangle equals the sum of its two remote interior angles. This is true because the three interior angles sum to 180°, and the exterior angle and its adjacent interior angle also sum to 180° (linear pair). Setting these equal and subtracting the shared angle gives the result.', keywords: ['remote interior', '180', 'linear pair', 'sum', 'exterior'], explanation: 'If ∠1+∠2+∠3=180° and ∠3+ext=180°, then ext=∠1+∠2.' },
        { id: 'ch5-s1-q6', type: 'short-answer', question: 'Can a triangle have two obtuse angles? Explain.', correctAnswer: 'No. Two obtuse angles would each be greater than 90°, so their sum would exceed 180°, leaving no room for a third positive angle. This violates the Triangle Sum Theorem.', keywords: ['no', '90', '180', 'sum', 'two obtuse'], explanation: 'Even two 91° angles sum to 182° > 180°, which makes a valid triangle impossible.' },
      ],
    },
    {
      id: 'ch5-s2',
      sectionNumber: '5.2',
      sectionTitle: 'Congruent Polygons',
      lesson: {
        objectives: [
          'Identify congruent figures and corresponding parts',
          'Use congruence statements to identify corresponding parts',
          'Apply the properties of congruent triangles',
        ],
        keyTerms: [
          { term: 'Congruent Polygons', definition: 'Polygons with all corresponding sides congruent and all corresponding angles congruent.' },
          { term: 'Corresponding Parts', definition: 'Matching sides and angles in congruent or similar polygons.' },
          { term: 'CPCTC', definition: 'Corresponding Parts of Congruent Triangles are Congruent — used as a reason after proving triangles congruent.' },
          { term: 'Congruence Statement', definition: 'A statement like △ABC ≅ △DEF that lists vertices in order of correspondence.' },
        ],
        theorems: [
          { name: 'Properties of Triangle Congruence', statement: 'Triangle congruence is reflexive, symmetric, and transitive.' },
        ],
        workedExamples: [
          {
            problem: '△JKL ≅ △PQR. List all pairs of congruent sides and angles.',
            steps: [
              'Corresponding vertices in order: J↔P, K↔Q, L↔R.',
              'Congruent angles: ∠J ≅ ∠P, ∠K ≅ ∠Q, ∠L ≅ ∠R.',
              'Congruent sides: JK ≅ PQ, KL ≅ QR, JL ≅ PR.',
            ],
            solution: '∠J≅∠P, ∠K≅∠Q, ∠L≅∠R; JK≅PQ, KL≅QR, JL≅PR.',
          },
        ],
      },
      quiz: [
        { id: 'ch5-s2-q1', type: 'multiple-choice', question: '△ABC ≅ △XYZ. Which angle corresponds to ∠B?', options: ['∠X', '∠Y', '∠Z', '∠A'], correctAnswer: '∠Y', explanation: 'In △ABC ≅ △XYZ, the correspondence is A↔X, B↔Y, C↔Z, so ∠B corresponds to ∠Y.' },
        { id: 'ch5-s2-q2', type: 'multiple-choice', question: '△DEF ≅ △GHI. Which side corresponds to DE?', options: ['GH', 'HI', 'GI', 'DG'], correctAnswer: 'GH', explanation: 'D↔G and E↔H, so DE ≅ GH.' },
        { id: 'ch5-s2-q3', type: 'multiple-choice', question: 'CPCTC stands for:', options: ['Congruent Polygons Can\'t Test Congruence', 'Corresponding Parts of Congruent Triangles are Congruent', 'Corresponding Pairs Confirm Triangle Congruence', 'Congruent Parts Create Triangle Congruence'], correctAnswer: 'Corresponding Parts of Congruent Triangles are Congruent', explanation: 'CPCTC is used as a reason after first proving two triangles are congruent.' },
        { id: 'ch5-s2-q4', type: 'multiple-choice', question: 'For two triangles to be congruent, how many pairs of corresponding parts must be congruent?', options: ['2', '3', '5', '6'], correctAnswer: '6', explanation: 'Three pairs of sides and three pairs of angles must all be congruent for full polygon congruence (though certain shortcuts require fewer pairs).' },
        { id: 'ch5-s2-q5', type: 'short-answer', question: 'Write a congruence statement for two congruent triangles and list all six corresponding congruent parts.', correctAnswer: 'Example: △ABC ≅ △DEF. Congruent angles: ∠A≅∠D, ∠B≅∠E, ∠C≅∠F. Congruent sides: AB≅DE, BC≅EF, AC≅DF.', keywords: ['angles', 'sides', 'corresponding', 'congruent'], explanation: 'The order of vertices in the congruence statement determines all six correspondences.' },
        { id: 'ch5-s2-q6', type: 'short-answer', question: 'What does CPCTC mean and when can you use it in a proof?', correctAnswer: 'CPCTC stands for Corresponding Parts of Congruent Triangles are Congruent. You can only use it AFTER you have already proved that the two triangles are congruent using one of the congruence shortcuts (SSS, SAS, ASA, AAS, HL).', keywords: ['CPCTC', 'after', 'congruent', 'corresponding parts', 'proof'], explanation: 'CPCTC is a conclusion, not a given. You must first establish triangle congruence, then use CPCTC to claim congruent corresponding parts.' },
      ],
    },
    {
      id: 'ch5-s3',
      sectionNumber: '5.3',
      sectionTitle: 'Proving Triangle Congruence by SAS',
      lesson: {
        objectives: [
          'Identify the SAS congruence postulate',
          'Use SAS to prove triangles congruent',
          'Apply SAS in two-column proofs',
        ],
        keyTerms: [
          { term: 'SAS (Side-Angle-Side)', definition: 'If two sides and the included angle of one triangle are congruent to two sides and the included angle of another triangle, the triangles are congruent.' },
          { term: 'Included Angle', definition: 'The angle formed by two sides of a triangle.' },
        ],
        theorems: [
          { name: 'SAS Congruence Postulate', statement: 'If two sides and the included angle of one triangle are congruent to two sides and the included angle of another triangle, then the two triangles are congruent.' },
        ],
        workedExamples: [
          {
            problem: 'Given AB ≅ DE, BC ≅ EF, and ∠B ≅ ∠E. Prove △ABC ≅ △DEF.',
            steps: [
              'Statement: AB ≅ DE | Reason: Given.',
              'Statement: BC ≅ EF | Reason: Given.',
              'Statement: ∠B ≅ ∠E | Reason: Given.',
              'Statement: △ABC ≅ △DEF | Reason: SAS Congruence Postulate.',
            ],
            solution: '△ABC ≅ △DEF by SAS.',
          },
        ],
      },
      quiz: [
        { id: 'ch5-s3-q1', type: 'multiple-choice', question: 'SAS stands for:', options: ['Side-Side-Angle', 'Side-Angle-Side', 'Segment-Angle-Segment', 'Same-Angle-Side'], correctAnswer: 'Side-Angle-Side', explanation: 'SAS = two sides and the INCLUDED angle (the angle between those two sides).' },
        { id: 'ch5-s3-q2', type: 'multiple-choice', question: 'Which angle is the "included angle" between sides AB and BC?', options: ['∠A', '∠B', '∠C', '∠D'], correctAnswer: '∠B', explanation: 'The included angle is at the vertex shared by both sides. AB and BC share vertex B.' },
        { id: 'ch5-s3-q3', type: 'multiple-choice', question: 'To use SAS, the congruent angle must be:', options: ['Any angle', 'The largest angle', 'The included angle between the two sides', 'An exterior angle'], correctAnswer: 'The included angle between the two sides', explanation: 'SAS requires the angle to be BETWEEN (included by) the two congruent sides. SSA (non-included angle) is NOT a valid congruence shortcut.' },
        { id: 'ch5-s3-q4', type: 'multiple-choice', question: 'Two triangles share a common side. What property allows you to say that shared side is congruent to itself?', options: ['CPCTC', 'Transitive Property', 'Reflexive Property', 'Symmetric Property'], correctAnswer: 'Reflexive Property', explanation: 'The Reflexive Property states that any segment is congruent to itself. This is often used when triangles share a side.' },
        { id: 'ch5-s3-q5', type: 'short-answer', question: 'Explain why SSA (Side-Side-Angle) is NOT a valid triangle congruence shortcut.', correctAnswer: 'SSA is not valid because two triangles can have two equal sides and an equal non-included angle yet still be different triangles (the "ambiguous case"). The non-included angle can correspond to two different triangle shapes.', keywords: ['ambiguous', 'not valid', 'non-included', 'two triangles', 'different'], explanation: 'The angle must be INCLUDED (between the two given sides) for the congruence to be guaranteed.' },
        { id: 'ch5-s3-q6', type: 'short-answer', question: 'State the SAS Postulate and draw and label a diagram illustrating it.', correctAnswer: 'If two sides and the included angle of one triangle are congruent to two sides and the included angle of another, the triangles are congruent. (Diagram should show two triangles with tick marks on two pairs of sides and an arc on the included angles.)', keywords: ['SAS', 'included angle', 'two sides', 'congruent'], explanation: 'SAS is a postulate (accepted without proof) that gives a shortcut to triangle congruence.' },
      ],
    },
    {
      id: 'ch5-s4',
      sectionNumber: '5.4',
      sectionTitle: 'Equilateral and Isosceles Triangles',
      lesson: {
        objectives: [
          'Apply the Isosceles Triangle Theorem and its converse',
          'Apply properties of equilateral triangles',
          'Use these properties in proofs and problem solving',
        ],
        keyTerms: [
          { term: 'Isosceles Triangle', definition: 'A triangle with at least two congruent sides (legs).' },
          { term: 'Vertex Angle', definition: 'The angle formed by the two congruent legs of an isosceles triangle.' },
          { term: 'Base', definition: 'The non-congruent side of an isosceles triangle, opposite the vertex angle.' },
          { term: 'Base Angles', definition: 'The two angles adjacent to the base of an isosceles triangle.' },
          { term: 'Equilateral Triangle', definition: 'A triangle with all three sides congruent; also equiangular (all angles 60°).' },
        ],
        theorems: [
          { name: 'Isosceles Triangle Theorem', statement: 'If two sides of a triangle are congruent, then the angles opposite those sides are congruent (base angles are equal).' },
          { name: 'Converse of Isosceles Triangle Theorem', statement: 'If two angles of a triangle are congruent, then the sides opposite those angles are congruent.' },
          { name: 'Equilateral Triangle Corollary', statement: 'A triangle is equilateral if and only if it is equiangular. Each angle of an equilateral triangle measures 60°.' },
        ],
        workedExamples: [
          {
            problem: 'In isosceles △ABC, AB ≅ AC. m∠B = (2x + 10)°. m∠C = (4x − 20)°. Find x and m∠A.',
            steps: [
              'By the Isosceles Triangle Theorem, base angles B and C are congruent.',
              '2x + 10 = 4x − 20 → 30 = 2x → x = 15.',
              'm∠B = m∠C = 2(15)+10 = 40°.',
              'm∠A = 180 − 40 − 40 = 100°.',
            ],
            solution: 'x = 15, m∠A = 100°.',
          },
        ],
      },
      quiz: [
        { id: 'ch5-s4-q1', type: 'multiple-choice', question: 'In an isosceles triangle, the base angles are:', options: ['Supplementary', 'Complementary', 'Congruent', 'Always 45°'], correctAnswer: 'Congruent', explanation: 'The Isosceles Triangle Theorem states the angles opposite the equal sides (base angles) are congruent.' },
        { id: 'ch5-s4-q2', type: 'multiple-choice', question: 'An equilateral triangle has all angles equal to:', options: ['45°', '60°', '90°', '120°'], correctAnswer: '60°', explanation: 'Three equal angles summing to 180°: each = 60°.' },
        { id: 'ch5-s4-q3', type: 'multiple-choice', question: 'Isosceles triangle with base angles each 55°. Find the vertex angle.', options: ['55°', '70°', '110°', '125°'], correctAnswer: '70°', explanation: 'Vertex angle = 180 − 55 − 55 = 70°.' },
        { id: 'ch5-s4-q4', type: 'multiple-choice', question: 'If two angles of a triangle are congruent, what can you conclude about the sides opposite them?', options: ['They are perpendicular', 'They are parallel', 'They are congruent', 'They are supplementary'], correctAnswer: 'They are congruent', explanation: 'Converse of the Isosceles Triangle Theorem: equal angles → equal opposite sides.' },
        { id: 'ch5-s4-q5', type: 'short-answer', question: 'State the Isosceles Triangle Theorem and its converse.', correctAnswer: 'Theorem: If two sides of a triangle are congruent, then the angles opposite those sides are congruent. Converse: If two angles of a triangle are congruent, then the sides opposite those angles are congruent.', keywords: ['isosceles', 'congruent sides', 'base angles', 'converse'], explanation: 'The theorem and its converse together let us move freely between equal sides and equal angles in isosceles triangles.' },
        { id: 'ch5-s4-q6', type: 'short-answer', question: 'Explain why every equilateral triangle is also equiangular.', correctAnswer: 'In an equilateral triangle, all three sides are congruent. By the Isosceles Triangle Theorem applied twice (treating each pair of equal sides), all three angles must be congruent. Since the angles sum to 180°, each must be 60°.', keywords: ['equilateral', 'equiangular', '60', 'isosceles', 'congruent angles'], explanation: 'Each pair of equal sides creates equal opposite base angles, eventually forcing all three angles to be equal.' },
      ],
    },
    {
      id: 'ch5-s5',
      sectionNumber: '5.5',
      sectionTitle: 'Proving Triangle Congruence by SSS',
      lesson: {
        objectives: [
          'Use the SSS Congruence Theorem to prove triangles congruent',
          'Apply SSS in two-column proofs',
          'Use the Hypotenuse-Leg Theorem for right triangles',
        ],
        keyTerms: [
          { term: 'SSS (Side-Side-Side)', definition: 'If three sides of one triangle are congruent to three sides of another triangle, the triangles are congruent.' },
          { term: 'Hypotenuse-Leg (HL)', definition: 'If the hypotenuse and one leg of a right triangle are congruent to the hypotenuse and one leg of another right triangle, the triangles are congruent.' },
        ],
        theorems: [
          { name: 'SSS Congruence Theorem', statement: 'If three sides of one triangle are congruent to three sides of another triangle, then the triangles are congruent.' },
          { name: 'Hypotenuse-Leg (HL) Theorem', statement: 'If the hypotenuse and a leg of a right triangle are congruent to the hypotenuse and a leg of another right triangle, then the triangles are congruent.' },
        ],
        workedExamples: [
          {
            problem: 'Given AB ≅ DE, BC ≅ EF, AC ≅ DF. Prove △ABC ≅ △DEF.',
            steps: [
              'All three pairs of sides are congruent.',
              'By SSS Congruence Theorem: △ABC ≅ △DEF.',
            ],
            solution: '△ABC ≅ △DEF by SSS.',
          },
        ],
      },
      quiz: [
        { id: 'ch5-s5-q1', type: 'multiple-choice', question: 'SSS requires that ___ pairs of sides be congruent.', options: ['1', '2', '3', '4'], correctAnswer: '3', explanation: 'SSS = Side-Side-Side: all THREE pairs of corresponding sides must be congruent.' },
        { id: 'ch5-s5-q2', type: 'multiple-choice', question: 'The HL Theorem applies only to:', options: ['Acute triangles', 'Obtuse triangles', 'Right triangles', 'All triangles'], correctAnswer: 'Right triangles', explanation: 'HL (Hypotenuse-Leg) is a special congruence shortcut only for right triangles, where the hypotenuse and one leg are the congruent parts.' },
        { id: 'ch5-s5-q3', type: 'multiple-choice', question: 'In the SSS postulate, all ___ of the triangle must be congruent.', options: ['Angles', 'Sides', 'Altitudes', 'Medians'], correctAnswer: 'Sides', explanation: 'SSS requires all three SIDES to be congruent. Angles are not directly required.' },
        { id: 'ch5-s5-q4', type: 'multiple-choice', question: 'Two right triangles both have hypotenuse 10 and one leg 6. Are they congruent?', options: ['Yes, by SSS', 'Yes, by HL', 'No', 'Cannot determine'], correctAnswer: 'Yes, by HL', explanation: 'Hypotenuse (10) and one leg (6) are congruent in both right triangles → congruent by HL.' },
        { id: 'ch5-s5-q5', type: 'short-answer', question: 'Compare and contrast SSS and HL as congruence shortcuts. When would you use each?', correctAnswer: 'SSS requires all three pairs of sides to be congruent and works for any triangle. HL requires only the hypotenuse and one leg to be congruent but works only for right triangles. Use SSS when you know all three side lengths are equal; use HL when you have a right triangle and know the hypotenuse and one leg are equal.', keywords: ['SSS', 'HL', 'right triangle', 'hypotenuse', 'three sides'], explanation: 'HL is more efficient for right triangles when you know the hypotenuse and leg.' },
        { id: 'ch5-s5-q6', type: 'short-answer', question: 'Prove: If the diagonals of a rhombus bisect each other, the four triangles formed are congruent by SSS.', correctAnswer: 'Let the rhombus be ABCD with diagonals meeting at E. All four sides of a rhombus are equal. The diagonals bisect each other, so AE=CE and BE=DE. Each triangle shares these half-diagonal segments. By SSS, all four triangles are congruent.', keywords: ['rhombus', 'bisect', 'diagonals', 'SSS', 'equal sides'], explanation: 'Each triangle gets one full side of the rhombus as its longest side, plus two half-diagonals — all matched across the four triangles.' },
      ],
    },
    {
      id: 'ch5-s6',
      sectionNumber: '5.6',
      sectionTitle: 'Proving Triangle Congruence by ASA and AAS',
      lesson: {
        objectives: [
          'Use ASA to prove triangles congruent',
          'Use AAS to prove triangles congruent',
          'Distinguish between ASA and AAS',
        ],
        keyTerms: [
          { term: 'ASA (Angle-Side-Angle)', definition: 'If two angles and the included side of one triangle are congruent to two angles and the included side of another, the triangles are congruent.' },
          { term: 'AAS (Angle-Angle-Side)', definition: 'If two angles and a non-included side of one triangle are congruent to the corresponding parts of another, the triangles are congruent.' },
          { term: 'Included Side', definition: 'The side between two angles of a triangle.' },
        ],
        theorems: [
          { name: 'ASA Congruence Theorem', statement: 'If two angles and the included side of one triangle are congruent to two angles and the included side of another triangle, then the triangles are congruent.' },
          { name: 'AAS Congruence Theorem', statement: 'If two angles and a non-included side of one triangle are congruent to two angles and the non-included side of another triangle, then the triangles are congruent.' },
        ],
        workedExamples: [
          {
            problem: 'Given ∠A ≅ ∠D, AB ≅ DE, ∠B ≅ ∠E. Prove △ABC ≅ △DEF.',
            steps: [
              '∠A ≅ ∠D — Given.',
              '∠B ≅ ∠E — Given.',
              'AB ≅ DE — Given. AB is the included side between ∠A and ∠B.',
              '△ABC ≅ △DEF — ASA Congruence Theorem.',
            ],
            solution: '△ABC ≅ △DEF by ASA.',
          },
        ],
      },
      quiz: [
        { id: 'ch5-s6-q1', type: 'multiple-choice', question: 'ASA requires the congruent side to be:', options: ['Non-included', 'Included (between the two angles)', 'The longest side', 'A leg of the triangle'], correctAnswer: 'Included (between the two angles)', explanation: 'ASA = the side is BETWEEN (included by) the two congruent angles.' },
        { id: 'ch5-s6-q2', type: 'multiple-choice', question: 'AAS differs from ASA because the congruent side is:', options: ['Included between the angles', 'Not included between the two angles', 'The hypotenuse', 'Perpendicular to both angles'], correctAnswer: 'Not included between the two angles', explanation: 'AAS has a non-included side (not between the two angles), while ASA has an included side.' },
        { id: 'ch5-s6-q3', type: 'multiple-choice', question: 'Which shortcut uses two angles and the NON-included side?', options: ['SSS', 'SAS', 'ASA', 'AAS'], correctAnswer: 'AAS', explanation: 'AAS = Angle-Angle-Side, where the side is not between the two angles.' },
        { id: 'ch5-s6-q4', type: 'multiple-choice', question: 'Vertical angles are often used in proofs to provide which congruent part?', options: ['A congruent side', 'A congruent angle', 'A congruent perimeter', 'A congruent hypotenuse'], correctAnswer: 'A congruent angle', explanation: 'Vertical angles are congruent (Vertical Angles Theorem), providing a pair of congruent angles in ASA or AAS proofs.' },
        { id: 'ch5-s6-q5', type: 'short-answer', question: 'Explain the difference between ASA and AAS. Can both prove triangle congruence?', correctAnswer: 'ASA requires two angles and the INCLUDED side (the side between them). AAS requires two angles and a NON-included side. Both are valid congruence shortcuts that prove triangles congruent.', keywords: ['ASA', 'AAS', 'included', 'non-included', 'valid'], explanation: 'Both work because once two angles are known, the third is determined by the Triangle Sum Theorem.' },
        { id: 'ch5-s6-q6', type: 'short-answer', question: 'List all five valid triangle congruence shortcuts and briefly describe each.', correctAnswer: 'SSS: three pairs of equal sides. SAS: two sides and the included angle. ASA: two angles and the included side. AAS: two angles and a non-included side. HL: hypotenuse and leg of right triangles.', keywords: ['SSS', 'SAS', 'ASA', 'AAS', 'HL'], explanation: 'These five shortcuts cover all valid ways to prove triangle congruence without checking all six parts.' },
      ],
    },
    {
      id: 'ch5-s7',
      sectionNumber: '5.7',
      sectionTitle: 'Using Congruent Triangles (Coordinate Proofs)',
      lesson: {
        objectives: [
          'Write coordinate proofs using distance and slope',
          'Position triangles strategically in the coordinate plane for proofs',
          'Use congruent triangles to prove geometric relationships',
        ],
        keyTerms: [
          { term: 'Coordinate Proof', definition: 'A proof that uses coordinates and the Distance Formula or Slope Formula to prove geometric statements.' },
          { term: 'Strategic Placement', definition: 'Positioning a figure in the coordinate plane to simplify calculations, often placing a vertex at the origin.' },
        ],
        theorems: [
          { name: 'Coordinate Proof Method', statement: 'Assign convenient coordinates to vertices, use the Distance Formula to find side lengths, and use slope to confirm right angles or parallelism.' },
        ],
        workedExamples: [
          {
            problem: 'Prove that the segment connecting the midpoints of two sides of a triangle is parallel to the third side. Use △ABC with A(0,0), B(2a,0), C(2b,2c).',
            steps: [
              'Find midpoints: M = midpoint of AC = (b, c); N = midpoint of BC = (a+b, c).',
              'Slope of MN = (c−c)/(a+b−b) = 0/a = 0.',
              'Slope of AB = (0−0)/(2a−0) = 0.',
              'Both have slope 0 → MN ∥ AB.',
              'Length of MN = (a+b)−b = a. Length of AB = 2a. So MN = ½AB.',
            ],
            solution: 'MN is parallel to AB and half its length — confirming the Triangle Midsegment Theorem.',
          },
        ],
      },
      quiz: [
        { id: 'ch5-s7-q1', type: 'multiple-choice', question: 'In a coordinate proof, what formula is used to show two segments are equal in length?', options: ['Slope Formula', 'Midpoint Formula', 'Distance Formula', 'Angle Bisector Formula'], correctAnswer: 'Distance Formula', explanation: 'The Distance Formula gives the exact length of a segment between two coordinate points.' },
        { id: 'ch5-s7-q2', type: 'multiple-choice', question: 'To show two lines are perpendicular in a coordinate proof, you verify:', options: ['Same slope', 'Slopes that sum to 0', 'Slopes that are negative reciprocals', 'The lengths are equal'], correctAnswer: 'Slopes that are negative reciprocals', explanation: 'Perpendicular lines have slopes m₁ and m₂ where m₁ × m₂ = −1.' },
        { id: 'ch5-s7-q3', type: 'multiple-choice', question: 'Why is it useful to place a triangle vertex at the origin in a coordinate proof?', options: ['It makes the triangle smaller', 'It simplifies coordinate expressions', 'It guarantees congruence', 'It proves parallelism'], correctAnswer: 'It simplifies coordinate expressions', explanation: 'Placing a vertex at (0,0) reduces one set of coordinates to zeros, simplifying the algebra.' },
        { id: 'ch5-s7-q4', type: 'multiple-choice', question: 'To show two lines are parallel in a coordinate proof, you verify:', options: ['Equal lengths', 'Slopes are negative reciprocals', 'Same slope', 'Right angles'], correctAnswer: 'Same slope', explanation: 'Parallel lines have equal slopes.' },
        { id: 'ch5-s7-q5', type: 'short-answer', question: 'Prove isosceles triangle: A(0,0), B(4,0), C(2,4). Show AB ≠ AC = BC.', correctAnswer: 'AB=4, AC=√(4+16)=√20=2√5, BC=√(4+16)=√20=2√5. AC=BC so the triangle is isosceles.', keywords: ['AB', 'AC', 'BC', 'equal', 'isosceles', 'distance'], explanation: 'Distance Formula: AC=BC=2√5 and AB=4≠2√5, confirming isosceles.' },
        { id: 'ch5-s7-q6', type: 'short-answer', question: 'What advantage does a coordinate proof have over a two-column proof?', correctAnswer: 'Coordinate proofs use algebra and specific coordinates, making them concrete and easy to verify with calculations. Two-column proofs use logical steps and theorems without numbers, making them more general and applicable to all figures of that type.', keywords: ['algebra', 'coordinates', 'general', 'specific', 'logical'], explanation: 'Coordinate proofs are good for specific calculations; two-column proofs prove relationships for ALL cases of a figure.' },
      ],
    },
  ],
  unitTest: [
    { id: 'ch5-ut-q1', type: 'multiple-choice', question: 'Triangle has angles 48° and 73°. Find the third angle.', options: ['39°', '49°', '59°', '69°'], correctAnswer: '59°', explanation: '180−48−73=59°.' },
    { id: 'ch5-ut-q2', type: 'multiple-choice', question: 'Exterior angle of a triangle is 125°. One remote interior angle is 60°. The other is:', options: ['55°', '65°', '70°', '125°'], correctAnswer: '65°', explanation: '125 − 60 = 65°.' },
    { id: 'ch5-ut-q3', type: 'multiple-choice', question: '△ABC ≅ △PQR. Which side corresponds to BC?', options: ['PQ', 'QR', 'PR', 'AB'], correctAnswer: 'QR', explanation: 'B↔Q and C↔R, so BC ≅ QR.' },
    { id: 'ch5-ut-q4', type: 'multiple-choice', question: 'Which congruence shortcut uses two sides and the INCLUDED angle?', options: ['SSS', 'SAS', 'ASA', 'AAS'], correctAnswer: 'SAS', explanation: 'SAS = Side-Angle-Side, where the angle is between the two sides.' },
    { id: 'ch5-ut-q5', type: 'multiple-choice', question: 'Isosceles triangle with base angles each 72°. Find the vertex angle.', options: ['36°', '72°', '36°', '36°'], correctAnswer: '36°', explanation: '180 − 72 − 72 = 36°.' },
    { id: 'ch5-ut-q6', type: 'multiple-choice', question: 'Two right triangles share the same hypotenuse and one equal leg. They are congruent by:', options: ['SSS', 'SAS', 'ASA', 'HL'], correctAnswer: 'HL', explanation: 'HL (Hypotenuse-Leg) is the right-triangle congruence shortcut.' },
    { id: 'ch5-ut-q7', type: 'short-answer', question: 'Given ∠1 ≅ ∠2 and ∠3 ≅ ∠4, and AC ≅ AC (shared side between angles 1,3 and 2,4). Which shortcut proves the triangles congruent?', correctAnswer: 'ASA — two angles and the included side are congruent.', keywords: ['ASA', 'included', 'two angles', 'shared side'], explanation: 'AC is the shared side between the two pairs of congruent angles, making it an included side for ASA.' },
  ],
};
