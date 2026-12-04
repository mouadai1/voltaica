/** The mathematics track. Each tool is introduced at the moment an
 *  electrical problem makes it necessary, never before. `neededFor`
 *  names the lesson that creates the need. */
export interface MathTopic {
  id: string
  title: string
  neededFor: string
  because: string
  covers: string[]
}

export const MATHS: MathTopic[] = [
  { id: 'math-01', title: 'Algebra, units and orders of magnitude', neededFor: 'circ-01',
    because: 'Ohm’s law is the first equation you must rearrange, and the first place a wrong prefix destroys an answer.',
    covers: ['rearranging equations', 'SI prefixes', 'dimensional analysis', 'significant figures', 'error propagation'] },
  { id: 'math-02', title: 'Trigonometry and complex numbers', neededFor: 'circ-12',
    because: 'Phasors are complex numbers. Without Euler’s formula, AC analysis stays a wall of differential equations.',
    covers: ['sinusoids and phase', 'rectangular and polar form', 'Euler’s formula', 'complex arithmetic', 'the complex plane'] },
  { id: 'math-03', title: 'Differential calculus', neededFor: 'em-04',
    because: 'Faraday’s law is a derivative. "Rate of change of flux" has no meaning without one.',
    covers: ['derivatives', 'rates of change', 'the chain rule', 'integration', 'definite integrals as accumulation'] },
  { id: 'math-04', title: 'Differential equations', neededFor: 'circ-09',
    because: 'Every capacitor and inductor turns a circuit into a differential equation. Transients are its solution.',
    covers: ['first-order linear ODEs', 'separation of variables', 'second-order ODEs', 'characteristic equations', 'damping regimes'] },
  { id: 'math-05', title: 'Linear algebra', neededFor: 'circ-04',
    because: 'Nodal analysis of anything non-trivial is a matrix equation, and so is every power-system model.',
    covers: ['matrices', 'Gaussian elimination', 'determinants', 'eigenvalues and eigenvectors', 'sparse systems'] },
  { id: 'math-06', title: 'Vectors and the cross product', neededFor: 'em-01',
    because: 'The Lorentz force is a cross product. Direction is the whole content of the law.',
    covers: ['vector addition', 'dot product', 'cross product', 'right-hand rule', 'coordinate systems'] },
  { id: 'math-07', title: 'Vector calculus', neededFor: 'em-07',
    because: 'Maxwell’s equations are statements about divergence and curl. They are unreadable without them.',
    covers: ['gradient', 'divergence', 'curl', 'line and surface integrals', 'the divergence and Stokes theorems'] },
  { id: 'math-08', title: 'Fourier analysis', neededFor: 'pe-09',
    because: 'A switching converter produces a distorted waveform. Harmonic content is the Fourier series of it.',
    covers: ['Fourier series', 'harmonic amplitudes', 'the Fourier transform', 'the DFT and FFT', 'spectral leakage and windowing'] },
  { id: 'math-09', title: 'Laplace transforms', neededFor: 'adv-01',
    because: 'Transfer functions, poles and zeros are Laplace-domain objects, and so is every stability criterion.',
    covers: ['the transform and its inverse', 'transfer functions', 'poles and zeros', 'initial and final value theorems', 'the s-plane'] },
  { id: 'math-10', title: 'Numerical methods and optimisation', neededFor: 'ps-06',
    because: 'Load flow is nonlinear and has no closed-form solution. It is solved by iteration, like most real problems.',
    covers: ['root finding', 'Newton–Raphson', 'numerical integration', 'convergence and conditioning', 'constrained optimisation'] },
]
