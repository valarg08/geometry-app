import { Chapter } from '../models/curriculum.model';

export const CHAPTER_11: Chapter = {
  id: 'ch11',
  number: 11,
  title: 'Circumference, Area, and Volume',
  sections: [
    {
      id: 'ch11-s1',
      sectionNumber: '11.1',
      sectionTitle: 'Circumference and Arc Length',
      lesson: {
        objectives: [
          'Find the circumference of circles',
          'Find arc lengths using proportions',
          'Apply circumference and arc length in real-world contexts',
        ],
        keyTerms: [
          { term: 'Circumference', definition: 'The distance around a circle; C = 2πr = πd.' },
          { term: 'Arc Length', definition: 'The actual distance along a circular arc; arc length = (arc°/360°) × 2πr.' },
          { term: 'Pi (π)', definition: 'The ratio of circumference to diameter; π ≈ 3.14159.' },
        ],
        theorems: [
          { name: 'Circumference Formula', statement: 'C = 2πr = πd, where r is radius and d is diameter.' },
          { name: 'Arc Length Formula', statement: 'Arc Length = (arc measure/360°) × 2πr.' },
        ],
        workedExamples: [
          {
            problem: 'Find the circumference of a circle with radius 7 cm.',
            steps: [
              'C = 2πr.',
              'C = 2π(7) = 14π ≈ 43.98 cm.',
            ],
            solution: 'C = 14π ≈ 43.98 cm.',
          },
          {
            problem: 'Find the arc length of a 60° arc in a circle with radius 9.',
            steps: [
              'Arc Length = (60/360) × 2π(9).',
              '= (1/6) × 18π = 3π ≈ 9.42.',
            ],
            solution: 'Arc length = 3π ≈ 9.42.',
          },
        ],
      },
      quiz: [
        { id: 'ch11-s1-q1', type: 'multiple-choice', question: 'Circumference of a circle with radius 5:', options: ['5π', '10π', '25π', '50π'], correctAnswer: '10π', explanation: 'C = 2πr = 2π(5) = 10π.' },
        { id: 'ch11-s1-q2', type: 'multiple-choice', question: 'Arc length for 90° arc in circle with radius 4:', options: ['π', '2π', '4π', '8π'], correctAnswer: '2π', explanation: '(90/360)×2π(4) = (1/4)(8π) = 2π.' },
        { id: 'ch11-s1-q3', type: 'multiple-choice', question: 'A circle has diameter 14. Circumference = ?', options: ['7π', '14π', '28π', '49π'], correctAnswer: '14π', explanation: 'C = πd = π(14) = 14π.' },
        { id: 'ch11-s1-q4', type: 'multiple-choice', question: '180° arc in circle with r=6 has arc length:', options: ['3π', '6π', '9π', '12π'], correctAnswer: '6π', explanation: '(180/360)×2π(6) = (1/2)(12π) = 6π. This is half the circumference.' },
        { id: 'ch11-s1-q5', type: 'short-answer', question: 'Find the arc length of a 120° arc in a circle with radius 15.', correctAnswer: '10π ≈ 31.42', keywords: ['10π', '120', '15', 'arc length'], explanation: '(120/360)×2π(15) = (1/3)(30π) = 10π.' },
        { id: 'ch11-s1-q6', type: 'short-answer', question: 'A wheel has radius 2 ft. How many rotations does it make to travel 100 feet?', correctAnswer: '100/(4π) ≈ 7.96 rotations', keywords: ['7.96', 'circumference', '4π', 'rotations'], explanation: 'Each rotation covers one circumference = 4π ft. Rotations = 100/(4π) ≈ 7.96.' },
      ],
    },
    {
      id: 'ch11-s2',
      sectionNumber: '11.2',
      sectionTitle: 'Areas of Circles and Sectors',
      lesson: {
        objectives: [
          'Find the area of circles',
          'Find the area of sectors',
          'Apply circle area formulas to real problems',
        ],
        keyTerms: [
          { term: 'Area of a Circle', definition: 'A = πr².' },
          { term: 'Sector', definition: 'A pie-slice-shaped region bounded by two radii and an arc.' },
          { term: 'Area of a Sector', definition: 'Area = (arc°/360°) × πr².' },
        ],
        theorems: [
          { name: 'Area of a Circle', statement: 'A = πr², where r is the radius.' },
          { name: 'Area of a Sector', statement: 'Area of sector = (central angle/360°) × πr².' },
        ],
        workedExamples: [
          {
            problem: 'Find the area of a circle with radius 8.',
            steps: [
              'A = πr² = π(8)² = 64π ≈ 201.06.',
            ],
            solution: 'A = 64π ≈ 201.06 square units.',
          },
          {
            problem: 'Find the area of a sector with central angle 45° and radius 6.',
            steps: [
              'Sector area = (45/360) × π(6)².',
              '= (1/8) × 36π = 4.5π ≈ 14.14.',
            ],
            solution: 'Sector area = 4.5π ≈ 14.14.',
          },
        ],
      },
      quiz: [
        { id: 'ch11-s2-q1', type: 'multiple-choice', question: 'Area of a circle with radius 10:', options: ['10π', '20π', '100π', '50π'], correctAnswer: '100π', explanation: 'A = πr² = π(10)² = 100π.' },
        { id: 'ch11-s2-q2', type: 'multiple-choice', question: 'Sector with 90° central angle, r=4. Area = ?', options: ['2π', '4π', '8π', '16π'], correctAnswer: '4π', explanation: '(90/360)×π(4)² = (1/4)(16π) = 4π.' },
        { id: 'ch11-s2-q3', type: 'multiple-choice', question: 'A circle has diameter 10. Area = ?', options: ['10π', '25π', '50π', '100π'], correctAnswer: '25π', explanation: 'r=5. A = π(5)² = 25π.' },
        { id: 'ch11-s2-q4', type: 'multiple-choice', question: 'Sector is 1/3 of a circle with r=6. Area = ?', options: ['6π', '12π', '18π', '36π'], correctAnswer: '12π', explanation: '(1/3)×π(6)² = (1/3)(36π) = 12π.' },
        { id: 'ch11-s2-q5', type: 'short-answer', question: 'Find the area of a sector with a 150° angle and radius 12.', correctAnswer: '60π ≈ 188.5', keywords: ['60π', '150', '12', 'sector'], explanation: '(150/360)×π(12)² = (5/12)(144π) = 60π.' },
        { id: 'ch11-s2-q6', type: 'short-answer', question: 'Explain how the sector area formula is a fraction of the circle\'s area.', correctAnswer: 'A sector is a fraction of the full circle equal to (central angle/360°). So its area is that same fraction of the total circle area πr². Area of sector = (angle/360°)×πr².', keywords: ['fraction', 'central angle', '360', 'πr²'], explanation: 'The sector\'s angle is the same fraction of 360° as the sector is of the full circle.' },
      ],
    },
    {
      id: 'ch11-s3',
      sectionNumber: '11.3',
      sectionTitle: 'Areas of Polygons',
      lesson: {
        objectives: [
          'Find areas of triangles, trapezoids, rhombuses, and kites',
          'Find areas of regular polygons using the apothem',
          'Apply polygon area formulas to composite figures',
        ],
        keyTerms: [
          { term: 'Apothem', definition: 'The perpendicular distance from the center of a regular polygon to a side.' },
          { term: 'Area of Regular Polygon', definition: 'A = ½ × perimeter × apothem.' },
          { term: 'Area of Trapezoid', definition: 'A = ½(b₁ + b₂)h, where b₁, b₂ are the bases and h is the height.' },
          { term: 'Area of Rhombus or Kite', definition: 'A = ½d₁d₂, where d₁, d₂ are the diagonals.' },
        ],
        theorems: [
          { name: 'Area of a Regular Polygon', statement: 'A = ½ap, where a is the apothem and p is the perimeter.' },
          { name: 'Area of a Trapezoid', statement: 'A = ½(b₁+b₂)h.' },
          { name: 'Area of a Rhombus/Kite', statement: 'A = ½d₁d₂ where d₁ and d₂ are the diagonals.' },
        ],
        workedExamples: [
          {
            problem: 'Find the area of a regular hexagon with side length 6 and apothem 3√3.',
            steps: [
              'Perimeter = 6 × 6 = 36.',
              'A = ½ × a × p = ½ × 3√3 × 36 = 54√3 ≈ 93.53.',
            ],
            solution: 'A = 54√3 ≈ 93.53 square units.',
          },
          {
            problem: 'Find the area of a trapezoid with bases 8 and 14 and height 5.',
            steps: [
              'A = ½(b₁ + b₂)h = ½(8 + 14)(5).',
              '= ½(22)(5) = 55.',
            ],
            solution: 'A = 55 square units.',
          },
        ],
      },
      quiz: [
        { id: 'ch11-s3-q1', type: 'multiple-choice', question: 'Trapezoid: bases 6 and 10, height 4. Area = ?', options: ['32', '40', '48', '64'], correctAnswer: '32', explanation: '½(6+10)(4) = ½(16)(4) = 32.' },
        { id: 'ch11-s3-q2', type: 'multiple-choice', question: 'Rhombus diagonals 8 and 12. Area = ?', options: ['24', '48', '96', '20'], correctAnswer: '48', explanation: 'A = ½d₁d₂ = ½(8)(12) = 48.' },
        { id: 'ch11-s3-q3', type: 'multiple-choice', question: 'Regular polygon with perimeter 40 and apothem 5. Area = ?', options: ['50', '100', '200', '400'], correctAnswer: '100', explanation: 'A = ½ap = ½(5)(40) = 100.' },
        { id: 'ch11-s3-q4', type: 'multiple-choice', question: 'Kite with diagonals 9 and 14. Area = ?', options: ['45', '63', '126', '23'], correctAnswer: '63', explanation: 'A = ½d₁d₂ = ½(9)(14) = 63.' },
        { id: 'ch11-s3-q5', type: 'short-answer', question: 'Find the area of a regular octagon with perimeter 48 and apothem 7.2.', correctAnswer: 'A = ½(7.2)(48) = 172.8', keywords: ['172.8', 'apothem', 'perimeter', '48', '7.2'], explanation: 'A = ½ap = ½(7.2)(48) = 172.8 square units.' },
        { id: 'ch11-s3-q6', type: 'short-answer', question: 'Explain why the area of a regular polygon formula A=½ap makes sense intuitively.', correctAnswer: 'A regular polygon can be divided into congruent triangles by connecting the center to each vertex. Each triangle has base = one side length and height = apothem. Area of each = ½(side)(apothem). Total area = n × ½(side)(a) = ½(na)(a) = ½(perimeter)(apothem).', keywords: ['triangles', 'apothem', 'perimeter', 'center', 'base'], explanation: 'The apothem is the common height of all n triangles; multiplying by perimeter (sum of all bases) gives total area.' },
      ],
    },
    {
      id: 'ch11-s4',
      sectionNumber: '11.4',
      sectionTitle: '3-Dimensional Figures',
      lesson: {
        objectives: [
          'Identify and classify polyhedra and other 3D figures',
          'Identify edges, faces, and vertices of polyhedra',
          'Apply Euler\'s Formula to polyhedra',
        ],
        keyTerms: [
          { term: 'Polyhedron', definition: 'A solid bounded by flat polygonal faces.' },
          { term: 'Face', definition: 'A flat polygon that forms part of the surface of a polyhedron.' },
          { term: 'Edge', definition: 'The line segment where two faces of a polyhedron meet.' },
          { term: 'Vertex', definition: 'A point where three or more edges of a polyhedron meet.' },
          { term: 'Prism', definition: 'A polyhedron with two congruent, parallel bases and rectangular lateral faces.' },
          { term: 'Pyramid', definition: 'A polyhedron with a polygonal base and triangular faces meeting at a single apex.' },
          { term: 'Euler\'s Formula', definition: 'For any convex polyhedron: V − E + F = 2, where V=vertices, E=edges, F=faces.' },
        ],
        theorems: [
          { name: 'Euler\'s Formula', statement: 'For any convex polyhedron: Vertices − Edges + Faces = 2.' },
        ],
        workedExamples: [
          {
            problem: 'A rectangular prism has 8 vertices and 12 edges. How many faces does it have?',
            steps: [
              'Apply Euler\'s Formula: V − E + F = 2.',
              '8 − 12 + F = 2.',
              'F = 6.',
            ],
            solution: 'A rectangular prism has 6 faces.',
          },
        ],
      },
      quiz: [
        { id: 'ch11-s4-q1', type: 'multiple-choice', question: 'Euler\'s Formula is V − E + F = ?', options: ['0', '1', '2', '3'], correctAnswer: '2', explanation: 'For any convex polyhedron, V − E + F = 2 (Euler\'s Formula).' },
        { id: 'ch11-s4-q2', type: 'multiple-choice', question: 'A triangular prism has ___ faces.', options: ['3', '4', '5', '6'], correctAnswer: '5', explanation: 'Triangular prism: 2 triangular bases + 3 rectangular lateral faces = 5 faces.' },
        { id: 'ch11-s4-q3', type: 'multiple-choice', question: 'A square pyramid has how many edges?', options: ['4', '6', '8', '10'], correctAnswer: '8', explanation: 'Square pyramid: 4 base edges + 4 lateral edges = 8 edges.' },
        { id: 'ch11-s4-q4', type: 'multiple-choice', question: 'Which 3D figure has a circular base and a single apex?', options: ['Prism', 'Cylinder', 'Cone', 'Sphere'], correctAnswer: 'Cone', explanation: 'A cone has one circular base and an apex (a single point at the top).' },
        { id: 'ch11-s4-q5', type: 'short-answer', question: 'A polyhedron has 10 vertices and 15 edges. Use Euler\'s Formula to find the number of faces.', correctAnswer: 'F = 2 − V + E = 2 − 10 + 15 = 7 faces.', keywords: ['7', 'Euler', '10', '15', 'faces'], explanation: 'V−E+F=2 → 10−15+F=2 → F=7.' },
        { id: 'ch11-s4-q6', type: 'short-answer', question: 'Describe the difference between a prism and a pyramid in terms of their faces and bases.', correctAnswer: 'A prism has two congruent, parallel polygonal bases and rectangular lateral faces. A pyramid has one polygonal base and triangular lateral faces that meet at a single apex.', keywords: ['prism', 'pyramid', 'two bases', 'one base', 'triangular faces', 'rectangular faces'], explanation: 'Prisms have two bases; pyramids have one. Prism lateral faces are rectangles; pyramid lateral faces are triangles.' },
      ],
    },
    {
      id: 'ch11-s5',
      sectionNumber: '11.5',
      sectionTitle: 'Volumes of Prisms and Cylinders',
      lesson: {
        objectives: [
          'Find volumes of prisms',
          'Find volumes of cylinders',
          'Apply Cavalieri\'s Principle',
        ],
        keyTerms: [
          { term: 'Volume', definition: 'The amount of 3D space enclosed by a solid, measured in cubic units.' },
          { term: 'Cavalieri\'s Principle', definition: 'If two solids have the same height and equal cross-sectional areas at every level, they have the same volume.' },
          { term: 'Lateral Area', definition: 'The area of all non-base faces of a prism or cylinder.' },
        ],
        theorems: [
          { name: 'Volume of a Prism', statement: 'V = Bh, where B is the area of the base and h is the height.' },
          { name: 'Volume of a Cylinder', statement: 'V = πr²h, where r is the base radius and h is the height.' },
        ],
        workedExamples: [
          {
            problem: 'Find the volume of a rectangular prism 5×4×6.',
            steps: [
              'V = Bh. Base area = 5 × 4 = 20.',
              'V = 20 × 6 = 120.',
            ],
            solution: 'V = 120 cubic units.',
          },
          {
            problem: 'Find the volume of a cylinder with radius 3 and height 10.',
            steps: [
              'V = πr²h = π(3)²(10) = 90π ≈ 282.74.',
            ],
            solution: 'V = 90π ≈ 282.74 cubic units.',
          },
        ],
      },
      quiz: [
        { id: 'ch11-s5-q1', type: 'multiple-choice', question: 'Volume of a rectangular prism 6×3×5:', options: ['14', '63', '90', '45'], correctAnswer: '90', explanation: 'V = 6×3×5 = 90.' },
        { id: 'ch11-s5-q2', type: 'multiple-choice', question: 'Volume of a cylinder r=5, h=4:', options: ['20π', '40π', '100π', '80π'], correctAnswer: '100π', explanation: 'V = πr²h = π(25)(4) = 100π.' },
        { id: 'ch11-s5-q3', type: 'multiple-choice', question: 'V = Bh. If B = 24 and h = 7, V = ?', options: ['31', '168', '48', '98'], correctAnswer: '168', explanation: 'V = 24 × 7 = 168.' },
        { id: 'ch11-s5-q4', type: 'multiple-choice', question: 'A cylinder has volume 200π and radius 5. Height = ?', options: ['4', '6', '8', '10'], correctAnswer: '8', explanation: '200π = π(5²)h = 25πh → h = 200/25 = 8.' },
        { id: 'ch11-s5-q5', type: 'short-answer', question: 'A triangular prism has a triangular base with base 6 and height 4, and prism height 10. Find the volume.', correctAnswer: 'V = Bh = ½(6)(4)×10 = 12×10 = 120', keywords: ['120', 'triangle', 'base area', '12', '10'], explanation: 'Base area = ½bh = ½(6)(4) = 12. Volume = 12 × 10 = 120.' },
        { id: 'ch11-s5-q6', type: 'short-answer', question: 'State Cavalieri\'s Principle and give an example of two solids it relates.', correctAnswer: 'Cavalieri\'s Principle: if two solids have the same height and equal cross-sectional areas at every corresponding height, they have equal volumes. Example: a right cylinder and an oblique cylinder with the same radius and height have the same volume.', keywords: ['Cavalieri', 'cross-section', 'height', 'oblique', 'right cylinder'], explanation: 'This principle explains why the volume formula V=Bh works for oblique (slanted) prisms and cylinders too.' },
      ],
    },
    {
      id: 'ch11-s6',
      sectionNumber: '11.6',
      sectionTitle: 'Volumes of Pyramids and Cones',
      lesson: {
        objectives: [
          'Find volumes of pyramids',
          'Find volumes of cones',
          'Compare volumes of pyramids/cones with prisms/cylinders',
        ],
        keyTerms: [
          { term: 'Volume of a Pyramid', definition: 'V = (1/3)Bh, where B is the base area and h is the height.' },
          { term: 'Volume of a Cone', definition: 'V = (1/3)πr²h.' },
          { term: 'Apex', definition: 'The single point at the top of a pyramid or cone.' },
        ],
        theorems: [
          { name: 'Volume of a Pyramid', statement: 'V = (1/3)Bh.' },
          { name: 'Volume of a Cone', statement: 'V = (1/3)πr²h.' },
          { name: 'Pyramid/Prism Relationship', statement: 'The volume of a pyramid is 1/3 the volume of a prism with the same base and height.' },
        ],
        workedExamples: [
          {
            problem: 'Find the volume of a square pyramid with base side 6 and height 9.',
            steps: [
              'Base area B = 6² = 36.',
              'V = (1/3)Bh = (1/3)(36)(9) = 108.',
            ],
            solution: 'V = 108 cubic units.',
          },
          {
            problem: 'Find the volume of a cone with radius 4 and height 12.',
            steps: [
              'V = (1/3)πr²h = (1/3)π(16)(12) = 64π ≈ 201.06.',
            ],
            solution: 'V = 64π ≈ 201.06 cubic units.',
          },
        ],
      },
      quiz: [
        { id: 'ch11-s6-q1', type: 'multiple-choice', question: 'Volume of a cone with r=3, h=7:', options: ['21π', '63π', '7π', '63π/3'], correctAnswer: '21π', explanation: 'V = (1/3)π(9)(7) = (1/3)(63π) = 21π.' },
        { id: 'ch11-s6-q2', type: 'multiple-choice', question: 'A pyramid has the same base and height as a prism. The pyramid\'s volume is ___ the prism\'s.', options: ['Equal to', 'Twice', '1/2', '1/3'], correctAnswer: '1/3', explanation: 'V(pyramid) = (1/3) × V(prism with same base and height).' },
        { id: 'ch11-s6-q3', type: 'multiple-choice', question: 'Square pyramid: base side 5, height 12. Volume = ?', options: ['75', '100', '125', '300'], correctAnswer: '100', explanation: 'B=25. V=(1/3)(25)(12)=100.' },
        { id: 'ch11-s6-q4', type: 'multiple-choice', question: 'Volume formula for cone compared to cylinder (same r and h):', options: ['Equal', '3 times cylinder', '1/3 cylinder', '2/3 cylinder'], correctAnswer: '1/3 cylinder', explanation: 'Cone = (1/3)πr²h = (1/3) × cylinder volume.' },
        { id: 'ch11-s6-q5', type: 'short-answer', question: 'A cone has volume 96π and radius 6. Find the height.', correctAnswer: 'h = 8', keywords: ['8', 'height', 'cone', '96π', '6'], explanation: '96π = (1/3)π(36)h = 12πh → h = 96/12 = 8.' },
        { id: 'ch11-s6-q6', type: 'short-answer', question: 'Explain why the volume of a pyramid is 1/3 the volume of the corresponding prism.', correctAnswer: 'Three identical pyramids can be fit together to form a prism with the same base and height. This shows the prism holds exactly 3 pyramids, so each pyramid is 1/3 of the prism. The same argument applies to cones and cylinders.', keywords: ['three', 'prism', '1/3', 'fit', 'demonstration'], explanation: 'This can be shown by physically fitting three pyramids into one prism with the same base and height.' },
      ],
    },
    {
      id: 'ch11-s7',
      sectionNumber: '11.7',
      sectionTitle: 'Surface Areas and Volumes of Spheres',
      lesson: {
        objectives: [
          'Find surface areas of spheres',
          'Find volumes of spheres',
          'Apply sphere formulas to real-world problems',
        ],
        keyTerms: [
          { term: 'Sphere', definition: 'The set of all points in space equidistant from a center point; a 3D circle.' },
          { term: 'Great Circle', definition: 'The largest cross-section of a sphere, passing through the center.' },
          { term: 'Surface Area of Sphere', definition: 'SA = 4πr².' },
          { term: 'Volume of Sphere', definition: 'V = (4/3)πr³.' },
        ],
        theorems: [
          { name: 'Surface Area of a Sphere', statement: 'SA = 4πr².' },
          { name: 'Volume of a Sphere', statement: 'V = (4/3)πr³.' },
        ],
        workedExamples: [
          {
            problem: 'Find the surface area and volume of a sphere with radius 6.',
            steps: [
              'SA = 4πr² = 4π(36) = 144π ≈ 452.39.',
              'V = (4/3)πr³ = (4/3)π(216) = 288π ≈ 904.78.',
            ],
            solution: 'SA = 144π ≈ 452.39; V = 288π ≈ 904.78.',
          },
          {
            problem: 'A sphere has surface area 100π. Find its radius and volume.',
            steps: [
              'SA = 4πr² = 100π → r² = 25 → r = 5.',
              'V = (4/3)π(5)³ = (4/3)(125π) = 500π/3 ≈ 523.6.',
            ],
            solution: 'r = 5; V = 500π/3 ≈ 523.6.',
          },
        ],
      },
      quiz: [
        { id: 'ch11-s7-q1', type: 'multiple-choice', question: 'Surface area of a sphere with r=3:', options: ['9π', '12π', '27π', '36π'], correctAnswer: '36π', explanation: 'SA = 4πr² = 4π(9) = 36π.' },
        { id: 'ch11-s7-q2', type: 'multiple-choice', question: 'Volume of a sphere with r=3:', options: ['9π', '12π', '27π', '36π'], correctAnswer: '36π', explanation: 'V = (4/3)πr³ = (4/3)π(27) = 36π.' },
        { id: 'ch11-s7-q3', type: 'multiple-choice', question: 'A sphere has diameter 10. Volume = ?', options: ['(500/3)π', '100π', '(250/3)π', '1000π'], correctAnswer: '(500/3)π', explanation: 'r=5. V=(4/3)π(125)=500π/3.' },
        { id: 'ch11-s7-q4', type: 'multiple-choice', question: 'SA = 4πr². If r doubles, SA becomes:', options: ['Twice as large', '4 times as large', '8 times as large', 'Same'], correctAnswer: '4 times as large', explanation: 'SA ∝ r². Doubling r: SA = 4π(2r)² = 4πr²×4. SA is 4 times larger.' },
        { id: 'ch11-s7-q5', type: 'short-answer', question: 'Find the volume of a sphere with surface area 196π.', correctAnswer: 'r=7. V=(4/3)π(343)=1372π/3≈1436.8', keywords: ['7', '1372π/3', 'surface area', '196π', 'volume'], explanation: '4πr²=196π → r²=49 → r=7. V=(4/3)π(7³)=(4/3)(343π)=1372π/3.' },
        { id: 'ch11-s7-q6', type: 'short-answer', question: 'Compare the formulas for SA and Volume of a sphere. What is notable about how they relate to r?', correctAnswer: 'SA = 4πr² (depends on r squared — a 2D measurement on the surface). V = (4/3)πr³ (depends on r cubed — a 3D measurement of space). Notably, dV/dr = 4πr² = SA, meaning the surface area is the derivative of the volume with respect to r.', keywords: ['r squared', 'r cubed', 'surface', 'volume', 'derivative'], explanation: 'This calculus connection (dV/dr = SA) holds for spheres and shows a beautiful geometric relationship.' },
      ],
    },
  ],
  unitTest: [
    { id: 'ch11-ut-q1', type: 'multiple-choice', question: 'Circumference of a circle with r=9:', options: ['9π', '18π', '81π', '36π'], correctAnswer: '18π', explanation: 'C=2πr=18π.' },
    { id: 'ch11-ut-q2', type: 'multiple-choice', question: 'Area of sector: 120° central angle, r=6.', options: ['6π', '12π', '24π', '36π'], correctAnswer: '12π', explanation: '(120/360)×π(36) = (1/3)(36π) = 12π.' },
    { id: 'ch11-ut-q3', type: 'multiple-choice', question: 'Trapezoid: bases 7 and 13, height 6. Area = ?', options: ['30', '60', '84', '120'], correctAnswer: '60', explanation: '½(7+13)(6) = ½(20)(6) = 60.' },
    { id: 'ch11-ut-q4', type: 'multiple-choice', question: 'Prism volume: rectangular base 4×5, height 8.', options: ['17', '120', '160', '80'], correctAnswer: '160', explanation: 'V = 4×5×8 = 160.' },
    { id: 'ch11-ut-q5', type: 'multiple-choice', question: 'Sphere with r=4: Volume = ?', options: ['16π', '64π/3', '256π/3', '64π'], correctAnswer: '256π/3', explanation: 'V=(4/3)πr³=(4/3)π(64)=256π/3.' },
    { id: 'ch11-ut-q6', type: 'short-answer', question: 'Find the volume of a cone with radius 6 and height 14.', correctAnswer: 'V = (1/3)π(36)(14) = 168π ≈ 527.8', keywords: ['168π', 'cone', '6', '14'], explanation: 'V=(1/3)πr²h=(1/3)π(36)(14)=168π.' },
    { id: 'ch11-ut-q7', type: 'short-answer', question: 'A sphere has volume 972π. Find its radius and surface area.', correctAnswer: 'r=9; SA=324π', keywords: ['9', '324π', 'sphere', 'radius', 'surface area'], explanation: '972π=(4/3)πr³ → r³=729 → r=9. SA=4π(81)=324π.' },
  ],
};
