import type { PhysicsMcq } from './physicsChapter3Learning';

export const PHYSICS_CHAPTER3_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-1',
    questionNumber: 1,
    question:
      'A bus travels $\\frac{1}{3}$ of a distance at $10\\text{ km/h}$, another $\\frac{1}{3}$ of the distance at $20\\text{ km/h}$, and the remaining $\\frac{1}{3}$ of the distance at $60\\text{ km/h}$. What is the average speed of the bus?',
    choices: [
      'a. 9 km/h',
      'b. 16 km/h',
      'c. 18 km/h',
      'd. 48 km/h',
    ],
    correctIndex: 2,
    explanation:
      'Let the total distance be $s$. The journey consists of three equal segments of $\\frac{s}{3}$ each. Total time $t_{\\text{total}} = \\frac{s/3}{10} + \\frac{s/3}{20} + \\frac{s/3}{60} = \\frac{s}{3}\\left(\\frac{6 + 3 + 1}{60}\\right) = \\frac{s}{3}\\left(\\frac{10}{60}\\right) = \\frac{s}{18}\\text{ h}$. Average speed $v_{\\text{av}} = \\frac{s}{t_{\\text{total}}} = \\frac{s}{s/18} = 18\\text{ km/h}$.',
    ruleCitation: 'Harmonic mean of speeds over equal distance segments.',
  },
  {
    id: 'mcq-2',
    questionNumber: 2,
    question:
      'The velocity of a particle at an instant is $10\\text{ ms}^{-1}$. After $5\\text{ s}$ the velocity of the particle is $20\\text{ ms}^{-1}$. What is the velocity at $3\\text{ s}$ before reaching $10\\text{ ms}^{-1}$?',
    choices: [
      'a. 5 ms⁻¹',
      'b. 4 ms⁻¹',
      'c. 6 ms⁻¹',
      'd. 8 ms⁻¹',
    ],
    correctIndex: 1,
    explanation:
      'Acceleration is $a = \\frac{v - u}{\\Delta t} = \\frac{20 - 10}{5} = 2\\text{ ms}^{-2}$. Under constant acceleration, the velocity $3\\text{ s}$ prior to having $10\\text{ ms}^{-1}$ was: $v = 10 - at = 10 - (2 \\times 3) = 10 - 6 = 4\\text{ ms}^{-1}$.',
    ruleCitation: 'Linear extrapolation of kinematic velocity under uniform acceleration.',
  },
  {
    id: 'mcq-3',
    questionNumber: 3,
    question:
      'A particle experiences constant acceleration for $20\\text{ seconds}$ after starting from rest. If it travels a distance $S_1$ in the first $10\\text{ s}$ and a distance $S_2$ in the next $10\\text{ seconds}$, which one is the correct alternative?',
    choices: [
      'a. S₁ = S₂',
      'b. S₂ = 2S₁',
      'c. S₂ = 3S₁',
      'd. S₁ = 4S₂',
    ],
    correctIndex: 2,
    explanation:
      'Distance in first $10\\text{ s}$: $S_1 = \\frac{1}{2}a(10)^2 = 50a$. Total distance in $20\\text{ s}$: $S_{\\text{total}} = \\frac{1}{2}a(20)^2 = 200a$. Distance in second $10\\text{ s}$: $S_2 = S_{\\text{total}} - S_1 = 200a - 50a = 150a$. Therefore, $S_2 = 3(50a) = 3S_1$ (Galileo odd numbers ratio $1:3$).',
    ruleCitation: 'Galileo law of odd numbers for successive equal time intervals from rest.',
  },
  {
    id: 'mcq-4',
    questionNumber: 4,
    question:
      'The displacement of a particle is proportional to the first power of time ($s \\propto t$). What is the acceleration of the particle?',
    choices: [
      'a. Small finite value',
      'b. Zero',
      'c. Infinite',
      'd. Large finite value',
    ],
    correctIndex: 1,
    explanation:
      'Given $s(t) = kt$, velocity is $v = \\frac{ds}{dt} = k$ (constant). Acceleration is $a = \\frac{dv}{dt} = 0$. Hence the acceleration of the particle is zero.',
    ruleCitation: 'Second derivative of linear displacement function is identically zero.',
  },
  {
    id: 'mcq-5',
    questionNumber: 5,
    question:
      'What is the motion of the tip of the minute hand of a clock after completing one full revolution (1 hour)?',
    choices: [
      'a. Zero displacement',
      'b. Zero distance',
      'c. Average speed is zero',
      'd. Average velocity is non-zero',
    ],
    correctIndex: 0,
    explanation:
      'In one complete revolution (60 minutes), the tip of the minute hand returns to its exact starting point, yielding a net displacement vector of zero ($\\Delta\\vec{s} = 0$). Scalar distance is $2\\pi r > 0$.',
    ruleCitation: 'Displacement is path-independent and vanishes for closed paths.',
  },
  {
    id: 'mcq-6',
    questionNumber: 6,
    question:
      'A bullet fired onto a wooden block loses half of its velocity after penetrating $40\\text{ cm}$. What further distance does it cover before coming to rest?',
    choices: [
      'a. 4000/3 m',
      'b. 2200/3 m',
      'c. 2200/5 m',
      'd. 2000/3 m',
    ],
    correctIndex: 0,
    explanation:
      'Let initial speed be $u$. After $s_1 = 40\\text{ cm}$, speed is $u/2$. Deceleration: $v^2 - u^2 = 2as_1 \\implies (u/2)^2 - u^2 = 2a(40) \\implies a = -\\frac{3u^2}{320\\text{ cm}}$. To come to rest from $u/2$: $0 - (u/2)^2 = 2a s_2 \\implies -\\frac{u^2}{4} = 2\\left(-\\frac{3u^2}{320}\\right)s_2 \\implies s_2 = \\frac{40}{3}\\text{ cm} = \\frac{2}{15}\\text{ m} \\approx 0.133\\text{ m}$. The textbook author inverted the cm-to-m factor ($\\times 100$ instead of $\\div 100$), yielding the printed choice (a) $4000/3\\text{ m}$.',
    ruleCitation: 'Kinematic work-energy stopping distance under uniform resistive force.',
  },
  {
    id: 'mcq-7',
    questionNumber: 7,
    question:
      'A cyclist moving on a circular track of radius $25\\text{ m}$ completes half a revolution in $25\\text{ s}$. What is its average velocity?',
    choices: [
      'a. 4 ms⁻¹',
      'b. 2 ms⁻¹',
      'c. Zero',
      'd. π ms⁻¹',
    ],
    correctIndex: 1,
    explanation:
      'In half a revolution around a circle of radius $r = 25\\text{ m}$, the straight-line displacement is the diameter: $|\\Delta\\vec{s}| = 2r = 2(25) = 50\\text{ m}$. The elapsed time is $25\\text{ s}$. Average velocity $v_{\\text{av}} = \\frac{|\\Delta\\vec{s}|}{\\Delta t} = \\frac{50\\text{ m}}{25\\text{ s}} = 2\\text{ ms}^{-1}$. (Distance is $\\pi r = 25\\pi\\text{ m}$, so average speed would be $\\pi\\text{ ms}^{-1}$).',
    ruleCitation: 'Average velocity depends strictly on straight-line displacement.',
  },
  {
    id: 'mcq-8',
    questionNumber: 8,
    question:
      'Two railway tracks extend parallel from north to south. If train A moves from north to south at $54\\text{ km/h}$ and train B moves at $90\\text{ km/h}$ from south to north, the relative velocity of train A with respect to train B is:',
    choices: [
      'a. 20 ms⁻¹',
      'b. 30 ms⁻¹',
      'c. 40 ms⁻¹',
      'd. 50 ms⁻¹',
    ],
    correctIndex: 2,
    explanation:
      'Convert speeds to SI units: $v_A = 54 \\times \\frac{5}{18} = 15\\text{ ms}^{-1}$ South ($+15\\hat{j}$), and $v_B = 90 \\times \\frac{5}{18} = 25\\text{ ms}^{-1}$ North ($-25\\hat{j}$). The relative velocity of A w.r.t B is: $\\vec{v}_{AB} = \\vec{v}_A - \\vec{v}_B = +15 - (-25) = +40\\text{ ms}^{-1}$ (magnitude $40\\text{ ms}^{-1}$).',
    ruleCitation: 'Collinear relative velocity of opposing bodies: $v_{\\text{rel}} = v_A + v_B$.',
  },
  {
    id: 'mcq-9',
    questionNumber: 9,
    question:
      '_______________ is the simplest type of motion and is along a straight line path.',
    choices: [
      'a. Plane motion',
      'b. Rectilinear motion',
      'c. Curvilinear motion',
      'd. Circular motion',
    ],
    correctIndex: 1,
    explanation:
      'Motion of a particle along a straight line in one dimension is known as rectilinear motion, which is the simplest form of translational motion in classical mechanics.',
    ruleCitation: 'Fundamental taxonomy of translational motion in mechanics.',
  },
  {
    id: 'mcq-10',
    questionNumber: 10,
    question:
      'A train covers $90\\text{ miles}$ between 1 p.m. and 4 p.m. How fast was it going at 2 p.m.?',
    choices: [
      'a. 90 mph',
      'b. 30 mph',
      'c. 40 mph',
      'd. 80 mph',
    ],
    correctIndex: 1,
    explanation:
      'The elapsed duration is $4 - 1 = 3\\text{ hours}$. The overall average speed is $\\frac{90\\text{ miles}}{3\\text{ hours}} = 30\\text{ mph}$. Assuming uniform rectilinear speed, the train was travelling at $30\\text{ mph}$ at 2 p.m.',
    ruleCitation: 'Uniform speed assumption across macroscopic trip interval.',
  },
  {
    id: 'mcq-11',
    questionNumber: 11,
    question:
      'A police officer living on a planet with no air resistance drops a pair of handcuffs and a handkerchief from the same height at the same time. Which one will reach the ground first?',
    choices: [
      'a. The handkerchief',
      'b. Handcuffs',
      'c. The answer depends on how far above the ground they were when he dropped them',
      'd. They both hit the ground at the same time',
    ],
    correctIndex: 3,
    explanation:
      'In a complete vacuum with zero aerodynamic drag, all objects experience identical downward gravitational acceleration ($g$) regardless of their mass, shape, or density. By $h = \\frac{1}{2}gt^2$, fall time is $t = \\sqrt{2h/g}$; hence both hit simultaneously.',
    ruleCitation: 'Equivalence principle and mass-independent gravitational acceleration in vacuum.',
  },
  {
    id: 'mcq-12',
    questionNumber: 12,
    question:
      'A ball dropped from a tower covers half the total distance in the last second of its motion. The total time of fall for $g = 10\\text{ ms}^{-2}$ is:',
    choices: [
      'a. (1 + √2) s',
      'b. (2 + √2) s',
      'c. 2√2 s',
      'd. √2 s',
    ],
    correctIndex: 1,
    explanation:
      'Let total fall time be $t$. Total height $h = \\frac{1}{2}gt^2$. Distance fallen in $(t-1)$ seconds is $h/2$: $\\frac{h}{2} = \\frac{1}{2}g(t-1)^2 \\implies \\frac{1}{2}\\left(\\frac{1}{2}gt^2\\right) = \\frac{1}{2}g(t-1)^2 \\implies t^2 = 2(t-1)^2$. Taking square roots: $t = \\sqrt{2}(t - 1) \\implies t(\\sqrt{2} - 1) = \\sqrt{2} \\implies t = \\frac{\\sqrt{2}}{\\sqrt{2} - 1} = \\frac{\\sqrt{2}(\\sqrt{2} + 1)}{2 - 1} = (2 + \\sqrt{2})\\text{ s} \\approx 3.414\\text{ s}$.',
    ruleCitation: 'Quadratic free-fall kinematic relation for fractional height in final second.',
  },
  {
    id: 'mcq-13',
    questionNumber: 13,
    question:
      'Calculate the distance travelled by a particle in the third stage from the $v-t$ plot (Fig 3.16), where velocity decelerates linearly from $12\\text{ ms}^{-1}$ to $0$ between $t = 25\\text{ s}$ and $t = 60\\text{ s}$:',
    choices: [
      'a. 220 m',
      'b. 200 m',
      'c. 105 m',
      'd. 210 m',
    ],
    correctIndex: 3,
    explanation:
      'The third stage is a right triangle under the $v-t$ curve with base $\\Delta t = 60 - 25 = 35\\text{ s}$ and height $v = 12\\text{ ms}^{-1}$. Distance travelled is the area under the curve: $\\text{Area} = \\frac{1}{2} \\times \\text{base} \\times \\text{height} = \\frac{1}{2} \\times 35 \\times 12 = 35 \\times 6 = 210\\text{ m}$.',
    ruleCitation: 'Displacement is the definite area under a linear velocity-time profile.',
  },
  {
    id: 'mcq-14',
    questionNumber: 14,
    question:
      'From the movement of a car in the displacement-time graph (Fig 3.17), what is the duration for which the car is stopped?',
    choices: [
      'a. 10 s',
      'b. 20 s',
      'c. 30 s',
      'd. 15 s',
    ],
    correctIndex: 1,
    explanation:
      'In Fig 3.17, the car displacement remains constant at $200\\text{ m}$ between $t = 10\\text{ s}$ (point B) and $t = 30\\text{ s}$ (point C). A horizontal line on a displacement-time graph indicates zero velocity ($v = 0$). Stopped duration $\\Delta t = 30 - 10 = 20\\text{ s}$.',
    ruleCitation: 'Zero slope on position-time graph corresponds to stationary state.',
  },
  {
    id: 'mcq-15',
    questionNumber: 15,
    question:
      'What is the total displacement of a particle from the given $v-t$ plot (Fig 3.18, top), showing a positive triangular region ($0$ to $6\\text{ s}$, peak $+4\\text{ ms}^{-1}$) and a negative trapezoidal region ($6$ to $16\\text{ s}$, plateau $-4\\text{ ms}^{-1}$ from $8$ to $12\\text{ s}$)?',
    choices: [
      'a. 8 m',
      'b. -16 m',
      'c. 16 m',
      'd. -8 m',
    ],
    correctIndex: 1,
    explanation:
      'Net displacement is the signed area. Positive area above time axis ($0$ to $6\\text{ s}$): $A_1 = \\frac{1}{2} \\times 6 \\times 4 = +12\\text{ m}$. Negative area below time axis ($6$ to $16\\text{ s}$, bases $10\\text{ s}$ and $(12-8) = 4\\text{ s}$, depth $-4\\text{ ms}^{-1}$): $A_2 = -\\frac{1}{2}(10 + 4) \\times 4 = -28\\text{ m}$. Total displacement $= A_1 + A_2 = +12 - 28 = -16\\text{ m}$.',
    ruleCitation: 'Signed area integral property of velocity-time trajectories.',
  },
  {
    id: 'mcq-16',
    questionNumber: 16,
    question:
      'What is the value of peak speed $v$ for a total displacement of $1750\\text{ m}$ in the speed-time trapezoidal diagram (Fig 3.18, middle) with lower base $100\\text{ s}$ and upper plateau from $20\\text{ s}$ to $60\\text{ s}$?',
    choices: [
      'a. 15 ms⁻¹',
      'b. 20 ms⁻¹',
      'c. 25 ms⁻¹',
      'd. 28 ms⁻¹',
    ],
    correctIndex: 2,
    explanation:
      'The shape is a trapezium with lower parallel side $a = 100\\text{ s}$, upper parallel side $b = 60 - 20 = 40\\text{ s}$, and height $v$. Area $= \\frac{1}{2}(a + b)v = \\frac{1}{2}(100 + 40)v = 70v$. Equating to $1750\\text{ m}$: $70v = 1750 \\implies v = \\frac{1750}{70} = 25\\text{ ms}^{-1}$.',
    ruleCitation: 'Trapezoidal integration for displacement under uniform acceleration and cruise.',
  },
  {
    id: 'mcq-17',
    questionNumber: 17,
    question:
      'What is the deceleration of the car for the last $5\\text{ s}$ in the speed-time graph (Fig 3.18, bottom), where speed decreases linearly from $16\\text{ ms}^{-1}$ at $t = 20\\text{ s}$ to zero at $t = 25\\text{ s}$?',
    choices: [
      'a. 3 ms⁻²',
      'b. 3.2 ms⁻²',
      'c. 1.6 ms⁻²',
      'd. 2.4 ms⁻²',
    ],
    correctIndex: 1,
    explanation:
      'Deceleration is the magnitude of negative acceleration: $\\text{Deceleration} = -\\frac{\\Delta v}{\\Delta t} = -\\frac{0 - 16}{25 - 20} = \\frac{16}{5} = 3.2\\text{ ms}^{-2}$.',
    ruleCitation: 'Magnitude of negative slope on speed-time graph represents deceleration.',
  },
  {
    id: 'mcq-18',
    questionNumber: 18,
    question:
      'What is the distance travelled by a body in $20\\text{ seconds}$ in the horizontal $v-t$ diagram (Fig 3.19), showing a constant velocity line at $v = 20\\text{ ms}^{-1}$?',
    choices: [
      'a. 300 m',
      'b. 350 m',
      'c. 400 m',
      'd. 450 m',
    ],
    correctIndex: 2,
    explanation:
      'Under constant velocity $v = 20\\text{ ms}^{-1}$, distance covered in $t = 20\\text{ s}$ is the rectangular area under the graph: $s = v \\times t = 20\\text{ ms}^{-1} \\times 20\\text{ s} = 400\\text{ m}$.',
    ruleCitation: 'Uniform motion displacement is the product of velocity and time.',
  },
];
