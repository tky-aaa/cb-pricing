# 1 Model Setup

**Assumption 1.1 (Model Variables and Parameters)**

- $\tau$: Default time of the convertible bond issuer
- $S_t$: Stock price process of the convertible bond issuer ($S_t > 0$ for $0 \leq t < \tau$)
- $V(S_t,t)$: Convertible bond value at $t<\tau$ ($V(S_t,t)\in C^{1,2}$)
- $N_t=\mathbf{1}_{\{\tau\leq t\}}$: Default counting process
- $\mathbb Q$ : Risk-neutral measure
- $\lambda_t^{\mathbb Q}$: Default intensity process under the risk-neutral measure $\mathbb Q$
- $r_t$: Risk-free interest rate process
- $q_t$: Equity dividend yield process
- $\sigma$: Stock price volatility (constant)
- $\eta$: Stock price decline rate upon default $(0\leq\eta\leq1)$
- $\kappa$: Number of shares received upon conversion


**Assumption 1.2 (Default Intensity Process)**


- The default intensity process under the risk-neutral measure $\mathbb Q$ is defined as follows.

    $$
    p_t
    :=
    \theta+\frac{c}{S_{t-}^{b}},
    \qquad t\leq\tau
    $$

    $$
    \begin{aligned}
    \lambda_t^{\mathbb Q}
    &=
    \begin{cases}
    p_t, & t\leq\tau,\\
    0, & t>\tau
    \end{cases}\\
    &=
    p_t\mathbf{1}_{\{t\leq\tau\}}.
    \end{aligned}
    \tag{1.1}
    $$

    where,

    $$
    \theta,c\geq0,\qquad b>0
    \tag{1.2}
    $$

- The default intensity process is predictable, and when the compensator process of the default counting process $N_t$ is defined as
    $$
    A_t=\int_0^t\lambda_u^{\mathbb Q}\,du
    $$
    $N_t-A_t$ is a local martingale.

- For any finite constant $T>0$,
    $$
    \mathbb{E}^{\mathbb Q}
    \left[
    \int_0^T\lambda_u^{\mathbb Q}\,du
    \right]<\infty
    \tag{1.4}
    $$


**Assumption 1.3 (Convertible Bond)**

- While default has not occurred, the convertible bond (CB) has the following contractual features.

    1. **Conversion**

        - The investor may exercise the conversion right at any time up to maturity.
        - Upon exercising the conversion right, the investor surrenders the convertible bond and receives $\kappa$ shares in return.
        - Therefore, the value received through conversion is $\kappa S_t$.

    2. **Put**

        - The investor may exercise the put right at any time up to maturity.
        - Upon exercising the put right, the investor returns the convertible bond to the issuer and receives the contractually specified put price $B_P$ in cash.

    3. **Call**

        - The issuer may exercise the call right at any time up to maturity.
        - If the call right is exercised, the investor receives either the contractually specified call price $B_C$ or may convert the bond into shares under the contractually permitted conditions.
        - At the time of call exercise, the investor chooses whichever has the greater economic value: receiving cash or converting into shares.

- Define the lower obstacle function $L(S)$, which represents the value received when the investor exercises the put or conversion right, as
    $$
    L(S)=\max(B_P,\kappa S)
    $$
    and define the upper obstacle function $U(S)$, which represents the value received by the investor when the issuer exercises the call right, as
    $$
    U(S)=\max(B_C,\kappa S)
    $$

 - It is assumed that the investor makes the choice most advantageous to themselves, and the issuer also makes the choice most advantageous to itself. In particular, when the CB price reaches the lower or upper obstacle function, the corresponding exercise right is assumed to be enforced. That is,

    $$
    V(S_t,t)=L(S_t)
    $$

    means that the investor exercises the put or conversion right, while

    $$
    V(S_t,t)=U(S_t)
    $$

    means that the issuer exercises the call right.

    Therefore,
    $$
    \boxed{
    \max(B_P,\kappa S_t)
    \leq V(S_t,t)
    \leq \max(B_C,\kappa S_t)
    }
    \tag{1.5}
    $$
    holds. Note that when the lower and upper obstacle functions coincide, the investor's payoff is identical regardless of whether the investor or the issuer exercises the corresponding right. Therefore, in this case, the priority between the exercising parties does not result in any difference in price valuation.

- If default occurs, all three rights, Conversion, Put, and Call, become void, and the CB holder receives the contractually specified recovery amount.

**Assumption 1.4 (Default)**

- Upon default, the stock price experiences a discontinuous decline as follows.

    $$
    S_\tau=(1-\eta)S_{\tau-}
    \tag{1.6}
    $$
    Here, $S_{\tau-}$ is the stock price immediately before default, and $S_\tau$ is the stock price immediately after default. Therefore, the jump size of the stock price upon default is,

    $$
    \Delta S_\tau
    =
    S_\tau-S_{\tau-}
    =
    -\eta S_{\tau-}
        \tag{1.7}
    $$

- The recovery amount received by the convertible bond holder upon default is assumed to be as follows,

    $$
    H(S_{\tau-})
    =
    \max\left\{
    RX,\,
    \kappa(1-\eta)S_{\tau-}
    \right\}
    \tag{1.8}
    $$

    $$
    0\leq R\leq1
    \tag{1.9}
    $$

    Since multiple assumptions are possible for $X$, such as the face value or the value of the bond component of the CB immediately before default, no specific assumption is made at this stage. Note that the second term of $H(S_{\tau-})$ is the value obtained by multiplying the stock price immediately after default $(1-\eta)S_{\tau-}$ by $\kappa$. Since this model assumes that the conversion right becomes void upon default, this term is interpreted not as the payoff from exercising the conversion right, but as a contractually specified recovery amount linked to the stock price.

**Assumption 1.5 (Stock Price Process Including Default Jump)**

- The stock price process up to the default time and the default jump are assumed to be as follows.
    $$
    \begin{aligned}
    S_{t\wedge\tau}
    ={}&S_0
    +\int_0^{t\wedge\tau}\mu_u S_{u-}\,du\\
    &+\int_0^{t\wedge\tau}\sigma S_{u-}\,dW_u^{\mathbb Q}\\
    &-\eta\int_0^{t\wedge\tau}S_{u-}\,dN_u.
    \end{aligned}
    \tag{1.10}
    $$

    where,
    - $\mu_t$: Drift rate of the stock price process
    - $W_t^{\mathbb Q}$: Standard Brownian motion under the risk-neutral measure $\mathbb Q$

- Since $N_t$ jumps only at the default time $\tau$, the last integral in Equation (1.10) becomes
    $$
    \int_0^{t\wedge\tau}S_{u-}\,dN_u
    =
    \begin{cases}
    0, & t<\tau,\\
    S_{\tau-}, & t\geq\tau
    \end{cases}
    \tag{1.11}
    $$
    Therefore, the jump of the stock price at the default time, as defined by Equation (1.10), is
    $$
    \Delta S_\tau=-\eta S_{\tau-}
    $$
    which is consistent with Equation (1.7) in Assumption 1.4.


Under the above assumptions, we derive $V(S_t,t)$.

# 2 Stochastic Differential Equations of the Default Counting Process and Stock Price Process

## 2.1 Doob-Meyer Decomposition of the Default Counting Process

### 2.1.1 Doob-Meyer Decomposition Theorem

**Definition 2.1 (Class $D$)**

A stochastic process $X=(X_t)_{t\geq0}$ is said to belong to class $D$ if it satisfies the following condition.

For any $\varepsilon>0$, there exists a constant $K_0>0$ such that, for any $K\geq K_0$ and any finite stopping time $T$,

$$
E\left[
|X_T|\mathbf{1}_{\{|X_T|>K\}}
\right]<\varepsilon
$$

holds. Here, $K_0$ does not depend on the choice of stopping time $T$.

**Definition 2.2 (Class $DL$)**

A stochastic process $X=(X_t)_{t\geq0}$ is said to belong to class $DL$ if it satisfies the following condition for any finite constant $a>0$.

For any $\varepsilon>0$, there exists a constant $K_0>0$ such that, for any $K\geq K_0$ and any stopping time $T$ ($T\leq a$ a.s.),

$$
E\left[
|X_T|\mathbf{1}_{\{|X_T|>K\}}
\right]<\varepsilon
$$

holds. Here, $K_0$ does not depend on the choice of stopping time $T$. However, $K_0$ may depend on the fixed value of $a$.

**Definition 2.3 (Natural Increasing Process)**

An increasing process $A=(A_t)_{t\geq0}$ is said to be natural if, for any bounded right-continuous martingale $Z=(Z_t)_{t\geq0}$ and any $t>0$,

$$
E\left[\int_{(0,t]}Z_s\,dA_s\right]
=
E\left[\int_{(0,t]}Z_{s-}\,dA_s\right]
$$

holds. Here, the integrals are Lebesgue-Stieltjes integrals along each sample path, and $Z_{s-}$ denotes the left limit of $Z$.

**Definition 2.4 (Uniformly Integrable Martingale)**

A martingale $M=(M_t)_{t\geq0}$ is said to be uniformly integrable if the family of random variables $\{M_t:t\geq0\}$ is uniformly integrable. That is,

$$
\lim_{K\to\infty}
\sup_{t\geq0}
E\left[
|M_t|\mathbf{1}_{\{|M_t|>K\}}
\right]=0
$$

holds.

**Definition 2.5 (Integrable)**

A random variable $Y$ is said to be integrable if

$$
E[|Y|]<\infty
$$

holds. In particular, an increasing process $A=(A_t)_{t\geq0}$ is said to be integrable if

$$
E[A_\infty]<\infty,
\qquad
A_\infty:=\lim_{t\to\infty}A_t
$$

holds.

**Theorem 2.1 (Doob-Meyer Decomposition Theorem)**

Under a filtration satisfying the usual conditions, a right-continuous submartingale $X=(X_t)_{t\geq0}$ of class $DL$ can be decomposed as

$$
X_t=M_t+A_t
$$

where,

- $M=(M_t)_{t\geq0}$ is a right-continuous martingale.
- $A=(A_t)_{t\geq0}$ is a predictable, monotonically non-decreasing process satisfying $A_0=0$.

Furthermore, by choosing $A_t$ as a natural increasing process, this decomposition is unique in the sense of indistinguishability. Also, if $X$ belongs to class $D$, then $M$ is a uniformly integrable martingale, and $A$ is integrable.


### 2.1.2 Doob-Meyer Decomposition of the Default Counting Process $N_t$

**Proposition 2.1**

The default counting process $N_t$ can be decomposed as

$$
N_t=M_t^{N,\mathbb Q}+A_t
\tag{2.1}
$$

where $M_t^{N,\mathbb Q}$ is a right-continuous $\mathbb Q$-martingale, and $A_t$ is a predictable, monotonically non-decreasing process, with initial values satisfying

$$
M_0^{N,\mathbb Q}=A_0=0
\tag{2.2}
$$

**Proof:**

First, we verify that $N_t$ is a submartingale. For any $0\leq s\leq t$,

$$
N_s\leq N_t
$$

holds pathwise. Therefore,

$$
\mathbb E^{\mathbb Q}
\left[
N_t\mid\mathcal F_s
\right]
\geq N_s
\tag{2.3}
$$

follows. Hence, $N_t$ is a submartingale.

Next, we verify that $N_t$ belongs to class $D$. For any finite stopping time $T$,

$$
N_T\in\{0,1\}
$$

holds. Therefore, for any $\varepsilon>0$, by choosing $K_0=1$, for any $K\geq K_0$ and any finite stopping time $T$,

$$
\mathbb E^{\mathbb Q}\left[
|N_T|\mathbf{1}_{\{|N_T|>K\}}
\right]
=0<\varepsilon
\tag{2.4}
$$

holds. Here, $K_0=1$ does not depend on the choice of stopping time $T$. Hence, $N_t$ belongs to class $D$.

Similarly, we verify that $N_t$ belongs to class $DL$. For any finite constant $a>0$ and any $\varepsilon>0$, choose $K_0=1$. For any $K\geq K_0$ and any stopping time $T$ ($T\leq a$ a.s.), since $N_T\in\{0,1\}$,

$$
\mathbb E^{\mathbb Q}\left[
|N_T|\mathbf{1}_{\{|N_T|>K\}}
\right]
=0<\varepsilon
\tag{2.5}
$$

holds. Here, $K_0=1$ does not depend on the choice of stopping time $T$. Therefore, $N_t$ also belongs to class $DL$.

From the above arguments and the fact that $N_t$ is a right-continuous adapted process, Theorem 2.1 can be applied.

$$
\tag*{$\square$}
$$


**Proposition 2.2**

For the default intensity process $\lambda_t^{\mathbb Q}$ in Assumption 1.2,

$$
\boxed{
N_t
=
M_t^{N,\mathbb Q}
+
\int_0^t
p_u\mathbf{1}_{\{u\leq\tau\}}\,du
}
\tag{2.6}
$$

can be obtained as a decomposition. Here, $M_t^{N,\mathbb Q}$ is a right-continuous $\mathbb Q$-martingale.

**Proof:**

1. Construction of the Compensator Process

    In Equation (2.1), let the candidate compensator process be

    $$
    A_t=\int_0^t\lambda_u^{\mathbb Q}\,du
    \tag{2.7}
    $$

    that is,

    $$
    A_t
    =
    \int_0^t
    p_u\mathbf{1}_{\{u\leq\tau\}}\,du
    \tag{2.8}
    $$

    Since $A_t$ is constructed by time integration, it is a continuous adapted process. Also, since $\lambda_t^{\mathbb Q}\geq0$, it is monotonically non-decreasing and satisfies $A_0=0$. Since a continuous adapted process is predictable, $A_t$ is a predictable increasing process.

2. Verification of the True Martingale Property

    By Assumption 1.2, with respect to the compensator process $A_t$,

    $$
    M_t^{N,\mathbb Q}:=N_t-A_t
    $$

    is a local martingale. We now verify that it is a true martingale.

    For any finite constant $T>0$, by the integrability condition in Assumption 1.2,

    $$
    \mathbb E^{\mathbb Q}[A_T]<\infty
    \tag{2.9}
    $$

    holds.

    Also, since $N_t\in\{0,1\}$ and $A_t$ is monotonically non-decreasing, for any $t\in[0,T]$,

    $$
    \begin{aligned}
    |M_t^{N,\mathbb Q}|
    &=|N_t-A_t|\\
    &\leq N_t+A_t\\
    &\leq1+A_T
    \end{aligned}
    \tag{2.10}
    $$

    holds. Therefore,

    $$
    \mathbb E^{\mathbb Q}
    \left[
    \sup_{0\leq t\leq T}|M_t^{N,\mathbb Q}|
    \right]
    \leq
    1+\mathbb E^{\mathbb Q}[A_T]
    <\infty
    \tag{2.11}
    $$

    holds.

    Hence, on any finite time interval $[0,T]$, the family of $M_t^{N,\mathbb Q}$ evaluated at stopping times is uniformly integrable. Therefore, the local martingale $M_t^{N,\mathbb Q}$ is a true martingale, and

    $$
    \mathbb E^{\mathbb Q}
    \left[
    M_t^{N,\mathbb Q}\mid\mathcal F_s
    \right]
    =
    M_s^{N,\mathbb Q},
    \qquad
    0\leq s\leq t<\infty
    \tag{2.12}
    $$

    holds.

From the above, the decomposition in Equation (2.6) is obtained.

$$
\tag*{$\square$}
$$


### 2.1.3 Differential Form

Using differential notation to represent increments,

$$
dN_t=dM_t^{N,\mathbb Q}+\lambda_t^{\mathbb Q}\,dt
\tag{2.13}
$$

that is,

$$
\boxed{
dN_t
=
dM_t^{N,\mathbb Q}
+
p_t\mathbf{1}_{\{t\leq\tau\}}\,dt
}
\tag{2.14}
$$

can be written.


## 2.2 SDE of the Stock Price Process

### 2.2.1 Important Definitions and Lemmas

**Definition 2.6 (Finite Variation)**

A sample path $X_t(\omega)$ of a stochastic process $X_t$ is said to have finite variation on any finite time interval $[0,T]$ if

$$
\operatorname{Var}_{[0,T]}(X)(\omega)
=
\sup_{\Pi}
\sum_{i=1}^{n}
\left|
X_{t_i}(\omega)-X_{t_{i-1}}(\omega)
\right|
<\infty
$$

holds almost surely. Here, $\Pi=\{0=t_0<t_1<\cdots<t_n=T\}$ is a partition of $[0,T]$, and $\sup_{\Pi}$ denotes the supremum over all finite partitions.

**Example (Absolutely Continuous Process)**

For

$$
X_t=X_0+\int_0^t f_u\,du
$$

if $\int_0^T|f_u|\,du<\infty$, then

$$
\operatorname{Var}_{[0,T]}(X)
=
\int_0^T|f_u|\,du
<\infty
$$

holds, and such a process is a finite variation process.


**Definition 2.7 (Quadratic Variation)**

The quadratic variation $[X]_t$ of a continuous process $X_t$ is defined as the limit of the sum of squared increments as the partition width approaches zero. That is,

$$
[X]_t
=
\lim_{|\Pi|\to0}
\sum_{i=1}^{n}
\left(
X_{t_i}-X_{t_{i-1}}
\right)^2
$$

Here, $|\Pi|=\max_i(t_i-t_{i-1})$ represents the partition width, and for stochastic processes, this limit is usually considered in the sense of convergence in probability.

The covariation $[X,Z]_t$ of two continuous processes $X_t,Z_t$ is defined by

$$
[X,Z]_t
=
\lim_{|\Pi|\to0}
\sum_{i=1}^{n}
\left(X_{t_i}-X_{t_{i-1}}\right)
\left(Z_{t_i}-Z_{t_{i-1}}\right)
$$


**Lemma 2.1**

The quadratic variation of a continuous finite variation process $X_t$ is zero.

**Proof:**

By the definition of finite variation,

$$
\sum_{i=1}^{n}
\left|
X_{t_i}-X_{t_{i-1}}
\right|
\leq
\operatorname{Var}_{[0,T]}(X)
$$

holds. Therefore,

$$
\begin{aligned}
\sum_{i=1}^{n}
\left(
X_{t_i}-X_{t_{i-1}}
\right)^2
&\leq
\max_i
\left|
X_{t_i}-X_{t_{i-1}}
\right|
\sum_{i=1}^{n}
\left|
X_{t_i}-X_{t_{i-1}}
\right|\\
&\leq
\max_i
\left|
X_{t_i}-X_{t_{i-1}}
\right|
\operatorname{Var}_{[0,T]}(X).
\end{aligned}
$$

Since $X_t$ is continuous, as the partition width approaches zero,

$$
\max_i
\left|
X_{t_i}-X_{t_{i-1}}
\right|
\longrightarrow 0
$$

holds. On the other hand, $\operatorname{Var}_{[0,T]}(X)$ is finite. Therefore,

$$
\boxed{[X]_t=0}
$$

holds.

Furthermore, regarding the covariation of a continuous finite variation process $X_t$ and a continuous process $Z_t$,

$$
\begin{aligned}
\left|
\sum_{i=1}^{n}
\left(X_{t_i}-X_{t_{i-1}}\right)
\left(Z_{t_i}-Z_{t_{i-1}}\right)
\right|
&\leq
\max_i
\left|Z_{t_i}-Z_{t_{i-1}}\right|
\sum_{i=1}^{n}
\left|X_{t_i}-X_{t_{i-1}}\right|\\
&\leq
\max_i
\left|Z_{t_i}-Z_{t_{i-1}}\right|
\operatorname{Var}_{[0,T]}(X).
\end{aligned}
$$

By the continuity of $Z_t$, the right-hand side converges to zero as the partition width approaches zero. Therefore,

$$
\boxed{[X,Z]_t=0}
$$

holds.

From the above, a continuous finite variation process has zero quadratic variation with itself and zero covariation with any other continuous process.

$$
\tag*{$\square$}
$$


**Lemma 2.2 (Product Formula)**

For two semimartingales $X_t,Z_t$,

$$
X_tZ_t
=
X_0Z_0
+
\int_0^t X_{u-}\,dZ_u
+
\int_0^t Z_{u-}\,dX_u
+
[X,Z]_t
$$

holds.

**Proof:**

For two processes $X_t,Z_t$, the following identity holds for any time points $t_{i-1}<t_i$.

$$
\begin{aligned}
X_{t_i}Z_{t_i}-X_{t_{i-1}}Z_{t_{i-1}}
={}&
X_{t_{i-1}}
\left(Z_{t_i}-Z_{t_{i-1}}\right)\\
&+
Z_{t_{i-1}}
\left(X_{t_i}-X_{t_{i-1}}\right)\\
&+
\left(X_{t_i}-X_{t_{i-1}}\right)
\left(Z_{t_i}-Z_{t_{i-1}}\right)
\end{aligned}
$$

Summing this along a partition gives

$$
\begin{aligned}
X_tZ_t-X_0Z_0
={}&
\sum_{i=1}^{n}
X_{t_{i-1}}\Delta Z_i\\
&+
\sum_{i=1}^{n}
Z_{t_{i-1}}\Delta X_i\\
&+
\sum_{i=1}^{n}
\Delta X_i\Delta Z_i
\end{aligned}
$$

where,

$$
\Delta X_i=X_{t_i}-X_{t_{i-1}},
\qquad
\Delta Z_i=Z_{t_i}-Z_{t_{i-1}}
$$

As the partition width approaches zero, the first and second terms converge to the respective stochastic integrals, and the third term converges to the covariation $[X,Z]_t$. Therefore, for the product of stochastic processes,

$$
X_tZ_t
=
X_0Z_0
+
\int_0^t X_{u-}\,dZ_u
+
\int_0^t Z_{u-}\,dX_u
+
[X,Z]_t
$$

holds. Here, $X_{u-}$ represents the value immediately before time $u$. For processes with jumps, using the left limit in the integrand correctly incorporates the jump at time $u$ into the integral.

$$
\tag*{$\square$}
$$


### 2.2.2 Risk-Neutral Condition

Substituting Equation (2.14) into the SDE of the stock price process in Assumption 1.5 gives

$$
\begin{aligned}
S_{t\wedge\tau}
={}&S_0
+\int_0^{t\wedge\tau}\mu_u S_{u-}\,du\\
&+\int_0^{t\wedge\tau}\sigma S_{u-}\,dW_u^{\mathbb Q}\\
&-\eta\int_0^{t\wedge\tau}S_{u-}\,dM_u^{N,\mathbb Q}\\
&-\eta\int_0^{t\wedge\tau}
S_{u-}\lambda_u^{\mathbb Q}\,du.
\end{aligned}
$$

Combining the finite variation terms gives

$$
\begin{aligned}
S_{t\wedge\tau}
={}&S_0
+\int_0^{t\wedge\tau}
S_{u-}
\left(
\mu_u-\eta\lambda_u^{\mathbb Q}
\right)du\\
&+\int_0^{t\wedge\tau}
\sigma S_{u-}\,dW_u^{\mathbb Q}\\
&-\eta\int_0^{t\wedge\tau}
S_{u-}\,dM_u^{N,\mathbb Q}.
\end{aligned}
\tag{2.15}
$$

Here, since the discounted value process of the stock including dividends is a local martingale under the risk-neutral measure $\mathbb Q$, Lemma 2.3 holds.

**Lemma 2.3**

Define the discount process as

$$
D_{t\wedge\tau}
=
\exp\left(
-\int_0^{t\wedge\tau}(r_u-q_u)\,du
\right)
\tag{2.16}
$$

and let

$$
Y_t
=
D_{t\wedge\tau}S_{t\wedge\tau}
\tag{2.17}
$$

Then, under the risk-neutral measure $\mathbb Q$, $Y_t$ is a local martingale.


### 2.2.3 Derivation of the Drift

The discount process $D_{t\wedge\tau}$ is a process obtained by substituting a time integral into an exponential function. Therefore, it is continuous and, before default, satisfies

$$
dD_t
=
-(r_t-q_t)D_t\,dt
\tag{2.18}
$$

Also, if $r_t-q_t$ is integrable with respect to time over any finite time interval, then $D_{t\wedge\tau}$ is a finite variation process.

On the other hand, $S_{t\wedge\tau}$ is a semimartingale, having a jump at the time of default in addition to its continuous component. Since the covariation of a finite variation process and a semimartingale is zero,

$$
[D_{\cdot\wedge\tau},S_{\cdot\wedge\tau}]_t=0
\tag{2.19}
$$

holds.

Therefore, applying Lemma 2.2 gives

$$
\begin{aligned}
Y_t
={}&Y_0
+\int_0^{t\wedge\tau}D_u\,dS_u
+\int_0^{t\wedge\tau}S_{u-}\,dD_u\\
={}&Y_0
+\int_0^{t\wedge\tau}D_u\,dS_u
-\int_0^{t\wedge\tau}
S_{u-}D_u(r_u-q_u)\,du.
\end{aligned}
\tag{2.20}
$$

Here, since $Y_{u-}=D_uS_{u-}$,

$$
Y_t
=
Y_0
+
\int_0^{t\wedge\tau}D_u\,dS_u
-
\int_0^{t\wedge\tau}
Y_{u-}(r_u-q_u)\,du
\tag{2.21}
$$

holds.

Multiplying $S_{u-}$ by $D_u$ in Equation (2.15) gives

$$
\begin{aligned}
Y_t
={}&Y_0
+\int_0^{t\wedge\tau}
Y_{u-}
\left(
\mu_u-\eta\lambda_u^{\mathbb Q}
-r_u+q_u
\right)du\\
&+\int_0^{t\wedge\tau}
\sigma Y_{u-}\,dW_u^{\mathbb Q}\\
&-\eta\int_0^{t\wedge\tau}
Y_{u-}\,dM_u^{N,\mathbb Q}.
\end{aligned}
\tag{2.22}
$$

Here, define the stochastic integral part as

$$
\begin{aligned}
L_t
={}&
\int_0^{t\wedge\tau}
\sigma Y_{u-}\,dW_u^{\mathbb Q}\\
&-\eta\int_0^{t\wedge\tau}
Y_{u-}\,dM_u^{N,\mathbb Q}
\end{aligned}
\tag{2.23}
$$

Since the integrands of the stochastic integrals satisfy the conditions for local integrability, $L_t$ is a local martingale.

Also, define the finite variation part as

$$
B_t
=
\int_0^{t\wedge\tau}
Y_{u-}
\left(
\mu_u-\eta\lambda_u^{\mathbb Q}
-r_u+q_u
\right)du
\tag{2.24}
$$

Under the condition that the integrand is integrable with respect to time, $B_t$ is a continuous finite variation process.

Then, Equation (2.22) can be expressed as

$$
Y_t=Y_0+L_t+B_t
\tag{2.25}
$$

Here, Proposition 2.2 holds.

**Proposition 2.2**

$$
\boxed{
B_t=0\qquad\text{a.s.}
}
\tag{2.26}
$$

**Proof:**

By Lemma 2.3, $Y_t$ is a local martingale, and $L_t$ is also a local martingale. Therefore, the difference of local martingales

$$
B_t=Y_t-Y_0-L_t
$$

is also a local martingale.

On the other hand, $B_t$ is a continuous finite variation process. By Lemma 2.1, the quadratic variation of a continuous finite variation process is zero. Therefore,

$$
[B]_t=0
\tag{2.27}
$$

holds.

Here, for a continuous local martingale $B_t$,

$$
B_t^2-[B]_t
$$

is also a local martingale. Therefore, substituting Equation (2.27), $B_t^2$ is also a local martingale.

Furthermore, consider stopping the process at bounded local martingales through localization. For the local martingale $B_t$, appropriately choose a sequence of stopping times $(\rho_n)$ such that $B_{t\wedge\rho_n}$ becomes a bounded martingale. Then,

$$
\mathbb E^{\mathbb Q}
\left[
B_{t\wedge\rho_n}^2
\right]
=
\mathbb E^{\mathbb Q}
\left[
[B]_{t\wedge\rho_n}
\right]
=0
\tag{2.28}
$$

holds. Here, $B_0=0$ has been used.

Therefore,

$$
B_{t\wedge\rho_n}=0
\qquad\text{a.s.}
$$

holds. Taking the sequence of stopping times toward the localization limit gives

$$
\boxed{B_t=0\qquad\text{a.s.}}
$$

That is, a continuous finite variation local martingale is a constant process.

$$
\tag*{$\square$}
$$

By Proposition 2.2,

$$
\int_0^{t\wedge\tau}
Y_{u-}
\left(
\mu_u-\eta\lambda_u^{\mathbb Q}
-r_u+q_u
\right)du
=0
\tag{2.29}
$$

holds almost surely for all $t$.

This integral is an absolutely continuous function with respect to time. If an absolutely continuous function is zero at all times, its derivative is zero almost everywhere with respect to Lebesgue measure. Therefore,

$$
Y_{t-}
\left(
\mu_t-\eta\lambda_t^{\mathbb Q}
-r_t+q_t
\right)
=0
\tag{2.30}
$$

holds $dt\otimes d\mathbb Q$-a.e. before default.

Before default, $S_{t-}>0$, and the discount process also satisfies $D_t>0$. Therefore,

$$
Y_{t-}=D_tS_{t-}>0
$$

holds. Hence,

$$
\mu_t-\eta\lambda_t^{\mathbb Q}-r_t+q_t=0
$$

holds $dt\otimes d\mathbb Q$-a.e. before default.

Therefore,

$$
\mu_t=r_t-q_t+\eta\lambda_t^{\mathbb Q}
\qquad (t<\tau)
$$

that is,

$$
\boxed{
\mu_t
=
r_t-q_t+\eta p_t
\qquad (t<\tau)
}
\tag{2.31}
$$

holds.


### 2.2.4 Stock Price Process under the Risk-Neutral Measure

From the above, substituting Equation (2.31) into the SDE of the stock price process in Assumption 1.5 gives

$$
\begin{aligned}
S_{t\wedge\tau}
={}&S_0\\
&+\int_0^{t\wedge\tau}
S_{u-}
\left[
r_u-q_u+\eta p_u
\right]du\\
&+\int_0^{t\wedge\tau}
\sigma S_{u-}\,dW_u^{\mathbb Q}\\
&-\eta\int_0^{t\wedge\tau}
S_{u-}\,dN_u.
\end{aligned}
\tag{2.32}
$$

In differential form,

$$
\boxed{
\frac{dS_t}{S_{t-}}
=
\left[
r_t-q_t+\eta p_t
\right]dt
+
\sigma\,dW_t^{\mathbb Q}
-
\eta\,dN_t
\qquad (t<\tau)
}
\tag{2.33}
$$

can be expressed.

Also, substituting Equation (2.14) into Equation (2.33), for the finite variation terms before default,

$$
\eta p_t\,dt-\eta p_t\,dt=0
$$

holds. Therefore,

$$
\boxed{
\frac{dS_t}{S_{t-}}
=
(r_t-q_t)\,dt
+
\sigma\,dW_t^{\mathbb Q}
-
\eta\,dM_t^{N,\mathbb Q}
\qquad (t<\tau)
}
\tag{2.34}
$$

is obtained.

# 3 Derivation of the Pricing Conditions for Convertible Bonds

In this section, we derive the pricing conditions satisfied by the convertible bond price $V$, using the assumptions and price bounds established in Section 1. First, we derive the pricing operator from the differential form of the discounted cumulative gain process and obtain an expectation identity involving stopping times. Next, we derive pricing inequalities using the optimal exercise conditions in each exercise region, and present the final pricing conditions together with the pricing PDE in the continuation region.

## 3.1 Discounted Cumulative Gain Process and Pricing Operator

Let the price process of the risk-free asset be

$$
B_t=\exp\left(\int_0^t r_u\,du\right)
$$

Also, define the discounted cumulative gain process, taking into account the convertible bond value before default and the recovery payment at default, by

$$
\overline G_t
=
\frac{\mathbf 1_{\{t<\tau\}}V(S_t,t)}{B_t}
+
\int_0^t\frac{H(S_{u-})}{B_u}\,dN_u
$$

The first term represents the convertible bond value before default discounted to the present, while the second term represents the recovery payment at default discounted to the time of payment.

First, the stock price process before default is given by

$$
dS_t
=
S_{t-}(r_t-q_t+\eta p_t)\,dt
+\sigma S_{t-}\,dW_t^{\mathbb Q}
$$

Therefore, by Assumption 1.1, $V(S_t,t)\in C^{1,2}$. Applying Itô's formula to $V(S_t,t)$, we obtain

$$
\begin{aligned}
dV(S_t,t)
={}&
\left[
\frac{\partial V}{\partial t}(S_{t-},t)
+\frac12\sigma^2S_{t-}^2
\frac{\partial^2V}{\partial S^2}(S_{t-},t)
\right.\\
&\left.\quad
+(r_t-q_t+\eta p_t)S_{t-}
\frac{\partial V}{\partial S}(S_{t-},t)
\right]dt\\
&+\sigma S_{t-}
\frac{\partial V}{\partial S}(S_{t-},t)
\,dW_t^{\mathbb Q}
\end{aligned}
\tag{3.1}
$$

Next, we apply the product rule to the discounted price.

$$
d(B_t^{-1})=-r_tB_t^{-1}\,dt
$$

Since $B_t^{-1}$ is a finite-variation process, its quadratic covariation with $dV(S_t,t)$ is zero.
(Lemma 2.1)

Therefore,

$$
\begin{aligned}
d\left(\frac{V(S_t,t)}{B_t}\right)
={}&
\frac{1}{B_t}
\left[
\frac{\partial V}{\partial t}
+\frac12\sigma^2S_{t-}^2
\frac{\partial^2V}{\partial S^2}\right.\\
&\left.\quad
+(r_t-q_t+\eta p_t)S_{t-}
\frac{\partial V}{\partial S}
-r_tV
\right](S_{t-},t)\,dt\\
&+\frac{\sigma S_{t-}}{B_t}
\frac{\partial V}{\partial S}(S_{t-},t)
\,dW_t^{\mathbb Q}
\end{aligned}
\tag{3.2}
$$

On the other hand, at the default time $\tau$, the first term decreases by $V(S_{\tau-},\tau)/B_\tau$, while the second term increases by $H(S_{\tau-})/B_\tau$. Therefore, the jump in the discounted cumulative gain process at default is

$$
\Delta\overline G_\tau
=
\frac{H(S_{\tau-})-V(S_{\tau-},\tau)}{B_\tau}
$$

Consequently, the differential form of the discounted cumulative gain process is

$$
\begin{aligned}
d\overline G_t
={}&
\frac{\mathbf 1_{\{t\le\tau\}}}{B_t}
\left[
\frac{\partial V}{\partial t}
+\frac12\sigma^2S_{t-}^2
\frac{\partial^2V}{\partial S^2}\right.\\
&\left.\quad
+(r_t-q_t+\eta p_t)S_{t-}
\frac{\partial V}{\partial S}
-r_tV
\right](S_{t-},t)\,dt\\
&+\frac{\mathbf 1_{\{t\le\tau\}}}{B_t}
\sigma S_{t-}
\frac{\partial V}{\partial S}(S_{t-},t)
\,dW_t^{\mathbb Q}\\
&+\frac{H(S_{t-})-V(S_{t-},t)}{B_t}\,dN_t
\end{aligned}
\tag{3.3}
$$

Now, substitute the Doob–Meyer decomposition in equation (2.14),

$$
dN_t=dM_t^{N,\mathbb Q}
+p_t\mathbf 1_{\{t\le\tau\}}\,dt
$$

into equation (3.3). The drift term arising from the compensator of the default counting process is

$$
\frac{\mathbf 1_{\{t\le\tau\}}}{B_t}
p_t\bigl[H(S_{t-})-V(S_{t-},t)\bigr]\,dt
$$

Adding this to the drift term in equation (3.3), the discounted cumulative gain process can be expressed as

$$
\begin{aligned}
d\overline G_t
={}&
\frac{\mathbf 1_{\{t\le\tau\}}}{B_t}
\mathcal F_t[V](S_{t-},t)\,dt\\
&+\frac{\mathbf 1_{\{t\le\tau\}}}{B_t}
\sigma S_{t-}
\frac{\partial V}{\partial S}(S_{t-},t)
\,dW_t^{\mathbb Q}\\
&+\frac{\mathbf 1_{\{t\le\tau\}}}{B_t}
\bigl[H(S_{t-})-V(S_{t-},t)\bigr]
\,dM_t^{N,\mathbb Q}
\end{aligned}
\tag{3.4}
$$

Here, the pricing operator is defined as

$$
\begin{aligned}
\mathcal F_t[V](S_{t-},t)
:={}&
\frac{\partial V}{\partial t}(S_{t-},t)
+\frac12\sigma^2S_{t-}^2
\frac{\partial^2V}{\partial S^2}(S_{t-},t)\\
&+(r_t-q_t+\eta p_t)S_{t-}
\frac{\partial V}{\partial S}(S_{t-},t)\\
&-(r_t+p_t)V(S_{t-},t)
+p_tH(S_{t-})
\end{aligned}
\tag{3.5}
$$

Here, $p_t$ is the default intensity process defined in Assumption 1.2.

## 3.2 Expectation Identity Involving Stopping Times

For a time $t<\tau$, consider a bounded stopping time $\rho\ge t$. Integrating equation (3.4) from time $t$ to $\rho$, we obtain

$$
\begin{aligned}
\overline G_\rho-\overline G_t
={}&
\int_t^\rho
\frac{\mathbf 1_{\{u\le\tau\}}}{B_u}
\mathcal F_u[V](S_{u-},u)\,du\\
&+
\int_t^\rho
\frac{\mathbf 1_{\{u\le\tau\}}}{B_u}
\sigma S_{u-}
\frac{\partial V}{\partial S}(S_{u-},u)
\,dW_u^{\mathbb Q}\\
&+
\int_t^\rho
\frac{\mathbf 1_{\{u\le\tau\}}}{B_u}
\bigl[H(S_{u-})-V(S_{u-},u)\bigr]
\,dM_u^{N,\mathbb Q}
\end{aligned}
\tag{3.6}
$$

Assume the integrability conditions required for the two stochastic integrals in equation (3.6) to be true martingales. Then, the conditional expectations of both stochastic integrals given the information at time $t$ are zero. Therefore,

$$
\begin{aligned}
\mathbb E_t^{\mathbb Q}
[\overline G_\rho-\overline G_t]
=
\mathbb E_t^{\mathbb Q}
\left[
\int_t^\rho
\frac{\mathbf 1_{\{u\le\tau\}}}{B_u}
\mathcal F_u[V](S_{u-},u)\,du
\right]
\end{aligned}
\tag{3.7}
$$

Since default has not occurred at time $t$,

$$
\overline G_t=\frac{V(S_t,t)}{B_t}
$$

Furthermore, since default can occur only once, the discounted cumulative gain process at the stopping time $\rho$ can be expressed as

$$
\begin{aligned}
\overline G_\rho
={}&
\frac{\mathbf 1_{\{\rho<\tau\}}V(S_\rho,\rho)}{B_\rho}\\
&+
\frac{\mathbf 1_{\{\tau\le\rho\}}H(S_{\tau-})}{B_\tau}
\end{aligned}
\tag{3.8}
$$

Here, define the discount factor by

$$
D(t,u):=\frac{B_t}{B_u}
=\exp\left(-\int_t^u r_v\,dv\right)
$$

Substituting equation (3.8) into equation (3.7) and multiplying both sides by $B_t$, we obtain

$$
\begin{aligned}
&\mathbb E_t^{\mathbb Q}\left[
D(t,\rho)V(S_\rho,\rho)\mathbf 1_{\{\rho<\tau\}}
+D(t,\tau)H(S_{\tau-})\mathbf 1_{\{\tau\le\rho\}}
\right]\\
&\qquad -V(S_t,t)\\
&=
\mathbb E_t^{\mathbb Q}\left[
\int_t^\rho
D(t,u)\mathbf 1_{\{u\le\tau\}}
\mathcal F_u[V](S_{u-},u)\,du
\right].
\end{aligned}
$$

In the integral on the right-hand side, the integrand becomes zero after default. Therefore, the integration interval can be rewritten as $[t,\rho\wedge\tau]$, giving

$$
\begin{aligned}
&\mathbb E_t^{\mathbb Q}\left[
D(t,\rho)V(S_\rho,\rho)\mathbf 1_{\{\rho<\tau\}}
+D(t,\tau)H(S_{\tau-})\mathbf 1_{\{\tau\le\rho\}}
\right]\\
&\qquad -V(S_t,t)\\
&=
\mathbb E_t^{\mathbb Q}\left[
\int_t^{\rho\wedge\tau}
D(t,u)\mathcal F_u[V](S_{u-},u)\,du
\right]
\end{aligned}
\tag{3.9}
$$

Equation (3.9) expresses the difference between the future value obtained by holding the CB from time $t$ until the stopping time $\rho$ and its current value as the discounted cumulative expectation of the pricing operator. In what follows, we use this expectation identity together with the price bounds established in Section 1,

$$
L(S_t)\le V(S_t,t)\le U(S_t),
\tag{3.10}
$$

where

$$
L(S)=\max(B_P,\kappa S),
\qquad
U(S)=\max(B_C,\kappa S)
$$

to derive the pricing conditions.

## 3.3 Continuation Region

The region in which

$$
L(S_t)<V(S_t,t)<U(S_t)
$$

holds is defined as the continuation region. In this region, neither the investor's put or conversion right nor the issuer's call right is exercised. Therefore, as in the pricing of general derivatives, under risk-neutral valuation, the discounted cumulative gain process is a local martingale until it exits the continuation region.

In equation (3.4), the stochastic integral terms are local martingales. Therefore, the finite-variation part

$$
A_t:=
\int_0^t
\frac{\mathbf 1_{\{u\le\tau\}}}{B_u}
\mathcal F_u[V](S_{u-},u)\,du
$$

must also be a local martingale. Since a continuous finite-variation local martingale is a constant process,

$$
dA_t=0
$$

must hold. Hence, in the continuation region before default,

$$
\boxed{
\mathcal F_t[V](S_t,t)=0
}
\tag{3.11}
$$

holds.

## 3.4 Lower Obstacle Contact Region

Consider the region in which

$$
V(S_t,t)=L(S_t)<U(S_t)
$$

holds. In this region, it is optimal for the investor to exercise the put or conversion right immediately. Therefore, for any bounded stopping time $\rho\ge t$,

$$
\begin{aligned}
L(S_t)\ge
\mathbb E_t^{\mathbb Q}\left[
D(t,\rho)V(S_\rho,\rho)\mathbf 1_{\{\rho<\tau\}}
+D(t,\tau)H(S_{\tau-})\mathbf 1_{\{\tau\le\rho\}}
\right]
\end{aligned}
$$

Since $V(S_t,t)=L(S_t)$, equation (3.9) gives

$$
\mathbb E_t^{\mathbb Q}\left[
\int_t^{\rho\wedge\tau}
D(t,u)\mathcal F_u[V](S_{u-},u)\,du
\right]\le0
\tag{3.12}
$$

**Proposition 3.1**

In the interior of the lower obstacle contact region,

$$
\boxed{
\mathcal F_t[V](S_t,t)\le0
}
\tag{3.13}
$$

holds.

**Proof:**

Define the lower obstacle contact region by

$$
\mathcal C_L
:=
\left\{
(S,t)\in\mathcal D:
V(S,t)=L(S)
\right\}
$$

Here, $\mathcal D$ is the domain of the price function $V$.

By contradiction, suppose that, at an arbitrary point $(S_0,t_0)$ in the interior of $\mathcal C_L$,

$$
a
:=
\mathcal F_{t_0}[V](S_0,t_0)>0
$$

First, since $(S_0,t_0)$ lies in the interior of $\mathcal C_L$, there exists some $r_1>0$ such that, for every $(S,u)\in\mathcal D$ satisfying

$$
\sqrt{(S-S_0)^2+(u-t_0)^2}<r_1
$$

we have

$$
V(S,u)=L(S)
$$

That is, in a sufficiently small neighborhood of $(S_0,t_0)$, the CB price remains in contact with the lower obstacle.

On the other hand, let the pricing operator be

$$
f(S,u):=\mathcal F_u[V](S,u)
$$

By assumption,

$$
f(S_0,t_0)=a>0
$$

Now, use the continuity of $f$ at $(S_0,t_0)$. For any $\varepsilon>0$, there exists some $r_2>0$ such that, for every $(S,u)\in\mathcal D$ satisfying

$$
\sqrt{(S-S_0)^2+(u-t_0)^2}<r_2
$$

we have

$$
\left|
f(S,u)-f(S_0,t_0)
\right|<\varepsilon
$$

In particular, choosing $\varepsilon=a/2$, we obtain

$$
\left|
f(S,u)-a
\right|<\frac{a}{2}
$$

and hence

$$
f(S,u)>\frac{a}{2}>0
$$

Therefore, by the continuity of the pricing operator, it remains positive in a sufficiently small neighborhood of $(S_0,t_0)$.

Combining the two neighborhood conditions above, let

$$
r:=\min\{r_1,r_2\}
$$

and define the neighborhood $\mathcal N$ by

$$
\mathcal N
:=
\left\{
(S,u)\in\mathcal D:
\sqrt{(S-S_0)^2+(u-t_0)^2}<r
\right\}
$$

By this definition, for every $(S,u)\in\mathcal N$,

$$
\boxed{
\begin{aligned}
V(S,u)&=L(S),\\
\mathcal F_u[V](S,u)&>\frac{a}{2}>0
\end{aligned}
}
$$

both hold simultaneously. That is, $\mathcal N$ is an open neighborhood contained in the lower obstacle contact region, in whose interior the pricing operator is positive.

Next, define the exit time from this neighborhood by

$$
\tau_{\mathcal N}
:=
\inf\left\{
u\ge t_0:
(S_{u\wedge\tau},u)\notin\mathcal N
\right\}
$$

Furthermore, for a sufficiently small constant $\delta>0$, let

$$
\rho:=\tau_{\mathcal N}\wedge(t_0+\delta)
$$

This $\rho$ is a bounded stopping time. Also, $t_0<\tau$, and the stock price process before default is continuous. Therefore, since the initial state $(S_0,t_0)$ lies in the interior of $\mathcal N$,

$$
\rho\wedge\tau>t_0
$$

holds almost surely.

Throughout the interval up to $\rho\wedge\tau$, the pair consisting of the stock price and time, $(S_{u-},u)$, remains inside $\mathcal N$. Therefore, by the definition of $\mathcal N$,

$$
\mathcal F_u[V](S_{u-},u)>\frac{a}{2}>0
$$

holds. Moreover, the discount factor $D(t_0,u)$ is positive. Hence,

$$
\begin{aligned}
&\int_{t_0}^{\rho\wedge\tau}
D(t_0,u)\mathcal F_u[V](S_{u-},u)\,du\\
&\quad>
\frac{a}{2}
\int_{t_0}^{\rho\wedge\tau}
D(t_0,u)\,du\\
&\quad>0
\end{aligned}
$$

holds almost surely. The last inequality follows from $\rho\wedge\tau>t_0$ and the positivity of the discount factor.

Therefore, the conditional expectation of this integral is also positive. This contradicts equation (3.12).

Thus, the assumption made in the proof by contradiction is false, and in the interior of the lower obstacle contact region,

$$
\boxed{
\mathcal F_t[V](S_t,t)\le0
}
$$

holds.
$$
\tag*{$\square$}
$$


## 3.5 Upper Obstacle Contact Region

Consider the region in which

$$
L(S_t)<V(S_t,t)=U(S_t)
$$

holds. In this region, it is optimal for the issuer to exercise the call right immediately. Therefore, for any bounded stopping time $\rho\ge t$,

$$
\begin{aligned}
U(S_t)\le
\mathbb E_t^{\mathbb Q}\left[
D(t,\rho)V(S_\rho,\rho)\mathbf 1_{\{\rho<\tau\}}
+D(t,\tau)H(S_{\tau-})\mathbf 1_{\{\tau\le\rho\}}
\right]
\end{aligned}
$$

Since $V(S_t,t)=U(S_t)$, equation (3.9) gives

$$
\mathbb E_t^{\mathbb Q}\left[
\int_t^{\rho\wedge\tau}
D(t,u)\mathcal F_u[V](S_{u-},u)\,du
\right]\ge0
\tag{3.14}
$$

**Proposition 3.2**

In the interior of the upper obstacle contact region,

$$
\boxed{
\mathcal F_t[V](S_t,t)\ge0
}
\tag{3.15}
$$

holds.

**Proof**

By contradiction, suppose that, at an arbitrary point $(S_0,t_0)$ in the interior of the upper obstacle contact region,

$$
a
:=
\mathcal F_{t_0}[V](S_0,t_0)<0
$$

As in the proof of Proposition 3.1, from the fact that $(S_0,t_0)$ lies in the interior of the upper obstacle contact region and the continuity of the pricing operator, we can choose an open neighborhood $\mathcal N$. This neighborhood is contained in the upper obstacle contact region and can be chosen such that, for every $(S,u)\in\mathcal N$,

$$
V(S,u)=U(S),
\qquad
\mathcal F_u[V](S,u)<\frac{a}{2}<0
$$

hold simultaneously.

Define the exit time from this neighborhood by

$$
\tau_{\mathcal N}
:=
\inf\left\{
u\ge t_0:
(S_{u\wedge\tau},u)\notin\mathcal N
\right\}
$$

For a sufficiently small constant $\delta>0$, let

$$
\rho:=\tau_{\mathcal N}\wedge(t_0+\delta)
$$

As in the proof of Proposition 3.1, $\rho$ is a bounded stopping time, and

$$
\rho\wedge\tau>t_0
$$

holds almost surely. Therefore,

$$
\mathcal F_u[V](S_{u-},u)<\frac{a}{2}<0
$$

holds throughout the integration interval. Since the discount factor $D(t_0,u)$ is positive,

$$
\begin{aligned}
&\int_{t_0}^{\rho\wedge\tau}
D(t_0,u)\mathcal F_u[V](S_{u-},u)\,du\\
&<
\frac{a}{2}
\int_{t_0}^{\rho\wedge\tau}D(t_0,u)\,du\\
&<0
\end{aligned}
$$

Therefore, the conditional expectation of this integral is also negative, contradicting equation (3.14).

Hence,

$$
\mathcal F_t[V](S_t,t)\ge0
$$

holds.
$$
\tag*{$\square$}
$$


## 3.6 Region Where the Upper and Lower Price Bounds Coincide

Consider the region where the upper and lower price bounds coincide,

$$
L(S_t)=U(S_t)
$$

In this case, the price bounds in Assumption 1.3,

$$
L(S_t)\le V(S_t,t)\le U(S_t)
$$

directly imply that

$$
\boxed{
V(S_t,t)=L(S_t)=U(S_t)
}
\tag{3.16}
$$

In this region, the price is uniquely determined because the upper and lower price bounds coincide. Therefore, it is unnecessary to derive a separate sign condition for the pricing operator.

## 3.7 Final Pricing Conditions

From the above results, the pricing conditions satisfied by the convertible bond price $V$, in the region where the upper and lower price bounds differ, $L(S_t)<U(S_t)$, are

$$
\boxed{
\begin{cases}
\mathcal F_t[V](S_t,t)=0,
&
L(S_t)<V(S_t,t)<U(S_t),
\\[6pt]
\mathcal F_t[V](S_t,t)\le0,
&
V(S_t,t)=L(S_t)<U(S_t),
\\[6pt]
\mathcal F_t[V](S_t,t)\ge0,
&
L(S_t)<V(S_t,t)=U(S_t).
\end{cases}
}
\tag{3.17}
$$

On the other hand, in the region where the upper and lower price bounds coincide, $L(S_t)=U(S_t)$,

$$
\boxed{
V(S_t,t)=L(S_t)=U(S_t)
}
\tag{3.18}
$$

and no sign condition is imposed on the pricing operator.

The above are the pricing conditions for the convertible bond price obtained under the assumptions and price bounds established in Section 1.

# 4 Numerical Analysis of the Convertible Bond Pricing Model

In this section, based on the convertible bond (CB) pricing conditions derived in Section 3, we develop a numerical method for obtaining the price $V(S,t)$ using the finite difference method.

In this model, the pricing PDE holds in the continuation region, and the price is constrained by the lower obstacle corresponding to the exercise of the Put and Conversion rights, as well as the upper obstacle corresponding to the exercise of the Call right. Therefore, the numerical analysis must not merely solve the pricing PDE; it must obtain a numerical solution that simultaneously satisfies these obstacle conditions.

In this section, we first construct computational grids in the stock price and time dimensions and approximate the pricing conditions using finite differences. Next, we transform the pricing problem at each time step into a system of linear equations using the fully implicit scheme and formulate it as a complementarity problem incorporating the obstacle conditions. Finally, we derive an algorithm for obtaining the numerical solution at each time step using the Projected Successive Over-Relaxation (PSOR) method.

## 4.1 Basic Numerical Framework

### 4.1.1 Objects of Discretization

The pricing conditions derived in Section 3 are approximated on a finite number of stock price grid points and time grid points. In the numerical computation, since the pre-default pricing operator is evaluated at stock price grid points, the continuous variable $S$ is replaced with the grid variable $S_i$. Similarly, the time variable $t$ is evaluated at the time grid points $t_n$.

The default intensity defined in Section 2 depends on the stock price before default. Accordingly, the default intensity evaluated at the stock price grid point $S_i$ in the numerical computation is expressed as

$$
p_i:=\theta+\frac{c}{S_i^b}
$$

This is the evaluation of the default intensity $p_t$ defined in Section 2 at the stock price grid point $S_i$, and does not define a new stochastic process.

Similarly, the time-dependent risk-free interest rate and dividend yield are expressed as

$$
r_n:=r(t_n),\qquad q_n:=q(t_n)
$$

In Section 3, the stock price was denoted by $S_{t-}$ to explicitly indicate the left limit of the pre-default stock price process. In the numerical computation, however, the state variable is denoted by $S$ and evaluated at the grid points $S_i$, since the pre-default pricing problem is discretized as a function of the stock price and time. This is merely a notational simplification and does not change the definition of the stock price jump or the recovery amount at default.

### 4.1.2 Finite Difference Method and Fully Implicit Scheme

Since the price function is a function of two variables, the stock price $S$ and time $t$, the stock price and time dimensions are divided into a finite number of grid points, and the price at each grid point is obtained as an unknown.

The fully implicit scheme is used in the time dimension. In the fully implicit scheme, the spatial differential terms are approximated using the unknown prices corresponding to the updated time step. Consequently, a system of linear equations must be solved at each time step.

Furthermore, since the price is subject to lower and upper obstacles, this system of linear equations must be solved as a double-obstacle problem. The PSOR method is adopted as the numerical solution method in this section.

## 4.2 Construction of Computational Grids

### 4.2.1 Discretization in the Stock Price Dimension

Although the stock price $S$ is a continuous variable, it is restricted to a finite range in the numerical computation. Accordingly, we define a computational domain satisfying

$$
S_{\min}\leq S\leq S_{\max}
$$

Since the default intensity may diverge as $S\to0$, we impose

$$
S_{\min}>0
$$

This interval is divided into $M$ equally spaced subintervals, and the stock price grid is defined as

$$
\boxed{
S_i=S_{\min}+i\Delta S,
\qquad i=0,1,\ldots,M
}
\tag{4.1}
$$

where

$$
\Delta S=\frac{S_{\max}-S_{\min}}{M}
$$

The CB price at each grid point $S_i$ is denoted by

$$
V_i(t):=V(S_i,t)
$$

### 4.2.2 Discretization in the Time Dimension

Let the maturity be $T$, and divide the time dimension into $N$ equally spaced subintervals. The time grid is defined as

$$
\boxed{
t_n=n\Delta t,
\qquad n=0,1,\ldots,N
}
\tag{4.2}
$$

where

$$
\Delta t=\frac{T}{N}
$$

The CB price at the stock price grid point $S_i$ and time $t_n$ is denoted by

$$
\boxed{
V_i^n:=V(S_i,t_n)
}
\tag{4.3}
$$

By specifying the price at maturity $T$ and proceeding backward in time, we obtain the price at time $t_0=0$. Therefore, the computational order is

$$
n=N-1,N-2,\ldots,0
$$

## 4.3 Finite Difference Approximation of the Pricing Conditions

### 4.3.1 Finite Difference Approximations

At each time step $n$, the price $V_i^n$ at time $t_n$ is treated as an unknown, while the price $V_i^{n+1}$ at time $t_{n+1}$, which has already been obtained, is treated as known.

A backward difference is used for the time derivative. Therefore,

$$
\boxed{
\frac{\partial V}{\partial t}(S_i,t_n)
\approx
\frac{V_i^{n+1}-V_i^n}{\Delta t}
}
\tag{4.4}
$$

Central differences are used for the first-order and second-order derivatives in the stock price dimension, respectively.

$$
\boxed{
\frac{\partial V}{\partial S}(S_i,t_n)
\approx
\frac{V_{i+1}^n-V_{i-1}^n}{2\Delta S}
}
\tag{4.5}
$$

$$
\boxed{
\frac{\partial^2 V}{\partial S^2}(S_i,t_n)
\approx
\frac{V_{i+1}^n-2V_i^n+V_{i-1}^n}
{(\Delta S)^2}
}
\tag{4.6}
$$

Using these approximations, the pricing conditions are transformed into algebraic relationships at each grid point.

Note that spatial discretization using central differences is second-order accurate in regions where the solution is sufficiently smooth. However, the smoothness of the price function may be lost at points of contact with the obstacle functions and at the boundaries of the exercise regions. Therefore, this order of accuracy is not necessarily guaranteed throughout the entire computational domain.

## 4.4 Derivation of the System of Linear Equations Using the Fully Implicit Scheme

### 4.4.1 Definition of Coefficients

At the stock price grid point $S_i$ and time grid point $t_n$, the coefficients of the pricing operator are defined as follows.

$$
a_i:=\frac{1}{2}\sigma^2S_i^2
$$

$$
\mu_i^n:=(r_n-q_n+\eta p_i)S_i
$$

$$
\gamma_i^n:=r_n+p_i
$$

Furthermore, the recovery amount at default evaluated at the stock price grid point is denoted by

$$
H_i:=H(S_i)
$$

Here, $p_i$ is the numerical evaluation of the default intensity defined in Section 4.1.1.

Using these quantities, the pricing PDE derived in Section 3, evaluated at the grid point $(S_i,t_n)$, can be expressed as

$$
0=
\frac{\partial V}{\partial t}
+a_i\frac{\partial^2V}{\partial S^2}
+\mu_i^n\frac{\partial V}{\partial S}
-\gamma_i^n V+p_iH_i
$$

### 4.4.2 Substitution of Finite Difference Approximations

Substituting equations (4.4), (4.5), and (4.6), we obtain

$$
\begin{aligned}
0={}&
\frac{V_i^{n+1}-V_i^n}{\Delta t}\\
&+a_i
\frac{V_{i+1}^n-2V_i^n+V_{i-1}^n}
{(\Delta S)^2}\\
&+\mu_i^n
\frac{V_{i+1}^n-V_{i-1}^n}
{2\Delta S}\\
&-\gamma_i^nV_i^n+p_iH_i
\end{aligned}
\tag{4.7}
$$

Collecting the terms involving the unknown prices at time $t_n$ on the left-hand side gives

$$
\begin{aligned}
&\left(
\frac{1}{\Delta t}
+\frac{2a_i}{(\Delta S)^2}
+\gamma_i^n
\right)V_i^n\\
&-\left(
\frac{a_i}{(\Delta S)^2}
-\frac{\mu_i^n}{2\Delta S}
\right)V_{i-1}^n\\
&-\left(
\frac{a_i}{(\Delta S)^2}
+\frac{\mu_i^n}{2\Delta S}
\right)V_{i+1}^n\\
&=
\frac{V_i^{n+1}}{\Delta t}+p_iH_i
\end{aligned}
\tag{4.8}
$$

### 4.4.3 Representation Using a Tridiagonal Matrix

To express equation (4.8) concisely, define the following coefficients.

$$
\boxed{
\begin{aligned}
A_i^n
&=
-\frac{a_i}{(\Delta S)^2}
+\frac{\mu_i^n}{2\Delta S},\\
B_i^n
&=
\frac{1}{\Delta t}
+\frac{2a_i}{(\Delta S)^2}
+\gamma_i^n,\\
C_i^n
&=
-\frac{a_i}{(\Delta S)^2}
-\frac{\mu_i^n}{2\Delta S},\\
d_i^n
&=
\frac{V_i^{n+1}}{\Delta t}+p_iH_i.
\end{aligned}
}
\tag{4.9}
$$

Then equation (4.8) becomes

$$
\boxed{
A_i^nV_{i-1}^n+B_i^nV_i^n+C_i^nV_{i+1}^n=d_i^n
}
\tag{4.10}
$$

Collecting these relationships for all interior grid points $i=1,\ldots,M-1$, we obtain the system of linear equations

$$
\boxed{
\mathbf A^n\mathbf V^n=\mathbf d^n
}
\tag{4.11}
$$

where the unknown vector is

$$
\mathbf V^n=
\begin{pmatrix}
V_1^n\\
V_2^n\\
\vdots\\
V_{M-1}^n
\end{pmatrix}
$$

and the coefficient matrix is the tridiagonal matrix

$$
\mathbf A^n=
\begin{pmatrix}
B_1^n&C_1^n&0&\cdots&0\\
A_2^n&B_2^n&C_2^n&\ddots&\vdots\\
0&A_3^n&B_3^n&\ddots&0\\
\vdots&\ddots&\ddots&\ddots&C_{M-2}^n\\
0&\cdots&0&A_{M-1}^n&B_{M-1}^n
\end{pmatrix}
$$

The right-hand side vector is

$$
\mathbf d^n=
\begin{pmatrix}
d_1^n\\
d_2^n\\
\vdots\\
d_{M-1}^n
\end{pmatrix}
$$

In this matrix representation, $V_0^n$ and $V_M^n$, which are located at the two endpoints of the computational domain, are not included in the unknown vector. Therefore, the boundary values must be specified, and their contributions must be incorporated into the right-hand side vector. The specific procedure is presented in Section 4.8.4.

## 4.5 Discretized Double-Obstacle Problem

### 4.5.1 Discretized Obstacle Functions

The lower and upper obstacle functions defined in Section 3 are evaluated at the stock price grid point $S_i$.

$$
L_i:=L(S_i),\qquad U_i:=U(S_i)
$$

Therefore, the numerical solution at each time step must satisfy

$$
\boxed{
L_i\leq V_i^n\leq U_i
}
\tag{4.12}
$$

### 4.5.2 Residual of the Discretized Pricing Operator

Define the residual as the difference between the left-hand side and the right-hand side of equation (4.10).

$$
\boxed{
R_i^n:=
A_i^nV_{i-1}^n
+B_i^nV_i^n
+C_i^nV_{i+1}^n
-d_i^n
}
\tag{4.13}
$$

We now examine the relationship between this residual and the pricing operator defined in Section 3.

Let the right-hand side of equation (4.7) be the evaluation of the finite difference approximation of the pricing operator. Denoting this by $\mathcal F_i^n$, we obtain

$$
\begin{aligned}
\mathcal F_i^n
:={}&
\frac{V_i^{n+1}-V_i^n}{\Delta t}\\
&+a_i
\frac{V_{i+1}^n-2V_i^n+V_{i-1}^n}
{(\Delta S)^2}\\
&+\mu_i^n
\frac{V_{i+1}^n-V_{i-1}^n}
{2\Delta S}\\
&-\gamma_i^nV_i^n+p_iH_i
\end{aligned}
\tag{4.14}
$$

From the definitions in equations (4.9) and (4.13), it follows that

$$
\boxed{
R_i^n=-\mathcal F_i^n
}
\tag{4.15}
$$

Therefore, the sign conditions on the pricing operator derived in Section 3 can be expressed in terms of the discretized residual as follows.

- In the continuation region, $R_i^n=0$.
- At contact with the lower obstacle, $R_i^n\geq0$.
- At contact with the upper obstacle, $R_i^n\leq0$.

Note that the sign of the residual is the opposite of the sign of the pricing operator.

### 4.5.3 Complementarity Conditions

First, when the lower and upper obstacles are distinct, that is, when $L_i<U_i$, the numerical solution must satisfy the following conditions.

$$
\boxed{
\begin{cases}
L_i\leq V_i^n\leq U_i,\\
R_i^n\geq0
&\text{if }V_i^n=L_i,\\
R_i^n=0
&\text{if }L_i<V_i^n<U_i,\\
R_i^n\leq0
&\text{if }V_i^n=U_i.
\end{cases}
}
\tag{4.16}
$$

These conditions indicate that the price satisfies the pricing PDE when it lies within the range defined by the obstacle functions without contacting either obstacle, and satisfies the corresponding residual sign condition when it contacts the lower or upper obstacle.

These conditions can be expressed as complementarity conditions by introducing the following two nonnegative variables.

$$
\lambda_i^L\geq0,\qquad
\lambda_i^U\geq0
$$

Using these variables, let

$$
\boxed{
R_i^n=\lambda_i^L-\lambda_i^U
}
\tag{4.17}
$$

Furthermore, impose

$$
\boxed{
\lambda_i^L(V_i^n-L_i)=0
}
\tag{4.18}
$$

and

$$
\boxed{
\lambda_i^U(U_i-V_i^n)=0
}
\tag{4.19}
$$

Equation (4.18) indicates that $\lambda_i^L=0$ when the price does not contact the lower obstacle, and that the lower constraint affects the residual only when the lower obstacle is reached. Equation (4.19) expresses the corresponding relationship for the upper obstacle.

Note that when $L_i=U_i$, the price constraint determines $V_i^n=L_i=U_i$. In this case, the price is fixed at the common obstacle value, and no sign condition is imposed on the residual. Furthermore, in the multiplier representation given by equations (4.17) through (4.19), the decomposition of the multipliers is not uniquely determined at grid points where the two obstacles coincide. Therefore, these grid points are treated separately from the case $L_i<U_i$, and the price is fixed at the common obstacle value.

Thus, at each time step, it is sufficient to obtain a price vector satisfying equations (4.12), (4.17), (4.18), and (4.19) at grid points where $L_i<U_i$, and satisfying $V_i^n=L_i$ at grid points where $L_i=U_i$.

## 4.6 Numerical Solution Using the PSOR Method

### 4.6.1 Basic Concept of the PSOR Method

In the absence of obstacle conditions, equation (4.11) can be solved using a direct method for a tridiagonal matrix, for example. However, in this model, the upper and lower constraints in equation (4.12) and the residual conditions in equation (4.16) must be satisfied simultaneously.

Therefore, we use the Projected Successive Over-Relaxation (PSOR) method.

The PSOR method is an iterative solution method that combines the projection operation onto the upper and lower constraints with the update operation of the Successive Over-Relaxation (SOR) method. At each iteration, after updating the price, the result is projected onto the interval defined by the obstacle functions, thereby obtaining a candidate solution that satisfies the price constraints. This operation is repeated with the aim of converging to a solution that satisfies the complementarity conditions.

### 4.6.2 Derivation of the Update Formula

Consider updating the price at grid point $i$ so that the residual in equation (4.13) becomes zero. When the prices at the other grid points are held fixed,

$$
R_i^n=
A_i^nV_{i-1}^n
+B_i^nV_i^n
+C_i^nV_{i+1}^n
-d_i^n
$$

Solving this equation for $V_i^n$ gives

$$
V_i^n=
\frac{
d_i^n-A_i^nV_{i-1}^n-C_i^nV_{i+1}^n
}{B_i^n}
$$

In the SOR method, a relaxation parameter $\omega$ is introduced into this update. In general, it is chosen within the range

$$
0<\omega<2
$$

However, convergence of the PSOR method is not guaranteed solely by this range. Convergence also depends on the properties of the coefficient matrix. These conditions are examined in Section 4.6.4.

Let the iteration count be $k$, and denote the updated price at iteration $k+1$ by $V_i^{(k+1)}$. In the sequential update, the values from iteration $k+1$ are used for grid points that have already been updated, while the values from iteration $k$ are used for grid points that have not yet been updated.

The update value before projection is then defined as

$$
\begin{aligned}
\widehat V_i^{(k+1)}
={}&V_i^{(k)}
+\frac{\omega}{B_i^n}
\Big[
\widetilde d_i^n
-A_i^nV_{i-1}^{(k+1)}\\
&\qquad
-B_i^nV_i^{(k)}
-C_i^nV_{i+1}^{(k)}
\Big]
\end{aligned}
\tag{4.20}
$$

Here, $\widetilde d_i^n$ is the right-hand side adjusted to incorporate the contributions of the boundary values. The treatment of boundary values is presented in Section 4.8.4. Also, $V_{i-1}^{(k+1)}$ denotes the value at a grid point that has already been updated, while $V_{i+1}^{(k)}$ denotes the value at a grid point that has not yet been updated.

Next, we project the price so that it remains within the range defined by the lower and upper obstacle functions. The projection operator is defined as

$$
\boxed{
\Pi_{[L_i,U_i]}(x)
=
\min\{U_i,\max(L_i,x)\}
}
\tag{4.21}
$$

Applying this to equation (4.20), the update formula for the PSOR method becomes

$$
\boxed{
V_i^{(k+1)}
=
\Pi_{[L_i,U_i]}
\left(
\widehat V_i^{(k+1)}
\right)
}
\tag{4.22}
$$

That is, if the updated value falls below the lower obstacle, it is adjusted to $L_i$, and if it exceeds the upper obstacle, it is adjusted to $U_i$. If it lies within the range defined by the obstacle functions, the updated value obtained using the SOR method is adopted without modification. Note that at grid points where $L_i=U_i$, this projection fixes the price at the common obstacle value.

### 4.6.3 Iterative Algorithm of the PSOR Method

The following iterative computation is performed at each time step $n$.

**Step 1: Initialization**

The price obtained at the previous time step is used as the initial value for the iteration.

$$
V_i^{(0)}=V_i^{n+1}
$$

However, if the initial value lies outside the range defined by the obstacle functions, it is projected as follows:

$$
V_i^{(0)}
=
\Pi_{[L_i,U_i]}(V_i^{n+1})
$$

**Step 2: Price Updates at Each Grid Point**

For the interior grid points $i=1,\ldots,M-1$, update the prices sequentially using equations (4.20) and (4.22).

**Step 3: Convergence Test**

The change in the iterative solution is checked using the difference between the price vectors before and after the iteration. For example, if

$$
\boxed{
\max_{1\leq i\leq M-1}
\left|
V_i^{(k+1)}-V_i^{(k)}
\right|
<\varepsilon
}
\tag{4.23}
$$

is satisfied, the update magnitude of the iterative solution is considered to be below the prescribed tolerance. Here, $\varepsilon>0$ is the tolerance used for the convergence test.

However, this condition alone does not guarantee that the complementarity conditions are satisfied. Therefore, after the update magnitude becomes sufficiently small, the relationship between the residual and the obstacle functions is also checked. Specifically, the complementarity conditions presented in Section 4.6.5 are verified.

**Step 4: Update of the Time Step**

Once the iterative solution has converged and its satisfaction of the complementarity conditions has been confirmed, set

$$
V_i^n:=V_i^{(k+1)}
$$

and finalize the price at time $t_n$.

Then proceed to the next time step $n-1$ and repeat the same computation. If the convergence conditions are not satisfied even after the maximum number of iterations has been reached, the computation at that time step is treated as unconverged, and the price is not adopted as a finalized value.

### 4.6.4 Central Differences and Properties of the Coefficient Matrix

To examine the convergence of the PSOR method, it is necessary to check the properties of the coefficient matrix $\mathbf A^n$. In particular, the coefficient matrix being an M-matrix is important when considering the convergence of iterative methods for complementarity problems and the stability of numerical solutions.

Here, we examine sufficient conditions under which the structure of an M-matrix is preserved by discretization using central differences.

First, for the off-diagonal elements to be nonpositive, the following conditions are required:

$$
A_i^n\leq0,\qquad C_i^n\leq0
$$

From equation (4.9), these conditions are

$$
-\frac{a_i}{(\Delta S)^2}
+\frac{\mu_i^n}{2\Delta S}
\leq0
$$

and

$$
-\frac{a_i}{(\Delta S)^2}
-\frac{\mu_i^n}{2\Delta S}
\leq0
$$

Rearranging these inequalities gives

$$
\boxed{
|\mu_i^n|\Delta S\leq2a_i
}
\tag{4.24}
$$

Furthermore, since $a_i=\frac12\sigma^2S_i^2$, we obtain

$$
\boxed{
|\mu_i^n|\Delta S\leq\sigma^2S_i^2
}
\tag{4.25}
$$

This condition ensures that the diffusion term is sufficiently large relative to the drift term in the stock price dimension, so that the off-diagonal elements resulting from spatial discretization using central differences are nonpositive.

Next, consider the diagonal element,

$$
B_i^n=
\frac{1}{\Delta t}
+\frac{2a_i}{(\Delta S)^2}
+\gamma_i^n
$$

Under the conditions $A_i^n\leq0$ and $C_i^n\leq0$,

$$
|A_i^n|+|C_i^n|
=
\frac{2a_i}{(\Delta S)^2}
$$

Therefore,

$$
B_i^n-(|A_i^n|+|C_i^n|)
=
\frac{1}{\Delta t}+\gamma_i^n
$$

Hence, if

$$
\boxed{
\frac{1}{\Delta t}+\gamma_i^n>0
}
\tag{4.26}
$$

holds, the coefficient matrix at the interior grid points is strictly diagonally dominant.

From the above, when equations (4.25) and (4.26) hold, the coefficient matrix has nonpositive off-diagonal elements, positive diagonal elements, and strict diagonal dominance. Therefore, this coefficient matrix satisfies sufficient conditions for being a nonsingular M-matrix.

When central differences are used, it is advisable to check these conditions at every interior grid point and at every time step. In particular, equation (4.25) may fail when $\Delta S$ is large or when the drift coefficient $\mu_i^n$ is large.

If equation (4.25) does not hold, the discretization using central differences may produce positive off-diagonal elements, potentially destroying the M-matrix structure. In that case, changing the finite difference approximation for the first-order derivative in the stock price dimension should be considered. For example, the following one-sided difference approximation can be used.

$$
\frac{\partial V}{\partial S}(S_i,t_n)
\approx
\begin{cases}
\dfrac{V_{i+1}^n-V_i^n}{\Delta S},
&\mu_i^n\geq0,\\[8pt]
\dfrac{V_i^n-V_{i-1}^n}{\Delta S},
&\mu_i^n<0.
\end{cases}
$$

This is a one-sided difference approximation intended to preserve nonpositive off-diagonal elements in the coefficient matrix for the discretization of the present problem, in which time is advanced backward. When this approximation is used, the coefficients in equation (4.9) are modified as follows.

$$
\begin{aligned}
\mu_i^n\geq0:\quad
&A_i^n=-\frac{a_i}{(\Delta S)^2},\\
&B_i^n=\frac{1}{\Delta t}
+\frac{2a_i}{(\Delta S)^2}
+\frac{\mu_i^n}{\Delta S}
+\gamma_i^n,\\
&C_i^n=-\frac{a_i}{(\Delta S)^2}
-\frac{\mu_i^n}{\Delta S},
\end{aligned}
$$

$$
\begin{aligned}
\mu_i^n<0:\quad
&A_i^n=-\frac{a_i}{(\Delta S)^2}
+\frac{\mu_i^n}{\Delta S},\\
&B_i^n=\frac{1}{\Delta t}
+\frac{2a_i}{(\Delta S)^2}
-\frac{\mu_i^n}{\Delta S}
+\gamma_i^n,\\
&C_i^n=-\frac{a_i}{(\Delta S)^2}.
\end{aligned}
$$

With this one-sided difference approximation, the off-diagonal elements are nonpositive under the condition $a_i\geq0$. Therefore, it can be used as an alternative discretization when the conditions for central differences are not satisfied. However, whether the M-matrix conditions are actually satisfied must be checked for the entire coefficient matrix, including the diagonal elements and boundary conditions.

Note that the coefficient matrix being a nonsingular M-matrix is an important condition for examining the convergence of the PSOR method. However, in actual iterative computations, the relaxation parameter and stopping criteria must also be set appropriately. Therefore, selecting the relaxation parameter within the range $0<\omega<2$ does not guarantee convergence in all cases.

### 4.6.5 Verification of Convergence of the Complementarity Conditions

For the numerical solution obtained using the PSOR method, we check not only the price constraints but also the complementarity conditions between the residual and the obstacle functions.

The residual $R_i^n$ at each grid point is calculated using equation (4.13). We then verify the following conditions.

- Price constraints:

$$
L_i-\delta\leq V_i^n\leq U_i+\delta
$$

- Residual at the lower obstacle:

$$
V_i^n\approx L_i
\quad\Longrightarrow\quad
R_i^n\geq-\delta
$$

- Residual at the upper obstacle:

$$
V_i^n\approx U_i
\quad\Longrightarrow\quad
R_i^n\leq\delta
$$

- Residual in the interior between the two obstacles:

$$
L_i+\delta<V_i^n<U_i-\delta
\quad\Longrightarrow\quad
|R_i^n|\leq\delta
$$

Here, $\delta>0$ is a tolerance that accounts for numerical errors.

However, in this verification, grid points where $L_i=U_i$ must not be classified as belonging to the interior between the two obstacles or to either of the upper or lower contact regions. At these grid points, it is sufficient to verify that the price coincides with the common obstacle value, and no sign condition is required for the residual.

## 4.7 Overall Numerical Algorithm

### 4.7.1 Input Parameters

At a minimum, the following parameters must be provided for the numerical computation.

| Category | Parameters |
|---|---|
| Contract terms | Maturity $T$, face value $X$, Put amount $B_P$, Call amount $B_C$, conversion ratio $\kappa$, recovery rate $R$ |
| Stock price process | Initial stock price $S_{\mathrm{init}}$, volatility $\sigma$, dividend yield $q$ |
| Default | $\theta$, $c$, $b$, $\eta$ |
| Interest rate | Risk-free interest rate $r$ |
| Computational grid | $S_{\min}$, $S_{\max}$, $M$, $N$ |
| Iterative computation | Relaxation parameter $\omega$, tolerance $\varepsilon$, tolerance $\delta$, maximum number of iterations |
| Boundary conditions | Lower boundary value, upper boundary value, or conditions required to specify them |
| Maturity condition | Maturity payoff function |

Here, the initial stock price is denoted by $S_{\mathrm{init}}$. This distinguishes it from the lowest endpoint of the stock price grid, $S_0=S_{\min}$.

If the interest rate or dividend yield is time-dependent, its respective time structure must also be provided as input. In addition, the maturity payoff and boundary conditions must be specified consistently with the contract terms and the computational domain.

### 4.7.2 Computational Procedure

The overall numerical computation proceeds as follows.

**Step 1: Generation of Computational Grids**

Generate the stock price grid $S_i$ and time grid $t_n$ according to equations (4.1) and (4.2).

**Step 2: Evaluation of Obstacle Functions and Recovery Amount**

At each stock price grid point, evaluate the lower obstacle function, upper obstacle function, and recovery amount at default defined in Section 3. Denote these by $L_i$, $U_i$, and $H_i$, respectively. Also calculate the evaluated default intensity $p_i$.

**Step 3: Specification of the Maturity Condition**

Set the CB price at maturity $T=t_N$ as

$$
V_i^N=g(S_i)
$$

Here, $g(S)$ is the contractual maturity payoff function. The specific method for specifying it is discussed in Section 4.8.1.

**Step 4: Time-Step Loop**

Proceed in the order

$$
n=N-1,N-2,\ldots,0
$$

and perform the following operations at each time step.

1. Calculate $r_n$, $q_n$, $a_i$, $\mu_i^n$, and $\gamma_i^n$.
2. Calculate the coefficients of the system of linear equations according to equation (4.9).
3. Construct the right-hand side vector, incorporating the boundary conditions.
4. Solve the complementarity problem using the PSOR method.
5. Check the update magnitude of the iterative solution and the complementarity conditions.
6. Store the converged price vector as the price at time $t_n$.

**Step 5: Obtaining the Price at the Initial Time**

After all time steps have been completed, the price at time $t=0$,

$$
V(S_i,0)=V_i^0
$$

is obtained.

If the initial stock price $S_{\mathrm{init}}$ does not coincide with a stock price grid point, interpolation is performed using the prices at the adjacent grid points. For example, if $S_j\leq S_{\mathrm{init}}\leq S_{j+1}$, linear interpolation can be performed using

$$
\boxed{
V(S_{\mathrm{init}},0)
\approx
V_j^0+
\frac{S_{\mathrm{init}}-S_j}{\Delta S}
\left(V_{j+1}^0-V_j^0\right)
}
$$

However, if the initial stock price lies outside the computational domain, this interpolation cannot be applied, and the computational domain must be redefined.

## 4.8 Maturity and Boundary Conditions

### 4.8.1 Maturity Condition

Since the price is obtained by proceeding backward in time, the price $V(S,T)$ at maturity $T$ must be specified. Denote this by the maturity payoff function $g(S)$, and write

$$
\boxed{
V(S,T)=g(S)
}
\tag{4.27}
$$

For example, if the investor can choose between redemption at face value and conversion value at maturity, the payoff can be expressed as

$$
g(S)=\max(X,\kappa S)
$$

However, this is merely an example of a contract in which such a choice is permitted at maturity, and does not imply that the maturity payoff in this model must necessarily take this form. The actual maturity condition must be consistent with the redemption conditions, conversion right, and effective periods of each exercise right defined in Section 1.

Furthermore, the maturity payoff must also be consistent with the price constraints at maturity. Therefore, it must be verified that, at least over the stock price range under consideration,

$$
L(S)\leq g(S)\leq U(S)
$$

holds. If this condition is not satisfied, the maturity payoff or the obstacle conditions at maturity must be reconsidered.

### 4.8.2 Lower Boundary Condition for the Stock Price

Since the computational domain for the stock price has a lower bound $S_{\min}>0$, a boundary value must be specified at $S=S_{\min}$.

However, the default intensity defined in Section 2 is

$$
p_t=\theta+\frac{c}{S_{t-}^b}
$$

and, when $c>0$, the default intensity may increase as the stock price approaches zero. This property alone is insufficient to uniquely determine the CB price at the lower boundary.

Therefore, the lower boundary value must be derived through asymptotic analysis based on the contract terms and properties of the model, or determined by setting a sufficiently small $S_{\min}$ and examining the sensitivity of the numerical solution to changes in the boundary value.

When the boundary value is specified externally, it is given by

$$
V_0^n=V(S_{\min},t_n)
$$

However, this value must be consistent with the price constraints.

$$
L(S_{\min})\leq V_0^n\leq U(S_{\min})
$$

A boundary value that does not satisfy this condition cannot be adopted.

### 4.8.3 Upper Boundary Condition for the Stock Price

Similarly, a boundary value at $S=S_{\max}$ is also required.

In this model,

$$
L(S)=\max(B_P,\kappa S)
$$

and

$$
U(S)=\max(B_C,\kappa S)
$$

Therefore, in the stock price region where

$$
\kappa S\geq\max(B_P,B_C)
$$

we have

$$
L(S)=U(S)=\kappa S
$$

In this case, the price constraint necessarily implies

$$
V(S,t)=\kappa S
$$

Accordingly, if the upper endpoint of the computational domain, $S_{\max}$, is set so that

$$
\boxed{
\kappa S_{\max}\geq\max(B_P,B_C)
}
\tag{4.28}
$$

the upper boundary value can be specified as

$$
\boxed{
V_M^n=\kappa S_{\max}
}
\tag{4.29}
$$

However, to adopt this boundary condition, it is necessary to verify that $\kappa>0$ and that equation (4.28) holds. Furthermore, if the upper endpoint of the computational domain does not belong to this region, equation (4.29) cannot be adopted as the boundary condition, and a different boundary value must be derived or specified.

### 4.8.4 Incorporation of Boundary Values into the System of Linear Equations

Equation (4.10) for the interior grid points includes the boundary values at both endpoints. Therefore, when the boundary values are specified, their contributions must be transferred to the right-hand side vector.

Specifically, at the interior grid point $i=1$, the term

$$
A_1^nV_0^n
$$

is moved from the left-hand side to the right-hand side, while at the interior grid point $i=M-1$, the term

$$
C_{M-1}^nV_M^n
$$

is moved from the left-hand side to the right-hand side.

Therefore, each component of the right-hand side adjusted to incorporate the boundary conditions is

$$
\boxed{
\widetilde d_i^n
=
d_i^n
-\mathbf 1_{\{i=1\}}A_1^nV_0^n
-\mathbf 1_{\{i=M-1\}}C_{M-1}^nV_M^n
}
\tag{4.30}
$$

Here, $\mathbf 1_{\{\cdot\}}$ is the indicator function, which takes the value 1 when the specified index condition holds and 0 otherwise. $\widetilde d_i^n$ is the right-hand side incorporating the contributions of the boundary values, and is used in place of $d_i^n$ in the update formula of the PSOR method.

As described above, the boundary conditions must not merely specify the prices at the endpoints of the computational domain; their contributions must also be incorporated into the system of linear equations for the interior grid points.

## 4.9 Validation of the Numerical Solution

The following validations are performed to confirm that the prices obtained using the finite difference method constitute reasonable numerical solutions.

### 4.9.1 Verification of Price Constraints

For all interior stock price grid points and time grid points, verify that

$$
\boxed{
L_i\leq V_i^n\leq U_i
}
$$


holds within the range of numerical error.

Also verify that the specified boundary values satisfy the price constraints at the boundary grid points.

### 4.9.2 Verification of Complementarity Conditions

At each interior grid point, calculate the residual $R_i^n$ and verify that the following relationships hold within the range of numerical error.

- When the lower obstacle is contacted, $R_i^n\geq0$.
- When the upper obstacle is contacted, $R_i^n\leq0$.
- When the price lies in the interior between the two obstacles, $R_i^n=0$.

However, at grid points where the two obstacles coincide, it is sufficient to verify that the price equals the common obstacle value, and no sign condition is required for the residual.

### 4.9.3 Verification of Convergence with Respect to Grid Resolution

Increase the number of grid subdivisions in the stock price and time dimensions and verify that the computational results converge.

For example, refine the grids as follows:

$$
(M,N),\qquad(2M,2N),\qquad(4M,4N)
$$

and compare the changes in the price at the initial stock price.

Let the numerical solution corresponding to each grid resolution be $V_{M,N}(S_{\mathrm{init}},0)$. It is desirable that the price approaches a constant value as the grid is refined.

However, when increasing the number of grid subdivisions, the upper and lower bounds of the computational domain and the boundary conditions must be specified according to the same underlying approach. If the computational domain or boundary conditions are changed substantially at the same time as the grid is refined, discretization errors cannot be distinguished from errors caused by the boundary conditions.

### 4.9.4 Verification of Convergence of the PSOR Method

Change the relaxation parameter $\omega$ and tolerance $\varepsilon$ and verify that the computational results do not change substantially.

Furthermore, even when the update magnitude of the iterative solution falls below the prescribed tolerance, satisfaction of the complementarity conditions must be checked separately. If the maximum number of iterations is reached, record that the computation at that time step has not converged, and do not treat the resulting price as a finalized value.

In addition, verify whether the conditions on the coefficient matrix presented in Section 4.6.4 are satisfied. If the discretization using central differences does not satisfy the conditions for preserving monotonicity, consider changing the grid resolution or switching to one-sided differences.

## 4.10 Summary of the Numerical Analysis Method

In this section, the CB pricing conditions derived in Section 3 were discretized using the finite difference method, and an algorithm for obtaining a numerical solution was constructed.

First, computational grids were constructed in the stock price and time dimensions. A backward difference was applied to the time derivative of the pricing PDE, while central differences were applied to the first-order and second-order derivatives in the stock price dimension. This yielded a tridiagonal system of linear equations based on the fully implicit scheme.

Next, the lower and upper obstacles were discretized, and the complementarity conditions between the residual and the pricing operator were formulated. In this formulation, the residual has the opposite sign to that of the finite difference approximation of the pricing operator: it is nonnegative at the lower obstacle and nonpositive at the upper obstacle. It was also confirmed that when the two obstacles coincide, the price is fixed at their common value, and no sign condition is required for the residual.

Furthermore, the update formula for the PSOR method was derived, and sufficient conditions for the coefficient matrix to be an M-matrix were examined. When central differences are used, monotonicity may be lost depending on the relationship between the drift and diffusion coefficients. Therefore, if the corresponding conditions are not satisfied, it is necessary to switch to one-sided differences or another discretization method.

Finally, the maturity condition and the upper and lower boundary conditions for the stock price were specified, and procedures were organized for validating the price constraints, complementarity conditions, convergence with respect to grid resolution, and convergence of the PSOR method.

Thus, the pricing problem in this model can be numerically solved as a double-obstacle problem discretized using the finite difference method. However, to complete the actual numerical computation, it is necessary to specify the maturity payoff and lower boundary condition in a concrete manner, consistently with the contract terms defined in Section 1. In addition, it is necessary to verify that the discretization using central differences satisfies the conditions for preserving monotonicity and, if necessary, change the spatial discretization method.
