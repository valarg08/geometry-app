import { Chapter } from '../models/curriculum.model';

export const CHAPTER_9: Chapter = {
  id: 'ch9',
  number: 9,
  title: 'Right Triangles and Trigonometry',
  sections: [
    {
      id: 'ch9-s1',
      sectionNumber: '9.1',
      sectionTitle: 'The Pythagorean Theorem',
      lesson: {
        objectives: [
          'Prove and apply the Pythagorean Theorem',
          'Use the Converse of the Pythagorean Theorem',
          'Classify triangles as acute, right, or obtuse using side lengths',
        ],
        keyTerms: [
          { term: 'Pythagorean Theorem', definition: 'In a right triangle with legs a, b and hypotenuse c: a² + b² = c².' },
          { term: 'Pythagorean Triple', definition: 'A set of three positive integers a, b, c such that a² + b² = c². Common ones: 3-4-5, 5-12-13, 8-15-17.' },
          { term: 'Hypotenuse', definition: 'The side opposite the right angle in a right triangle; the longest side.' },
          { term: 'Legs', definition: 'The two shorter sides of a right triangle that form the right angle.' },
        ],
        theorems: [
          { name: 'Pythagorean Theorem', statement: 'In a right triangle, the square of the hypotenuse equals the sum of the squares of the legs: a² + b² = c².' },
          { name: 'Converse of Pythagorean Theorem', statement: 'If a² + b² = c², then the triangle is a right triangle.' },
          { name: 'Acute Triangle Test', statement: 'If a² + b² > c², then the triangle is acute.' },
          { name: 'Obtuse Triangle Test', statement: 'If a² + b² < c², then the triangle is obtuse.' },
        ],
        workedExamples: [
          {
            problem: 'Find the hypotenuse of a right triangle with legs 7 and 24.',
            steps: [
              'Apply Pythagorean Theorem: c² = a² + b².',
              'c² = 7² + 24² = 49 + 576 = 625.',
              'c = √625 = 25.',
            ],
            solution: 'The hypotenuse is 25.',
          },
          {
            problem: 'Classify the triangle with sides 5, 8, and 10.',
            steps: [
              'Compare: a² + b² vs. c² where c is the longest side.',
              '5² + 8² = 25 + 64 = 89.',
              '10² = 100.',
              '89 < 100, so the triangle is obtuse.',
            ],
            solution: 'The triangle is obtuse.',
          },
        ],
      },
      quiz: [
        { id: 'ch9-s1-q1', type: 'multiple-choice', question: 'A right triangle has legs 9 and 12. Find the hypotenuse.', options: ['13', '15', '17', '21'], correctAnswer: '15', explanation: 'c²=9²+12²=81+144=225. c=15. (This is a 3-4-5 triple scaled by 3.)' },
        { id: 'ch9-s1-q2', type: 'multiple-choice', question: 'Which set of numbers is a Pythagorean triple?', options: ['2,3,4', '5,12,13', '6,7,8', '1,2,3'], correctAnswer: '5,12,13', explanation: '5²+12²=25+144=169=13². ✓' },
        { id: 'ch9-s1-q3', type: 'multiple-choice', question: 'Triangle sides: 6, 8, 11. Is it acute, right, or obtuse?', options: ['Acute', 'Right', 'Obtuse', 'Not a triangle'], correctAnswer: 'Obtuse', explanation: '6²+8²=100. 11²=121. 100<121 → obtuse.' },
        { id: 'ch9-s1-q4', type: 'multiple-choice', question: 'The Converse of the Pythagorean Theorem: if a²+b²=c², the triangle is a:', options: ['Equilateral triangle', 'Right triangle', 'Isosceles triangle', 'Obtuse triangle'], correctAnswer: 'Right triangle', explanation: 'The Converse: a²+b²=c² implies the angle between legs a and b is exactly 90°.' },
        { id: 'ch9-s1-q5', type: 'short-answer', question: 'A ladder 13 ft long leans against a wall with its base 5 ft from the wall. How high up the wall does it reach?', correctAnswer: '12 ft', keywords: ['12', 'pythagorean', '5', '13'], explanation: 'a²+b²=c²: 5²+h²=13² → 25+h²=169 → h²=144 → h=12 ft.' },
        { id: 'ch9-s1-q6', type: 'short-answer', question: 'Explain how to classify a triangle as acute, right, or obtuse using only its side lengths.', correctAnswer: 'Let c be the longest side. If a²+b² = c²: right triangle. If a²+b² > c²: acute triangle. If a²+b² < c²: obtuse triangle.', keywords: ['longest side', 'acute', 'right', 'obtuse', 'compare'], explanation: 'The comparison of a²+b² with c² tells you whether the largest angle is less than, equal to, or greater than 90°.' },
      ],
    },
    {
      id: 'ch9-s2',
      sectionNumber: '9.2',
      sectionTitle: 'Special Right Triangles',
      lesson: {
        objectives: [
          'Find side lengths in 45°-45°-90° triangles',
          'Find side lengths in 30°-60°-90° triangles',
          'Apply special right triangle relationships to solve problems',
        ],
        keyTerms: [
          { term: '45°-45°-90° Triangle', definition: 'An isosceles right triangle; legs are congruent, hypotenuse = leg × √2.' },
          { term: '30°-60°-90° Triangle', definition: 'A right triangle with angles 30°, 60°, 90°; short leg = x, long leg = x√3, hypotenuse = 2x.' },
        ],
        theorems: [
          { name: '45°-45°-90° Triangle Theorem', statement: 'In a 45°-45°-90° triangle with legs of length x, the hypotenuse has length x√2.' },
          { name: '30°-60°-90° Triangle Theorem', statement: 'In a 30°-60°-90° triangle, if the short leg (opposite 30°) is x, then the long leg (opposite 60°) is x√3 and the hypotenuse is 2x.' },
        ],
        workedExamples: [
          {
            problem: 'A 45°-45°-90° triangle has hypotenuse 10. Find the leg length.',
            steps: [
              'Hypotenuse = leg × √2.',
              '10 = leg × √2.',
              'leg = 10/√2 = 10√2/2 = 5√2.',
            ],
            solution: 'Each leg = 5√2 ≈ 7.07.',
          },
          {
            problem: 'A 30°-60°-90° triangle has short leg 6. Find the long leg and hypotenuse.',
            steps: [
              'Short leg = 6 = x.',
              'Long leg = x√3 = 6√3.',
              'Hypotenuse = 2x = 12.',
            ],
            solution: 'Long leg = 6√3; Hypotenuse = 12.',
          },
        ],
      },
      quiz: [
        { id: 'ch9-s2-q1', type: 'multiple-choice', question: 'A 45-45-90 triangle has a leg of 8. What is the hypotenuse?', options: ['8', '8√2', '16', '8√3'], correctAnswer: '8√2', explanation: 'Hypotenuse = leg × √2 = 8√2.' },
        { id: 'ch9-s2-q2', type: 'multiple-choice', question: 'A 30-60-90 triangle has short leg 5. Find the hypotenuse.', options: ['5', '5√3', '10', '10√3'], correctAnswer: '10', explanation: 'Hypotenuse = 2 × short leg = 2 × 5 = 10.' },
        { id: 'ch9-s2-q3', type: 'multiple-choice', question: 'A 30-60-90 triangle has hypotenuse 14. Find the short leg.', options: ['7', '7√3', '14', '14√3'], correctAnswer: '7', explanation: 'Short leg = hypotenuse/2 = 14/2 = 7.' },
        { id: 'ch9-s2-q4', type: 'multiple-choice', question: 'An equilateral triangle has side 10. What is its height?', options: ['5', '5√2', '5√3', '10√3'], correctAnswer: '5√3', explanation: 'The altitude of an equilateral triangle creates two 30-60-90 triangles. Height = side × √3/2 = 10×√3/2 = 5√3.' },
        { id: 'ch9-s2-q5', type: 'short-answer', question: 'A square has diagonal 12. Find the side length of the square.', correctAnswer: 'Side = 12/√2 = 6√2 ≈ 8.49', keywords: ['6√2', 'diagonal', 'square', '45-45-90'], explanation: 'The diagonal of a square creates a 45-45-90 triangle. Diagonal = side × √2 → side = 12/√2 = 6√2.' },
        { id: 'ch9-s2-q6', type: 'short-answer', question: 'Explain how to remember the side ratios for both special right triangles.', correctAnswer: 'For 45-45-90: legs are equal (it\'s isosceles), hypotenuse = leg×√2. Remember: "same same √2 times bigger." For 30-60-90: ratios are 1:√3:2 (short leg:long leg:hypotenuse). Remember: "1, root 3, 2" in order from smallest to largest angle.', keywords: ['45-45-90', '30-60-90', 'isosceles', '1:√3:2', 'ratios'], explanation: 'Memorizing the two patterns (x,x,x√2 and x,x√3,2x) covers most special right triangle problems.' },
      ],
    },
    {
      id: 'ch9-s3',
      sectionNumber: '9.3',
      sectionTitle: 'Similar Right Triangles',
      lesson: {
        objectives: [
          'Identify similar right triangles formed by an altitude',
          'Use geometric means in right triangles',
          'Apply the Geometric Mean Theorems',
        ],
        keyTerms: [
          { term: 'Geometric Mean', definition: 'For two positive numbers a and b, their geometric mean x satisfies x² = ab, so x = √(ab).' },
          { term: 'Altitude to Hypotenuse', definition: 'The perpendicular segment from the right angle vertex to the hypotenuse, which creates two smaller triangles similar to the original and to each other.' },
        ],
        theorems: [
          { name: 'Altitude on Hypotenuse Theorem', statement: 'If the altitude is drawn from the right angle to the hypotenuse of a right triangle, then the two triangles formed are similar to the original triangle and to each other.' },
          { name: 'Geometric Mean (Altitude) Theorem', statement: 'The length of the altitude from the right angle to the hypotenuse is the geometric mean of the two hypotenuse segments: h² = p·q.' },
          { name: 'Geometric Mean (Leg) Theorem', statement: 'Each leg is the geometric mean of the hypotenuse and the hypotenuse segment adjacent to that leg: a² = c·p and b² = c·q.' },
        ],
        workedExamples: [
          {
            problem: 'In right △ABC, altitude CD is drawn to hypotenuse AB. AD = 4 and DB = 9. Find CD.',
            steps: [
              'By the Geometric Mean (Altitude) Theorem: CD² = AD × DB.',
              'CD² = 4 × 9 = 36.',
              'CD = 6.',
            ],
            solution: 'CD = 6.',
          },
          {
            problem: 'In the same triangle, find AC (leg adjacent to AD).',
            steps: [
              'By the Geometric Mean (Leg) Theorem: AC² = AB × AD.',
              'AB = AD + DB = 4 + 9 = 13.',
              'AC² = 13 × 4 = 52.',
              'AC = √52 = 2√13.',
            ],
            solution: 'AC = 2√13.',
          },
        ],
      },
      quiz: [
        { id: 'ch9-s3-q1', type: 'multiple-choice', question: 'The altitude drawn from the right angle to the hypotenuse creates triangles that are:', options: ['Congruent to each other only', 'Similar to the original and each other', 'Right but not similar', 'Equilateral'], correctAnswer: 'Similar to the original and each other', explanation: 'All three triangles (original and two created by altitude) are similar to each other by AA.' },
        { id: 'ch9-s3-q2', type: 'multiple-choice', question: 'Altitude h to hypotenuse, with segments p=3 and q=12. Find h.', options: ['4', '6', '9', '36'], correctAnswer: '6', explanation: 'h² = p×q = 3×12 = 36. h = 6.' },
        { id: 'ch9-s3-q3', type: 'multiple-choice', question: 'Geometric mean of 5 and 20 is:', options: ['10', '12.5', '25', '100'], correctAnswer: '10', explanation: 'Geometric mean = √(5×20) = √100 = 10.' },
        { id: 'ch9-s3-q4', type: 'multiple-choice', question: 'In right triangle with altitude to hypotenuse, if adjacent segment = 4 and hypotenuse = 16, the leg = ?', options: ['4', '8', '12', '16'], correctAnswer: '8', explanation: 'Leg² = hypotenuse × adjacent segment = 16×4 = 64. Leg = 8.' },
        { id: 'ch9-s3-q5', type: 'short-answer', question: 'Right triangle has altitude to hypotenuse dividing it into segments of length 2 and 8. Find the altitude, both legs, and the hypotenuse.', correctAnswer: 'Altitude = √(2×8) = 4. Leg₁ = √(10×2) = √20 = 2√5. Leg₂ = √(10×8) = √80 = 4√5. Hypotenuse = 10.', keywords: ['4', '2√5', '4√5', '10', 'geometric mean'], explanation: 'h=√16=4; hypotenuse=10; leg₁=√(10·2)=2√5; leg₂=√(10·8)=4√5.' },
        { id: 'ch9-s3-q6', type: 'short-answer', question: 'Why are the three triangles formed when the altitude is drawn to the hypotenuse all similar?', correctAnswer: 'Each smaller triangle shares a right angle with the original and also shares one of the original triangle\'s acute angles. By AA, each is similar to the original. Since both are similar to the original, they are similar to each other by the Transitive Property.', keywords: ['AA', 'right angle', 'shared angle', 'similar', 'transitive'], explanation: 'The right angle is preserved, and each sub-triangle inherits one acute angle from the original.' },
      ],
    },
    {
      id: 'ch9-s4',
      sectionNumber: '9.4',
      sectionTitle: 'Trigonometric Ratios',
      lesson: {
        objectives: [
          'Define sine, cosine, and tangent in right triangles',
          'Find trigonometric ratios for a given angle',
          'Use a calculator to find trigonometric values',
        ],
        keyTerms: [
          { term: 'Trigonometric Ratio', definition: 'A ratio of two side lengths in a right triangle, defined relative to a specific acute angle.' },
          { term: 'Sine (sin)', definition: 'sin θ = opposite / hypotenuse.' },
          { term: 'Cosine (cos)', definition: 'cos θ = adjacent / hypotenuse.' },
          { term: 'Tangent (tan)', definition: 'tan θ = opposite / adjacent.' },
          { term: 'SOH-CAH-TOA', definition: 'Memory device: Sin = Opposite/Hypotenuse, Cos = Adjacent/Hypotenuse, Tan = Opposite/Adjacent.' },
        ],
        theorems: [
          { name: 'Trig Ratio Consistency', statement: 'The trigonometric ratios of an acute angle are the same for all right triangles that have that angle, regardless of size (because similar triangles have proportional sides).' },
        ],
        workedExamples: [
          {
            problem: 'In right triangle ABC with ∠C = 90°, AB = 13, BC = 5, AC = 12. Find sin A, cos A, and tan A.',
            steps: [
              'Identify sides relative to angle A: opposite = BC = 5; adjacent = AC = 12; hypotenuse = AB = 13.',
              'sin A = 5/13.',
              'cos A = 12/13.',
              'tan A = 5/12.',
            ],
            solution: 'sin A = 5/13, cos A = 12/13, tan A = 5/12.',
          },
          {
            problem: 'Find sin 30°, cos 30°, and tan 30° using the 30-60-90 triangle.',
            steps: [
              'In a 30-60-90 triangle: short leg = 1, long leg = √3, hypotenuse = 2.',
              'For the 30° angle: opposite = 1, adjacent = √3, hypotenuse = 2.',
              'sin 30° = 1/2 = 0.5.',
              'cos 30° = √3/2 ≈ 0.866.',
              'tan 30° = 1/√3 = √3/3 ≈ 0.577.',
            ],
            solution: 'sin 30° = 0.5, cos 30° = √3/2, tan 30° = √3/3.',
          },
        ],
      },
      quiz: [
        { id: 'ch9-s4-q1', type: 'multiple-choice', question: 'In a right triangle, sin θ = :', options: ['adjacent/hypotenuse', 'opposite/hypotenuse', 'opposite/adjacent', 'hypotenuse/opposite'], correctAnswer: 'opposite/hypotenuse', explanation: 'SOH-CAH-TOA: Sin = Opposite/Hypotenuse.' },
        { id: 'ch9-s4-q2', type: 'multiple-choice', question: 'In a right triangle with legs 3 and 4 (hypotenuse 5), what is tan θ for the angle opposite the leg of length 3?', options: ['3/4', '3/5', '4/5', '4/3'], correctAnswer: '3/4', explanation: 'tan = opposite/adjacent = 3/4.' },
        { id: 'ch9-s4-q3', type: 'multiple-choice', question: 'cos 45° = ?', options: ['√2/2', '√3/2', '1/2', '1'], correctAnswer: '√2/2', explanation: 'In a 45-45-90 triangle, cos 45° = adjacent/hypotenuse = 1/√2 = √2/2.' },
        { id: 'ch9-s4-q4', type: 'multiple-choice', question: 'In right triangle, the angle whose trig ratio uses adjacent/hypotenuse is:', options: ['sin', 'cos', 'tan', 'csc'], correctAnswer: 'cos', explanation: 'SOH-CAH-TOA: Cosine = Adjacent/Hypotenuse.' },
        { id: 'ch9-s4-q5', type: 'short-answer', question: 'A right triangle has a 35° angle. The side opposite 35° = 7. Find the hypotenuse using sine.', correctAnswer: 'sin 35° = 7/h → h = 7/sin 35° ≈ 7/0.574 ≈ 12.2', keywords: ['sin', '35', '7', 'hypotenuse', 'divide'], explanation: 'Rearrange sin θ = opp/hyp → hyp = opp/sin θ = 7/sin 35°.' },
        { id: 'ch9-s4-q6', type: 'short-answer', question: 'Explain SOH-CAH-TOA and why it helps remember trigonometric ratios.', correctAnswer: 'SOH-CAH-TOA is a mnemonic: Sin = Opposite/Hypotenuse, Cosine = Adjacent/Hypotenuse, Tangent = Opposite/Adjacent. Each three-letter block gives the ratio (numerator/denominator) for one trig function.', keywords: ['SOH', 'CAH', 'TOA', 'mnemonic', 'opposite', 'adjacent', 'hypotenuse'], explanation: 'The mnemonic makes it easy to recall all three ratios without confusing opposite and adjacent.' },
      ],
    },
    {
      id: 'ch9-s5',
      sectionNumber: '9.5',
      sectionTitle: 'Solving Right Triangles',
      lesson: {
        objectives: [
          'Use inverse trigonometric functions to find angle measures',
          'Solve right triangles completely (all sides and angles)',
          'Apply right triangle trigonometry to real-world problems',
        ],
        keyTerms: [
          { term: 'Inverse Sine (sin⁻¹)', definition: 'If sin θ = x, then θ = sin⁻¹(x). Used to find an angle when the ratio is known.' },
          { term: 'Inverse Cosine (cos⁻¹)', definition: 'If cos θ = x, then θ = cos⁻¹(x).' },
          { term: 'Inverse Tangent (tan⁻¹)', definition: 'If tan θ = x, then θ = tan⁻¹(x).' },
          { term: 'Angle of Elevation', definition: 'The angle above horizontal looking up at an object.' },
          { term: 'Angle of Depression', definition: 'The angle below horizontal looking down at an object.' },
        ],
        theorems: [
          { name: 'Solving a Right Triangle', statement: 'To solve a right triangle: find all missing sides using trig ratios or Pythagorean Theorem, and find missing angles using inverse trig functions. The three angles must sum to 180°.' },
        ],
        workedExamples: [
          {
            problem: 'In right △ABC, ∠C = 90°, AC = 8, BC = 6. Solve the triangle.',
            steps: [
              'Find hypotenuse: AB = √(8²+6²) = √100 = 10.',
              'Find ∠A: tan A = BC/AC = 6/8 → ∠A = tan⁻¹(0.75) ≈ 36.87°.',
              'Find ∠B: 90° − 36.87° = 53.13°.',
            ],
            solution: 'AB = 10, ∠A ≈ 36.9°, ∠B ≈ 53.1°.',
          },
          {
            problem: 'From a cliff 50 m high, the angle of depression to a boat is 28°. How far is the boat from the base of the cliff?',
            steps: [
              'Angle of depression = 28° → angle in triangle at top = 28°.',
              'tan 28° = opposite/adjacent = 50/d.',
              'd = 50/tan 28° ≈ 50/0.532 ≈ 94.0 m.',
            ],
            solution: 'The boat is approximately 94 m from the base.',
          },
        ],
      },
      quiz: [
        { id: 'ch9-s5-q1', type: 'multiple-choice', question: 'To find an angle when you know the ratio of two sides, you use:', options: ['A trig function', 'An inverse trig function', 'The Pythagorean Theorem', 'The angle sum property'], correctAnswer: 'An inverse trig function', explanation: 'Inverse trig (sin⁻¹, cos⁻¹, tan⁻¹) gives the angle from a known ratio.' },
        { id: 'ch9-s5-q2', type: 'multiple-choice', question: 'tan⁻¹(1) = ?', options: ['0°', '30°', '45°', '60°'], correctAnswer: '45°', explanation: 'tan 45° = 1, so tan⁻¹(1) = 45°.' },
        { id: 'ch9-s5-q3', type: 'multiple-choice', question: 'A building is 40 m tall. The angle of elevation to the top is 60°. How far are you from the base?', options: ['20 m', '40/√3 m', '40√3 m', '80 m'], correctAnswer: '40/√3 m', explanation: 'tan 60° = 40/d → d = 40/tan 60° = 40/√3 ≈ 23.1 m.' },
        { id: 'ch9-s5-q4', type: 'multiple-choice', question: 'In right triangle, angle A = 38° and hypotenuse = 20. Find side opposite A.', options: ['20 sin 38°', '20 cos 38°', '20 tan 38°', '20/tan 38°'], correctAnswer: '20 sin 38°', explanation: 'sin A = opp/hyp → opp = hyp × sin A = 20 sin 38°.' },
        { id: 'ch9-s5-q5', type: 'short-answer', question: 'Right triangle with legs 5 and 12. Find both acute angles to the nearest degree.', correctAnswer: 'tan A = 5/12 → A ≈ 23°. Angle B = 90° − 23° = 67°.', keywords: ['23', '67', 'inverse tan', 'arctan'], explanation: 'tan⁻¹(5/12) ≈ 22.6° ≈ 23°. The other acute angle = 90°−23°=67°.' },
        { id: 'ch9-s5-q6', type: 'short-answer', question: 'Explain the difference between angle of elevation and angle of depression, and give one example of each.', correctAnswer: 'Angle of elevation: measured upward from horizontal — e.g., looking up at a mountain top. Angle of depression: measured downward from horizontal — e.g., a lifeguard looking down from a tower to a swimmer.', keywords: ['elevation', 'depression', 'horizontal', 'upward', 'downward'], explanation: 'Both are measured from the horizontal reference line; elevation goes up, depression goes down.' },
      ],
    },
    {
      id: 'ch9-s6',
      sectionNumber: '9.6',
      sectionTitle: 'The Law of Sines',
      lesson: {
        objectives: [
          'Apply the Law of Sines to find missing sides and angles',
          'Identify when to use the Law of Sines (AAS, ASA cases)',
          'Solve non-right triangles using the Law of Sines',
        ],
        keyTerms: [
          { term: 'Law of Sines', definition: 'In any triangle with sides a, b, c opposite angles A, B, C: a/sin A = b/sin B = c/sin C.' },
          { term: 'Oblique Triangle', definition: 'A triangle with no right angle; requires Law of Sines or Cosines to solve.' },
          { term: 'AAS Case', definition: 'Two angles and a non-included side are known; solve using Law of Sines.' },
          { term: 'ASA Case', definition: 'Two angles and the included side are known; solve using Law of Sines.' },
        ],
        theorems: [
          { name: 'Law of Sines', statement: 'For any triangle ABC: a/sin A = b/sin B = c/sin C, where a, b, c are sides and A, B, C are the opposite angles.' },
        ],
        workedExamples: [
          {
            problem: 'In △ABC, ∠A = 40°, ∠B = 75°, and a = 10. Find b.',
            steps: [
              'Use Law of Sines: a/sin A = b/sin B.',
              '10/sin 40° = b/sin 75°.',
              'b = 10 × sin 75°/sin 40° ≈ 10 × 0.966/0.643 ≈ 15.03.',
            ],
            solution: 'b ≈ 15.0.',
          },
          {
            problem: 'In △PQR, ∠P = 50°, ∠Q = 70°, PQ = 15. Find QR.',
            steps: [
              'Find ∠R = 180° − 50° − 70° = 60°.',
              'Law of Sines: PQ/sin R = QR/sin P.',
              '15/sin 60° = QR/sin 50°.',
              'QR = 15 × sin 50°/sin 60° ≈ 15 × 0.766/0.866 ≈ 13.27.',
            ],
            solution: 'QR ≈ 13.3.',
          },
        ],
      },
      quiz: [
        { id: 'ch9-s6-q1', type: 'multiple-choice', question: 'The Law of Sines states: a/sin A = ?', options: ['b/cos B', 'b/sin B', 'sin B/b', 'b·sin B'], correctAnswer: 'b/sin B', explanation: 'Law of Sines: a/sin A = b/sin B = c/sin C.' },
        { id: 'ch9-s6-q2', type: 'multiple-choice', question: 'In △ABC, ∠A=30°, ∠B=60°, a=8. Find b.', options: ['8√3', '4√3', '8', '4'], correctAnswer: '8√3', explanation: 'b/sin 60° = 8/sin 30° → b = 8×(√3/2)/(1/2) = 8√3.' },
        { id: 'ch9-s6-q3', type: 'multiple-choice', question: 'The Law of Sines can be used in which cases?', options: ['SAS and SSS', 'AAS and ASA', 'SSA only', 'Right triangles only'], correctAnswer: 'AAS and ASA', explanation: 'Law of Sines works when you know at least one angle and its opposite side — AAS and ASA provide this.' },
        { id: 'ch9-s6-q4', type: 'multiple-choice', question: 'Which formula correctly represents the Law of Sines?', options: ['a²=b²+c²−2bc cosA', 'a/sin A=b/sin B=c/sin C', 'sin A=opposite/hypotenuse', 'a/b=sin A/sin C'], correctAnswer: 'a/sin A=b/sin B=c/sin C', explanation: 'This is the Law of Sines. The other options are the Law of Cosines, a trig ratio definition, and an incorrect form.' },
        { id: 'ch9-s6-q5', type: 'short-answer', question: 'In △ABC, A=45°, B=85°, a=12. Find b to the nearest tenth.', correctAnswer: '∠C=50°. b/sin85°=12/sin45° → b=12×sin85°/sin45°≈12×0.996/0.707≈16.9', keywords: ['16.9', 'sin', 'law of sines', 'ratio'], explanation: 'Find the third angle first (50°), then apply the law of sines directly.' },
        { id: 'ch9-s6-q6', type: 'short-answer', question: 'When should you use the Law of Sines vs. basic right triangle trig? What is the key difference?', correctAnswer: 'Use basic trig (SOH-CAH-TOA) only in right triangles where one angle is 90°. Use the Law of Sines for oblique (non-right) triangles when you know an angle and its opposite side along with other angle or side information (AAS or ASA).', keywords: ['right triangle', 'oblique', 'AAS', 'ASA', 'Law of Sines', 'SOH-CAH-TOA'], explanation: 'SOH-CAH-TOA depends on having a 90° angle. The Law of Sines works for any triangle.' },
      ],
    },
    {
      id: 'ch9-s7',
      sectionNumber: '9.7',
      sectionTitle: 'The Law of Cosines',
      lesson: {
        objectives: [
          'Apply the Law of Cosines to find missing sides and angles',
          'Identify when to use the Law of Cosines (SAS and SSS cases)',
          'Solve non-right triangles using the Law of Cosines',
        ],
        keyTerms: [
          { term: 'Law of Cosines', definition: 'In any triangle: a² = b² + c² − 2bc cos A (and similar for b and c).' },
          { term: 'SAS Case', definition: 'Two sides and the included angle are known; solve using Law of Cosines.' },
          { term: 'SSS Case', definition: 'All three sides are known; use the Law of Cosines to find any angle.' },
        ],
        theorems: [
          { name: 'Law of Cosines', statement: 'For any triangle with sides a, b, c and angles A, B, C: a² = b² + c² − 2bc cos A. (Also: b² = a²+c²−2ac cos B; c² = a²+b²−2ab cos C.)' },
        ],
        workedExamples: [
          {
            problem: 'In △ABC, b = 8, c = 11, ∠A = 60°. Find a.',
            steps: [
              'Law of Cosines: a² = b² + c² − 2bc cos A.',
              'a² = 64 + 121 − 2(8)(11) cos 60°.',
              'a² = 185 − 176(0.5) = 185 − 88 = 97.',
              'a = √97 ≈ 9.85.',
            ],
            solution: 'a ≈ 9.85.',
          },
          {
            problem: 'In △PQR, p = 7, q = 10, r = 12. Find ∠R.',
            steps: [
              'Law of Cosines: r² = p² + q² − 2pq cos R.',
              '144 = 49 + 100 − 140 cos R.',
              '144 = 149 − 140 cos R.',
              '−5 = −140 cos R → cos R = 5/140 = 1/28.',
              '∠R = cos⁻¹(1/28) ≈ 87.95°.',
            ],
            solution: '∠R ≈ 88.0°.',
          },
        ],
      },
      quiz: [
        { id: 'ch9-s7-q1', type: 'multiple-choice', question: 'Law of Cosines is used in which cases?', options: ['AAS and ASA', 'SAS and SSS', 'Right triangles only', 'AA only'], correctAnswer: 'SAS and SSS', explanation: 'Law of Cosines: SAS (two sides + included angle) and SSS (all three sides).' },
        { id: 'ch9-s7-q2', type: 'multiple-choice', question: 'a²=b²+c²−2bc cosA. If A=90°, what does this simplify to?', options: ['a²=b²+c²', 'a²=b²−c²', 'a²=2bc', 'a²=b+c'], correctAnswer: 'a²=b²+c²', explanation: 'cos 90° = 0, so −2bc(0) = 0. The formula becomes a²=b²+c² — the Pythagorean Theorem!' },
        { id: 'ch9-s7-q3', type: 'multiple-choice', question: 'In △ABC, a=5, b=7, C=50°. Find c² (not c).', options: ['74−70cos50°', '74+70cos50°', '12−35cos50°', '5²+7²'], correctAnswer: '74−70cos50°', explanation: 'c²=a²+b²−2ab cosC = 25+49−2(5)(7)cos50° = 74−70cos50°.' },
        { id: 'ch9-s7-q4', type: 'multiple-choice', question: 'When the Law of Cosines reduces to the Pythagorean Theorem, the included angle equals:', options: ['0°', '45°', '90°', '180°'], correctAnswer: '90°', explanation: 'cos 90° = 0 eliminates the cosine term, leaving the Pythagorean Theorem.' },
        { id: 'ch9-s7-q5', type: 'short-answer', question: 'Triangle with sides 6, 10, 13. Find the largest angle to the nearest degree.', correctAnswer: 'The largest angle is opposite the largest side (13). 13²=6²+10²−2(6)(10)cosC → 169=36+100−120cosC → 33=−120cosC → cosC=−33/120. C=cos⁻¹(−0.275)≈106°.', keywords: ['106', 'obtuse', 'law of cosines', 'largest angle'], explanation: 'Negative cosine means the angle is obtuse (>90°), which makes sense for the longest side in a non-right triangle.' },
        { id: 'ch9-s7-q6', type: 'short-answer', question: 'Explain how the Law of Cosines generalizes the Pythagorean Theorem.', correctAnswer: 'The Pythagorean Theorem a²=b²+c² is a special case of the Law of Cosines a²=b²+c²−2bc cosA when A=90° (since cos90°=0). The Law of Cosines works for ALL triangles, making it a generalization.', keywords: ['special case', 'cos90=0', 'generalization', 'Pythagorean', 'all triangles'], explanation: 'The Pythagorean Theorem is the Law of Cosines with the cosine term eliminated by the right angle.' },
      ],
    },
  ],
  unitTest: [
    { id: 'ch9-ut-q1', type: 'multiple-choice', question: 'Right triangle legs 8 and 15. Hypotenuse = ?', options: ['17', '16', '20', '23'], correctAnswer: '17', explanation: '8²+15²=64+225=289=17².' },
    { id: 'ch9-ut-q2', type: 'multiple-choice', question: '30-60-90 triangle, hypotenuse = 18. Short leg = ?', options: ['6', '9', '9√3', '18√3'], correctAnswer: '9', explanation: 'Short leg = hypotenuse/2 = 9.' },
    { id: 'ch9-ut-q3', type: 'multiple-choice', question: 'sin 60° = ?', options: ['1/2', '√2/2', '√3/2', '1'], correctAnswer: '√3/2', explanation: '30-60-90: sin 60° = long leg/hyp = √3/2.' },
    { id: 'ch9-ut-q4', type: 'multiple-choice', question: 'Right △, angle=25°, adjacent side=10. Find opposite side.', options: ['10/tan25°', '10tan25°', '10sin25°', '10cos25°'], correctAnswer: '10tan25°', explanation: 'tan=opp/adj → opp = adj×tan = 10×tan25°.' },
    { id: 'ch9-ut-q5', type: 'multiple-choice', question: 'Law of Sines vs Law of Cosines: for SAS, use:', options: ['Law of Sines', 'Law of Cosines', 'Pythagorean Theorem', 'Basic trig'], correctAnswer: 'Law of Cosines', explanation: 'SAS (two sides + included angle) → Law of Cosines.' },
    { id: 'ch9-ut-q6', type: 'short-answer', question: '45-45-90 triangle with hypotenuse = 20. Find each leg.', correctAnswer: '10√2 ≈ 14.14', keywords: ['10√2', '45-45-90', 'hypotenuse', 'leg'], explanation: 'Leg = hyp/√2 = 20/√2 = 10√2.' },
    { id: 'ch9-ut-q7', type: 'short-answer', question: 'Triangle with A=42°, B=78°, a=9. Find b using Law of Sines.', correctAnswer: 'b = 9×sin78°/sin42° ≈ 9×0.978/0.669 ≈ 13.2', keywords: ['13.2', 'law of sines', 'sin', 'ratio'], explanation: 'b/sin78° = 9/sin42° → b = 9sin78°/sin42° ≈ 13.2.' },
  ],
};
