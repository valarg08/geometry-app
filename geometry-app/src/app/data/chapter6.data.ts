import { Chapter } from '../models/curriculum.model';

export const CHAPTER_6: Chapter = {
  id: 'ch6',
  number: 6,
  title: 'Relationships Within Triangles',
  sections: [
    {
      id: 'ch6-s1',
      sectionNumber: '6.1',
      sectionTitle: 'Perpendicular and Angle Bisectors',
      lesson: {
        objectives: [
          'Use the Perpendicular Bisector Theorem and its converse',
          'Use the Angle Bisector Theorem and its converse',
          'Apply these theorems in problem solving',
        ],
        keyTerms: [
          { term: 'Perpendicular Bisector', definition: 'A line, segment, or ray perpendicular to a segment at its midpoint.' },
          { term: 'Equidistant', definition: 'The same distance from two objects.' },
          { term: 'Point of Concurrency', definition: 'A point where three or more lines, segments, or rays intersect.' },
        ],
        theorems: [
          { name: 'Perpendicular Bisector Theorem', statement: 'If a point lies on the perpendicular bisector of a segment, then it is equidistant from the endpoints of the segment.' },
          { name: 'Converse of Perpendicular Bisector Theorem', statement: 'If a point is equidistant from the endpoints of a segment, then it lies on the perpendicular bisector.' },
          { name: 'Angle Bisector Theorem', statement: 'If a point lies on the bisector of an angle, then it is equidistant from the two sides of the angle.' },
          { name: 'Converse of Angle Bisector Theorem', statement: 'If a point is equidistant from the two sides of an angle, then it lies on the angle bisector.' },
        ],
        workedExamples: [
          {
            problem: 'Point P lies on the perpendicular bisector of AB. PA = 3x + 1 and PB = 5x − 7. Find x and the distances.',
            steps: [
              'By the Perpendicular Bisector Theorem, P is equidistant from A and B: PA = PB.',
              '3x + 1 = 5x − 7 → 8 = 2x → x = 4.',
              'PA = PB = 3(4)+1 = 13.',
            ],
            solution: 'x = 4; PA = PB = 13.',
          },
        ],
      },
      quiz: [
        { id: 'ch6-s1-q1', type: 'multiple-choice', question: 'Point P on the perpendicular bisector of AB means PA is ___ PB.', options: ['Greater than', 'Less than', 'Equal to', 'Perpendicular to'], correctAnswer: 'Equal to', explanation: 'The Perpendicular Bisector Theorem: any point on the perpendicular bisector is equidistant from both endpoints.' },
        { id: 'ch6-s1-q2', type: 'multiple-choice', question: 'If PA = PB, then P lies on the ___ of AB.', options: ['Midpoint', 'Perpendicular bisector', 'Angle bisector', 'Altitude'], correctAnswer: 'Perpendicular bisector', explanation: 'Converse of Perpendicular Bisector Theorem: equidistant from endpoints → on perpendicular bisector.' },
        { id: 'ch6-s1-q3', type: 'multiple-choice', question: 'A point on an angle bisector is equidistant from:', options: ['The vertex', 'The two sides of the angle', 'The endpoints of the angle', 'The opposite side'], correctAnswer: 'The two sides of the angle', explanation: 'Angle Bisector Theorem: points on the bisector are equidistant from both rays of the angle.' },
        { id: 'ch6-s1-q4', type: 'multiple-choice', question: 'PA = 2x + 5 and PB = 4x − 3. P is on perpendicular bisector of AB. Find x.', options: ['2', '4', '5', '8'], correctAnswer: '4', explanation: '2x+5=4x−3 → 8=2x → x=4.' },
        { id: 'ch6-s1-q5', type: 'short-answer', question: 'State the Perpendicular Bisector Theorem and its converse, and explain how they differ.', correctAnswer: 'Theorem: If a point is on the perpendicular bisector of a segment, then it is equidistant from the endpoints. Converse: If a point is equidistant from the endpoints of a segment, then it lies on the perpendicular bisector. The theorem uses location to conclude distance; the converse uses distance to conclude location.', keywords: ['perpendicular bisector', 'equidistant', 'endpoints', 'converse', 'theorem'], explanation: 'The theorem and converse are "if and only if" — they can be combined into a biconditional.' },
        { id: 'ch6-s1-q6', type: 'short-answer', question: 'What is the Angle Bisector Theorem and how is it similar to the Perpendicular Bisector Theorem?', correctAnswer: 'The Angle Bisector Theorem states that if a point is on the bisector of an angle, it is equidistant from the two sides. Both theorems relate a special line (bisector) to equal distances from two geometric objects (endpoints vs. sides of the angle).', keywords: ['angle bisector', 'equidistant', 'sides', 'perpendicular bisector', 'similar'], explanation: 'Both are "equidistant" theorems — the bisector is the set of all equidistant points.' },
      ],
    },
    {
      id: 'ch6-s2',
      sectionNumber: '6.2',
      sectionTitle: 'Bisectors of Triangles',
      lesson: {
        objectives: [
          'Find the circumcenter and incenter of a triangle',
          'Use properties of the circumcenter and incenter',
          'Solve problems using triangle bisectors',
        ],
        keyTerms: [
          { term: 'Circumcenter', definition: 'The point of concurrency of the three perpendicular bisectors of a triangle; equidistant from all three vertices.' },
          { term: 'Circumscribed Circle', definition: 'The circle that passes through all three vertices of a triangle, centered at the circumcenter.' },
          { term: 'Incenter', definition: 'The point of concurrency of the three angle bisectors of a triangle; equidistant from all three sides.' },
          { term: 'Inscribed Circle', definition: 'The circle inside a triangle tangent to all three sides, centered at the incenter.' },
        ],
        theorems: [
          { name: 'Circumcenter Theorem', statement: 'The circumcenter of a triangle is equidistant from the three vertices of the triangle.' },
          { name: 'Incenter Theorem', statement: 'The incenter of a triangle is equidistant from the three sides of the triangle.' },
        ],
        workedExamples: [
          {
            problem: 'The circumcenter of △ABC is point P. PA = 5x − 2 and PB = 2x + 10. Find x and the circumradius.',
            steps: [
              'The circumcenter is equidistant from all vertices: PA = PB.',
              '5x − 2 = 2x + 10 → 3x = 12 → x = 4.',
              'PA = 5(4) − 2 = 18 = circumradius.',
            ],
            solution: 'x = 4; circumradius = 18.',
          },
        ],
      },
      quiz: [
        { id: 'ch6-s2-q1', type: 'multiple-choice', question: 'The circumcenter is the intersection of the triangle\'s:', options: ['Medians', 'Altitudes', 'Perpendicular bisectors', 'Angle bisectors'], correctAnswer: 'Perpendicular bisectors', explanation: 'The three perpendicular bisectors of a triangle meet at the circumcenter.' },
        { id: 'ch6-s2-q2', type: 'multiple-choice', question: 'The incenter is equidistant from the three:', options: ['Vertices', 'Sides', 'Midpoints', 'Altitudes'], correctAnswer: 'Sides', explanation: 'By the Incenter Theorem, the incenter is equidistant from all three sides of the triangle.' },
        { id: 'ch6-s2-q3', type: 'multiple-choice', question: 'Which center is the center of the circumscribed circle?', options: ['Incenter', 'Centroid', 'Orthocenter', 'Circumcenter'], correctAnswer: 'Circumcenter', explanation: 'The circumscribed circle (circumcircle) passes through all three vertices and is centered at the circumcenter.' },
        { id: 'ch6-s2-q4', type: 'multiple-choice', question: 'Where is the circumcenter of a right triangle located?', options: ['Inside', 'On the hypotenuse (midpoint)', 'Outside', 'At the right angle vertex'], correctAnswer: 'On the hypotenuse (midpoint)', explanation: 'For a right triangle, the circumcenter lies at the midpoint of the hypotenuse.' },
        { id: 'ch6-s2-q5', type: 'short-answer', question: 'Compare the circumcenter and incenter: how are they constructed and what are they equidistant from?', correctAnswer: 'The circumcenter is the intersection of the perpendicular bisectors and is equidistant from the three vertices. The incenter is the intersection of the angle bisectors and is equidistant from the three sides.', keywords: ['circumcenter', 'incenter', 'perpendicular bisectors', 'angle bisectors', 'vertices', 'sides'], explanation: 'Circumcenter → vertices; Incenter → sides. Both are points of concurrency for three specific lines.' },
        { id: 'ch6-s2-q6', type: 'short-answer', question: 'Can the circumcenter be outside the triangle? If so, when?', correctAnswer: 'Yes. For an obtuse triangle, the circumcenter lies outside the triangle. For a right triangle, it lies on the hypotenuse. For an acute triangle, it lies inside the triangle.', keywords: ['outside', 'obtuse', 'inside', 'acute', 'hypotenuse', 'right triangle'], explanation: 'The type of triangle (acute, right, obtuse) determines where the circumcenter falls relative to the triangle.' },
      ],
    },
    {
      id: 'ch6-s3',
      sectionNumber: '6.3',
      sectionTitle: 'Medians and Altitudes of Triangles',
      lesson: {
        objectives: [
          'Identify medians and altitudes of triangles',
          'Find the centroid using the Centroid Theorem',
          'Identify the orthocenter',
        ],
        keyTerms: [
          { term: 'Median', definition: 'A segment from a vertex to the midpoint of the opposite side.' },
          { term: 'Centroid', definition: 'The point of concurrency of the three medians; the center of gravity of the triangle.' },
          { term: 'Altitude', definition: 'A perpendicular segment from a vertex to the line containing the opposite side.' },
          { term: 'Orthocenter', definition: 'The point of concurrency of the three altitudes of a triangle.' },
        ],
        theorems: [
          { name: 'Centroid Theorem', statement: 'The centroid of a triangle is located 2/3 of the distance from each vertex to the midpoint of the opposite side.' },
        ],
        workedExamples: [
          {
            problem: 'The centroid of △ABC is G. AG = 12. Find the length from G to the midpoint M of BC.',
            steps: [
              'By the Centroid Theorem, AG = (2/3)(AM), where AM is the full median.',
              '12 = (2/3)(AM) → AM = 18.',
              'GM = AM − AG = 18 − 12 = 6.',
            ],
            solution: 'GM = 6.',
          },
        ],
      },
      quiz: [
        { id: 'ch6-s3-q1', type: 'multiple-choice', question: 'A median connects a vertex to:', options: ['The foot of an altitude', 'The midpoint of the opposite side', 'The center of the circumscribed circle', 'A point on the adjacent side'], correctAnswer: 'The midpoint of the opposite side', explanation: 'A median goes from a vertex to the midpoint of the opposite side.' },
        { id: 'ch6-s3-q2', type: 'multiple-choice', question: 'The centroid divides each median in the ratio:', options: ['1:1', '1:2', '2:1', '1:3'], correctAnswer: '2:1', explanation: 'The centroid is 2/3 from the vertex and 1/3 from the midpoint — a 2:1 ratio from vertex to midpoint.' },
        { id: 'ch6-s3-q3', type: 'multiple-choice', question: 'An altitude is perpendicular to:', options: ['The median', 'The adjacent side', 'The opposite side (or its extension)', 'The angle bisector'], correctAnswer: 'The opposite side (or its extension)', explanation: 'An altitude drops perpendicularly from a vertex to the line of the opposite side.' },
        { id: 'ch6-s3-q4', type: 'multiple-choice', question: 'The centroid is always located:', options: ['On the hypotenuse', 'Outside the triangle', 'Inside the triangle', 'On a vertex'], correctAnswer: 'Inside the triangle', explanation: 'Unlike the circumcenter and orthocenter, the centroid is always inside any triangle.' },
        { id: 'ch6-s3-q5', type: 'short-answer', question: 'The centroid G divides median AM so that AG = 2/3 of AM. If AM = 27, find AG and GM.', correctAnswer: 'AG = 18, GM = 9', keywords: ['18', '9', 'centroid', '2/3', '1/3'], explanation: 'AG = (2/3)(27) = 18. GM = 27 − 18 = 9, which is (1/3)(27).' },
        { id: 'ch6-s3-q6', type: 'short-answer', question: 'Compare the centroid and orthocenter. How are they constructed and where can each be located?', correctAnswer: 'The centroid is the intersection of the three medians and always lies inside the triangle. The orthocenter is the intersection of the three altitudes; it lies inside an acute triangle, on the right-angle vertex of a right triangle, and outside an obtuse triangle.', keywords: ['centroid', 'orthocenter', 'medians', 'altitudes', 'inside', 'outside'], explanation: 'Centroid → always inside; Orthocenter → inside (acute), on vertex (right), outside (obtuse).' },
      ],
    },
    {
      id: 'ch6-s4',
      sectionNumber: '6.4',
      sectionTitle: 'Triangle Midsegment Theorem',
      lesson: {
        objectives: [
          'Identify midsegments of triangles',
          'Apply the Triangle Midsegment Theorem',
          'Use midsegments to find side lengths and prove parallelism',
        ],
        keyTerms: [
          { term: 'Midsegment', definition: 'A segment connecting the midpoints of two sides of a triangle.' },
          { term: 'Triangle Midsegment Theorem', definition: 'A midsegment of a triangle is parallel to the third side and half its length.' },
        ],
        theorems: [
          { name: 'Triangle Midsegment Theorem', statement: 'The segment connecting the midpoints of two sides of a triangle is parallel to the third side and is half as long as that side.' },
        ],
        workedExamples: [
          {
            problem: 'MN is a midsegment of △ABC, parallel to AC. If AC = 14, find MN.',
            steps: [
              'By the Triangle Midsegment Theorem, MN = ½ × AC.',
              'MN = ½ × 14 = 7.',
            ],
            solution: 'MN = 7.',
          },
          {
            problem: 'Midsegment PQ = 3x + 2 and the parallel third side RS = 10x − 8. Find x.',
            steps: [
              'Midsegment = ½ × third side → 2(PQ) = RS.',
              '2(3x + 2) = 10x − 8.',
              '6x + 4 = 10x − 8.',
              '12 = 4x → x = 3.',
            ],
            solution: 'x = 3.',
          },
        ],
      },
      quiz: [
        { id: 'ch6-s4-q1', type: 'multiple-choice', question: 'A midsegment connects the midpoints of:', options: ['Two altitudes', 'Two sides', 'Two medians', 'A side and an altitude'], correctAnswer: 'Two sides', explanation: 'A midsegment connects the midpoints of two sides of a triangle.' },
        { id: 'ch6-s4-q2', type: 'multiple-choice', question: 'A midsegment is ___ the third side (the one it doesn\'t touch).', options: ['Perpendicular to', 'Equal in length to', 'Parallel to and half the length of', 'Twice the length of'], correctAnswer: 'Parallel to and half the length of', explanation: 'Triangle Midsegment Theorem: parallel AND half the length.' },
        { id: 'ch6-s4-q3', type: 'multiple-choice', question: 'The third side of a triangle is 20. The parallel midsegment has length:', options: ['5', '10', '20', '40'], correctAnswer: '10', explanation: 'Midsegment = ½ × third side = ½ × 20 = 10.' },
        { id: 'ch6-s4-q4', type: 'multiple-choice', question: 'How many midsegments does a triangle have?', options: ['1', '2', '3', '4'], correctAnswer: '3', explanation: 'A triangle has three pairs of sides, so three midsegments can be drawn (one for each pair).' },
        { id: 'ch6-s4-q5', type: 'short-answer', question: 'Midsegment DE is parallel to AC in △ABC. DE = 2x + 5 and AC = 6x − 2. Find x, DE, and AC.', correctAnswer: 'x = 3; DE = 11; AC = 16 (check: 11 = ½·22... wait: 2(2x+5)=6x−2 → 4x+10=6x−2 → 12=2x → x=6. DE=17, AC=34.)', keywords: ['x', 'DE', 'AC', 'midsegment', 'half'], explanation: '2(DE)=AC → 2(2x+5)=6x−2 → 4x+10=6x−2 → x=6. DE=17, AC=34. Verify: 17=½·34. ✓' },
        { id: 'ch6-s4-q6', type: 'short-answer', question: 'State the Triangle Midsegment Theorem and explain two conclusions it gives you about the midsegment.', correctAnswer: 'The theorem states: the segment connecting the midpoints of two sides of a triangle is (1) parallel to the third side, and (2) half its length.', keywords: ['parallel', 'half', 'midpoints', 'midsegment', 'two sides'], explanation: 'The two conclusions are about direction (parallel) and size (half the length).' },
      ],
    },
    {
      id: 'ch6-s5',
      sectionNumber: '6.5',
      sectionTitle: 'Indirect Proof and Inequalities in One Triangle',
      lesson: {
        objectives: [
          'Write indirect proofs',
          'Apply the Triangle Inequality Theorem',
          'Order the angles and sides of a triangle by size',
        ],
        keyTerms: [
          { term: 'Indirect Proof', definition: 'A proof in which you temporarily assume the negation of what you want to prove, then reach a contradiction.' },
          { term: 'Triangle Inequality Theorem', definition: 'The sum of the lengths of any two sides of a triangle must be greater than the length of the third side.' },
          { term: 'Larger Angle Opposite Larger Side', definition: 'In a triangle, the largest angle is opposite the longest side.' },
        ],
        theorems: [
          { name: 'Triangle Inequality Theorem', statement: 'The sum of the lengths of any two sides of a triangle is greater than the length of the third side.' },
          { name: 'Side-Angle Relationship', statement: 'In a triangle, if one side is longer than another side, the angle opposite the longer side is larger.' },
        ],
        workedExamples: [
          {
            problem: 'Can a triangle have sides 4, 7, and 12?',
            steps: [
              'Check all three inequalities:',
              '4 + 7 = 11 < 12. This fails!',
              'Since 4 + 7 is NOT greater than 12, the Triangle Inequality is violated.',
            ],
            solution: 'No, these cannot form a triangle because 4 + 7 < 12.',
          },
          {
            problem: 'In △ABC, AB = 5, BC = 8, AC = 6. Order the angles from smallest to largest.',
            steps: [
              'The largest angle is opposite the longest side.',
              'Longest side: BC = 8 → opposite angle: ∠A.',
              'Shortest side: AB = 5 → opposite angle: ∠C.',
              'Middle side: AC = 6 → opposite angle: ∠B.',
              'Order: ∠C < ∠B < ∠A.',
            ],
            solution: '∠C < ∠B < ∠A.',
          },
        ],
      },
      quiz: [
        { id: 'ch6-s5-q1', type: 'multiple-choice', question: 'Which set of side lengths CAN form a triangle?', options: ['2, 3, 6', '1, 1, 3', '5, 7, 11', '3, 3, 7'], correctAnswer: '5, 7, 11', explanation: '5+7=12>11 ✓; 5+11=16>7 ✓; 7+11=18>5 ✓. All three inequalities hold.' },
        { id: 'ch6-s5-q2', type: 'multiple-choice', question: 'In △XYZ, XY = 3, YZ = 4, XZ = 5. Which angle is the largest?', options: ['∠X', '∠Y', '∠Z', 'All equal'], correctAnswer: '∠Y', explanation: 'Largest side is XZ = 5. The angle opposite XZ is ∠Y. (This is a 3-4-5 right triangle; ∠Y = 90°.)' },
        { id: 'ch6-s5-q3', type: 'multiple-choice', question: 'In an indirect proof, you begin by:', options: ['Stating the given', 'Assuming the conclusion is true', 'Assuming the negation of what you want to prove', 'Drawing a diagram'], correctAnswer: 'Assuming the negation of what you want to prove', explanation: 'Indirect proof: assume the opposite of your goal, then derive a contradiction to show the assumption was wrong.' },
        { id: 'ch6-s5-q4', type: 'multiple-choice', question: 'Two sides of a triangle are 9 and 4. Which could be the third side?', options: ['2', '5', '6', '15'], correctAnswer: '6', explanation: '|9−4|=5 < third side < 9+4=13. Only 6 is between 5 and 13.' },
        { id: 'ch6-s5-q5', type: 'short-answer', question: 'State the Triangle Inequality Theorem. Why must ALL THREE inequalities be checked?', correctAnswer: 'The sum of any two sides must be greater than the third side. All three inequalities must be checked because failing any one of them means the triangle cannot close — the sides are too short or too long to connect at all three vertices.', keywords: ['any two sides', 'greater than', 'third', 'all three', 'must'], explanation: 'Three inequalities: a+b>c, a+c>b, b+c>a. In practice, only the smallest two sides need to sum past the largest.' },
        { id: 'ch6-s5-q6', type: 'short-answer', question: 'Describe how to write an indirect proof. What makes it different from a direct proof?', correctAnswer: 'In an indirect proof: (1) Assume the negation of what you want to prove. (2) Use logical reasoning to derive a contradiction with a known fact, postulate, or theorem. (3) Conclude the assumption was false, so the original statement must be true. Unlike a direct proof, you start by assuming the conclusion is false.', keywords: ['assume negation', 'contradiction', 'indirect', 'direct', 'prove'], explanation: 'Indirect proofs are useful when direct logical paths are hard to see.' },
      ],
    },
    {
      id: 'ch6-s6',
      sectionNumber: '6.6',
      sectionTitle: 'Inequalities in Two Triangles',
      lesson: {
        objectives: [
          'Apply the Hinge Theorem and its converse',
          'Compare side lengths and angle measures in two triangles',
          'Solve problems using triangle inequalities',
        ],
        keyTerms: [
          { term: 'Hinge Theorem (SAS Inequality)', definition: 'If two triangles have two pairs of congruent sides, the triangle with the larger included angle has the longer third side.' },
          { term: 'Converse of Hinge Theorem', definition: 'If two triangles have two pairs of congruent sides, the triangle with the longer third side has the larger included angle.' },
        ],
        theorems: [
          { name: 'Hinge Theorem (SAS Inequality)', statement: 'If two sides of one triangle are congruent to two sides of another triangle and the included angle of the first is larger, then the third side of the first triangle is longer.' },
          { name: 'Converse of the Hinge Theorem', statement: 'If two sides of one triangle are congruent to two sides of another and the third side of the first is longer, then the included angle of the first is larger.' },
        ],
        workedExamples: [
          {
            problem: '△ABC and △DEF share AB ≅ DE and BC ≅ EF. m∠B = 80° and m∠E = 50°. Compare AC and DF.',
            steps: [
              'Two pairs of sides are congruent: AB ≅ DE and BC ≅ EF.',
              'The included angle of △ABC (∠B = 80°) is larger than that of △DEF (∠E = 50°).',
              'By the Hinge Theorem, the third side of △ABC is longer: AC > DF.',
            ],
            solution: 'AC > DF.',
          },
        ],
      },
      quiz: [
        { id: 'ch6-s6-q1', type: 'multiple-choice', question: 'The Hinge Theorem compares two triangles that share two pairs of:', options: ['Congruent angles', 'Congruent sides', 'Parallel sides', 'Equal areas'], correctAnswer: 'Congruent sides', explanation: 'The Hinge Theorem applies when two pairs of sides are equal; the included angle determines which third side is longer.' },
        { id: 'ch6-s6-q2', type: 'multiple-choice', question: '△ABC and △DEF: AB=DE, BC=EF, m∠B=100°, m∠E=70°. Then:', options: ['AC = DF', 'AC < DF', 'AC > DF', 'Cannot determine'], correctAnswer: 'AC > DF', explanation: 'Larger included angle (∠B=100°) → longer opposite side (AC > DF). Hinge Theorem.' },
        { id: 'ch6-s6-q3', type: 'multiple-choice', question: 'The Converse of the Hinge Theorem: if the third side is longer, then the included angle is:', options: ['Equal', 'Smaller', 'Larger', 'Cannot determine'], correctAnswer: 'Larger', explanation: 'Converse Hinge Theorem: longer third side → larger included angle.' },
        { id: 'ch6-s6-q4', type: 'multiple-choice', question: 'Which theorem is also called the SAS Inequality?', options: ['Triangle Inequality Theorem', 'Hinge Theorem', 'Exterior Angle Theorem', 'Midsegment Theorem'], correctAnswer: 'Hinge Theorem', explanation: 'The Hinge Theorem is the SAS Inequality because it uses two pairs of sides (like SAS) to compare the third side.' },
        { id: 'ch6-s6-q5', type: 'short-answer', question: 'State the Hinge Theorem in your own words and give a real-world analogy.', correctAnswer: 'If two triangles have two equal pairs of sides, the one with the bigger included angle opens up more and has a longer third side. Real-world analogy: if you hold two pairs of scissors with the same blade length, the one opened wider has a wider gap between the tips.', keywords: ['bigger angle', 'longer side', 'scissors', 'opened', 'included'], explanation: 'The scissors analogy perfectly captures how a wider angle results in a larger opposite distance.' },
        { id: 'ch6-s6-q6', type: 'short-answer', question: 'Explain how the Hinge Theorem extends the idea of SAS congruence to SAS inequality.', correctAnswer: 'SAS congruence says equal sides with an equal included angle produce congruent triangles (equal third sides). The Hinge Theorem extends this: if the included angle is LARGER (not equal), the third side is also LARGER. It is like an inequality version of SAS.', keywords: ['SAS', 'congruence', 'inequality', 'larger angle', 'longer side'], explanation: 'SAS: equal → equal. Hinge: larger angle → longer side. Same structure, different conclusion.' },
      ],
    },
  ],
  unitTest: [
    { id: 'ch6-ut-q1', type: 'multiple-choice', question: 'Point P is equidistant from A and B. P lies on the:', options: ['Angle bisector of A', 'Perpendicular bisector of AB', 'Median to AB', 'Altitude from A'], correctAnswer: 'Perpendicular bisector of AB', explanation: 'Equidistant from two endpoints → on their perpendicular bisector.' },
    { id: 'ch6-ut-q2', type: 'multiple-choice', question: 'The incenter is equidistant from the three ___ of the triangle.', options: ['Vertices', 'Sides', 'Altitudes', 'Midsegments'], correctAnswer: 'Sides', explanation: 'The incenter is the intersection of angle bisectors and is equidistant from all three sides.' },
    { id: 'ch6-ut-q3', type: 'multiple-choice', question: 'The centroid divides each median in ratio ___ from vertex to midpoint.', options: ['1:2', '1:3', '2:1', '3:1'], correctAnswer: '2:1', explanation: 'Centroid Theorem: the centroid is 2/3 of the way from the vertex to the midpoint (ratio 2:1).' },
    { id: 'ch6-ut-q4', type: 'multiple-choice', question: 'A midsegment of length 9 is parallel to a side. That side has length:', options: ['4.5', '9', '18', '27'], correctAnswer: '18', explanation: 'Third side = 2 × midsegment = 2 × 9 = 18.' },
    { id: 'ch6-ut-q5', type: 'multiple-choice', question: 'Which set cannot form a triangle?', options: ['6, 8, 10', '5, 5, 9', '3, 4, 5', '1, 2, 4'], correctAnswer: '1, 2, 4', explanation: '1 + 2 = 3 < 4, violating the Triangle Inequality.' },
    { id: 'ch6-ut-q6', type: 'short-answer', question: 'In △ABC, the median from A is AM = 18. Find AG (centroid to vertex A) and GM (centroid to midpoint M).', correctAnswer: 'AG = 12, GM = 6', keywords: ['12', '6', 'centroid', '2/3', '1/3'], explanation: 'AG = (2/3)(18) = 12; GM = (1/3)(18) = 6.' },
    { id: 'ch6-ut-q7', type: 'short-answer', question: 'Can sides 7, 10, and x form a triangle? Write the range of possible values for x.', correctAnswer: '3 < x < 17', keywords: ['3', '17', 'triangle inequality', 'range'], explanation: '|10−7| < x < 10+7 → 3 < x < 17.' },
  ],
};
