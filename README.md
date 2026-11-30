# Convertible Bond Pricing with Stock-Dependent Default Risk

An interactive convertible bond pricing tool and its underlying mathematical model. The model incorporates put and call features, stock-dependent default intensity, and default-induced stock price jumps.

**Live Demo:** https://tky-aaa.github.io/cb-pricing/

**Model Documentation:**  
- [English](https://tky-aaa.github.io/cb-pricing/docs/en/all.html)
- [日本語](https://tky-aaa.github.io/cb-pricing/docs/ja/all.html)

---

## Overview

This project develops both:

1. **A mathematical pricing model** for convertible bonds with multiple contractual exercise rights and stock-dependent default risk.
2. **An interactive web application** that numerically solves the model and visualizes the resulting convertible bond prices as a three-dimensional surface.

The pricing model is formulated as a double-obstacle problem to account for the investor's put and conversion rights and the issuer's call right.

## Model Features

### Contractual Features

- **Conversion:** The bondholder may exchange the bond for a specified number of shares.
- **Put:** The bondholder may redeem the bond at a contractually specified put price.
- **Call:** The issuer may redeem the bond at a contractually specified call price, subject to the bondholder's conversion choice.

The lower and upper obstacle functions are defined as

$$
L(S)=\max(B_P,\kappa S),
\qquad
U(S)=\max(B_C,\kappa S),
$$

where $B_P$ and $B_C$ denote the put and call prices, respectively, and \(\kappa\) is the conversion ratio.

### Stock-Dependent Default Risk

The default intensity under the risk-neutral measure is specified by

$$
p_t=\theta+\frac{c}{S_{t-}^{b}},
\qquad \theta,c\geq 0,\quad b>0.
$$

This specification allows the issuer's default intensity to depend on its stock price.

### Default-Induced Stock Price Jump

Upon default, the stock price experiences a discontinuous decline:

$$
S_{\tau}=(1-\eta)S_{\tau-},
$$

where $\eta$ is the proportional stock price decline at default.

The recovery amount is specified as

$$
H(S_{\tau-})=\max(RX,\kappa(1-\eta)S_{\tau-})
$$

where $R$ is the recovery rate and $X$ is the contractual recovery reference amount.

## Mathematical Formulation

The model combines stochastic stock price dynamics with stock-dependent default risk. Under the risk-neutral measure, the convertible bond valuation is formulated as a double-obstacle problem.


### Stock Price Dynamics

$$
\begin{aligned}
S_{t\wedge\tau}
={}&S_0
+\int_0^{t\wedge\tau}\mu_u S_{u-}\,du\\
&+\int_0^{t\wedge\tau}\sigma S_{u-}\,dW_u^{\mathbb Q}\\
&-\eta\int_0^{t\wedge\tau}S_{u-}\,dN_u.
\end{aligned}
$$

### Default Intensity

$$
p_t=\theta+\frac{c}{S_{t-}^{b}},
\qquad \theta,c\geq0,\quad b>0.
$$

### Pricing Operator

$$
\begin{aligned}
\mathcal F_t[V] (S_{t-},t)
:={}&
\frac{\partial V}{\partial t}
+\frac{1}{2}\sigma^2S_{t-}^2
\frac{\partial^2V}{\partial S^2}\\
&+(r_t-q_t+\eta p_t)S_{t-}
\frac{\partial V}{\partial S}\\
&-(r_t+p_t)V
+p_tH(S_{t-}).
\end{aligned}
$$

### Double-Obstacle Pricing Conditions

In the region where the lower and upper obstacles differ, the pricing conditions are given by the double-obstacle problem:

$$
\begin{cases} 
\mathcal F_t[V] = 0,　& L(S_t) \lt V(S_t,t) \lt U(S_t),\\\\ 
\mathcal F_t[V] \leq 0,　& V(S_t,t) = L(S_t) \lt U(S_t),\\\\
\mathcal F_t[V]  \geq 0,　& L(S_t) \lt V(S_t,t) = U(S_t).
\end{cases}
$$

When the two obstacles coincide, the bond price is constrained to their common value:

$$
V(S_t,t)=L(S_t)=U(S_t).
$$

### Numerical Solution

The double-obstacle pricing problem is discretized using a fully implicit finite difference scheme. The resulting discrete problem is solved using the Projected Successive Over-Relaxation (PSOR) method.

For the full model assumptions, derivations, and numerical implementation, see the [model documentation](https://tky-aaa.github.io/cb-pricing/docs/en/all.html).



## Web Application

The application provides an interactive three-dimensional visualization of the convertible bond price surface.

**[Open the Web Application](https://tky-aaa.github.io/cb-pricing/)**

### Available Parameters

| Category | Parameters |
|---|---|
| Contract | Maturity, face value, conversion ratio, put price, call price |
| Market | Volatility, risk-free rate, dividend yield |
| Default model | Recovery rate, default stock jump, $\theta$, $c$, $b$ |
| Numerical | Stock price range, stock and time grid points, PSOR relaxation, maximum iterations, tolerance |

### Usage

1. Open the [web application](https://tky-aaa.github.io/cb-pricing/).
2. Specify the contractual, market, and default model parameters.
3. Configure the numerical grid and PSOR solver parameters.
4. Select **Calculate** to solve the pricing model.
5. Explore the resulting three-dimensional price surface.
6. Select **Export CSV** to export the calculated prices and exercise-region information.

The surface represents convertible bond prices as functions of stock price and time.

## Model Documentation

The mathematical model and numerical implementation are documented in four sections.

**English:** [Read the documentation](https://tky-aaa.github.io/cb-pricing/docs/en/all.html)
**日本語:** [ドキュメントを読む](https://tky-aaa.github.io/cb-pricing/docs/ja/all.html)

The documentation covers:

- Model assumptions and contractual features
- The default counting process and its Doob–Meyer decomposition
- The stock price process under the risk-neutral measure
- Derivation of the convertible bond pricing conditions
- Continuation and exercise regions
- Finite difference discretization and the PSOR algorithm

## Technology Stack

- **C++17:** Core pricing engine and numerical solver
- **WebAssembly (Emscripten):** Runs the C++ pricing engine in the browser
- **JavaScript:** Application logic and user interface
- **Three.js:** Interactive 3D price surface visualization
- **Vite:** Development server and production build
- **Markdown-it / KaTeX:** Mathematical documentation rendering

## Development Environment

The development environment is managed with [Devbox](https://www.jetify.com/devbox/).

The project configuration specifies Node.js 22.23.3 and a pinned Nixpkgs revision for Emscripten.

### Requirements

- Git
- Devbox
- Node.js and Emscripten are provided through the Devbox environment.

### Setup

Clone the repository:

```bash
git clone https://github.com/tky-aaa/cb-pricing.git
cd cb-pricing
```

Enter the development environment:

```bash
devbox shell
```

Install dependencies:

```bash
npm ci
```

### Run Locally

Build the WebAssembly module:

```bash
npm run build:wasm
```

Start the development server:

```bash
npm run dev
```

### Production Build

Build the application and documentation:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

The generated production files are placed in `dist/`.

## Tests

Run the WebAssembly pricing engine tests:

```bash
npm run test:wasm
```

The test command builds the WebAssembly test module and a native C++ reference implementation, then executes the tests using Node.js's built-in test runner.

The test suite checks:

1. WebAssembly module initialization and exported pricing function
2. Output array dimensions
3. Stock and time grid ranges and monotonicity
4. Finite prices and obstacle constraints
5. Terminal payoff conditions
6. Boundary conditions
7. Exercise-region codes
8. PSOR convergence diagnostics
9. Agreement between native C++ and WebAssembly results

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages deployment
├── docs/
│   ├── en/                     # English mathematical documentation
│   └── ja/                     # Japanese mathematical documentation
├── engine/
│   ├── model.cpp               # Model definitions
│   ├── validation.cpp          # Parameter validation
│   ├── diagnostics.cpp         # Solver diagnostics
│   ├── solver.cpp              # Finite difference and PSOR solver
│   ├── export.cpp              # CSV export
│   ├── pricing.h               # Shared declarations
│   └── wasm_interface.cpp      # WebAssembly interface
├── src/
│   ├── app/                    # Application initialization
│   ├── pricing/                # Pricing module integration
│   ├── ui/                     # User interface and CSV export
│   └── visualization/          # Three.js visualization
├── tests/
│   ├── native/                 # Native C++ tests
│   └── wasm/                   # WebAssembly tests and reference
├── index.html
├── package.json
├── devbox.json
├── devbox.lock
└── vite.config.mjs
```

## Deployment

The application is deployed to GitHub Pages using GitHub Actions.

A push to the `main` branch triggers the deployment workflow, which:

1. Sets up the Devbox environment.
2. Installs dependencies.
3. Builds the WebAssembly module and Vite application.
4. Generates the static documentation pages.
5. Deploys the contents of `dist/` to GitHub Pages.

The workflow can also be triggered manually through GitHub Actions.

---

## Repository

https://github.com/tky-aaa/cb-pricing

## References

### Papers

1. Ayache, E., Forsyth, P. A., and Vetzal, K. R. (2003).  
   *The Valuation of Convertible Bonds With Credit Risk.*  
   April 22, 2003.

2. Takahashi, A., Kobayashi, T., and Nakagawa, N. (2001).  
   *Pricing Convertible Bonds with Default Risk: A Duffie-Singleton Approach.*  
   CIRJE-F-140, University of Tokyo, November 2001.

### Books

3. Karatzas, I., and Shreve, S. E.  
   *Brownian Motion and Stochastic Calculus.*  
   Second Edition.

### Course Materials

4. Privault, N. (2026).  
   *Stochastic Calculus in Finance II.*  
   FN6516, February 2, 2026.  
    [Course materials](https://personal.ntu.edu.sg/nprivault/indext.html)
