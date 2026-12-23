/**
 * Study Hub - Default STEM Knowledge Base
 * Rich, academically rigorous notes for Mathematics, Physics, Chemistry, and Biology.
 */

const DEFAULT_NOTES = [
  // =========================================================================
  // MATHEMATICS
  // =========================================================================
  {
    id: "math-derivatives-calculus",
    subject: "mathematics",
    difficulty: "College",
    title: "Differential Calculus: Tangents, Rates & Optimization",
    subtitle: "Core limit definitions, differentiation rules, Mean Value Theorem, and extreme value analysis",
    readTime: "12 min read",
    author: "Prof. Alan Vance",
    lastUpdated: "2026-03-01",
    tags: ["Calculus", "Derivatives", "Optimization", "Limits"],
    featuredFormula: {
      label: "Definition of Derivative",
      latex: "f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}"
    },
    takeaways: [
      "The derivative geometrically quantifies the instantaneous slope of the tangent line to a curve at any differentiable point.",
      "The Chain Rule enables composition differentiation: (f \\circ g)'(x) = f'(g(x)) \\cdot g'(x).",
      "Fermat's Theorem guarantees that local extrema occur strictly where f'(x) = 0 or f'(x) does not exist (critical points).",
      "The Second Derivative Test classifies concavity: f''(c) > 0 implies a local minimum, while f''(c) < 0 implies a local maximum."
    ],
    formulas: [
      {
        label: "Product Rule",
        latex: "\\frac{d}{dx}[u \\cdot v] = u'v + uv'",
        explanation: "Rate of change of a product combines each function multiplied by the other's derivative."
      },
      {
        label: "Quotient Rule",
        latex: "\\frac{d}{dx}\\left[\\frac{u}{v}\\right] = \\frac{u'v - uv'}{v^2}",
        explanation: "Low d-high minus high d-low over the square of what's below."
      },
      {
        label: "Chain Rule",
        latex: "\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}",
        explanation: "Essential for differentiating nested functions and composite physical equations."
      },
      {
        label: "L'Hôpital's Rule",
        latex: "\\lim_{x \\to c} \\frac{f(x)}{g(x)} = \\lim_{x \\to c} \\frac{f'(x)}{g'(x)} \\quad \\left(\\text{for } \\frac{0}{0} \\text{ or } \\frac{\\pm\\infty}{\\pm\\infty}\\right)",
        explanation: "Evaluates indeterminate limits by taking derivatives of numerator and denominator independently."
      }
    ],
    sections: [
      {
        title: "1. The Limit Foundation & Instantaneous Rate of Change",
        content: "Calculus was invented independently by Newton and Leibniz to solve the tangent problem and the area problem.\n\nHistorically, average velocity over an interval [a, b] is given by (s(b) - s(a)) / (b - a). When we compress the interval duration towards zero (h → 0), we transition from average velocity to instantaneous velocity.\n\nA function is differentiable at x = a if and only if the two-sided limit exists and is finite. A crucial theorem in real analysis states: Differentiability implies Continuity, but the converse is not true (e.g., the absolute value function f(x) = |x| at x = 0 is continuous yet non-differentiable due to a sharp cusp)."
      },
      {
        title: "2. The Mean Value Theorem & Monotonicity",
        content: "The Mean Value Theorem (MVT) is often hailed as the theoretical backbone of differential calculus:\n\nIf f(x) is continuous on [a, b] and differentiable on (a, b), then there exists at least one number c in (a, b) such that:\n\nf'(c) = [f(b) - f(a)] / (b - a)\n\nGeometrically, this means there is at least one tangent line parallel to the secant line connecting the endpoints. From MVT, we derive the fundamental test for increasing/decreasing functions: if f'(x) > 0 for all x in an interval, f is strictly increasing."
      },
      {
        title: "3. Practical Optimization in STEM",
        content: "Optimization problems translate real-world constraints into mathematical objective functions:\n\n1. Define variables and draw a diagram representing geometrical or physical boundaries.\n2. Formulate the primary objective equation f(x, y) to be maximized or minimized.\n3. Identify constraints relating variables to eliminate all but one independent variable: f(x).\n4. Differentiate f(x), compute critical points by setting f'(x) = 0.\n5. Confirm whether critical points are global maxima or minima using the Extreme Value Theorem or the Second Derivative Test f''(x)."
      }
    ],
    flashcards: [
      {
        question: "Does continuity at a point guarantee differentiability at that point?",
        answer: "No. A classic counterexample is f(x) = |x| at x = 0. It is continuous everywhere, but the left-hand limit of the difference quotient (-1) does not equal the right-hand limit (+1), so no unique tangent exists.",
        hint: "Think about sharp corners or cusps."
      },
      {
        question: "Under what exact conditions can L'Hôpital's Rule be applied?",
        answer: "Only when the limit evaluates to an indeterminate form of type 0/0 or ±∞/±∞, and both functions are differentiable near the limit point.",
        hint: "Check both the form and differentiability."
      },
      {
        question: "What does f''(x) = 0 indicate about a point on a curve?",
        answer: "It indicates a potential inflection point (a point where concavity changes). To be a true inflection point, f''(x) must change sign across that point.",
        hint: "Sign change in concavity is necessary."
      }
    ]
  },

  {
    id: "math-integral-calculus",
    subject: "mathematics",
    difficulty: "College",
    title: "Integral Calculus: Fundamental Theorems & Methods",
    subtitle: "Riemann sums, integration by parts, trigonometric substitutions, and improper integrals",
    readTime: "14 min read",
    author: "Dr. Elena Rostova",
    lastUpdated: "2026-03-02",
    tags: ["Calculus", "Integration", "Antiderivatives", "FTC"],
    featuredFormula: {
      label: "Fundamental Theorem of Calculus",
      latex: "\\int_{a}^{b} f(x)\\,dx = F(b) - F(a) \\quad \\text{where } F'(x) = f(x)"
    },
    takeaways: [
      "The definite integral computes the net signed area bounded by a curve, formulated rigorously as the limit of Riemann sums.",
      "The Fundamental Theorem of Calculus bridges differential and integral calculus, establishing differentiation and integration as inverse operations.",
      "Integration by Parts transforms challenging products using the identity derived from the product rule: ∫ u dv = uv - ∫ v du.",
      "Trigonometric substitution converts stubborn algebraic radicals such as √(a² - x²) into manageable trigonometric powers."
    ],
    formulas: [
      {
        label: "Integration by Parts",
        latex: "\\int u \\, dv = uv - \\int v \\, du",
        explanation: "Choose u according to the LIATE hierarchy (Logarithmic, Inverse trig, Algebraic, Trig, Exponential)."
      },
      {
        label: "Leibniz Integral Rule",
        latex: "\\frac{d}{dx}\\left[\\int_{a}^{x} f(t)\\,dt\\right] = f(x)",
        explanation: "Shows that the rate of accumulation of area under a continuous curve equals the function height."
      },
      {
        label: "Trig Substitution for Hypotenuse",
        latex: "\\sqrt{a^2 - x^2} \\implies x = a \\sin\\theta, \\quad dx = a\\cos\\theta\\,d\\theta",
        explanation: "Exploits the Pythagorean identity 1 - sin²θ = cos²θ to eliminate the radical."
      },
      {
        label: "Partial Fractions Form",
        latex: "\\frac{P(x)}{(x - a)(x - b)} = \\frac{A}{x - a} + \\frac{B}{x - b}",
        explanation: "Decomposes complicated rational expressions into basic logarithms."
      }
    ],
    sections: [
      {
        title: "1. The Riemann Integral & Area Accumulation",
        content: "Let f be bounded on [a, b]. A partition P divides [a, b] into n subintervals [x_{i-1}, x_i] of width Δx_i. The definite integral is defined as:\n\n∫_a^b f(x) dx = lim_{||P|| → 0} ∑_{i=1}^n f(x_i*) Δx_i\n\nIf the limit exists independent of the sample points x_i*, f is said to be Riemann integrable. Every continuous function on a closed bounded interval is Riemann integrable."
      },
      {
        title: "2. Strategic Integration by Parts (LIATE)",
        content: "When confronted with products of disparate functions like ∫ x e^(2x) dx or ∫ ln(x) dx, Integration by Parts is the primary weapon.\n\nThe LIATE rule dictates the optimal choice for u (the function to differentiate down):\n- L: Logarithmic functions (ln x)\n- I: Inverse trigonometric functions (arctan x)\n- A: Algebraic polynomial functions (x², 3x)\n- T: Trigonometric functions (sin x, cos x)\n- E: Exponential functions (e^x, 2^x)\n\nThe remainder of the integrand becomes dv, which must be easily integrable."
      },
      {
        title: "3. Improper Integrals & Convergence Tests",
        content: "Integrals with infinite limits (e.g. ∫_1^∞ 1/x^p dx) or integrands that blow up at an asymptote are termed improper.\n\nThe p-integral benchmark test is central:\n∫_1^∞ (1 / x^p) dx converges if and only if p > 1. If p ≤ 1, the integral diverges to infinity. This result directly underpins the p-series test in infinite sequence and series analysis."
      }
    ],
    flashcards: [
      {
        question: "What does the LIATE mnemonic stand for, and what is its purpose?",
        answer: "Logarithmic, Inverse trig, Algebraic, Trigonometric, Exponential. It prioritizes which function to assign to 'u' in Integration by Parts.",
        hint: "Order of preference for differentiation in ∫ u dv."
      },
      {
        question: "For what values of p does ∫_1^∞ (1/x^p) dx converge?",
        answer: "It converges strictly when p > 1, and diverges when p ≤ 1.",
        hint: "Consider what happens when p = 1 (ln x)."
      }
    ]
  },

  {
    id: "math-linear-algebra",
    subject: "mathematics",
    difficulty: "College",
    title: "Linear Algebra: Matrices, Eigenvectors & Vector Spaces",
    subtitle: "Linear transformations, determinant properties, characteristic polynomials, and diagonalisation",
    readTime: "11 min read",
    author: "Dr. Marcus Wei",
    lastUpdated: "2026-03-03",
    tags: ["Linear Algebra", "Matrices", "Eigenvalues", "Vector Spaces"],
    featuredFormula: {
      label: "Eigenvalue Characteristic Equation",
      latex: "A\\vec{v} = \\lambda\\vec{v} \\iff \\det(A - \\lambda I) = 0"
    },
    takeaways: [
      "A matrix represents a linear transformation mapping vectors between vector spaces while preserving vector addition and scalar multiplication.",
      "The determinant measures the signed factor by which the transformation scales n-dimensional hypervolumes (e.g., area or volume).",
      "Eigenvectors are directional invariants under transformation: their directions remain unchanged, scaling merely by the eigenvalue λ.",
      "A square matrix A is invertible if and only if det(A) ≠ 0, its columns are linearly independent, and 0 is not an eigenvalue."
    ],
    formulas: [
      {
        label: "Matrix Invertibility Condition",
        latex: "A^{-1} = \\frac{1}{\\det(A)} \\operatorname{adj}(A) \\quad (\\text{provided } \\det(A) \\neq 0)",
        explanation: "Computes the inverse of matrix A via the adjugate matrix."
      },
      {
        label: "Matrix Diagonalisation",
        latex: "A = P D P^{-1}",
        explanation: "Where P contains eigenvectors as columns and D is the diagonal matrix of eigenvalues."
      },
      {
        label: "Dot Product & Projection",
        latex: "\\operatorname{proj}_{\\vec{u}}(\\vec{v}) = \\frac{\\vec{u} \\cdot \\vec{v}}{\\|\\vec{u}\\|^2} \\vec{u}",
        explanation: "Projects vector v orthogonally onto the subspace spanned by vector u."
      }
    ],
    sections: [
      {
        title: "1. Linear Transformations as Geometry",
        content: "Every m × n matrix A defines a linear map T: R^n → R^m via T(x) = Ax. Linear transformations fix the origin and keep grid lines parallel and evenly spaced.\n\nThe column space Col(A) is the span of the column vectors, while the null space Nul(A) consists of all solutions to Ax = 0. The Rank-Nullity Theorem unites them: rank(A) + nullity(A) = n."
      },
      {
        title: "2. The Magic of Eigenvalues & Eigenvectors",
        content: "In quantum mechanics, structural engineering, and machine learning (PCA, PageRank), eigenvalues are indispensable.\n\nWhen a matrix acts on an eigenvector v, the output Av lies along the exact same line as v, stretched or compressed by λ:\nAv = λv → (A - λI)v = 0\n\nFor non-trivial solutions (v ≠ 0), the matrix (A - λI) must be singular, demanding det(A - λI) = 0. Solving this characteristic polynomial gives all eigenvalues."
      }
    ],
    flashcards: [
      {
        question: "What does it mean geometrically if det(A) = 0?",
        answer: "The transformation collapses space into a lower dimension (e.g., squashes a 2D plane into a line or point), meaning it is non-invertible and loses information.",
        hint: "Think about volume scaling."
      },
      {
        question: "State the Rank-Nullity Theorem for an m x n matrix.",
        answer: "rank(A) + nullity(A) = n, where n is the number of columns (dimension of the domain space).",
        hint: "Sum of dimensions of Col(A) and Nul(A)."
      }
    ]
  },

  // =========================================================================
  // PHYSICS
  // =========================================================================
  {
    id: "phys-classical-mechanics",
    subject: "physics",
    difficulty: "High School",
    title: "Classical Mechanics: Dynamics & Conservation Laws",
    subtitle: "Newton's laws of motion, work-energy theorem, momentum conservation, and rotational dynamics",
    readTime: "13 min read",
    author: "Prof. Arthur Reynolds",
    lastUpdated: "2026-03-01",
    tags: ["Mechanics", "Forces", "Energy", "Momentum", "Newton"],
    featuredFormula: {
      label: "Newton's Second Law (Generalized)",
      latex: "\\vec{F}_{\\text{net}} = \\frac{d\\vec{p}}{dt} = m\\vec{a} \\quad (\\text{for constant mass})"
    },
    takeaways: [
      "Newton's laws form the bedrock of non-relativistic dynamics: force causes rate of change of linear momentum.",
      "Work-Energy Principle: The net work done on a particle equals the change in its kinetic energy: W_net = ΔK.",
      "In the absence of external net forces, the total linear momentum of a closed system is strictly conserved.",
      "Rotational motion is mathematically isomorphic to linear motion: torque τ replaces force F, and moment of inertia I replaces mass m."
    ],
    formulas: [
      {
        label: "Work-Kinetic Energy Theorem",
        latex: "W_{\\text{net}} = \\int \\vec{F} \\cdot d\\vec{r} = \\Delta K = \\frac{1}{2}m v_f^2 - \\frac{1}{2}m v_i^2",
        explanation: "Work done by all forces equals the change in kinetic energy."
      },
      {
        label: "Law of Universal Gravitation",
        latex: "F_g = G \\frac{m_1 m_2}{r^2} \\quad \\left(G \\approx 6.674 \\times 10^{-11} \\,\\text{N}\\cdot\\text{m}^2/\\text{kg}^2\\right)",
        explanation: "Inverse-square attractive force governing planetary orbits and orbital mechanics."
      },
      {
        label: "Rotational Dynamics (Newton's 2nd Law for Rotation)",
        latex: "\\vec{\\tau}_{\\text{net}} = I \\vec{\\alpha} = \\frac{d\\vec{L}}{dt}",
        explanation: "Net torque causes angular acceleration proportional to rotational inertia I."
      },
      {
        label: "Conservation of Momentum",
        latex: "\\sum \\vec{p}_{\\text{initial}} = \\sum \\vec{p}_{\\text{final}} \\quad \\iff \\vec{F}_{\\text{ext}} = 0",
        explanation: "Applies to both elastic (energy conserved) and inelastic (kinetic energy lost to heat/deformation) collisions."
      }
    ],
    sections: [
      {
        title: "1. Newton's Laws & Free-Body Analysis",
        content: "First Law (Inertia): An object maintains its state of rest or uniform velocity unless acted upon by a non-zero net external force.\n\nSecond Law: Acceleration is directly proportional to net force and inversely proportional to inertial mass. In vector form: Σ F = ma.\n\nThird Law (Action-Reaction): Whenever body A exerts a force on body B, body B simultaneously exerts an equal in magnitude and opposite in direction force on body A. Crucially, action-reaction pairs act on *different* objects and never cancel each other out on a single free-body diagram."
      },
      {
        title: "2. Conservative Forces & Potential Energy",
        content: "A force is conservative if the work it does around any closed loop is zero (∮ F · dr = 0), or equivalently, if the work done between two points is path-independent.\n\nFor every conservative force, we can define a potential energy function U such that:\nF = -∇U (in 1D: F = -dU/dx)\n\nMechanical energy E_mech = K + U is conserved when only conservative forces act. Friction and drag are non-conservative (dissipative) forces that convert mechanical energy into thermal dissipation."
      },
      {
        title: "3. Rotational Analogues & Angular Momentum",
        content: "Linear variables map directly to angular counterparts:\n- Displacement x → Angular angle θ\n- Velocity v → Angular velocity ω\n- Acceleration a → Angular acceleration α\n- Mass m → Moment of inertia I = ∫ r² dm\n- Force F → Torque τ = r × F\n- Momentum p → Angular momentum L = r × p = Iω\n\nAngular momentum is conserved when net external torque is zero. A spinning figure skater pulling their arms in decreases I, compelling angular velocity ω to increase to maintain constant L."
      }
    ],
    flashcards: [
      {
        question: "Why don't Newton's 3rd Law action-reaction forces cancel each other out?",
        answer: "Because action and reaction forces always act on two different bodies, never on the same isolated body.",
        hint: "Check which object experiences each force."
      },
      {
        question: "What is the difference between an elastic and an inelastic collision?",
        answer: "In an elastic collision, both momentum and kinetic energy are conserved. In an inelastic collision, momentum is conserved, but kinetic energy is not conserved (converted into thermal energy, sound, or deformation).",
        hint: "Focus on kinetic energy conservation."
      }
    ]
  },

  {
    id: "phys-electromagnetism-maxwell",
    subject: "physics",
    difficulty: "College",
    title: "Electromagnetism: Fields, Induction & Maxwell's Equations",
    subtitle: "Electrostatics, Gauss's law, magnetic Lorentz force, Ampère's law, and Faraday's induction",
    readTime: "15 min read",
    author: "Dr. Samuel Sterling",
    lastUpdated: "2026-03-02",
    tags: ["Electromagnetism", "Maxwell", "Fields", "Induction", "Flux"],
    featuredFormula: {
      label: "Faraday's Law of Induction",
      latex: "\\mathcal{E} = -\\frac{d\\Phi_B}{dt} = -\\frac{d}{dt} \\iint \\vec{B} \\cdot d\\vec{A}"
    },
    takeaways: [
      "Electric charges produce electric fields; Gauss's Law states net electric flux through any closed surface is proportional to enclosed charge.",
      "Magnetic monopoles do not exist: Gauss's Law for magnetism (∇ · B = 0) requires magnetic field lines to always form closed loops.",
      "A changing magnetic field induces an electromotive force (Faraday's Law), with direction opposing the change (Lenz's Law).",
      "Maxwell's displacement current completed Ampère's law, predicting that coupled oscillating E and B fields propagate as electromagnetic waves at light speed c."
    ],
    formulas: [
      {
        label: "Lorentz Force Law",
        latex: "\\vec{F} = q(\\vec{E} + \\vec{v} \\times \\vec{B})",
        explanation: "Combines electric and magnetic forces acting on a point charge q moving with velocity v."
      },
      {
        label: "Gauss's Law (Electrostatics)",
        latex: "\\oint \\vec{E} \\cdot d\\vec{A} = \\frac{Q_{\\text{enc}}}{\\varepsilon_0}",
        explanation: "Flux through a Gaussian surface depends solely on interior net charge."
      },
      {
        label: "Ampère-Maxwell Law",
        latex: "\\oint \\vec{B} \\cdot d\\vec{\\ell} = \\mu_0 I_{\\text{enc}} + \\mu_0 \\varepsilon_0 \\frac{d\\Phi_E}{dt}",
        explanation: "Magnetic fields are generated both by conduction currents and changing electric flux."
      },
      {
        label: "Speed of Light in Vacuum",
        latex: "c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} \\approx 3 \\times 10^8 \\,\\text{m/s}",
        explanation: "Emerged directly from Maxwell's wave equations uniting optics with electromagnetism."
      }
    ],
    sections: [
      {
        title: "1. The Four Pillar Equations of Maxwell",
        content: "Maxwell summarized all classical electrical and magnetic phenomena into four equations:\n\n1. Gauss's Law (E-field): ∮ E · dA = Q_enc / ε₀\nElectric charges act as sources and sinks for electric field flux.\n\n2. Gauss's Law (B-field): ∮ B · dA = 0\nThere are no magnetic charges (monopoles). Every north pole has an accompanying south pole.\n\n3. Faraday's Law of Induction: ∮ E · dl = - dΦ_B / dt\nA time-varying magnetic flux creates a circulating electric field.\n\n4. Ampère-Maxwell Law: ∮ B · dl = μ₀ I_enc + μ₀ ε₀ dΦ_E / dt\nConduction current and time-varying electric fields generate magnetic fields."
      },
      {
        title: "2. Lenz's Law: Nature's Resistance to Flux Change",
        content: "The negative sign in Faraday's Law represents Lenz's Law: The induced current will flow in such a direction that the magnetic field it creates opposes the original change in magnetic flux that produced it.\n\nLenz's Law is a direct consequence of the Conservation of Energy. If the induced field reinforced the change instead of opposing it, a runaway cascade would create infinite energy from zero work."
      }
    ],
    flashcards: [
      {
        question: "Why does Gauss's Law for Magnetism always equal zero (∮ B · dA = 0)?",
        answer: "Because isolated magnetic monopoles do not exist in nature; magnetic field lines are continuous loops without start or end points.",
        hint: "Think about cutting a bar magnet in half."
      },
      {
        question: "Does a magnetic field do work on a moving charged particle?",
        answer: "No. The magnetic force F = q(v × B) is always perpendicular to velocity v. Since work W = ∫ F · dr = ∫ (F · v) dt, and F · v = 0, magnetic forces change direction but never kinetic energy.",
        hint: "Examine the dot product of force and displacement."
      }
    ]
  },

  {
    id: "phys-thermodynamics",
    subject: "physics",
    difficulty: "College",
    title: "Thermodynamics: Heat Engines, Entropy & Statistical Laws",
    subtitle: "State variables, ideal gas laws, First and Second laws, Carnot efficiency, and entropy production",
    readTime: "12 min read",
    author: "Prof. Arthur Reynolds",
    lastUpdated: "2026-03-03",
    tags: ["Thermodynamics", "Entropy", "Carnot", "Heat", "Gases"],
    featuredFormula: {
      label: "Carnot Engine Maximum Efficiency",
      latex: "\\eta_{\\text{Carnot}} = 1 - \\frac{T_C}{T_H}"
    },
    takeaways: [
      "Zeroth Law defines temperature as an empirical transitive property of thermal equilibrium.",
      "First Law represents conservation of energy: ΔU = Q - W, where internal energy change depends on heat added and work done.",
      "Second Law dictates that the total entropy of an isolated system can never decrease over time (ΔS_total ≥ 0).",
      "Carnot's theorem proves no heat engine operating between two thermal reservoirs can be more efficient than a reversible Carnot engine."
    ],
    formulas: [
      {
        label: "First Law of Thermodynamics",
        latex: "\\Delta U = Q - W = n C_v \\Delta T",
        explanation: "Internal energy is a state function; heat Q and work W are path functions."
      },
      {
        label: "Ideal Gas Equation of State",
        latex: "PV = nRT = N k_B T",
        explanation: "Relates pressure, volume, temperature, and moles of an ideal non-interacting gas."
      },
      {
        label: "Thermodynamic Entropy Change",
        latex: "\\Delta S = \\int \\frac{dQ_{\\text{rev}}}{T}",
        explanation: "Measures thermal dispersal and microscopic state degeneracy (S = k_B ln Ω)."
      }
    ],
    sections: [
      {
        title: "1. Thermodynamic Processes & P-V Diagrams",
        content: "Common thermodynamic paths on an indicator diagram (P-V plane):\n- Isobaric (constant pressure): W = P ΔV\n- Isochoric / Isometric (constant volume): W = 0, hence ΔU = Q\n- Isothermal (constant temperature): ΔU = 0 for ideal gases, Q = W = nRT ln(V_f / V_i)\n- Adiabatic (no heat transfer, Q = 0): ΔU = -W, governed by PV^γ = constant where γ = C_p / C_v."
      },
      {
        title: "2. The Arrow of Time & Statistical Entropy",
        content: "While Newtonian mechanics and electromagnetism are time-reversible, thermodynamics introduces the arrow of time through the Second Law.\n\nLudwig Boltzmann linked macroscopic entropy to statistical microstates: S = k_B ln(Ω). High-entropy configurations are simply overwhelmingly more probable than ordered low-entropy states because there are astronomically more ways to arrange particles in disordered states."
      }
    ],
    flashcards: [
      {
        question: "Why is it impossible to construct an engine with 100% thermal efficiency?",
        answer: "By the Kelvin-Planck statement of the 2nd Law, no cyclic process can convert all absorbed heat purely into mechanical work without rejecting some heat to a cold reservoir (T_C > 0).",
        hint: "Carnot efficiency formula."
      }
    ]
  },

  // =========================================================================
  // CHEMISTRY
  // =========================================================================
  {
    id: "chem-kinetics-mechanisms",
    subject: "chemistry",
    difficulty: "High School",
    title: "Chemical Kinetics: Reaction Rates & Activation Energy",
    subtitle: "Rate laws, integrated rate equations, half-lives, collision theory, and Arrhenius temperature dependence",
    readTime: "12 min read",
    author: "Dr. Maya Lin",
    lastUpdated: "2026-03-01",
    tags: ["Kinetics", "Rate Laws", "Arrhenius", "Catalysis", "Activation Energy"],
    featuredFormula: {
      label: "Arrhenius Equation (Two-Point Form)",
      latex: "\\ln\\left(\\frac{k_2}{k_1}\\right) = -\\frac{E_a}{R} \\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)"
    },
    takeaways: [
      "Reaction rates describe the rate of disappearance of reactants or formation of products divided by stoichiometric coefficients.",
      "Rate laws (Rate = k[A]^m[B]^n) must be determined experimentally; exponents do NOT generally match stoichiometric coefficients.",
      "First-order reactions possess a unique constant half-life t_1/2 = ln(2)/k that is completely independent of initial concentration.",
      "Catalysts accelerate chemical reactions by providing an alternative mechanism with a lower activation energy barrier without being consumed."
    ],
    formulas: [
      {
        label: "Differential Rate Law",
        latex: "\\text{Rate} = k [A]^m [B]^n",
        explanation: "Where m and n are partial orders and (m + n) represents the overall reaction order."
      },
      {
        label: "1st Order Integrated Rate Law",
        latex: "\\ln[A]_t = -kt + \\ln[A]_0 \\iff [A]_t = [A]_0 e^{-kt}",
        explanation: "Yields a straight line with slope -k when plotting ln[A] vs time."
      },
      {
        label: "1st Order Half-Life",
        latex: "t_{1/2} = \\frac{\\ln 2}{k} \\approx \\frac{0.693}{k}",
        explanation: "Characteristic of radioactive decay and first-order metabolic clearances."
      },
      {
        label: "2nd Order Integrated Rate Law",
        latex: "\\frac{1}{[A]_t} = kt + \\frac{1}{[A]_0}",
        explanation: "Yields a straight line with positive slope +k when plotting 1/[A] vs time."
      }
    ],
    sections: [
      {
        title: "1. Collision Theory & The Transition State",
        content: "For a reaction to take place, reactant molecules must satisfy three rigorous criteria:\n1. Molecules must physically collide.\n2. Colliding species must possess kinetic energy greater than or equal to the Activation Energy (E_a).\n3. Colliding molecules must have proper steric orientation to allow the formation of new bonds.\n\nAt the summit of the energy barrier lies the Transition State (Activated Complex)—a transient, highly unstable arrangement of partially formed and partially broken bonds."
      },
      {
        title: "2. Elementary Steps & Rate Determining Step (RDS)",
        content: "Most macroscopic reactions proceed through a multi-step reaction mechanism composed of elementary steps.\n\nFor elementary steps only, the molecularity (unimolecular, bimolecular) directly gives the exponents in the rate law. The slowest elementary step is called the Rate-Determining Step (RDS) and serves as the bottleneck governing the overall reaction rate."
      }
    ],
    flashcards: [
      {
        question: "How does a catalyst increase reaction speed without altering equilibrium position?",
        answer: "A catalyst lowers the activation energy (E_a) equally for both the forward and reverse reactions, increasing rate constants k_f and k_r by the same factor, leaving K_eq = k_f / k_r unchanged.",
        hint: "Think about the forward vs reverse energy barriers."
      },
      {
        question: "If plotting ln[A] vs time produces a straight line, what is the reaction order?",
        answer: "First order. A plot of ln[A] vs t has slope -k for first-order kinetics.",
        hint: "Recall the integrated rate equations."
      }
    ]
  },

  {
    id: "chem-thermodynamics-equilibrium",
    subject: "chemistry",
    difficulty: "College",
    title: "Thermodynamics & Chemical Equilibrium: Gibbs Free Energy",
    subtitle: "Enthalpy, entropy, spontaneity criteria, equilibrium constant K, and Le Chatelier's response",
    readTime: "13 min read",
    author: "Dr. Maya Lin",
    lastUpdated: "2026-03-02",
    tags: ["Equilibrium", "Gibbs Free Energy", "Enthalpy", "Le Chatelier"],
    featuredFormula: {
      label: "Gibbs Free Energy & Equilibrium",
      latex: "\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ = -RT \\ln K_{\\text{eq}}"
    },
    takeaways: [
      "A process is thermodynamically spontaneous at constant T and P if and only if ΔG < 0.",
      "When ΔG° < 0, K_eq > 1, meaning products predominate at dynamic equilibrium.",
      "Le Chatelier's Principle states that if a dynamic equilibrium is disturbed, the position of equilibrium shifts to counteract the disturbance.",
      "Temperature is the ONLY factor that alters the numerical value of the equilibrium constant K_eq."
    ],
    formulas: [
      {
        label: "Reaction Quotient & Free Energy",
        latex: "\\Delta G = \\Delta G^\\circ + RT \\ln Q",
        explanation: "When Q < K, ΔG < 0 and the reaction proceeds forward toward equilibrium."
      },
      {
        label: "Van 't Hoff Equation",
        latex: "\\ln\\left(\\frac{K_2}{K_1}\\right) = -\\frac{\\Delta H^\\circ}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)",
        explanation: "Quantifies how temperature changes alter equilibrium constants for endothermic vs exothermic reactions."
      },
      {
        label: "Equilibrium Constant Expression",
        latex: "K_c = \\frac{[C]^c [D]^d}{[A]^a [B]^b} \\quad (\\text{pure solids and liquids excluded})",
        explanation: "Law of mass action ratio of products to reactants raised to stoichiometric powers."
      }
    ],
    sections: [
      {
        title: "1. Spontaneity vs Kinetics",
        content: "A common pitfall is confusing thermodynamic spontaneity with reaction speed. Diamond converting to graphite has ΔG° < 0 (thermodynamically spontaneous), but its activation energy barrier is so enormous that the reaction rate at ambient conditions is effectively zero.\n\n- ΔH < 0, ΔS > 0: Spontaneous at all temperatures (ΔG always negative)\n- ΔH > 0, ΔS < 0: Non-spontaneous at all temperatures (ΔG always positive)\n- ΔH < 0, ΔS < 0: Spontaneous only at low temperatures\n- ΔH > 0, ΔS > 0: Spontaneous only at high temperatures"
      },
      {
        title: "2. Le Chatelier's Dynamic Compensation",
        content: "When stress is applied to a system at equilibrium:\n- Adding reactant: Q < K → Shifts right towards products\n- Increasing total pressure (decreasing volume): Shifts toward the side with fewer gas moles\n- Adding an inert gas at constant volume: Total pressure rises but partial pressures remain unchanged → No shift\n- Raising temperature: For an exothermic reaction (heat as product), equilibrium shifts left, decreasing K."
      }
    ],
    flashcards: [
      {
        question: "Why are pure liquids and solids omitted from equilibrium expressions?",
        answer: "Their concentrations (or activities) are effectively constant because density does not change significantly as quantity changes; their value is incorporated directly into K.",
        hint: "Density and molar volume."
      },
      {
        question: "If a reaction is endothermic (ΔH° > 0), what happens to K_eq when temperature increases?",
        answer: "K_eq increases. Heat acts like a reactant, so increasing temperature drives the reaction forward and boosts product yield.",
        hint: "Van 't Hoff relationship."
      }
    ]
  },

  {
    id: "chem-organic-substitution",
    subject: "chemistry",
    difficulty: "College",
    title: "Organic Chemistry: Nucleophilic Substitution (SN1 vs SN2)",
    subtitle: "Carbocation stability, stereochemical Walden inversion, solvent effects, and leaving group trends",
    readTime: "11 min read",
    author: "Dr. Julian Thorne",
    lastUpdated: "2026-03-03",
    tags: ["Organic Chemistry", "SN1", "SN2", "Stereochemistry", "Mechanisms"],
    featuredFormula: {
      label: "Rate Laws of Substitution",
      latex: "\\text{Rate}_{S_N2} = k[\\text{Substrate}][\\text{Nu}^-], \\quad \\text{Rate}_{S_N1} = k[\\text{Substrate}]"
    },
    takeaways: [
      "SN2 is a concerted, single-step bimolecular reaction characterized by backside nucleophilic attack and complete Walden inversion.",
      "SN1 is a stepwise unimolecular reaction passing through a planar carbocation intermediate, leading to partial or complete racemization.",
      "Substrate steric hindrance dominates SN2 (Methyl > 1° > 2° >> 3°), whereas carbocation stability dominates SN1 (3° > 2° >> 1°).",
      "Polar aprotic solvents (DMSO, Acetone, DMF) accelerate SN2; polar protic solvents (H2O, EtOH) stabilize carbocations and favor SN1."
    ],
    formulas: [
      {
        label: "SN2 Bimolecular Rate",
        latex: "r = k [R\\text{-}X] [:Nu^-]",
        explanation: "Second-order kinetics; rate doubles if either nucleophile or substrate concentration is doubled."
      },
      {
        label: "SN1 Unimolecular Rate",
        latex: "r = k [R\\text{-}X]",
        explanation: "First-order kinetics; leaving group departure is the rate-determining step."
      }
    ],
    sections: [
      {
        title: "1. The SN2 Concerted Backside Attack",
        content: "In an SN2 mechanism, bond formation with the incoming nucleophile and bond breaking with the leaving group occur simultaneously.\n\nThe nucleophile donates its lone pair into the antibonding σ* orbital of the C-X bond directly opposite the leaving group (180° angle). This backside attack inverts the stereocenter like an umbrella in a gale (Walden Inversion)."
      },
      {
        title: "2. The SN1 Carbocation Intermediate",
        content: "In an SN1 mechanism:\nStep 1 (Slow, RDS): Heterolytic cleavage of the C-X bond releases the leaving group, generating a planar sp²-hybridized carbocation.\nStep 2 (Fast): The nucleophile attacks the flat carbocation from either top or bottom face with near-equal probability, causing racemization.\n\nCarbocations are stabilized by hyperconjugation and inductive electron donation from adjacent alkyl groups (3° > 2° > 1°)."
      }
    ],
    flashcards: [
      {
        question: "Why are tertiary alkyl halides unreactive in SN2 reactions?",
        answer: "Excessive steric hindrance: three bulky alkyl groups shield the backside σ* orbital, physically preventing the nucleophile from attacking.",
        hint: "Think about spatial crowding at the alpha carbon."
      },
      {
        question: "What solvent type is optimal for an SN2 reaction and why?",
        answer: "Polar aprotic solvents (e.g., DMSO, acetone). They dissolve cations without hydrogen-bonding to anions, leaving nucleophiles 'naked' and highly reactive.",
        hint: "Solvent cages and hydrogen bonding."
      }
    ]
  },

  // =========================================================================
  // BIOLOGY
  // =========================================================================
  {
    id: "bio-cellular-respiration",
    subject: "biology",
    difficulty: "High School",
    title: "Cellular Respiration & ATP Chemiosmosis",
    subtitle: "Glycolysis, pyruvate oxidation, Krebs cycle, electron transport chain, and proton-motive force",
    readTime: "13 min read",
    author: "Dr. Clara Gomez",
    lastUpdated: "2026-03-01",
    tags: ["Cell Biology", "Metabolism", "Respiration", "ATP", "Mitochondria"],
    featuredFormula: {
      label: "Overall Aerobic Respiration Equation",
      latex: "\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 \\rightarrow 6\\text{CO}_2 + 6\\text{H}_2\\text{O} + \\sim 30\\text{-}32\\,\\text{ATP}"
    },
    takeaways: [
      "Cellular respiration is an exergonic catabolic pathway extracting chemical bond energy from glucose into universal ATP currency.",
      "Glycolysis takes place in the cytosol, is strictly anaerobic, and yields 2 net ATP and 2 NADH per glucose molecule.",
      "The Citric Acid (Krebs) cycle operates in the mitochondrial matrix, dismantling acetyl-CoA to produce high-energy NADH and FADH2 carriers.",
      "Oxidative Phosphorylation uses electron transport along Complexes I-IV to pump protons into the intermembrane space, powering ATP Synthase via chemiosmosis."
    ],
    formulas: [
      {
        label: "Glycolysis Net Stoichiometry",
        latex: "\\text{Glucose} + 2\\text{NAD}^+ + 2\\text{ADP} + 2\\text{P}_i \\rightarrow 2\\text{Pyruvate} + 2\\text{NADH} + 2\\text{H}^+ + 2\\text{ATP}",
        explanation: "Anaerobic breakdown of 6-carbon glucose into two 3-carbon pyruvate molecules."
      },
      {
        label: "Proton Motive Force (Mitchell Hypothesis)",
        latex: "\\Delta p = \\Delta \\psi - \\frac{2.3 RT}{F} \\Delta \\text{pH}",
        explanation: "Combines electrical membrane potential and chemical proton concentration gradient."
      }
    ],
    sections: [
      {
        title: "1. The Four Distinct Metabolic Stages",
        content: "1. Glycolysis (Cytosol): 1 Glucose → 2 Pyruvate. Produces 2 net ATP via substrate-level phosphorylation and 2 NADH.\n\n2. Pyruvate Oxidation (Mitochondrial Matrix): Each 3C pyruvate loses CO₂ to form 2C Acetyl-CoA, generating 1 NADH per pyruvate (2 per glucose).\n\n3. Krebs / Citric Acid Cycle (Matrix): Oxaloacetate (4C) + Acetyl-CoA (2C) → Citrate (6C). Through two successive decarboxylations, produces 6 NADH, 2 FADH₂, 2 ATP/GTP per glucose.\n\n4. Oxidative Phosphorylation (Inner Mitochondrial Membrane): Electron Transport Chain + Chemiosmosis."
      },
      {
        title: "2. Chemiosmosis & The ATP Synthase Rotor",
        content: "Peter Mitchell's Nobel-winning chemiosmotic hypothesis revealed how electron transfers synthesize ATP. High-energy electrons from NADH and FADH₂ cascade through Complexes I, II, III, and IV to terminal oxygen (O₂ + 4e⁻ + 4H⁺ → 2H₂O).\n\nThis energy drives active pumping of H⁺ ions from matrix across the inner membrane into the intermembrane space. The resulting electrochemical gradient drives protons back down through ATP Synthase (F₀ rotor and F₁ catalytic head), rotating it to condense ADP + Pi into ATP."
      }
    ],
    flashcards: [
      {
        question: "What is the final electron acceptor in the aerobic mitochondrial electron transport chain?",
        answer: "Molecular oxygen (O₂). It accepts electrons and protons to form metabolic water (H₂O).",
        hint: "The element you breathe in."
      },
      {
        question: "Where in eukaryotic cells does glycolysis occur?",
        answer: "In the cytoplasm / cytosol, outside the mitochondria.",
        hint: "It does not require mitochondrial membranes."
      }
    ]
  },

  {
    id: "bio-molecular-genetics",
    subject: "biology",
    difficulty: "College",
    title: "Molecular Genetics: Central Dogma & Gene Regulation",
    subtitle: "Semiconservative replication, transcription initiation, RNA processing, and ribosomal translation",
    readTime: "14 min read",
    author: "Dr. Clara Gomez",
    lastUpdated: "2026-03-02",
    tags: ["Genetics", "DNA", "Transcription", "Translation", "Central Dogma"],
    featuredFormula: {
      label: "Central Dogma Pathway",
      latex: "\\text{DNA} \\xrightarrow{\\text{Transcription}} \\text{pre-mRNA} \\xrightarrow{\\text{Splicing}} \\text{mRNA} \\xrightarrow{\\text{Translation}} \\text{Polypeptide}"
    },
    takeaways: [
      "Meselson-Stahl experiment established that DNA replicates semiconservatively: each daughter helix contains one template strand and one newly synthesized strand.",
      "DNA Polymerase III synthesizes strictly in the 5' to 3' direction, generating continuous leading strands and discontinuous lagging strands (Okazaki fragments).",
      "Eukaryotic pre-mRNA undergoes 5' capping, 3' polyadenylation, and spliceosomal intron excision before nuclear export.",
      "Translation takes place in ribosomes: tRNAs match anticodons to mRNA codons, assembling polypeptide chains through A, P, and E sites."
    ],
    formulas: [
      {
        label: "Chargaff's Base-Pairing Rules",
        latex: "\\%A = \\%T \\quad \\text{and} \\quad \\%G = \\%C \\implies \\frac{A+G}{T+C} = 1",
        explanation: "Reflects Watson-Crick double hydrogen bonds between A-T and triple bonds between G-C."
      },
      {
        label: "Genetic Code Triplet Combinations",
        latex: "4^3 = 64 \\text{ codons for 20 amino acids} \\quad (\\text{degenerate code})",
        explanation: "Includes 1 start codon (AUG - Methionine) and 3 stop codons (UAA, UAG, UGA)."
      }
    ],
    sections: [
      {
        title: "1. The Replication Fork Machinery",
        content: "DNA replication requires an orchestrated protein assembly:\n- Helicase unwinds the double helix at replication origins.\n- Single-Stranded Binding Proteins (SSBPs) prevent single strands from re-annealing.\n- Topoisomerase (Gyrase) relieves torsional supercoiling strain ahead of the fork.\n- Primase synthesizes short complementary RNA primers.\n- DNA Polymerase III extends DNA 5' → 3' from the 3'-OH of primers.\n- DNA Polymerase I removes RNA primers, replacing them with DNA.\n- DNA Ligase catalyzes phosphodiester bonds to join Okazaki fragments."
      },
      {
        title: "2. Eukaryotic Transcription & Splicing",
        content: "RNA Polymerase II binds the promoter (TATA box) guided by transcription factors. Unlike DNA polymerase, RNA polymerase requires no primer.\n\nEukaryotic transcripts (pre-mRNA) undergo three vital modifications before cytoplasmic translation:\n1. 5' 7-methylguanosine cap protects against 5' exonucleolytic decay and assists ribosome binding.\n2. 3' Poly-A Tail (150-250 adenines) enhances stability and nuclear export.\n3. RNA Splicing: Spliceosomes remove non-coding Introns and ligate coding Exons together. Alternative splicing allows one single gene to encode multiple distinct protein isoforms."
      }
    ],
    flashcards: [
      {
        question: "Why is the lagging strand synthesized discontinuously in Okazaki fragments?",
        answer: "Because DNA polymerases can only add nucleotides to the 3' end (synthesizing strictly 5' to 3'). As the replication fork opens, the lagging strand template runs 5' to 3', forcing synthesis away from the fork.",
        hint: "Directionality of DNA polymerase."
      },
      {
        question: "What enzyme seals nicks between adjacent Okazaki fragments on the lagging strand?",
        answer: "DNA Ligase, by forming phosphodiester bonds between adjacent 3'-OH and 5'-phosphate groups.",
        hint: "The molecular glue of DNA."
      }
    ]
  },

  {
    id: "bio-photosynthesis",
    subject: "biology",
    difficulty: "High School",
    title: "Photosynthesis: Photophosphorylation & Calvin Cycle",
    subtitle: "Chloroplast thylakoid light reactions, Z-scheme, photolysis of water, and RuBisCO carbon fixation",
    readTime: "12 min read",
    author: "Dr. Clara Gomez",
    lastUpdated: "2026-03-03",
    tags: ["Photosynthesis", "Calvin Cycle", "Chloroplasts", "Light Reactions", "RuBisCO"],
    featuredFormula: {
      label: "Photosynthetic Balance Equation",
      latex: "6\\text{CO}_2 + 6\\text{H}_2\\text{O} + \\text{photons} \\xrightarrow{\\text{chlorophyll}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2"
    },
    takeaways: [
      "Photosynthesis transforms photon solar energy into stable covalent chemical bonds of carbohydrates.",
      "Light-dependent reactions occur in the thylakoid membranes, generating NADPH and ATP while releasing O2 from water photolysis.",
      "The light-independent reactions (Calvin cycle) take place in the stroma, using ATP and NADPH to fix inorganic CO2 into G3P sugar precursors.",
      "RuBisCO is the primary carboxylating enzyme, capable of fixing CO2 or mistakenly reacting with O2 in wasteful photorespiration."
    ],
    formulas: [
      {
        label: "Photolysis of Water in PSII",
        latex: "2\\text{H}_2\\text{O} \\xrightarrow{h\\nu} 4\\text{H}^+ + 4e^- + \\text{O}_2",
        explanation: "Occurs at the Oxygen-Evolving Complex (OEC) inside the thylakoid lumen."
      },
      {
        label: "Calvin Cycle Carbon Fixation",
        latex: "3\\,\\text{CO}_2 + 3\\,\\text{RuBP} (5\\text{C}) \\xrightarrow{\\text{RuBisCO}} 6\\,\\text{3-PGA} (3\\text{C})",
        explanation: "Initial step catalyzing the conversion of inorganic carbon into organic metabolites."
      }
    ],
    sections: [
      {
        title: "1. The Light Reactions & Z-Scheme",
        content: "Chlorophyll a and accessory pigments (carotenoids) absorb blue and red photons while reflecting green.\n\nPhoton energy excites reaction center P680 in Photosystem II (PSII). High-energy electrons travel down an electron transport chain (plastoquinone, cytochrome b6f complex, plastocyanin) to Photosystem I (PSI, P700).\n\nProtons are pumped into the thylakoid lumen, generating a proton gradient that drives ATP synthesis into the stroma. At PSI, re-excited electrons reduce NADP+ to NADPH via ferredoxin and NADP+ reductase."
      },
      {
        title: "2. The Calvin Cycle (Stroma)",
        content: "The Calvin cycle operates in three phases:\n1. Carbon Fixation: RuBisCO carboxylates 5-carbon Ribulose-1,5-bisphosphate (RuBP) with CO₂ to form an unstable 6-carbon intermediate that splits into two 3-PGA molecules.\n2. Reduction: ATP and NADPH convert 3-PGA into Glyceraldehyde-3-phosphate (G3P).\n3. Regeneration: For every 3 CO₂ fixed, 6 G3P are produced. 1 net G3P exits to synthesize glucose, while the other 5 G3P are rearranged using ATP to regenerate 3 molecules of RuBP."
      }
    ],
    flashcards: [
      {
        question: "What is the source of the oxygen gas (O₂) produced during oxygenic photosynthesis?",
        answer: "Water (H₂O), which is split via photolysis at the Oxygen-Evolving Complex of Photosystem II.",
        hint: "Not carbon dioxide!"
      },
      {
        question: "Why does the Calvin cycle not require direct darkness, even though it is termed 'light-independent'?",
        answer: "It requires ATP and NADPH produced by the light reactions; in prolonged darkness, ATP and NADPH reserves quickly deplete, shutting down the cycle.",
        hint: "Energy carrier dependencies."
      }
    ]
  }
];

// =========================================================================
// STEM FORMULA CHEAT SHEET DATABASE
// =========================================================================
const FORMULA_CHEAT_SHEET = {
  mathematics: [
    { name: "Derivative Definition", formula: "f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}", note: "Foundational limit" },
    { name: "Product Rule", formula: "(u \\cdot v)' = u'v + uv'", note: "Calculus of products" },
    { name: "Quotient Rule", formula: "\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}", note: "Calculus of quotients" },
    { name: "Chain Rule", formula: "\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}", note: "Composite functions" },
    { name: "Integration by Parts", formula: "\\int u\\,dv = uv - \\int v\\,du", note: "Product antiderivative" },
    { name: "Fundamental Theorem", formula: "\\int_a^b f(x)\\,dx = F(b) - F(a)", note: "Definite integration" },
    { name: "Euler's Identity", formula: "e^{i\\pi} + 1 = 0", note: "Complex analysis beauty" },
    { name: "Eigenvalue Condition", formula: "\\det(A - \\lambda I) = 0", note: "Characteristic equation" },
    { name: "Taylor Series", formula: "f(x) = \\sum_{n=0}^\\infty \\frac{f^{(n)}(a)}{n!}(x - a)^n", note: "Polynomial approximation" },
    { name: "Quadratic Formula", formula: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}", note: "Roots of ax² + bx + c = 0" }
  ],
  physics: [
    { name: "Newton's 2nd Law", formula: "\\vec{F} = m\\vec{a} = \\frac{d\\vec{p}}{dt}", note: "Mechanics foundation" },
    { name: "Work-Kinetic Energy", formula: "W_{\\text{net}} = \\Delta K = \\frac{1}{2}m(v_f^2 - v_i^2)", note: "Energy principle" },
    { name: "Universal Gravitation", formula: "F_g = G \\frac{m_1 m_2}{r^2}", note: "Inverse square law" },
    { name: "Lorentz Force", formula: "\\vec{F} = q(\\vec{E} + \\vec{v} \\times \\vec{B})", note: "EM charge interaction" },
    { name: "Faraday's Induction", formula: "\\mathcal{E} = -\\frac{d\\Phi_B}{dt}", note: "Electromotive induction" },
    { name: "Gauss's Law", formula: "\\oint \\vec{E} \\cdot d\\vec{A} = \\frac{Q_{\\text{enc}}}{\\varepsilon_0}", note: "Flux and charge" },
    { name: "1st Law of Thermo", formula: "\\Delta U = Q - W", note: "Energy conservation" },
    { name: "Carnot Efficiency", formula: "\\eta_{\\text{max}} = 1 - \\frac{T_C}{T_H}", note: "Heat engine bound" },
    { name: "Kinetic Energy", formula: "K = \\frac{1}{2}mv^2 = \\frac{p^2}{2m}", note: "Motion energy" },
    { name: "Wave Speed", formula: "v = f \\lambda = \\frac{\\omega}{k}", note: "Wave propagation" }
  ],
  chemistry: [
    { name: "Ideal Gas Law", formula: "PV = nRT", note: "R = 8.314 J/(mol·K)" },
    { name: "Gibbs Free Energy", formula: "\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ", note: "Reaction spontaneity" },
    { name: "Equilibrium Relation", formula: "\\Delta G^\\circ = -RT \\ln K_{\\text{eq}}", note: "Free energy to K" },
    { name: "Arrhenius Equation", formula: "k = A e^{-E_a / RT}", note: "Rate constant temperature dependence" },
    { name: "1st Order Rate Law", formula: "\\ln[A]_t = -kt + \\ln[A]_0", note: "Linear ln[A] vs time" },
    { name: "1st Order Half-Life", formula: "t_{1/2} = \\frac{\\ln 2}{k} \\approx \\frac{0.693}{k}", note: "Concentration-independent" },
    { name: "Henderson-Hasselbalch", formula: "\\text{pH} = \\text{p}K_a + \\log\\left(\\frac{[A^-]}{[HA]}\\right)", note: "Buffer solution pH" },
    { name: "Nernst Equation", formula: "E = E^\\circ - \\frac{RT}{nF} \\ln Q", note: "Electrochemical cell potential" },
    { name: "Beer-Lambert Law", formula: "A = \\varepsilon c l", note: "Spectrophotometric absorption" },
    { name: "Van 't Hoff Equation", formula: "\\ln\\left(\\frac{K_2}{K_1}\\right) = -\\frac{\\Delta H^\\circ}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)", note: "Equilibrium shifts with T" }
  ],
  biology: [
    { name: "Aerobic Respiration", formula: "\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 \\rightarrow 6\\text{CO}_2 + 6\\text{H}_2\\text{O} + 32\\text{ATP}", note: "Catabolic ATP extraction" },
    { name: "Photosynthesis", formula: "6\\text{CO}_2 + 6\\text{H}_2\\text{O} + h\\nu \\rightarrow \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2", note: "Solar photon storage" },
    { name: "Water Photolysis", formula: "2\\text{H}_2\\text{O} \\rightarrow 4\\text{H}^+ + 4e^- + \\text{O}_2", note: "PSII oxygen generation" },
    { name: "Hardy-Weinberg", formula: "p^2 + 2pq + q^2 = 1 \\quad (p+q=1)", note: "Population allele equilibrium" },
    { name: "Michaelis-Menten", formula: "v_0 = \\frac{V_{\\max}[S]}{K_m + [S]}", note: "Enzyme catalytic kinetics" },
    { name: "Lineweaver-Burk", formula: "\\frac{1}{v_0} = \\frac{K_m}{V_{\\max}} \\frac{1}{[S]} + \\frac{1}{V_{\\max}}", note: "Double reciprocal enzyme plot" },
    { name: "Proton Motive Force", formula: "\\Delta p = \\Delta \\psi - 59 \\Delta \\text{pH} \\quad (\\text{mV})", note: "Mitochondrial chemiosmosis" },
    { name: "Central Dogma", formula: "\\text{DNA} \\rightarrow \\text{RNA} \\rightarrow \\text{Protein}", note: "Molecular genetic flow" }
  ]
};

// =========================================================================
// STEM PRACTICE QUIZ BANK
// =========================================================================
const QUIZ_QUESTIONS = [
  {
    subject: "mathematics",
    subjectBadge: "📐 Mathematics",
    question: "What is the derivative of f(x) = x · ln(x) for x > 0?",
    answer: "f'(x) = ln(x) + 1. By the product rule: (x)' · ln(x) + x · (ln(x))' = 1 · ln(x) + x · (1/x) = ln(x) + 1.",
    difficulty: "High School"
  },
  {
    subject: "mathematics",
    subjectBadge: "📐 Mathematics",
    question: "If det(A) = 5 for a 3x3 matrix A, what is det(2A)?",
    answer: "det(2A) = 2³ · det(A) = 8 · 5 = 40. Multiplying an n × n matrix by scalar c scales the determinant by c^n.",
    difficulty: "College"
  },
  {
    subject: "mathematics",
    subjectBadge: "📐 Mathematics",
    question: "Evaluate the definite integral ∫ from 0 to π of sin(x) dx.",
    answer: "[-cos(x)] from 0 to π = -cos(π) - (-cos(0)) = -(-1) + 1 = 2.",
    difficulty: "High School"
  },
  {
    subject: "physics",
    subjectBadge: "⚡ Physics",
    question: "A satellite orbits Earth in a circular path at constant speed. Does the gravitational force do work on it?",
    answer: "Zero work. The gravitational force is always directed radially inward toward Earth's center, which is perpendicular (90°) to the satellite's tangential velocity vector (W = F · d · cos(90°) = 0).",
    difficulty: "High School"
  },
  {
    subject: "physics",
    subjectBadge: "⚡ Physics",
    question: "What physical conservation law is encapsulated by Lenz's Law?",
    answer: "The Law of Conservation of Energy. If the induced magnetic field reinforced the flux change instead of opposing it, an infinite cascade of kinetic energy would be generated without doing work.",
    difficulty: "College"
  },
  {
    subject: "physics",
    subjectBadge: "⚡ Physics",
    question: "Why can no heat engine exceed the efficiency of a Carnot engine operating between temperatures T_H and T_C?",
    answer: "Because a Carnot cycle operates reversibly with zero net entropy generation in the universe (ΔS_universe = 0). Any real engine generates positive entropy (ΔS > 0) due to friction and irreversible heat transfer, lowering work output.",
    difficulty: "College"
  },
  {
    subject: "chemistry",
    subjectBadge: "🧪 Chemistry",
    question: "For a first-order reaction with rate constant k = 0.0693 s⁻¹, what is its half-life?",
    answer: "t_1/2 = ln(2) / k ≈ 0.693 / 0.0693 s⁻¹ = 10 seconds. Note that this half-life is completely independent of the starting concentration.",
    difficulty: "High School"
  },
  {
    subject: "chemistry",
    subjectBadge: "🧪 Chemistry",
    question: "Why does an SN2 substitution on an asymmetric chiral center result in 100% inversion of configuration?",
    answer: "The incoming nucleophile must attack the back face of the carbon atom directly opposite the leaving group (180° angle) into the C-X σ* antibonding orbital, which inverts the tetrahedral geometry (Walden Inversion).",
    difficulty: "College"
  },
  {
    subject: "chemistry",
    subjectBadge: "🧪 Chemistry",
    question: "If a reaction has ΔH° = -80 kJ/mol and ΔS° = -200 J/(mol·K), is it spontaneous at T = 300 K?",
    answer: "Yes. ΔG° = ΔH° - TΔS° = -80,000 J - (300 K)(-200 J/K) = -80,000 + 60,000 = -20,000 J = -20 kJ/mol. Since ΔG° < 0, the reaction is spontaneous.",
    difficulty: "College"
  },
  {
    subject: "biology",
    subjectBadge: "🧬 Biology",
    question: "Where do the light-dependent and light-independent (Calvin cycle) reactions occur within the chloroplast?",
    answer: "The light-dependent reactions occur across the thylakoid membranes, while the light-independent Calvin cycle occurs in the fluid stroma surrounding the thylakoids.",
    difficulty: "High School"
  },
  {
    subject: "biology",
    subjectBadge: "🧬 Biology",
    question: "Why can DNA polymerase only synthesize new DNA strands in the 5' to 3' direction?",
    answer: "DNA polymerase requires a free 3'-OH group to attack the incoming 5'-deoxyribonucleoside triphosphate, releasing pyrophosphate (PPi) to drive the phosphodiester bond formation energetically.",
    difficulty: "College"
  },
  {
    subject: "biology",
    subjectBadge: "🧬 Biology",
    question: "How does ATP Synthase convert a proton gradient into chemical ATP?",
    answer: "Protons flow through the membrane-bound F0 stator/rotor channel down their electrochemical gradient, inducing mechanical rotation of the central γ-stalk. This induces conformational changes in the F1 catalytic head (open, loose, tight states) that phosphorylate ADP + Pi into ATP.",
    difficulty: "College"
  }
];
