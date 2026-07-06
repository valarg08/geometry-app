import { Chapter } from '../models/curriculum.model';

export const CHAPTER_10: Chapter = {
  id: 'ch10',
  number: 10,
  title: 'Circles',
  sections: [
    {
      id: 'ch10-s1',
      sectionNumber: '10.1',
      sectionTitle: 'Lines and Segments That Intersect Circles',
      lesson: {
        objectives: [
          'Identify lines and segments that intersect circles',
          'Understand and apply properties of tangent lines',
          'Apply theorems about tangents',
        ],
        keyTerms: [
          { term: 'Circle', definition: 'The set of all points equidistant from a given point called the center.' },
          { term: 'Radius', definition: 'A segment from the center to any point on the circle.' },
          { term: 'Chord', definition: 'A segment with both endpoints on the circle.' },
          { term: 'Diameter', definition: 'A chord that passes through the center; equals twice the radius.' },
          { term: 'Secant', definition: 'A line that intersects a circle at two points.' },
          { term: 'Tangent', definition: 'A line that intersects a circle at exactly one point (the point of tangency).' },
          { term: 'Point of Tangency', definition: 'The single point where a tangent line touches the circle.' },
        ],
        theorems: [
          { name: 'Tangent to Circle Theorem', statement: 'A line is tangent to a circle if and only if it is perpendicular to the radius drawn to the point of tangency.' },
          { name: 'External Tangent Congruence Theorem', statement: 'Tangent segments from the same external point are congruent.' },
        ],
        workedExamples: [
          {
            problem: 'A tangent segment from external point P has length PT = 2x + 3, and another tangent from P has length PS = 5x − 9. Find x.',
            steps: [
              'Tangent segments from the same external point are congruent: PT = PS.',
              '2x + 3 = 5x − 9 → 12 = 3x → x = 4.',
              'PT = PS = 11.',
            ],
            solution: 'x = 4; both tangent segments = 11.',
          },
          {
            problem: 'A tangent is drawn from external point P, 26 units from center O. The radius is 10. Find the tangent length.',
            steps: [
              'The radius to the point of tangency is perpendicular to the tangent.',
              'Use the Pythagorean Theorem: tangent² + radius² = distance².',
              'tangent² + 100 = 676.',
              'tangent² = 576 → tangent = 24.',
            ],
            solution: 'Tangent length = 24.',
          },
        ],
      },
      quiz: [
        { id: 'ch10-s1-q1', type: 'multiple-choice', question: 'A tangent line intersects a circle at:', options: ['No points', 'Exactly one point', 'Exactly two points', 'Infinitely many points'], correctAnswer: 'Exactly one point', explanation: 'A tangent touches the circle at exactly one point — the point of tangency.' },
        { id: 'ch10-s1-q2', type: 'multiple-choice', question: 'The radius to a tangent point is ___ to the tangent line.', options: ['Parallel', 'Perpendicular', 'Congruent', 'Equal in length'], correctAnswer: 'Perpendicular', explanation: 'Tangent-Radius Theorem: the radius drawn to the point of tangency is perpendicular to the tangent line.' },
        { id: 'ch10-s1-q3', type: 'multiple-choice', question: 'Two tangents from the same external point are:', options: ['Perpendicular to each other', 'Parallel', 'Congruent', 'Supplementary'], correctAnswer: 'Congruent', explanation: 'External Tangent Congruence: all tangent segments from one external point are equal in length.' },
        { id: 'ch10-s1-q4', type: 'multiple-choice', question: 'A secant line intersects a circle at:', options: ['One point', 'Two points', 'Three points', 'Zero points'], correctAnswer: 'Two points', explanation: 'A secant intersects the circle at exactly two points.' },
        { id: 'ch10-s1-q5', type: 'short-answer', question: 'External point P is 17 cm from center O, and radius = 8. Find the tangent length from P.', correctAnswer: '15 cm', keywords: ['15', 'Pythagorean', 'tangent', 'radius', 'perpendicular'], explanation: 'tangent²+8²=17² → tangent²=289−64=225 → tangent=15.' },
        { id: 'ch10-s1-q6', type: 'short-answer', question: 'Explain why the radius to the point of tangency must be perpendicular to the tangent line.', correctAnswer: 'If the radius were not perpendicular, the tangent line would have a shorter distance to the center at some other point, meaning it would cross the circle (become a secant). For a line to touch the circle at only one point, the radius to that point must be the shortest distance from the center to the line, which is always perpendicular.', keywords: ['perpendicular', 'shortest distance', 'one point', 'secant', 'tangent'], explanation: 'The perpendicular from the center to a line gives the minimum distance; if that minimum equals the radius, the line is tangent.' },
      ],
    },
    {
      id: 'ch10-s2',
      sectionNumber: '10.2',
      sectionTitle: 'Finding Arc Measures',
      lesson: {
        objectives: [
          'Find arc measures using central angles',
          'Classify arcs as minor, major, or semicircle',
          'Apply the Arc Addition Postulate',
        ],
        keyTerms: [
          { term: 'Central Angle', definition: 'An angle whose vertex is at the center of the circle.' },
          { term: 'Arc', definition: 'A portion of the circumference of a circle.' },
          { term: 'Minor Arc', definition: 'An arc with measure less than 180°; named with two letters.' },
          { term: 'Major Arc', definition: 'An arc with measure greater than 180°; named with three letters.' },
          { term: 'Semicircle', definition: 'An arc with measure exactly 180°; formed by a diameter.' },
          { term: 'Arc Measure', definition: 'The measure of the central angle that intercepts the arc, in degrees.' },
        ],
        theorems: [
          { name: 'Central Angle = Arc Measure', statement: 'The measure of a minor arc equals the measure of its central angle.' },
          { name: 'Arc Addition Postulate', statement: 'The measure of an arc formed by two adjacent arcs is the sum of the measures of those arcs.' },
        ],
        workedExamples: [
          {
            problem: 'Central angle ∠AOB = 75°. Find the minor arc AB and major arc AB.',
            steps: [
              'Minor arc AB = central angle = 75°.',
              'Major arc AB = 360° − 75° = 285°.',
            ],
            solution: 'Minor arc AB = 75°; major arc AB = 285°.',
          },
        ],
      },
      quiz: [
        { id: 'ch10-s2-q1', type: 'multiple-choice', question: 'The measure of a minor arc equals:', options: ['The inscribed angle', 'The central angle', 'Half the central angle', 'Twice the central angle'], correctAnswer: 'The central angle', explanation: 'A minor arc\'s measure equals the measure of its corresponding central angle.' },
        { id: 'ch10-s2-q2', type: 'multiple-choice', question: 'If a minor arc measures 110°, the major arc measures:', options: ['70°', '110°', '250°', '360°'], correctAnswer: '250°', explanation: '360° − 110° = 250°.' },
        { id: 'ch10-s2-q3', type: 'multiple-choice', question: 'A semicircle has measure:', options: ['90°', '180°', '270°', '360°'], correctAnswer: '180°', explanation: 'A semicircle is formed by a diameter, dividing the circle in half: 180°.' },
        { id: 'ch10-s2-q4', type: 'multiple-choice', question: 'Arc AB = 80°, arc BC = 110°. Find arc AC (using arc addition).', options: ['30°', '80°', '110°', '190°'], correctAnswer: '190°', explanation: 'Arc AC = Arc AB + Arc BC = 80° + 110° = 190°.' },
        { id: 'ch10-s2-q5', type: 'short-answer', question: 'In a circle, central angles for arcs are: arc AB=100°, arc BC=80°. Find arc CA (the major arc from C to A through the remaining part).', correctAnswer: 'Arc CA = 360°−100°−80°=180°', keywords: ['180', '360', 'arc addition', 'central angle'], explanation: 'Three arcs of one full circle sum to 360°.' },
        { id: 'ch10-s2-q6', type: 'short-answer', question: 'Explain the difference between a minor arc, major arc, and semicircle.', correctAnswer: 'Minor arc: measure less than 180° (smaller portion of circle). Major arc: measure greater than 180° (larger portion). Semicircle: exactly 180°, formed when the chord is a diameter.', keywords: ['minor', 'major', 'semicircle', '180', 'diameter'], explanation: 'Arc classification depends on whether its measure is less than, greater than, or equal to 180°.' },
      ],
    },
    {
      id: 'ch10-s3',
      sectionNumber: '10.3',
      sectionTitle: 'Using Chords',
      lesson: {
        objectives: [
          'Apply theorems about chords and arcs',
          'Find lengths of chords using the Chord-Chord product theorem',
          'Prove relationships between chords and their distances from the center',
        ],
        keyTerms: [
          { term: 'Perpendicular Bisector of a Chord', definition: 'The perpendicular bisector of any chord passes through the center of the circle.' },
          { term: 'Congruent Chords', definition: 'Chords equidistant from the center are congruent, and congruent chords are equidistant from the center.' },
        ],
        theorems: [
          { name: 'Perpendicular Chord Bisector Theorem', statement: 'If a diameter is perpendicular to a chord, then it bisects the chord and its arc.' },
          { name: 'Equidistant Chords Theorem', statement: 'In the same circle, two chords are congruent if and only if they are equidistant from the center.' },
          { name: 'Congruent Arcs → Congruent Chords', statement: 'In the same circle (or congruent circles), two arcs are congruent if and only if their chords are congruent.' },
        ],
        workedExamples: [
          {
            problem: 'A chord is 16 cm long and is 6 cm from the center. Find the radius.',
            steps: [
              'The perpendicular from the center bisects the chord into two 8-cm halves.',
              'Use Pythagorean Theorem: r² = 6² + 8².',
              'r² = 36 + 64 = 100.',
              'r = 10 cm.',
            ],
            solution: 'The radius is 10 cm.',
          },
        ],
      },
      quiz: [
        { id: 'ch10-s3-q1', type: 'multiple-choice', question: 'The perpendicular bisector of any chord passes through:', options: ['A tangent point', 'The center', 'The midpoint of the arc only', 'Another chord'], correctAnswer: 'The center', explanation: 'The perpendicular bisector of every chord of a circle passes through the circle\'s center.' },
        { id: 'ch10-s3-q2', type: 'multiple-choice', question: 'A diameter perpendicular to a chord ___ the chord.', options: ['Extends', 'Is tangent to', 'Bisects', 'Is parallel to'], correctAnswer: 'Bisects', explanation: 'Perpendicular Chord Bisector Theorem: a diameter perpendicular to a chord bisects both the chord and its arc.' },
        { id: 'ch10-s3-q3', type: 'multiple-choice', question: 'Two chords equidistant from the center are:', options: ['Perpendicular', 'Parallel', 'Congruent', 'Supplementary arcs'], correctAnswer: 'Congruent', explanation: 'Equidistant Chords Theorem: equal distance from center ↔ congruent chords.' },
        { id: 'ch10-s3-q4', type: 'multiple-choice', question: 'A chord 10 cm long is 12 cm from the center. Find the radius.', options: ['13', '14', '10', '7'], correctAnswer: '13', explanation: 'Half-chord=5, distance=12. r²=5²+12²=25+144=169. r=13.' },
        { id: 'ch10-s3-q5', type: 'short-answer', question: 'Chord AB is 8 units from center and chord CD is also 8 units from center. What can you conclude?', correctAnswer: 'Since AB and CD are equidistant from the center, by the Equidistant Chords Theorem, AB ≅ CD (the chords are congruent).', keywords: ['equidistant', 'congruent', 'chords', 'same distance'], explanation: 'Same distance from center guarantees equal chord lengths in the same circle.' },
        { id: 'ch10-s3-q6', type: 'short-answer', question: 'A chord is 24 cm long. The perpendicular from the center bisects it. If the perpendicular distance is 5 cm, find the radius.', correctAnswer: 'r² = 12² + 5² = 144 + 25 = 169. r = 13 cm.', keywords: ['13', '12', '5', 'Pythagorean', 'radius'], explanation: 'Half-chord = 12, distance = 5, forms a right triangle with the radius as hypotenuse.' },
      ],
    },
    {
      id: 'ch10-s4',
      sectionNumber: '10.4',
      sectionTitle: 'Inscribed Angles and Polygons',
      lesson: {
        objectives: [
          'Apply the Inscribed Angle Theorem',
          'Find arc and angle measures using inscribed angles',
          'Identify and use properties of inscribed polygons',
        ],
        keyTerms: [
          { term: 'Inscribed Angle', definition: 'An angle whose vertex is on the circle and whose sides are chords.' },
          { term: 'Intercepted Arc', definition: 'The arc that lies in the interior of an inscribed angle and has its endpoints on the angle.' },
          { term: 'Inscribed Polygon', definition: 'A polygon with all vertices on the circle.' },
        ],
        theorems: [
          { name: 'Inscribed Angle Theorem', statement: 'The measure of an inscribed angle is half the measure of its intercepted arc.' },
          { name: 'Congruent Inscribed Angles Theorem', statement: 'Two inscribed angles that intercept the same arc are congruent.' },
          { name: 'Inscribed Right Angle Theorem', statement: 'An angle inscribed in a semicircle is a right angle (90°).' },
          { name: 'Opposite Angles of Inscribed Quadrilateral', statement: 'A quadrilateral inscribed in a circle has opposite angles that are supplementary.' },
        ],
        workedExamples: [
          {
            problem: 'Inscribed angle ∠ABC intercepts arc AC = 140°. Find m∠ABC.',
            steps: [
              'Inscribed Angle Theorem: m∠ABC = ½ × arc AC.',
              'm∠ABC = ½ × 140° = 70°.',
            ],
            solution: 'm∠ABC = 70°.',
          },
          {
            problem: 'Quadrilateral ABCD is inscribed in a circle. ∠A = 85°. Find ∠C.',
            steps: [
              'Opposite angles of an inscribed quadrilateral are supplementary.',
              '∠A + ∠C = 180°.',
              '∠C = 180° − 85° = 95°.',
            ],
            solution: '∠C = 95°.',
          },
        ],
      },
      quiz: [
        { id: 'ch10-s4-q1', type: 'multiple-choice', question: 'An inscribed angle is ___ its intercepted arc.', options: ['Equal to', 'Twice', 'Half', 'Three times'], correctAnswer: 'Half', explanation: 'Inscribed Angle Theorem: inscribed angle = ½ × intercepted arc.' },
        { id: 'ch10-s4-q2', type: 'multiple-choice', question: 'Inscribed angle intercepts a 100° arc. The angle measures:', options: ['50°', '100°', '200°', '130°'], correctAnswer: '50°', explanation: '½ × 100° = 50°.' },
        { id: 'ch10-s4-q3', type: 'multiple-choice', question: 'An angle inscribed in a semicircle measures:', options: ['45°', '60°', '90°', '180°'], correctAnswer: '90°', explanation: 'Inscribed angle in semicircle theorem: the arc is 180° (semicircle), so the inscribed angle = ½(180°) = 90°.' },
        { id: 'ch10-s4-q4', type: 'multiple-choice', question: 'Opposite angles of an inscribed quadrilateral are:', options: ['Congruent', 'Complementary', 'Supplementary', 'Right angles'], correctAnswer: 'Supplementary', explanation: 'Inscribed quadrilateral: opposite angles sum to 180° (supplementary).' },
        { id: 'ch10-s4-q5', type: 'short-answer', question: 'Two inscribed angles both intercept arc PQ = 80°. What are the angle measures and why?', correctAnswer: 'Both angles measure 40° (half of 80°). By the Congruent Inscribed Angles Theorem, inscribed angles that intercept the same arc are congruent.', keywords: ['40', 'half', 'same arc', 'congruent'], explanation: 'All inscribed angles intercepting the same arc are half of that arc — and therefore all equal.' },
        { id: 'ch10-s4-q6', type: 'short-answer', question: 'Inscribed quadrilateral ABCD has ∠A=70° and ∠B=110°. Find ∠C and ∠D.', correctAnswer: '∠C=110° (supplement of ∠A). ∠D=70° (supplement of ∠B).', keywords: ['110', '70', 'supplementary', 'opposite', 'inscribed'], explanation: 'Opposite angles supplement: ∠A+∠C=180° → ∠C=110°; ∠B+∠D=180° → ∠D=70°.' },
      ],
    },
    {
      id: 'ch10-s5',
      sectionNumber: '10.5',
      sectionTitle: 'Angle Relationships in Circles',
      lesson: {
        objectives: [
          'Find angle measures formed by chords, secants, and tangents',
          'Apply the Chord-Chord Angle Theorem',
          'Apply the Secant-Secant and Tangent-Secant angle formulas',
        ],
        keyTerms: [
          { term: 'Chord-Chord Angle', definition: 'When two chords intersect inside a circle, the angle formed equals half the sum of the intercepted arcs.' },
          { term: 'Tangent-Chord Angle', definition: 'The angle between a tangent and a chord equals half the intercepted arc.' },
          { term: 'Angle Outside Circle', definition: 'Formed by two secants, two tangents, or a secant and tangent from an external point; equals half the difference of the intercepted arcs.' },
        ],
        theorems: [
          { name: 'Chord-Chord Angle Theorem', statement: 'If two chords intersect inside a circle, then the measure of the angle equals half the sum of the intercepted arcs.' },
          { name: 'Tangent-Chord Angle Theorem', statement: 'The measure of an angle formed by a chord and a tangent drawn from the point of tangency is half the intercepted arc.' },
          { name: 'Angle Outside Circle Theorem', statement: 'Angle = ½(farther arc − nearer arc), for angles formed by secants/tangents from outside the circle.' },
        ],
        workedExamples: [
          {
            problem: 'Two chords intersect inside a circle. Intercepted arcs are 80° and 120°. Find the chord-chord angle.',
            steps: [
              'Chord-Chord Angle = ½(arc₁ + arc₂).',
              'Angle = ½(80° + 120°) = ½(200°) = 100°.',
            ],
            solution: 'The chord-chord angle = 100°.',
          },
          {
            problem: 'Two secants from external point P. Far arc = 180°, near arc = 60°. Find the angle at P.',
            steps: [
              'Angle outside = ½(far arc − near arc).',
              'Angle = ½(180° − 60°) = ½(120°) = 60°.',
            ],
            solution: 'Angle at P = 60°.',
          },
        ],
      },
      quiz: [
        { id: 'ch10-s5-q1', type: 'multiple-choice', question: 'Two chords intersect inside. Arcs are 70° and 130°. Chord-chord angle = ?', options: ['30°', '60°', '100°', '200°'], correctAnswer: '100°', explanation: '½(70°+130°) = ½(200°) = 100°.' },
        { id: 'ch10-s5-q2', type: 'multiple-choice', question: 'A tangent-chord angle intercepts a 140° arc. Angle = ?', options: ['70°', '140°', '280°', '40°'], correctAnswer: '70°', explanation: 'Tangent-chord angle = ½(intercepted arc) = ½(140°) = 70°.' },
        { id: 'ch10-s5-q3', type: 'multiple-choice', question: 'External angle from two secants, far arc=200°, near arc=80°. Angle = ?', options: ['60°', '80°', '140°', '280°'], correctAnswer: '60°', explanation: '½(200°−80°) = ½(120°) = 60°.' },
        { id: 'ch10-s5-q4', type: 'multiple-choice', question: 'For an angle INSIDE the circle (chord-chord), the formula uses:', options: ['Difference of arcs / 2', 'Sum of arcs / 2', 'One arc / 2', 'Product of arcs'], correctAnswer: 'Sum of arcs / 2', explanation: 'Chord-chord (inside): angle = ½(arc₁ + arc₂). Outside: ½(far arc − near arc).' },
        { id: 'ch10-s5-q5', type: 'short-answer', question: 'Two chords intersect: angle formed = 85°, one intercepted arc = 90°. Find the other intercepted arc.', correctAnswer: '2(85°)−90° = 170°−90° = 80°', keywords: ['80', 'sum', 'chord-chord', 'arc'], explanation: 'angle = ½(a+b) → 2(angle) = a+b → b = 2(85)−90 = 80°.' },
        { id: 'ch10-s5-q6', type: 'short-answer', question: 'Summarize the three formulas for angles formed by chords/secants/tangents: inside, on, and outside the circle.', correctAnswer: 'Inside (chords cross): angle = ½(sum of intercepted arcs). On the circle (inscribed angle): angle = ½(intercepted arc). Outside (secants/tangents from external point): angle = ½(far arc − near arc).', keywords: ['inside', 'on', 'outside', 'sum', 'difference', 'half'], explanation: 'The location (inside/on/outside) determines whether to add, take just one, or subtract the arcs.' },
      ],
    },
    {
      id: 'ch10-s6',
      sectionNumber: '10.6',
      sectionTitle: 'Segment Relationships in Circles',
      lesson: {
        objectives: [
          'Apply the Chord-Chord product theorem',
          'Apply the Secant-Secant product theorem',
          'Apply the Tangent-Secant relationship',
        ],
        keyTerms: [
          { term: 'Chord-Chord Product', definition: 'When two chords intersect inside a circle: (part of chord 1)(part of chord 1) = (part of chord 2)(part of chord 2).' },
          { term: 'Secant-Secant Product', definition: 'From an external point: (whole secant 1)(external part 1) = (whole secant 2)(external part 2).' },
          { term: 'Tangent-Secant', definition: 'From an external point: tangent² = (whole secant)(external part).' },
        ],
        theorems: [
          { name: 'Chord-Chord Product Theorem', statement: 'If two chords intersect inside a circle, then the product of the segments of one chord equals the product of the segments of the other: a·b = c·d.' },
          { name: 'Secant-Secant Product Theorem', statement: 'If two secants are drawn from an external point, then (outer)(whole₁) = (outer)(whole₂).' },
          { name: 'Tangent-Secant Theorem', statement: 'If a tangent and secant are drawn from an external point, then tangent² = (outer segment of secant)(whole secant).' },
        ],
        workedExamples: [
          {
            problem: 'Chords AB and CD intersect at E. AE = 4, EB = 9, CE = 6. Find DE.',
            steps: [
              'Chord-Chord Product: AE × EB = CE × DE.',
              '4 × 9 = 6 × DE.',
              '36 = 6·DE → DE = 6.',
            ],
            solution: 'DE = 6.',
          },
          {
            problem: 'Tangent PT = 8 and secant PBA with PB = 4. Find PA.',
            steps: [
              'Tangent-Secant: PT² = PB × PA.',
              '64 = 4 × PA.',
              'PA = 16.',
            ],
            solution: 'PA = 16.',
          },
        ],
      },
      quiz: [
        { id: 'ch10-s6-q1', type: 'multiple-choice', question: 'Chords intersect: segments 3 and 8 on one chord; segments 4 and x on the other. Find x.', options: ['4', '6', '8', '9'], correctAnswer: '6', explanation: '3×8 = 4×x → 24 = 4x → x = 6.' },
        { id: 'ch10-s6-q2', type: 'multiple-choice', question: 'Tangent from P = 6. Secant from P has outer segment 4. Find the whole secant.', options: ['9', '10', '12', '15'], correctAnswer: '9', explanation: 'tan² = outer × whole → 36 = 4 × whole → whole = 9.' },
        { id: 'ch10-s6-q3', type: 'multiple-choice', question: 'Two secants from P: one = 4 outer, 12 whole; other = 6 outer, x whole. Find x.', options: ['6', '8', '9', '12'], correctAnswer: '8', explanation: '4×12 = 6×x → 48 = 6x → x = 8.' },
        { id: 'ch10-s6-q4', type: 'multiple-choice', question: 'Chord-Chord theorem: chords intersect, segments a, b on one chord and c, d on the other. The relationship is:', options: ['a+b=c+d', 'a×b=c×d', 'a/b=c/d', 'a²+b²=c²+d²'], correctAnswer: 'a×b=c×d', explanation: 'Chord-Chord Product: the products of each chord\'s two segments are equal.' },
        { id: 'ch10-s6-q5', type: 'short-answer', question: 'Chords PQ and RS intersect at T. PT=6, TQ=10, RT=x, TS=4. Find x.', correctAnswer: 'x = 15', keywords: ['15', 'product', 'chord-chord', 'equal'], explanation: 'PT×TQ = RT×TS → 6×10 = x×4 → 60 = 4x → x = 15.' },
        { id: 'ch10-s6-q6', type: 'short-answer', question: 'Explain the Chord-Chord Product Theorem and how it is proven using similar triangles.', correctAnswer: 'When two chords intersect inside a circle at point E, triangles AEC and DEB are similar (by AA: vertical angles at E, inscribed angles in same arc). Since similar triangles have proportional sides: AE/DE = CE/BE → AE×BE = CE×DE.', keywords: ['similar', 'AA', 'vertical angles', 'proportional', 'product'], explanation: 'Similar triangles produce proportions that rearrange into the product relationship.' },
      ],
    },
    {
      id: 'ch10-s7',
      sectionNumber: '10.7',
      sectionTitle: 'Circles in the Coordinate Plane',
      lesson: {
        objectives: [
          'Write equations of circles in the coordinate plane',
          'Find the center and radius from a circle equation',
          'Graph circles in the coordinate plane',
        ],
        keyTerms: [
          { term: 'Standard Equation of a Circle', definition: '(x − h)² + (y − k)² = r², where (h, k) is the center and r is the radius.' },
          { term: 'Center', definition: 'The point (h, k) equidistant from every point on the circle.' },
        ],
        theorems: [
          { name: 'Standard Equation of a Circle', statement: 'A circle with center (h, k) and radius r has equation (x − h)² + (y − k)² = r².' },
        ],
        workedExamples: [
          {
            problem: 'Write the equation of a circle with center (3, −5) and radius 7.',
            steps: [
              'Use the standard form: (x − h)² + (y − k)² = r².',
              'Substitute (h, k) = (3, −5) and r = 7.',
              '(x − 3)² + (y − (−5))² = 49.',
              '(x − 3)² + (y + 5)² = 49.',
            ],
            solution: '(x − 3)² + (y + 5)² = 49.',
          },
          {
            problem: 'Find the center and radius of (x + 2)² + (y − 4)² = 25.',
            steps: [
              'Compare to (x−h)²+(y−k)²=r².',
              '(x+2)² = (x−(−2))² → h = −2.',
              '(y−4)² → k = 4.',
              'r² = 25 → r = 5.',
            ],
            solution: 'Center (−2, 4), radius 5.',
          },
        ],
      },
      quiz: [
        { id: 'ch10-s7-q1', type: 'multiple-choice', question: 'Circle with center (0,0) and radius 6. Equation:', options: ['x²+y²=6', 'x²+y²=36', '(x+6)²+(y+6)²=36', 'x+y=6'], correctAnswer: 'x²+y²=36', explanation: '(x−0)²+(y−0)²=6² → x²+y²=36.' },
        { id: 'ch10-s7-q2', type: 'multiple-choice', question: '(x−2)²+(y+3)²=16. Center and radius:', options: ['(2,−3), r=16', '(2,−3), r=4', '(−2,3), r=4', '(2,3), r=16'], correctAnswer: '(2,−3), r=4', explanation: 'h=2, k=−3 (sign flips from equation), r=√16=4.' },
        { id: 'ch10-s7-q3', type: 'multiple-choice', question: 'Circle center (4,−1), radius 3. Which point is ON the circle?', options: ['(7,−1)', '(4,2)', '(1,−1)', 'All of these'], correctAnswer: 'All of these', explanation: '(7−4)²+(−1−(−1))²=9=3²✓; (4−4)²+(2−(−1))²=9✓; (1−4)²+(−1−(−1))²=9✓.' },
        { id: 'ch10-s7-q4', type: 'multiple-choice', question: 'Write the equation of a circle with center (−5, 2) and radius 10.', options: ['(x+5)²+(y−2)²=10', '(x+5)²+(y−2)²=100', '(x−5)²+(y+2)²=100', '(x−5)²+(y+2)²=10'], correctAnswer: '(x+5)²+(y−2)²=100', explanation: '(x−(−5))²+(y−2)²=10² → (x+5)²+(y−2)²=100.' },
        { id: 'ch10-s7-q5', type: 'short-answer', question: 'Verify that point (1, 7) lies on the circle (x−1)²+(y−3)²=16.', correctAnswer: '(1−1)²+(7−3)²=0+16=16=16². ✓ Yes, (1,7) lies on the circle.', keywords: ['16', 'satisfies', 'substitute', 'verify'], explanation: 'A point lies on the circle if its coordinates satisfy the equation.' },
        { id: 'ch10-s7-q6', type: 'short-answer', question: 'A circle has endpoints of a diameter at (2,1) and (8,9). Write its equation.', correctAnswer: 'Center = midpoint = (5,5). Radius = ½×√((8−2)²+(9−1)²) = ½×√(36+64) = ½×10 = 5. Equation: (x−5)²+(y−5)²=25.', keywords: ['(5,5)', '5', '25', 'midpoint', 'diameter'], explanation: 'Center is the midpoint of the diameter; radius is half the diameter length.' },
      ],
    },
  ],
  unitTest: [
    { id: 'ch10-ut-q1', type: 'multiple-choice', question: 'A tangent and a radius to the point of tangency form what angle?', options: ['45°', '60°', '90°', '180°'], correctAnswer: '90°', explanation: 'Tangent-Radius Theorem: the radius to the tangent point is perpendicular (90°).' },
    { id: 'ch10-ut-q2', type: 'multiple-choice', question: 'Central angle = 130°. Minor arc = ?', options: ['65°', '130°', '230°', '360°'], correctAnswer: '130°', explanation: 'Minor arc = central angle = 130°.' },
    { id: 'ch10-ut-q3', type: 'multiple-choice', question: 'Inscribed angle intercepts 160° arc. Angle = ?', options: ['80°', '160°', '40°', '320°'], correctAnswer: '80°', explanation: 'Inscribed angle = ½ arc = ½(160°) = 80°.' },
    { id: 'ch10-ut-q4', type: 'multiple-choice', question: 'Chords intersect: one chord has segments 3 and 12, the other has segments 4 and x. Find x.', options: ['6', '8', '9', '16'], correctAnswer: '9', explanation: '3×12 = 4×x → 36 = 4x → x = 9.' },
    { id: 'ch10-ut-q5', type: 'multiple-choice', question: '(x+4)²+(y−7)²=81. Center and radius:', options: ['(4,−7), r=9', '(−4,7), r=9', '(−4,7), r=81', '(4,7), r=9'], correctAnswer: '(−4,7), r=9', explanation: 'h=−4, k=7 (signs flip), r=√81=9.' },
    { id: 'ch10-ut-q6', type: 'short-answer', question: 'Write the equation of a circle with center (−3,6) and radius 8.', correctAnswer: '(x+3)²+(y−6)²=64', keywords: ['(x+3)', '(y−6)', '64', 'equation'], explanation: '(x−(−3))²+(y−6)²=8² → (x+3)²+(y−6)²=64.' },
    { id: 'ch10-ut-q7', type: 'short-answer', question: 'Tangent length from external point = 10. Outer secant segment = 5. Find the whole secant.', correctAnswer: 'Whole secant = 20', keywords: ['20', 'tangent', 'secant', 'product'], explanation: 'tan²=outer×whole → 100=5×whole → whole=20.' },
  ],
};
