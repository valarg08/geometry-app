import { Chapter } from '../models/curriculum.model';

export const CHAPTER_2: Chapter = {
  id: 'ch2',
  number: 2,
  title: 'Reasoning and Proofs',
  sections: [
    {
      id: 'ch2-s1',
      sectionNumber: '2.1',
      sectionTitle: 'Conditional Statements',
      lesson: {
        objectives: [
          'Identify and write conditional statements',
          'Write the converse, inverse, and contrapositive of a conditional',
          'Determine the truth value of a conditional and its related statements',
        ],
        keyTerms: [
          { term: 'Conditional Statement', definition: 'An if-then statement of the form "If p, then q," where p is the hypothesis and q is the conclusion.' },
          { term: 'Hypothesis', definition: 'The "if" part of a conditional statement (p).' },
          { term: 'Conclusion', definition: 'The "then" part of a conditional statement (q).' },
          { term: 'Converse', definition: 'The statement formed by switching the hypothesis and conclusion: "If q, then p."' },
          { term: 'Inverse', definition: 'The statement formed by negating both the hypothesis and conclusion: "If not p, then not q."' },
          { term: 'Contrapositive', definition: 'The statement formed by switching AND negating both parts: "If not q, then not p." A conditional and its contrapositive always have the same truth value.' },
          { term: 'Biconditional', definition: 'A statement that is true when both the conditional and its converse are true: "p if and only if q."' },
        ],
        theorems: [
          { name: 'Contrapositive Equivalence', statement: 'A conditional statement and its contrapositive are logically equivalent — they always have the same truth value.' },
          { name: 'Biconditional Truth', statement: 'A biconditional (p ↔ q) is true if and only if both the conditional (p → q) and its converse (q → p) are true.' },
        ],
        workedExamples: [
          {
            problem: 'Write the converse, inverse, and contrapositive of: "If it is raining, then the ground is wet."',
            steps: [
              'Identify p (hypothesis): "it is raining."',
              'Identify q (conclusion): "the ground is wet."',
              'Converse (If q, then p): "If the ground is wet, then it is raining."',
              'Inverse (If not p, then not q): "If it is not raining, then the ground is not wet."',
              'Contrapositive (If not q, then not p): "If the ground is not wet, then it is not raining."',
            ],
            solution: 'Converse: "If the ground is wet, then it is raining." Inverse: "If it is not raining, then the ground is not wet." Contrapositive: "If the ground is not wet, then it is not raining."',
          },
          {
            problem: 'Write "An angle is a right angle if and only if it measures 90°" as a conditional and its converse.',
            steps: [
              'Biconditionals contain two conditionals.',
              'Conditional: "If an angle is a right angle, then it measures 90°."',
              'Converse: "If an angle measures 90°, then it is a right angle."',
              'Both are true, so the biconditional is valid.',
            ],
            solution: 'Conditional: If an angle is a right angle, then it measures 90°. Converse: If an angle measures 90°, then it is a right angle.',
          },
        ],
      },
      quiz: [
        { id: 'ch2-s1-q1', type: 'multiple-choice', question: 'In the statement "If it snows, then school is cancelled," what is the hypothesis?', options: ['School is cancelled', 'It snows', 'It does not snow', 'School is not cancelled'], correctAnswer: 'It snows', explanation: 'The hypothesis is the "if" part of a conditional statement.' },
        { id: 'ch2-s1-q2', type: 'multiple-choice', question: 'What is the converse of "If p, then q"?', options: ['If q, then p', 'If not p, then not q', 'If not q, then not p', 'If p, then not q'], correctAnswer: 'If q, then p', explanation: 'The converse swaps the hypothesis and conclusion: If q, then p.' },
        { id: 'ch2-s1-q3', type: 'multiple-choice', question: 'A conditional and which related statement always share the same truth value?', options: ['Converse', 'Inverse', 'Contrapositive', 'Biconditional'], correctAnswer: 'Contrapositive', explanation: 'A conditional and its contrapositive are logically equivalent.' },
        { id: 'ch2-s1-q4', type: 'multiple-choice', question: 'A biconditional "p if and only if q" is true when:', options: ['p is true', 'q is false', 'both p→q and q→p are true', 'p is false and q is true'], correctAnswer: 'both p→q and q→p are true', explanation: 'A biconditional is true exactly when both the conditional and its converse are true.' },
        { id: 'ch2-s1-q5', type: 'short-answer', question: 'Write the contrapositive of: "If a polygon is a triangle, then it has three sides."', correctAnswer: 'If a polygon does not have three sides, then it is not a triangle.', keywords: ['not', 'three sides', 'triangle', 'contrapositive'], explanation: 'Contrapositive: negate and switch. Hypothesis becomes "does not have three sides," conclusion becomes "is not a triangle."' },
        { id: 'ch2-s1-q6', type: 'short-answer', question: 'Give a counterexample to disprove the converse of "If an animal is a dog, then it has four legs."', correctAnswer: 'The converse is "If an animal has four legs, then it is a dog." A counterexample is a cat or a horse — they have four legs but are not dogs.', keywords: ['cat', 'four legs', 'not a dog', 'counterexample'], explanation: 'A counterexample is a single case where the hypothesis is true but the conclusion is false, proving the statement is not always true.' },
      ],
    },
    {
      id: 'ch2-s2',
      sectionNumber: '2.2',
      sectionTitle: 'Inductive and Deductive Reasoning',
      lesson: {
        objectives: [
          'Distinguish between inductive and deductive reasoning',
          'Use inductive reasoning to identify patterns and form conjectures',
          'Use deductive reasoning to verify conjectures',
        ],
        keyTerms: [
          { term: 'Inductive Reasoning', definition: 'The process of finding a pattern in specific cases and making a conjecture for the general case.' },
          { term: 'Conjecture', definition: 'An unproven statement based on observations from a pattern.' },
          { term: 'Counterexample', definition: 'A specific case that shows a conjecture is false.' },
          { term: 'Deductive Reasoning', definition: 'The process of using logic and proven statements to draw a conclusion from general rules.' },
          { term: 'Law of Detachment', definition: 'If p → q is true and p is true, then q must be true.' },
          { term: 'Law of Syllogism', definition: 'If p → q and q → r are true, then p → r is true.' },
        ],
        theorems: [
          { name: 'Law of Detachment', statement: 'If the conditional p → q is true and p (the hypothesis) is true, then q (the conclusion) is true.' },
          { name: 'Law of Syllogism', statement: 'If p → q and q → r are both true conditionals, then p → r is also true.' },
        ],
        workedExamples: [
          {
            problem: 'Use the Law of Syllogism: "If you live in Denver, then you live in Colorado." and "If you live in Colorado, then you live in the USA." Conclude?',
            steps: [
              'Identify: p = live in Denver, q = live in Colorado, r = live in USA.',
              'We have p → q and q → r.',
              'By the Law of Syllogism: p → r.',
              'Conclusion: "If you live in Denver, then you live in the USA."',
            ],
            solution: '"If you live in Denver, then you live in the USA."',
          },
          {
            problem: 'Find a counterexample to the conjecture: "If x² = 9, then x = 3."',
            steps: [
              'We need a value of x where x² = 9 but x ≠ 3.',
              'Try x = −3: (−3)² = 9. ✓ But −3 ≠ 3.',
              'This is a valid counterexample.',
            ],
            solution: 'Counterexample: x = −3. Then x² = 9 but x ≠ 3, so the conjecture is false.',
          },
        ],
      },
      quiz: [
        { id: 'ch2-s2-q1', type: 'multiple-choice', question: 'Which type of reasoning draws a general conclusion from specific examples?', options: ['Deductive', 'Inductive', 'Conditional', 'Algebraic'], correctAnswer: 'Inductive', explanation: 'Inductive reasoning observes specific cases and generalizes to form a conjecture.' },
        { id: 'ch2-s2-q2', type: 'multiple-choice', question: 'Given "If it is Friday, then we eat pizza" and "It is Friday," what can you conclude?', options: ['We eat pizza', 'It is not Friday', 'We do not eat pizza', 'Nothing'], correctAnswer: 'We eat pizza', explanation: 'Law of Detachment: if p → q is true and p is true, then q is true.' },
        { id: 'ch2-s2-q3', type: 'multiple-choice', question: 'One counterexample is enough to prove a conjecture is:', options: ['True', 'False', 'Sometimes true', 'Always true'], correctAnswer: 'False', explanation: 'A single counterexample is sufficient to disprove any conjecture.' },
        { id: 'ch2-s2-q4', type: 'multiple-choice', question: 'Which law links p→q and q→r to conclude p→r?', options: ['Law of Detachment', 'Law of Syllogism', 'Contrapositive Law', 'Inductive Law'], correctAnswer: 'Law of Syllogism', explanation: 'The Law of Syllogism chains two conditionals: if the conclusion of one matches the hypothesis of the next, you can form a new conditional.' },
        { id: 'ch2-s2-q5', type: 'short-answer', question: 'Provide a counterexample to disprove: "If a number is even, then it is divisible by 4."', correctAnswer: 'Counterexample: 6 is even but 6 ÷ 4 = 1.5, so it is not divisible by 4.', keywords: ['6', 'even', 'not divisible', 'counterexample'], explanation: '6 (or 2, 10, 14, etc.) are even but not divisible by 4.' },
        { id: 'ch2-s2-q6', type: 'short-answer', question: 'Use the Law of Syllogism: "If you exercise, then you stay healthy" and "If you stay healthy, then you live longer." Write the conclusion.', correctAnswer: 'If you exercise, then you live longer.', keywords: ['exercise', 'longer', 'syllogism', 'chain'], explanation: 'Chain the two conditionals: p = exercise, q = stay healthy, r = live longer. Result: If you exercise, then you live longer.' },
      ],
    },
    {
      id: 'ch2-s3',
      sectionNumber: '2.3',
      sectionTitle: 'Postulates and Diagrams',
      lesson: {
        objectives: [
          'Identify postulates using diagrams',
          'Sketch and interpret diagrams based on given information',
          'Use postulates to make valid geometric conclusions',
        ],
        keyTerms: [
          { term: 'Postulate', definition: 'A rule that is accepted without proof; also called an axiom.' },
          { term: 'Theorem', definition: 'A rule that can be proved using postulates, definitions, and previously proved theorems.' },
          { term: 'Undefined Terms', definition: 'The basic terms (point, line, plane) that are not formally defined but are understood intuitively.' },
          { term: 'Intersection', definition: 'The set of points that two or more figures have in common.' },
        ],
        theorems: [
          { name: 'Postulate 2.1', statement: 'If two lines intersect, then their intersection is exactly one point.' },
          { name: 'Postulate 2.2', statement: 'If two planes intersect, then their intersection is a line.' },
          { name: 'Postulate 2.3', statement: 'Through a line and a point not on the line, there exists exactly one plane.' },
        ],
        workedExamples: [
          {
            problem: 'Two planes intersect. What do we know about their intersection?',
            steps: [
              'Apply Postulate 2.2: If two planes intersect, then their intersection is a line.',
              'The intersection is exactly one line, not a point or a plane.',
            ],
            solution: 'The two planes intersect in exactly one line.',
          },
          {
            problem: 'Line ℓ lies in plane P and point Q is not on plane P. What can you determine?',
            steps: [
              'We have a line and a point not on the same plane.',
              'Apply Postulate 2.3: through a line and a point not on the line, there is exactly one plane.',
              'There is exactly one plane containing line ℓ and point Q.',
            ],
            solution: 'Exactly one plane contains line ℓ and point Q.',
          },
        ],
      },
      quiz: [
        { id: 'ch2-s3-q1', type: 'multiple-choice', question: 'Two planes intersect. Their intersection is a:', options: ['Point', 'Line', 'Plane', 'Ray'], correctAnswer: 'Line', explanation: 'Postulate 2.2: If two planes intersect, then their intersection is a line.' },
        { id: 'ch2-s3-q2', type: 'multiple-choice', question: 'Two lines intersect. Their intersection is a:', options: ['Point', 'Line', 'Segment', 'Plane'], correctAnswer: 'Point', explanation: 'Postulate 2.1: If two lines intersect, their intersection is exactly one point.' },
        { id: 'ch2-s3-q3', type: 'multiple-choice', question: 'What is a postulate?', options: ['A proven theorem', 'A definition', 'A rule accepted without proof', 'A counterexample'], correctAnswer: 'A rule accepted without proof', explanation: 'A postulate (or axiom) is a statement accepted as true without proof, forming the foundation for geometric reasoning.' },
        { id: 'ch2-s3-q4', type: 'multiple-choice', question: 'Which of the following are considered undefined terms in geometry?', options: ['Angle, segment, ray', 'Point, line, plane', 'Triangle, polygon, circle', 'Midpoint, bisector, altitude'], correctAnswer: 'Point, line, plane', explanation: 'Point, line, and plane are the three undefined terms in Euclidean geometry — they are described but not formally defined.' },
        { id: 'ch2-s3-q5', type: 'short-answer', question: 'What is the difference between a postulate and a theorem?', correctAnswer: 'A postulate is accepted as true without proof. A theorem must be proved using postulates, definitions, and previously proven theorems.', keywords: ['postulate', 'theorem', 'proof', 'accepted', 'without'], explanation: 'Postulates are starting points we accept; theorems are conclusions we derive through logical proof.' },
        { id: 'ch2-s3-q6', type: 'short-answer', question: 'Can two distinct lines intersect at more than one point? Explain.', correctAnswer: 'No. Two distinct lines can intersect at most at one point. If they shared two points, Postulate 1.1 would require them to be the same line.', keywords: ['one point', 'distinct', 'postulate', 'same line'], explanation: 'By Postulate 1.1, exactly one line passes through any two points. So two different lines can share at most one point.' },
      ],
    },
    {
      id: 'ch2-s4',
      sectionNumber: '2.4',
      sectionTitle: 'Algebraic Reasoning',
      lesson: {
        objectives: [
          'Apply properties of equality to solve equations',
          'Use algebraic properties to justify steps in a solution',
          'Write two-column proofs using algebraic properties',
        ],
        keyTerms: [
          { term: 'Addition Property of Equality', definition: 'If a = b, then a + c = b + c.' },
          { term: 'Subtraction Property of Equality', definition: 'If a = b, then a − c = b − c.' },
          { term: 'Multiplication Property of Equality', definition: 'If a = b, then ac = bc.' },
          { term: 'Division Property of Equality', definition: 'If a = b and c ≠ 0, then a/c = b/c.' },
          { term: 'Substitution Property', definition: 'If a = b, then a can replace b in any equation or expression.' },
          { term: 'Distributive Property', definition: 'a(b + c) = ab + ac.' },
        ],
        theorems: [
          { name: 'Reflexive Property of Equality', statement: 'a = a (any value equals itself).' },
          { name: 'Symmetric Property of Equality', statement: 'If a = b, then b = a.' },
          { name: 'Transitive Property of Equality', statement: 'If a = b and b = c, then a = c.' },
        ],
        workedExamples: [
          {
            problem: 'Solve 2(x + 3) = 14 and justify each step.',
            steps: [
              '2(x + 3) = 14 — Given',
              '2x + 6 = 14 — Distributive Property',
              '2x = 8 — Subtraction Property of Equality',
              'x = 4 — Division Property of Equality',
            ],
            solution: 'x = 4.',
          },
          {
            problem: 'If AB = BC and BC = CD, what can you conclude about AB and CD? Justify.',
            steps: [
              'We are given AB = BC and BC = CD.',
              'By the Transitive Property of Equality, AB = CD.',
            ],
            solution: 'AB = CD by the Transitive Property of Equality.',
          },
        ],
      },
      quiz: [
        { id: 'ch2-s4-q1', type: 'multiple-choice', question: 'Which property justifies: "If x = 5, then x + 3 = 8"?', options: ['Reflexive', 'Symmetric', 'Addition Property of Equality', 'Distributive'], correctAnswer: 'Addition Property of Equality', explanation: 'Adding 3 to both sides of x = 5 gives x + 3 = 8 by the Addition Property of Equality.' },
        { id: 'ch2-s4-q2', type: 'multiple-choice', question: 'Which property states "If a = b, then b = a"?', options: ['Reflexive', 'Symmetric', 'Transitive', 'Substitution'], correctAnswer: 'Symmetric', explanation: 'The Symmetric Property of Equality allows you to flip the sides of any equation.' },
        { id: 'ch2-s4-q3', type: 'multiple-choice', question: 'What property is used to write a(b + c) = ab + ac?', options: ['Commutative', 'Associative', 'Distributive', 'Substitution'], correctAnswer: 'Distributive', explanation: 'The Distributive Property multiplies the factor outside the parentheses by each term inside.' },
        { id: 'ch2-s4-q4', type: 'multiple-choice', question: 'If m∠A = m∠B and m∠B = m∠C, then m∠A = m∠C by the:', options: ['Reflexive Property', 'Symmetric Property', 'Transitive Property', 'Addition Property'], correctAnswer: 'Transitive Property', explanation: 'Transitive Property: if a = b and b = c, then a = c.' },
        { id: 'ch2-s4-q5', type: 'short-answer', question: 'Solve 3x − 7 = 14 and name the property used at each step.', correctAnswer: '3x − 7 = 14 (Given); 3x = 21 (Addition Property of Equality); x = 7 (Division Property of Equality).', keywords: ['7', 'addition', 'division', 'given'], explanation: 'Add 7 to both sides, then divide both sides by 3.' },
        { id: 'ch2-s4-q6', type: 'short-answer', question: 'What is the difference between the Reflexive and Symmetric Properties of Equality?', correctAnswer: 'Reflexive says any quantity equals itself (a = a). Symmetric says if a = b then b = a — the order of the equation can be reversed.', keywords: ['itself', 'reflexive', 'symmetric', 'reverse', 'order'], explanation: 'Reflexive concerns one value; Symmetric concerns the relationship between two equal values.' },
      ],
    },
    {
      id: 'ch2-s5',
      sectionNumber: '2.5',
      sectionTitle: 'Proving Statements about Segments and Angles',
      lesson: {
        objectives: [
          'Write two-column proofs about segment congruence',
          'Write two-column proofs about angle congruence',
          'Apply congruence properties in proofs',
        ],
        keyTerms: [
          { term: 'Proof', definition: 'A logical argument that uses definitions, postulates, theorems, and properties to show a statement is true.' },
          { term: 'Two-Column Proof', definition: 'A proof with numbered statements in the left column and corresponding justifications (reasons) in the right column.' },
          { term: 'Given', definition: 'The information provided as true at the start of a proof.' },
          { term: 'Prove', definition: 'The statement that must be shown to be true using logical steps.' },
        ],
        theorems: [
          { name: 'Reflexive Property of Congruence', statement: 'AB ≅ AB and ∠A ≅ ∠A (any geometric figure is congruent to itself).' },
          { name: 'Symmetric Property of Congruence', statement: 'If AB ≅ CD, then CD ≅ AB. If ∠A ≅ ∠B, then ∠B ≅ ∠A.' },
          { name: 'Transitive Property of Congruence', statement: 'If AB ≅ CD and CD ≅ EF, then AB ≅ EF. Similarly for angles.' },
        ],
        workedExamples: [
          {
            problem: 'Given: AB = CD. Prove: AC = BD. (Points A, B, C, D are collinear in that order with B between A and C and C between B and D.)',
            steps: [
              'Statement 1: AB = CD. | Reason: Given.',
              'Statement 2: BC = BC. | Reason: Reflexive Property.',
              'Statement 3: AB + BC = BC + CD. | Reason: Addition Property of Equality.',
              'Statement 4: AB + BC = AC and BC + CD = BD. | Reason: Segment Addition Postulate.',
              'Statement 5: AC = BD. | Reason: Substitution Property.',
            ],
            solution: 'Proved: AC = BD.',
          },
          {
            problem: 'Given: ∠1 ≅ ∠2 and ∠2 ≅ ∠3. Prove: ∠1 ≅ ∠3.',
            steps: [
              'Statement 1: ∠1 ≅ ∠2 and ∠2 ≅ ∠3. | Reason: Given.',
              'Statement 2: ∠1 ≅ ∠3. | Reason: Transitive Property of Congruence.',
            ],
            solution: 'Proved: ∠1 ≅ ∠3 by the Transitive Property of Congruence.',
          },
        ],
      },
      quiz: [
        { id: 'ch2-s5-q1', type: 'multiple-choice', question: 'In a two-column proof, what appears in the right column?', options: ['Statements', 'Reasons (justifications)', 'Conclusions', 'Hypotheses'], correctAnswer: 'Reasons (justifications)', explanation: 'The left column has numbered statements; the right column has the reasons (definitions, postulates, theorems) that justify each statement.' },
        { id: 'ch2-s5-q2', type: 'multiple-choice', question: 'What property states that ∠A ≅ ∠A?', options: ['Symmetric', 'Transitive', 'Reflexive', 'Substitution'], correctAnswer: 'Reflexive', explanation: 'The Reflexive Property says any geometric figure is congruent to itself.' },
        { id: 'ch2-s5-q3', type: 'multiple-choice', question: 'If AB ≅ CD and CD ≅ EF, which property lets you conclude AB ≅ EF?', options: ['Reflexive', 'Symmetric', 'Transitive', 'Addition'], correctAnswer: 'Transitive', explanation: 'The Transitive Property: if AB ≅ CD and CD ≅ EF, then AB ≅ EF.' },
        { id: 'ch2-s5-q4', type: 'multiple-choice', question: 'The first "Statement" in a proof is usually the:', options: ['Conclusion', 'Given information', 'Theorem to prove', 'A postulate'], correctAnswer: 'Given information', explanation: 'A proof starts with what is known (the Given) and uses logical steps to reach the conclusion (Prove).' },
        { id: 'ch2-s5-q5', type: 'short-answer', question: 'What are the two columns in a two-column proof and what does each contain?', correctAnswer: 'The left column lists numbered statements (geometric claims). The right column lists the corresponding reasons (definitions, postulates, theorems, or properties) that justify each statement.', keywords: ['statements', 'reasons', 'justify', 'left', 'right'], explanation: 'The two-column format makes logical structure explicit — every claim must have a reason.' },
        { id: 'ch2-s5-q6', type: 'short-answer', question: 'Describe the Transitive Property of Congruence and give a geometric example.', correctAnswer: 'If figure A is congruent to figure B, and figure B is congruent to figure C, then A is congruent to C. Example: If ∠1 ≅ ∠2 and ∠2 ≅ ∠3, then ∠1 ≅ ∠3.', keywords: ['transitive', 'congruent', 'three', 'example'], explanation: 'The Transitive Property chains equality or congruence through an intermediate figure.' },
      ],
    },
  ],
  unitTest: [
    { id: 'ch2-ut-q1', type: 'multiple-choice', question: 'The "if" part of a conditional is called the:', options: ['Conclusion', 'Hypothesis', 'Converse', 'Theorem'], correctAnswer: 'Hypothesis', explanation: 'In "If p, then q," p is the hypothesis and q is the conclusion.' },
    { id: 'ch2-ut-q2', type: 'multiple-choice', question: 'Which has the same truth value as the original conditional?', options: ['Converse', 'Inverse', 'Contrapositive', 'Biconditional'], correctAnswer: 'Contrapositive', explanation: 'A conditional and its contrapositive are logically equivalent.' },
    { id: 'ch2-ut-q3', type: 'multiple-choice', question: 'The Law of Detachment says if p → q is true and p is true, then:', options: ['p is false', 'q is true', 'q is false', 'p → r is true'], correctAnswer: 'q is true', explanation: 'Law of Detachment: if the conditional is true and the hypothesis holds, the conclusion must hold.' },
    { id: 'ch2-ut-q4', type: 'multiple-choice', question: 'What property justifies: "If 2x = 10, then x = 5"?', options: ['Subtraction Property', 'Division Property of Equality', 'Reflexive Property', 'Transitive Property'], correctAnswer: 'Division Property of Equality', explanation: 'Dividing both sides of 2x = 10 by 2 gives x = 5.' },
    { id: 'ch2-ut-q5', type: 'multiple-choice', question: 'Two planes intersect in a:', options: ['Point', 'Ray', 'Line', 'Plane'], correctAnswer: 'Line', explanation: 'Postulate 2.2: two intersecting planes meet in a line.' },
    { id: 'ch2-ut-q6', type: 'short-answer', question: 'Write the converse and contrapositive of: "If two angles are vertical, then they are congruent."', correctAnswer: 'Converse: If two angles are congruent, then they are vertical. Contrapositive: If two angles are not congruent, then they are not vertical.', keywords: ['converse', 'contrapositive', 'vertical', 'congruent', 'not'], explanation: 'Converse swaps; contrapositive swaps and negates both parts.' },
    { id: 'ch2-ut-q7', type: 'short-answer', question: 'Use the Law of Syllogism: "If x > 5, then x > 3" and "If x > 3, then x > 0." Conclude.', correctAnswer: 'If x > 5, then x > 0.', keywords: ['x > 5', 'x > 0', 'syllogism'], explanation: 'Chain the two conditionals: the conclusion of the first matches the hypothesis of the second.' },
  ],
};
