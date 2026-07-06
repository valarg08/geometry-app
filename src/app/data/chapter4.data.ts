import { Chapter } from '../models/curriculum.model';

export const CHAPTER_4: Chapter = {
  id: 'ch4',
  number: 4,
  title: 'Transformations',
  sections: [
    {
      id: 'ch4-s1',
      sectionNumber: '4.1',
      sectionTitle: 'Translations',
      lesson: {
        objectives: [
          'Identify and perform translations in the coordinate plane',
          'Write translation rules using vector notation',
          'Determine if two figures are related by a translation',
        ],
        keyTerms: [
          { term: 'Transformation', definition: 'A function that moves or changes a figure in some way to produce a new figure called the image.' },
          { term: 'Preimage', definition: 'The original figure before a transformation.' },
          { term: 'Image', definition: 'The resulting figure after a transformation.' },
          { term: 'Translation', definition: 'A transformation that moves every point of a figure the same distance in the same direction.' },
          { term: 'Vector', definition: 'A quantity that has both direction and magnitude, represented by an arrow; used to describe a translation.' },
          { term: 'Component Form', definition: 'A vector written as ⟨a, b⟩ where a is the horizontal shift and b is the vertical shift.' },
        ],
        theorems: [
          { name: 'Translation Theorem', statement: 'A translation is an isometry — it preserves length, angle measure, and shape. The image is congruent to the preimage.' },
        ],
        workedExamples: [
          {
            problem: 'Translate point A(2, −1) using the vector ⟨3, −4⟩. Find the image A\'.',
            steps: [
              'A translation by ⟨a, b⟩ maps (x, y) to (x + a, y + b).',
              'Add the vector components: A\' = (2 + 3, −1 + (−4)).',
              'A\' = (5, −5).',
            ],
            solution: 'A\' = (5, −5).',
          },
          {
            problem: 'Triangle ABC has vertices A(0,0), B(4,0), C(2,3). Translate by ⟨−2, 5⟩.',
            steps: [
              'Apply the translation to each vertex.',
              'A\' = (0+(−2), 0+5) = (−2, 5).',
              'B\' = (4+(−2), 0+5) = (2, 5).',
              'C\' = (2+(−2), 3+5) = (0, 8).',
            ],
            solution: 'A\'(−2, 5), B\'(2, 5), C\'(0, 8).',
          },
        ],
      },
      quiz: [
        { id: 'ch4-s1-q1', type: 'multiple-choice', question: 'A translation moves every point of a figure the same distance in:', options: ['Different directions', 'The same direction', 'A circle', 'Perpendicular directions'], correctAnswer: 'The same direction', explanation: 'A translation slides every point the same distance in the same direction — no rotation or reflection occurs.' },
        { id: 'ch4-s1-q2', type: 'multiple-choice', question: 'Point P(3, 4) is translated by ⟨−5, 2⟩. What is P\'?', options: ['(−2, 6)', '(8, 2)', '(−2, 2)', '(8, 6)'], correctAnswer: '(−2, 6)', explanation: 'P\' = (3+(−5), 4+2) = (−2, 6).' },
        { id: 'ch4-s1-q3', type: 'multiple-choice', question: 'Which property is preserved by a translation?', options: ['Only length', 'Only angle measure', 'Length and angle measure', 'Neither'], correctAnswer: 'Length and angle measure', explanation: 'Translations are isometries — they preserve length, angle measure, parallelism, and shape.' },
        { id: 'ch4-s1-q4', type: 'multiple-choice', question: 'The preimage is A(1, 2) and the image is A\'(4, −1). What is the translation vector?', options: ['⟨3, −3⟩', '⟨−3, 3⟩', '⟨5, 1⟩', '⟨3, 3⟩'], correctAnswer: '⟨3, −3⟩', explanation: 'Vector = (4−1, −1−2) = ⟨3, −3⟩.' },
        { id: 'ch4-s1-q5', type: 'short-answer', question: 'Translate triangle with vertices (1,1), (3,1), (2,4) by ⟨2, −3⟩. State the image vertices.', correctAnswer: 'A\'(3,−2), B\'(5,−2), C\'(4,1)', keywords: ['3', '−2', '5', '4', '1'], explanation: 'Add ⟨2,−3⟩ to each: (1+2,1−3)=(3,−2); (3+2,1−3)=(5,−2); (2+2,4−3)=(4,1).' },
        { id: 'ch4-s1-q6', type: 'short-answer', question: 'Explain in your own words what a translation does to a figure and why the image is always congruent to the preimage.', correctAnswer: 'A translation slides a figure a fixed distance in a fixed direction without rotating or flipping it. Because no distances or angles change — only position — the image is congruent to the preimage.', keywords: ['slide', 'distance', 'direction', 'congruent', 'position'], explanation: 'Translations are rigid motions (isometries), preserving all distances and angles.' },
      ],
    },
    {
      id: 'ch4-s2',
      sectionNumber: '4.2',
      sectionTitle: 'Reflections',
      lesson: {
        objectives: [
          'Identify and perform reflections in the coordinate plane',
          'Reflect figures over horizontal, vertical, and oblique lines',
          'Identify lines of symmetry in figures',
        ],
        keyTerms: [
          { term: 'Reflection', definition: 'A transformation that flips a figure over a line called the line of reflection.' },
          { term: 'Line of Reflection', definition: 'The line over which a figure is flipped; each point and its image are equidistant from this line.' },
          { term: 'Line of Symmetry', definition: 'A line that divides a figure into two mirror-image halves.' },
        ],
        theorems: [
          { name: 'Reflection Theorem', statement: 'A reflection is an isometry — it preserves length and angle measure.' },
          { name: 'Reflection over x-axis', statement: 'The reflection of (x, y) over the x-axis is (x, −y).' },
          { name: 'Reflection over y-axis', statement: 'The reflection of (x, y) over the y-axis is (−x, y).' },
          { name: 'Reflection over y = x', statement: 'The reflection of (x, y) over the line y = x is (y, x).' },
        ],
        workedExamples: [
          {
            problem: 'Reflect A(3, −2) over the x-axis.',
            steps: [
              'Reflecting over the x-axis: (x, y) → (x, −y).',
              'A\' = (3, −(−2)) = (3, 2).',
            ],
            solution: 'A\' = (3, 2).',
          },
          {
            problem: 'Reflect triangle with vertices P(1,4), Q(3,4), R(2,1) over the y-axis.',
            steps: [
              'Over the y-axis: (x, y) → (−x, y).',
              'P\' = (−1, 4), Q\' = (−3, 4), R\' = (−2, 1).',
            ],
            solution: 'P\'(−1,4), Q\'(−3,4), R\'(−2,1).',
          },
        ],
      },
      quiz: [
        { id: 'ch4-s2-q1', type: 'multiple-choice', question: 'What is the reflection of (−3, 5) over the x-axis?', options: ['(3, 5)', '(−3, −5)', '(3, −5)', '(−5, 3)'], correctAnswer: '(−3, −5)', explanation: 'Reflect over x-axis: (x,y) → (x,−y). Result: (−3, −5).' },
        { id: 'ch4-s2-q2', type: 'multiple-choice', question: 'What is the reflection of (4, −1) over the y-axis?', options: ['(−4, 1)', '(4, 1)', '(−4, −1)', '(1, −4)'], correctAnswer: '(−4, −1)', explanation: 'Reflect over y-axis: (x,y) → (−x,y). Result: (−4, −1).' },
        { id: 'ch4-s2-q3', type: 'multiple-choice', question: 'What is the reflection of (2, 7) over the line y = x?', options: ['(2, 7)', '(−2, −7)', '(7, 2)', '(−7, −2)'], correctAnswer: '(7, 2)', explanation: 'Reflect over y = x: (x,y) → (y,x). Result: (7, 2).' },
        { id: 'ch4-s2-q4', type: 'multiple-choice', question: 'How many lines of symmetry does a regular hexagon have?', options: ['2', '4', '6', '8'], correctAnswer: '6', explanation: 'A regular hexagon has 6 lines of symmetry: 3 through opposite vertices and 3 through midpoints of opposite sides.' },
        { id: 'ch4-s2-q5', type: 'short-answer', question: 'Reflect the point (5, −3) over the x-axis, then over the y-axis. State each image.', correctAnswer: 'Over x-axis: (5,3). Over y-axis from (5,3): (−5,3).', keywords: ['5', '3', '−5', 'x-axis', 'y-axis'], explanation: 'x-axis flip negates y: (5,3). y-axis flip then negates x: (−5,3).' },
        { id: 'ch4-s2-q6', type: 'short-answer', question: 'How do you find the line of reflection given a preimage point and its image?', correctAnswer: 'The line of reflection is the perpendicular bisector of the segment connecting the preimage to its image. Find the midpoint of that segment, then draw the perpendicular through it.', keywords: ['perpendicular bisector', 'midpoint', 'preimage', 'image'], explanation: 'Every point and its reflection are equidistant from the line of reflection, making it the perpendicular bisector of each connecting segment.' },
      ],
    },
    {
      id: 'ch4-s3',
      sectionNumber: '4.3',
      sectionTitle: 'Rotations',
      lesson: {
        objectives: [
          'Identify and perform rotations in the coordinate plane',
          'Rotate figures 90°, 180°, and 270° about the origin',
          'Identify rotational symmetry in figures',
        ],
        keyTerms: [
          { term: 'Rotation', definition: 'A transformation that turns a figure about a fixed point called the center of rotation by a given angle of rotation.' },
          { term: 'Center of Rotation', definition: 'The fixed point about which a rotation occurs.' },
          { term: 'Angle of Rotation', definition: 'The number of degrees a figure is rotated about the center.' },
          { term: 'Rotational Symmetry', definition: 'A figure has rotational symmetry if it maps onto itself by a rotation of less than 360°.' },
        ],
        theorems: [
          { name: 'Rotation Theorem', statement: 'A rotation is an isometry — it preserves length and angle measure.' },
          { name: '90° Rotation about Origin', statement: '(x, y) → (−y, x).' },
          { name: '180° Rotation about Origin', statement: '(x, y) → (−x, −y).' },
          { name: '270° Rotation about Origin', statement: '(x, y) → (y, −x).' },
        ],
        workedExamples: [
          {
            problem: 'Rotate A(3, 1) by 90° counterclockwise about the origin.',
            steps: [
              '90° CCW rotation rule: (x, y) → (−y, x).',
              'A\' = (−1, 3).',
            ],
            solution: 'A\' = (−1, 3).',
          },
          {
            problem: 'Rotate B(−2, 4) by 180° about the origin.',
            steps: [
              '180° rotation rule: (x, y) → (−x, −y).',
              'B\' = (−(−2), −4) = (2, −4).',
            ],
            solution: 'B\' = (2, −4).',
          },
        ],
      },
      quiz: [
        { id: 'ch4-s3-q1', type: 'multiple-choice', question: 'What is the image of (4, −2) after a 90° counterclockwise rotation about the origin?', options: ['(2, 4)', '(−4, 2)', '(2, −4)', '(−2, −4)'], correctAnswer: '(2, 4)', explanation: '90° CCW: (x,y) → (−y,x). (4,−2) → (−(−2), 4) = (2, 4).' },
        { id: 'ch4-s3-q2', type: 'multiple-choice', question: 'What is the image of (5, 3) after a 180° rotation about the origin?', options: ['(3, 5)', '(−5, −3)', '(−3, 5)', '(5, −3)'], correctAnswer: '(−5, −3)', explanation: '180°: (x,y) → (−x,−y). (5,3) → (−5,−3).' },
        { id: 'ch4-s3-q3', type: 'multiple-choice', question: 'A square has rotational symmetry of order:', options: ['1', '2', '4', '8'], correctAnswer: '4', explanation: 'A square maps onto itself at 90°, 180°, 270°, and 360° — four positions, so order 4.' },
        { id: 'ch4-s3-q4', type: 'multiple-choice', question: 'Which transformation turns a figure around a fixed point?', options: ['Translation', 'Reflection', 'Rotation', 'Dilation'], correctAnswer: 'Rotation', explanation: 'A rotation spins a figure about a center point by a given angle.' },
        { id: 'ch4-s3-q5', type: 'short-answer', question: 'Rotate (−3, 1) by 270° counterclockwise about the origin.', correctAnswer: '(1, 3)', keywords: ['1', '3', '270', 'rotation'], explanation: '270° CCW rule: (x,y) → (y,−x). (−3,1) → (1,−(−3)) = (1,3).' },
        { id: 'ch4-s3-q6', type: 'short-answer', question: 'What does it mean for a figure to have rotational symmetry, and give an example?', correctAnswer: 'A figure has rotational symmetry if it can be rotated by an angle less than 360° about its center and still look the same. Example: a regular pentagon — rotating it 72° maps it onto itself.', keywords: ['rotational symmetry', 'less than 360', 'maps onto itself', 'regular pentagon'], explanation: 'The order of rotational symmetry equals 360° divided by the smallest angle that maps the figure onto itself.' },
      ],
    },
    {
      id: 'ch4-s4',
      sectionNumber: '4.4',
      sectionTitle: 'Congruence and Transformations',
      lesson: {
        objectives: [
          'Define congruence in terms of rigid motions',
          'Identify sequences of rigid motions that map one figure onto another',
          'Determine whether two figures are congruent using transformations',
        ],
        keyTerms: [
          { term: 'Rigid Motion', definition: 'A transformation that preserves length and angle measure; also called an isometry. Includes translations, reflections, and rotations.' },
          { term: 'Isometry', definition: 'A transformation that produces an image congruent to the preimage.' },
          { term: 'Congruent Figures', definition: 'Two figures are congruent if and only if there is a rigid motion (or sequence of rigid motions) that maps one onto the other.' },
          { term: 'Composition of Transformations', definition: 'Two or more transformations applied in sequence; written right-to-left.' },
        ],
        theorems: [
          { name: 'Congruence Transformation Theorem', statement: 'Two figures are congruent if and only if there exists a rigid motion (isometry) mapping one to the other.' },
        ],
        workedExamples: [
          {
            problem: 'Triangle ABC ≅ Triangle DEF. Describe a sequence of rigid motions that maps ABC onto DEF.',
            steps: [
              'Compare the orientation of both triangles.',
              'If they have the same orientation, use a translation and/or rotation.',
              'If they have opposite orientation, include a reflection.',
              'Describe the specific translation vector, rotation angle, or line of reflection.',
            ],
            solution: 'Answers vary by figure. Example: "Translate by ⟨4, −2⟩ then rotate 90° clockwise."',
          },
          {
            problem: 'Square ABCD has vertices A(0,0), B(2,0), C(2,2), D(0,2). Square A\'B\'C\'D\' has A\'(1,3), B\'(3,3), C\'(3,5), D\'(1,5). Are they congruent?',
            steps: [
              'Check side lengths of both squares.',
              'ABCD: side = 2. A\'B\'C\'D\': side = 2.',
              'The translation ⟨1, 3⟩ maps ABCD onto A\'B\'C\'D\'.',
              'Since a rigid motion (translation) maps one to the other, they are congruent.',
            ],
            solution: 'Yes, the squares are congruent.',
          },
        ],
      },
      quiz: [
        { id: 'ch4-s4-q1', type: 'multiple-choice', question: 'Which transformations are rigid motions (isometries)?', options: ['Translations only', 'Translations and dilations', 'Translations, reflections, and rotations', 'Reflections and dilations'], correctAnswer: 'Translations, reflections, and rotations', explanation: 'Rigid motions (isometries) preserve size and shape: translations, reflections, and rotations. Dilations change size.' },
        { id: 'ch4-s4-q2', type: 'multiple-choice', question: 'Two figures are congruent if one can be mapped to the other by:', options: ['Any transformation', 'A dilation', 'A rigid motion', 'A stretch'], correctAnswer: 'A rigid motion', explanation: 'Congruence is defined as the existence of a rigid motion (isometry) mapping one figure onto the other.' },
        { id: 'ch4-s4-q3', type: 'multiple-choice', question: 'Which transformation changes the size of a figure?', options: ['Translation', 'Reflection', 'Rotation', 'Dilation'], correctAnswer: 'Dilation', explanation: 'Dilation enlarges or shrinks a figure using a scale factor; it is NOT a rigid motion.' },
        { id: 'ch4-s4-q4', type: 'multiple-choice', question: 'If a rigid motion maps figure A to figure B, then A and B are:', options: ['Similar but not congruent', 'Congruent', 'Similar', 'Neither similar nor congruent'], correctAnswer: 'Congruent', explanation: 'Rigid motions preserve all distances and angles, making the figures congruent.' },
        { id: 'ch4-s4-q5', type: 'short-answer', question: 'Define isometry. List the three types of isometries and explain why dilations are not isometries.', correctAnswer: 'An isometry is a transformation that preserves distance and angle measure. The three types are translations, reflections, and rotations. Dilations are not isometries because they change the size (distances) of the figure.', keywords: ['isometry', 'translation', 'reflection', 'rotation', 'dilation', 'size'], explanation: 'Any transformation that preserves length is an isometry. Dilations multiply all distances by a scale factor, so they do not preserve length unless the scale factor is 1.' },
        { id: 'ch4-s4-q6', type: 'short-answer', question: 'Describe how to determine if two figures in the coordinate plane are congruent using transformations.', correctAnswer: 'Compare the figures\' side lengths and angle measures. Then find a sequence of rigid motions (translations, reflections, and/or rotations) that maps one figure exactly onto the other. If such a sequence exists, the figures are congruent.', keywords: ['rigid motion', 'sequence', 'maps', 'congruent', 'length', 'angle'], explanation: 'The transformation approach provides a dynamic definition of congruence based on mappings rather than just measurements.' },
      ],
    },
    {
      id: 'ch4-s5',
      sectionNumber: '4.5',
      sectionTitle: 'Dilations',
      lesson: {
        objectives: [
          'Identify and perform dilations',
          'Find the scale factor of a dilation',
          'Determine whether a dilation is an enlargement or reduction',
        ],
        keyTerms: [
          { term: 'Dilation', definition: 'A transformation that enlarges or reduces a figure proportionally from a center point using a scale factor.' },
          { term: 'Center of Dilation', definition: 'The fixed point from which all points are expanded or contracted in a dilation.' },
          { term: 'Scale Factor', definition: 'The ratio of the image length to the preimage length; denoted k.' },
          { term: 'Enlargement', definition: 'A dilation with scale factor k > 1; the image is larger than the preimage.' },
          { term: 'Reduction', definition: 'A dilation with scale factor 0 < k < 1; the image is smaller than the preimage.' },
        ],
        theorems: [
          { name: 'Dilation in Coordinate Plane', statement: 'A dilation with center at the origin and scale factor k maps (x, y) to (kx, ky).' },
          { name: 'Dilation Preserves Angles', statement: 'Dilations preserve angle measures but not lengths, producing similar (not necessarily congruent) figures.' },
        ],
        workedExamples: [
          {
            problem: 'Dilate triangle with vertices A(2,4), B(6,4), C(4,8) by scale factor k = 1/2 about the origin.',
            steps: [
              'Multiply each coordinate by k = 1/2.',
              'A\' = (1, 2), B\' = (3, 2), C\' = (2, 4).',
              'Since k < 1, this is a reduction.',
            ],
            solution: 'A\'(1,2), B\'(3,2), C\'(2,4). It is a reduction.',
          },
          {
            problem: 'A segment has length 5 and its image has length 15. Find the scale factor.',
            steps: [
              'Scale factor k = image length / preimage length.',
              'k = 15 / 5 = 3.',
              'Since k > 1, this is an enlargement.',
            ],
            solution: 'k = 3 (enlargement).',
          },
        ],
      },
      quiz: [
        { id: 'ch4-s5-q1', type: 'multiple-choice', question: 'Dilation with center at origin and k = 3. Image of (2, −1) is:', options: ['(5, 2)', '(6, −3)', '(2/3, −1/3)', '(−6, 3)'], correctAnswer: '(6, −3)', explanation: 'k = 3: (2,−1) → (3·2, 3·(−1)) = (6,−3).' },
        { id: 'ch4-s5-q2', type: 'multiple-choice', question: 'A scale factor of 1/4 produces a:', options: ['Enlargement', 'Reduction', 'Reflection', 'Rotation'], correctAnswer: 'Reduction', explanation: 'k = 1/4 < 1, so the image is smaller than the preimage — a reduction.' },
        { id: 'ch4-s5-q3', type: 'multiple-choice', question: 'Which property is NOT preserved by a dilation?', options: ['Angle measure', 'Shape', 'Orientation', 'Length'], correctAnswer: 'Length', explanation: 'Dilations change lengths (by the scale factor) but preserve angles, shape, and orientation.' },
        { id: 'ch4-s5-q4', type: 'multiple-choice', question: 'Original length = 8, image length = 2. What is k?', options: ['4', '1/4', '6', '16'], correctAnswer: '1/4', explanation: 'k = image/preimage = 2/8 = 1/4.' },
        { id: 'ch4-s5-q5', type: 'short-answer', question: 'Dilate rectangle with vertices (0,0), (4,0), (4,2), (0,2) by k = 2 about the origin. State the image vertices.', correctAnswer: '(0,0), (8,0), (8,4), (0,4)', keywords: ['8', '4', 'double', 'origin'], explanation: 'Multiply each coordinate by 2.' },
        { id: 'ch4-s5-q6', type: 'short-answer', question: 'How does a dilation differ from an isometry? Why is it still considered a similarity transformation?', correctAnswer: 'A dilation changes the size of a figure (it is not an isometry), but it preserves shape, angle measures, and ratios of side lengths — making the image similar to the preimage. That is why it is a similarity transformation.', keywords: ['similarity', 'angle', 'ratio', 'size', 'shape'], explanation: 'Isometries preserve size; similarity transformations preserve shape (ratios and angles). Dilations do the latter but not the former.' },
      ],
    },
    {
      id: 'ch4-s6',
      sectionNumber: '4.6',
      sectionTitle: 'Similarity and Transformations',
      lesson: {
        objectives: [
          'Define similarity using transformations',
          'Identify similarity transformations',
          'Describe sequences of transformations that prove figures are similar',
        ],
        keyTerms: [
          { term: 'Similarity Transformation', definition: 'A dilation alone, or a dilation combined with one or more rigid motions; maps a figure to a similar figure.' },
          { term: 'Similar Figures', definition: 'Two figures are similar if one can be mapped to the other by a similarity transformation (dilation + rigid motions).' },
          { term: 'Scale Factor', definition: 'The common ratio of corresponding side lengths of similar figures.' },
        ],
        theorems: [
          { name: 'Similarity Transformation Theorem', statement: 'Two figures are similar if and only if there is a similarity transformation (dilation possibly combined with rigid motions) mapping one to the other.' },
        ],
        workedExamples: [
          {
            problem: 'Triangle ABC with A(0,0), B(4,0), C(0,3) and Triangle A\'B\'C\' with A\'(0,0), B\'(8,0), C\'(0,6). Are they similar? Describe the transformation.',
            steps: [
              'Find the ratio of corresponding sides.',
              'A\'B\'/AB = 8/4 = 2. A\'C\'/AC = 6/3 = 2.',
              'The ratio is constant (k = 2), so a dilation with k = 2 about the origin maps △ABC to △A\'B\'C\'.',
              'The triangles are similar.',
            ],
            solution: '△ABC ~ △A\'B\'C\' with scale factor k = 2. The similarity transformation is a dilation by factor 2 about the origin.',
          },
          {
            problem: 'Describe a similarity transformation mapping a 2×3 rectangle to a 4×6 rectangle.',
            steps: [
              'Check ratios: 4/2 = 2 and 6/3 = 2 — consistent scale factor k = 2.',
              'A dilation by factor 2 about a convenient center maps the smaller rectangle to the larger.',
              'The rectangles are similar.',
            ],
            solution: 'Dilation by k = 2. The rectangles are similar.',
          },
        ],
      },
      quiz: [
        { id: 'ch4-s6-q1', type: 'multiple-choice', question: 'Two figures are similar if one can be mapped to the other by:', options: ['Any transformation', 'A rigid motion only', 'A dilation only', 'A dilation combined with rigid motions'], correctAnswer: 'A dilation combined with rigid motions', explanation: 'Similarity transformations include dilations (alone or combined with translations, reflections, or rotations).' },
        { id: 'ch4-s6-q2', type: 'multiple-choice', question: 'If k = 1 in a dilation, the image is:', options: ['Larger', 'Smaller', 'Congruent to the preimage', 'Not similar'], correctAnswer: 'Congruent to the preimage', explanation: 'k = 1 means no size change — the dilation is the identity, so image ≅ preimage, which is a special case of similarity.' },
        { id: 'ch4-s6-q3', type: 'multiple-choice', question: 'All congruent figures are also:', options: ['Similar', 'Dilations of each other', 'Reflections of each other', 'Neither similar nor congruent'], correctAnswer: 'Similar', explanation: 'Congruent figures have a scale factor of 1, which is a valid dilation. So all congruent figures are similar with k = 1.' },
        { id: 'ch4-s6-q4', type: 'multiple-choice', question: 'Triangle A has sides 3, 4, 5 and Triangle B has sides 6, 8, 10. What is the scale factor from A to B?', options: ['1/2', '2', '3', '5'], correctAnswer: '2', explanation: 'Each side of B is exactly 2 times the corresponding side of A, so k = 2.' },
        { id: 'ch4-s6-q5', type: 'short-answer', question: 'Two rectangles: 3×5 and 9×15. Show they are similar and find the scale factor.', correctAnswer: '9/3 = 3 and 15/5 = 3. The scale factor is k = 3, and since all corresponding sides have the same ratio, the rectangles are similar.', keywords: ['3', 'scale factor', 'ratio', 'similar'], explanation: 'Consistent ratio of 3 across all side pairs confirms similarity with k = 3.' },
        { id: 'ch4-s6-q6', type: 'short-answer', question: 'Explain the relationship between congruence and similarity. Can two figures be similar but not congruent?', correctAnswer: 'Congruence is a special case of similarity where the scale factor equals 1. Yes, figures can be similar without being congruent — as long as the shape is the same but the size is different (k ≠ 1).', keywords: ['congruent', 'similar', 'scale factor 1', 'same shape', 'different size'], explanation: 'Similarity requires the same shape (equal angles, proportional sides). Congruence additionally requires the same size.' },
      ],
    },
  ],
  unitTest: [
    { id: 'ch4-ut-q1', type: 'multiple-choice', question: 'Translate (−2, 5) by ⟨4, −7⟩. Result:', options: ['(2, −2)', '(−6, 12)', '(2, −2)', '(6, 2)'], correctAnswer: '(2, −2)', explanation: '(−2+4, 5+(−7)) = (2, −2).' },
    { id: 'ch4-ut-q2', type: 'multiple-choice', question: 'Reflection of (6, −3) over the y-axis:', options: ['(6, 3)', '(−6, 3)', '(−6, −3)', '(3, 6)'], correctAnswer: '(−6, −3)', explanation: 'Over y-axis: (x,y) → (−x,y) → (−6,−3).' },
    { id: 'ch4-ut-q3', type: 'multiple-choice', question: '90° CCW rotation of (−1, 4) about origin:', options: ['(4, 1)', '(−4, −1)', '(1, −4)', '(−4, 1)'], correctAnswer: '(−4, −1)', explanation: '90° CCW: (x,y)→(−y,x). (−1,4)→(−4,−1).' },
    { id: 'ch4-ut-q4', type: 'multiple-choice', question: 'Dilation by k = 3 of (2, −4):', options: ['(6, −12)', '(5, −1)', '(2/3, −4/3)', '(−6, 12)'], correctAnswer: '(6, −12)', explanation: '(3·2, 3·(−4)) = (6, −12).' },
    { id: 'ch4-ut-q5', type: 'multiple-choice', question: 'Two figures are congruent if one maps to the other by:', options: ['Any transformation', 'A dilation with k ≠ 1', 'A rigid motion', 'A similarity transformation'], correctAnswer: 'A rigid motion', explanation: 'Rigid motions (isometries) produce congruent figures by preserving size and shape.' },
    { id: 'ch4-ut-q6', type: 'short-answer', question: 'Reflect (3, 5) over y = x, then rotate 180° about the origin. State the final image.', correctAnswer: '(3,5) over y=x → (5,3). Rotate 180°: (5,3) → (−5,−3).', keywords: ['−5', '−3', 'reflection', 'rotation'], explanation: 'y=x swap: (5,3). 180°: negate both: (−5,−3).' },
    { id: 'ch4-ut-q7', type: 'short-answer', question: 'A dilation maps a segment of length 12 to a segment of length 4. Is this an enlargement or reduction, and what is k?', correctAnswer: 'It is a reduction. k = 4/12 = 1/3.', keywords: ['1/3', 'reduction', 'scale factor'], explanation: 'k < 1 means the image is smaller than the preimage, making it a reduction.' },
  ],
};
