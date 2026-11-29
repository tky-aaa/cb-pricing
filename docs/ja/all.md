
# 1 モデルの設定

**仮定1.1（モデルの変数およびパラメータ）**

- $\tau$：転換社債の発行体のデフォルト時刻
- $S_t$：転換社債の発行体の株価過程 ($0 \leq t < \tau$ で $S_t > 0$)
- $V(S_t,t)$：$t<\tau$における転換社債価値 ($V(S_t,t)\in C^{1,2}$)
- $N_t=\mathbf{1}_{\{\tau\leq t\}}$：デフォルト計数過程
- $\mathbb Q$ : リスク中立測度
- $\lambda_t^{\mathbb Q}$：リスク中立測度 $\mathbb Q$ のもとでのデフォルト強度過程
- $r_t$：無リスク金利過程
- $q_t$：株式の配当利回り過程
- $\sigma$：株価のボラティリティ（定数）
- $\eta$：デフォルト時の株価下落率 $(0\leq\eta\leq1)$ 
- $\kappa$：転換時に受け取る株式数


**仮定1.2（デフォルト強度過程）**


- リスク中立測度 $\mathbb Q$ のもとでのデフォルト強度過程は，次のように定義される．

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

    ここで，

    $$
    \theta,c\geq0,\qquad b>0
    \tag{1.2}
    $$

- デフォルト強度過程は予測可能であり，デフォルト計数過程 $N_t$ の補償過程を
    $$
    A_t=\int_0^t\lambda_u^{\mathbb Q}\,du
    $$
    としたとき，$N_t-A_t$ は局所マルチンゲールとなる．

- 任意の有限な定数 $T>0$ に対して，
    $$
    \mathbb{E}^{\mathbb Q}
    \left[
    \int_0^T\lambda_u^{\mathbb Q}\,du
    \right]<\infty
    \tag{1.4}
    $$


**仮定1.3（転換社債）**

- デフォルトが発生していない間，転換社債（CB）は以下の契約上の特徴を持つ．

    1. **Conversion（株式転換）**

        - 投資家は満期までの任意の時点で転換権を行使できる．
        - 転換権を行使すると，投資家は転換社債を返還し，その対価として $\kappa$ 株を受け取る．
        - したがって，転換による受取価値は $\kappa S_t$ である．

    2. **Put（プット）**

        - 投資家は満期までの任意の時点でプット権を行使できる．
        - プット権を行使すると，投資家は転換社債を発行体に返還し，契約で定められたプット価格 $B_P$ を現金で受け取る．

    3. **Call（コール）**

        - 発行体は満期までの任意の時点でコール権を行使できる．
        - コール権が行使された場合，投資家は契約で定められたコール価格 $B_C$ を受け取るか，契約上認められた条件で株式転換を行う．
        - 投資家はコール行使時に現金受取または株式転換のうち，経済的価値が大きい方を選択する．

- 投資家がプット権または転換権を行使した場合の受取価値を表す下側障害関数 $L(S)$ を，
    $$
    L(S)=\max(B_P,\kappa S)
    $$
    と，発行体がコール権を行使した場合における投資家の受取価値を表す上側障害関数 $U(S)$ を，
    $$
    U(S)=\max(B_C,\kappa S)
    $$
    と定義する．

 - 投資家は自身にとって最も有利な選択を行い，発行体も自身にとって最も有利な選択を行うと仮定する．特に，CB価格が下側障害関数または上側障害関数に到達した場合，対応する行使権が執行されるものとする．すなわち，

    $$
    V(S_t,t)=L(S_t)
    $$

    の場合には投資家がプット権または転換権を行使し，

    $$
    V(S_t,t)=U(S_t)
    $$

    の場合には発行体がコール権を行使する．
    
    したがって，
    $$
    \boxed{
    \max(B_P,\kappa S_t)
    \leq V(S_t,t)
    \leq \max(B_C,\kappa S_t)
    }
    \tag{1.5}
    $$
    が成立する．なお，下側障害関数と上側障害関数が一致する場合には，投資家と発行体のいずれが対応する権利を行使しても，投資家の受取価値は同一となる．したがって，この場合には行使主体の優先順位によって価格評価上の差異は生じない．

- デフォルトが発生した場合，Conversion，Put，Call の3つの権利はいずれも失効し，CB保有者は契約上の回収額を受け取る．

**仮定1.4（デフォルト）**
- デフォルト時には，株価は次のように不連続に下落する．

    $$
    S_\tau=(1-\eta)S_{\tau-}
    \tag{1.6}
    $$
    ここで，$S_{\tau-}$ はデフォルト直前の株価であり，$S_\tau$ はデフォルト直後の株価である．したがって，デフォルト時の株価のジャンプ幅は，

    $$
    \Delta S_\tau
    =
    S_\tau-S_{\tau-}
    =
    -\eta S_{\tau-}
        \tag{1.7}
    $$

- デフォルト時に転換社債保有者が受け取る回収額を次のように仮定する，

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

    $X$ については，額面価値，CBの債券部分のデフォルト直前の価値など，複数の仮定が考えられるため，現段階では特定の仮定を置かない．なお，$H(S_{\tau-})$ の第2項は，デフォルト直後の株価 $(1-\eta)S_{\tau-}$ に $\kappa$ を乗じた値である．本モデルではデフォルト時に転換権が失効すると仮定しているため，この項は転換権の行使による受取価値ではなく，株価に連動する契約上の回収額として解釈する．

**仮定1.5 (デフォルトジャンプを含む株価過程)**
- デフォルト時刻までの株価過程とデフォルトジャンプを次のように仮定する．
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

    ここで，
    - $\mu_t$：株価過程のドリフト率
    - $W_t^{\mathbb Q}$：リスク中立測度 $\mathbb Q$ のもとでの標準ブラウン運動
    である．

- 式 (1.10) の最後の積分は，$N_t$ がデフォルト時刻 $\tau$ においてのみジャンプすることから，
    $$
    \int_0^{t\wedge\tau}S_{u-}\,dN_u
    =
    \begin{cases}
    0, & t<\tau,\\
    S_{\tau-}, & t\geq\tau
    \end{cases}
    \tag{1.11}
    $$
    となる．したがって，式 (1.10)で定義された株式のデフォルト時刻におけるジャンプは，
    $$
    \Delta S_\tau=-\eta S_{\tau-}
    $$
    となり，仮定.4の 式(1.7)に整合する．


以上の仮定のもとで， $V(S_t,t)$の導出を行う．

# 2 デフォルト計数過程と株価過程の確率微分方程式

## 2.1 デフォルト計数過程の Doob-Meyer 分解

### 2.1.1 Doob-Meyer 分解定理

**定義2.1（クラス $D$）**

確率過程 $X=(X_t)_{t\geq0}$ がクラス $D$ に属するとは，次の条件を満たすことをいう．

任意の $\varepsilon>0$ に対して，ある定数 $K_0>0$ が存在し，任意の $K\geq K_0$ および任意の有限停止時刻 $T$ に対して，

$$
E\left[
|X_T|\mathbf{1}_{\{|X_T|>K\}}
\right]<\varepsilon
$$

が成立する．ここで，$K_0$ は停止時刻 $T$ の選び方に依存しない．

**定義2.2（クラス $DL$）**

確率過程 $X=(X_t)_{t\geq0}$ がクラス $DL$ に属するとは，任意の有限な定数 $a>0$ に対して，次の条件を満たすことをいう．

任意の $\varepsilon>0$ に対して，ある定数 $K_0>0$ が存在し，任意の $K\geq K_0$ および任意の停止時刻 $T$（$T\leq a$ a.s.）に対して，

$$
E\left[
|X_T|\mathbf{1}_{\{|X_T|>K\}}
\right]<\varepsilon
$$

が成立する．ここで，$K_0$ は停止時刻 $T$ の選び方に依存しない．ただし，$K_0$ は固定した $a$ に依存してよい．

**定義2.3（自然な増加過程）**

増加過程 $A=(A_t)_{t\geq0}$ が自然（natural）であるとは，任意の有界な右連続マルチンゲール $Z=(Z_t)_{t\geq0}$ および任意の $t>0$ に対して，

$$
E\left[\int_{(0,t]}Z_s\,dA_s\right]
=
E\left[\int_{(0,t]}Z_{s-}\,dA_s\right]
$$

が成立することをいう．ここで，積分は各標本経路についての Lebesgue-Stieltjes 積分であり，$Z_{s-}$ は $Z$ の左極限を表す．

**定義2.4（一様可積分マルチンゲール）**

マルチンゲール $M=(M_t)_{t\geq0}$ が一様可積分であるとは，確率変数の族 $\{M_t:t\geq0\}$ が一様可積分であることをいう．すなわち，

$$
\lim_{K\to\infty}
\sup_{t\geq0}
E\left[
|M_t|\mathbf{1}_{\{|M_t|>K\}}
\right]=0
$$

が成立することをいう．

**定義2.5（可積分）**

確率変数 $Y$ が可積分（integrable）であるとは，

$$
E[|Y|]<\infty
$$

が成立することをいう．特に，増加過程 $A=(A_t)_{t\geq0}$ が可積分であるとは，

$$
E[A_\infty]<\infty,
\qquad
A_\infty:=\lim_{t\to\infty}A_t
$$

が成立することをいう．

**定理2.1（Doob-Meyer 分解定理）**

通常の条件を満たすフィルトレーションのもとで，右連続なクラス $DL$ の劣マルチンゲール $X=(X_t)_{t\geq0}$ は，

$$
X_t=M_t+A_t
$$

と分解できる．ここで，

- $M=(M_t)_{t\geq0}$ は右連続なマルチンゲールである．
- $A=(A_t)_{t\geq0}$ は予測可能な単調非減少過程であり，$A_0=0$ を満たす．

さらに，$A_t$ を自然な増加過程（natural increasing process）として選ぶことにより，この分解は indistinguishability の意味で一意となる．また，$X$ がクラス $D$ に属する場合，$M$ は一様可積分マルチンゲールとなり，$A$ は可積分となる．


### 2.1.2 デフォルト計数過程 $N_t$ への Doob-Meyer 分解

**命題2.1**

デフォルト計数過程 $N_t$ は，

$$
N_t=M_t^{N,\mathbb Q}+A_t
\tag{2.1}
$$

と分解できる．ここで，$M_t^{N,\mathbb Q}$ は右連続な $\mathbb Q$-マルチンゲール，$A_t$ は予測可能な単調非減少過程であり，初期値は

$$
M_0^{N,\mathbb Q}=A_0=0
\tag{2.2}
$$

を満たす．

**証明：**

まず，$N_t$ が劣マルチンゲールであることを確認する．任意の $0\leq s\leq t$ に対して，

$$
N_s\leq N_t
$$

が各経路で成立するため，

$$
\mathbb E^{\mathbb Q}
\left[
N_t\mid\mathcal F_s
\right]
\geq N_s
\tag{2.3}
$$

となる．したがって，$N_t$ は劣マルチンゲールである．

次に，$N_t$ がクラス $D$ に属することを確認する．任意の有限な停止時刻 $T$ に対して，

$$
N_T\in\{0,1\}
$$

である．したがって，任意の $\varepsilon>0$ に対して $K_0=1$ と選べば，任意の $K\geq K_0$ および任意の有限停止時刻 $T$ に対して，

$$
\mathbb E^{\mathbb Q}\left[
|N_T|\mathbf{1}_{\{|N_T|>K\}}
\right]
=0<\varepsilon
\tag{2.4}
$$

が成立する．ここで，$K_0=1$ は停止時刻 $T$ の選び方に依存しない．よって，$N_t$ はクラス $D$ に属する．

同様に，$N_t$ がクラス $DL$ に属することを確認する．任意の有限な定数 $a>0$ および任意の $\varepsilon>0$ に対して，$K_0=1$ と選ぶ．任意の $K\geq K_0$ および任意の停止時刻 $T$（$T\leq a$ a.s.）に対しても，$N_T\in\{0,1\}$ であるため，

$$
\mathbb E^{\mathbb Q}\left[
|N_T|\mathbf{1}_{\{|N_T|>K\}}
\right]
=0<\varepsilon
\tag{2.5}
$$

が成立する．ここで，$K_0=1$ は停止時刻 $T$ の選び方に依存しない．したがって，$N_t$ はクラス $DL$ にも属する．

以上の議論と，$N_t$ が右連続な適合過程であることから，定理2.1を適用できる．

$$
\tag*{$\square$}
$$


**命題2.2**

仮定1.2のデフォルト強度過程 $\lambda_t^{\mathbb Q}$ に対して，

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

と分解できる．ここで，$M_t^{N,\mathbb Q}$ は右連続な $\mathbb Q$-マルチンゲールである．

**証明：**

1. 補償過程の構成

    式(2.1)において，候補となる補償過程を

    $$
    A_t=\int_0^t\lambda_u^{\mathbb Q}\,du
    \tag{2.7}
    $$

    すなわち，

    $$
    A_t
    =
    \int_0^t
    p_u\mathbf{1}_{\{u\leq\tau\}}\,du
    \tag{2.8}
    $$

    とする．

    $A_t$ は時間積分によって構成されるため，連続な適合過程である．また，$\lambda_t^{\mathbb Q}\geq0$ より単調非減少であり，$A_0=0$ を満たす．連続な適合過程は予測可能であるため，$A_t$ は予測可能な増加過程となる．

2. 真のマルチンゲール性の確認

    仮定1.2より，補償過程 $A_t$ に対して，

    $$
    M_t^{N,\mathbb Q}:=N_t-A_t
    $$

    は局所マルチンゲールである．ここで，真のマルチンゲールであることを確認する．

    任意の有限な定数 $T>0$ に対して，仮定1.2の可積分性条件より，

    $$
    \mathbb E^{\mathbb Q}[A_T]<\infty
    \tag{2.9}
    $$

    である．

    また，$N_t\in\{0,1\}$ であり，$A_t$ は単調非減少であるため，任意の $t\in[0,T]$ に対して，

    $$
    \begin{aligned}
    |M_t^{N,\mathbb Q}|
    &=|N_t-A_t|\\
    &\leq N_t+A_t\\
    &\leq1+A_T
    \end{aligned}
    \tag{2.10}
    $$

    となる．したがって，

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

    である．

    よって，任意の有限時間区間 $[0,T]$ において，停止時刻で評価した $M_t^{N,\mathbb Q}$ の族は一様可積分である．したがって，局所マルチンゲール $M_t^{N,\mathbb Q}$ は真のマルチンゲールとなり，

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

    が成立する．

以上より，式(2.6)の分解が得られる．

$$
\tag*{$\square$}
$$


### 2.1.3 微分形式

増分を表す記法として，

$$
dN_t=dM_t^{N,\mathbb Q}+\lambda_t^{\mathbb Q}\,dt
\tag{2.13}
$$

すなわち，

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

と書くことができる．


## 2.2 株価過程の SDE

### 2.2.1 重要な定義と補題

**定義2.6（有限変動）**

確率過程 $X_t$ のサンプルパス $X_t(\omega)$ が，任意の有限な時間区間 $[0,T]$ において有限変動を持つとは，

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

がほとんど確実に成立することをいう．ここで，$\Pi=\{0=t_0<t_1<\cdots<t_n=T\}$ は $[0,T]$ の分割であり，$\sup_{\Pi}$ はすべての有限分割についての上限を表す．

**例（絶対連続な過程）**

$$
X_t=X_0+\int_0^t f_u\,du
$$

について，$\int_0^T|f_u|\,du<\infty$ であれば，

$$
\operatorname{Var}_{[0,T]}(X)
=
\int_0^T|f_u|\,du
<\infty
$$

となり，このような過程は有限変動過程である．


**定義2.7（2次変動）**

連続な過程 $X_t$ の2次変動 $[X]_t$ は，分割の幅をゼロに近づけたときの増分の二乗和の極限として定義される．すなわち，

$$
[X]_t
=
\lim_{|\Pi|\to0}
\sum_{i=1}^{n}
\left(
X_{t_i}-X_{t_{i-1}}
\right)^2
$$

である．ここで，$|\Pi|=\max_i(t_i-t_{i-1})$ は分割の幅を表し，確率過程については通常，この極限を確率収束の意味で考える．

2つの連続な過程 $X_t,Z_t$ の共変動 $[X,Z]_t$ は，

$$
[X,Z]_t
=
\lim_{|\Pi|\to0}
\sum_{i=1}^{n}
\left(X_{t_i}-X_{t_{i-1}}\right)
\left(Z_{t_i}-Z_{t_{i-1}}\right)
$$

によって定義される．


**補題2.1**

連続有限変動過程 $X_t$ の2次変動は0になる．

**証明：**

有限変動の定義より，

$$
\sum_{i=1}^{n}
\left|
X_{t_i}-X_{t_{i-1}}
\right|
\leq
\operatorname{Var}_{[0,T]}(X)
$$

である．したがって，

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

$X_t$ は連続であるため，分割の幅をゼロに近づけると，

$$
\max_i
\left|
X_{t_i}-X_{t_{i-1}}
\right|
\longrightarrow 0
$$

となる．一方，$\operatorname{Var}_{[0,T]}(X)$ は有限である．よって，

$$
\boxed{[X]_t=0}
$$

が成立する．

さらに，連続有限変動過程 $X_t$ と連続な過程 $Z_t$ の共変動についても，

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

$Z_t$ の連続性から，右辺は分割の幅をゼロに近づけるとゼロになる．したがって，

$$
\boxed{[X,Z]_t=0}
$$

である．

以上より，連続有限変動過程は，それ自身の2次変動も，他の連続過程との共変動もゼロとなる．

$$
\tag*{$\square$}
$$


**補題2.2（積の公式）**

2つの半マルチンゲール $X_t,Z_t$ について，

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

が成立する．

**証明：**

2つの過程 $X_t,Z_t$ について，任意の時刻 $t_{i-1}<t_i$ に対し，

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

という恒等式が成立する．

これを分割に沿って足し合わせると，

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

となる．ここで，

$$
\Delta X_i=X_{t_i}-X_{t_{i-1}},
\qquad
\Delta Z_i=Z_{t_i}-Z_{t_{i-1}}
$$

とした．

分割の幅をゼロに近づけると，第1項と第2項はそれぞれ確率積分に収束し，第3項は共変動 $[X,Z]_t$ に収束する．したがって，確率過程の積について，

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

が成立する．ここで，$X_{u-}$ は時刻 $u$ の直前の値を表す．ジャンプを持つ過程については，積分の被積分過程に左極限を用いることで，時刻 $u$ におけるジャンプを積分に正しく反映させる．

$$
\tag*{$\square$}
$$


### 2.2.2 リスク中立条件

式(2.14)を仮定1.5の株価過程のSDEに代入すると，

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

有限変動部分をまとめると，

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

ここで，リスク中立測度 $\mathbb Q$ のもとで配当を含む株式の割引価値過程は局所マルチンゲールとなることから，補題2.3が成立する．

**補題2.3**

割引過程を

$$
D_{t\wedge\tau}
=
\exp\left(
-\int_0^{t\wedge\tau}(r_u-q_u)\,du
\right)
\tag{2.16}
$$

と定義し，

$$
Y_t
=
D_{t\wedge\tau}S_{t\wedge\tau}
\tag{2.17}
$$

とおく．このとき，リスク中立測度 $\mathbb Q$ のもとで $Y_t$ は局所マルチンゲールである．


### 2.2.3 ドリフトの導出

割引過程 $D_{t\wedge\tau}$ は，時間積分を指数関数に代入した過程である．したがって，連続であり，デフォルト前には，

$$
dD_t
=
-(r_t-q_t)D_t\,dt
\tag{2.18}
$$

を満たす．また，有限な時間区間で $r_t-q_t$ が時間積分可能であれば，$D_{t\wedge\tau}$ は有限変動過程である．

一方，$S_{t\wedge\tau}$ は連続部分に加えてデフォルト時にジャンプを持つが，半マルチンゲールである．有限変動過程と半マルチンゲールの共変動はゼロとなるため，

$$
[D_{\cdot\wedge\tau},S_{\cdot\wedge\tau}]_t=0
\tag{2.19}
$$

である．

したがって，補題2.2を適用すると，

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

ここで，$Y_{u-}=D_uS_{u-}$ であるから，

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

となる．

式(2.15)において，$S_{u-}$ に $D_u$ を乗じると，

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

ここで，確率積分部分を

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

とおく．確率積分の被積分過程が局所可積分性の条件を満たすため，$L_t$ は局所マルチンゲールである．

また，有限変動部分を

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

とおく．被積分関数が時間積分可能であるという条件のもとで，$B_t$ は連続有限変動過程である．

すると，式(2.22)は，

$$
Y_t=Y_0+L_t+B_t
\tag{2.25}
$$

と表される．

ここで，命題2.2が成立する．

**命題2.2**

$$
\boxed{
B_t=0\qquad\text{a.s.}
}
\tag{2.26}
$$

**証明：**

補題2.3より $Y_t$ は局所マルチンゲールであり，$L_t$ も局所マルチンゲールである．したがって，局所マルチンゲールの差

$$
B_t=Y_t-Y_0-L_t
$$

も局所マルチンゲールである．

一方，$B_t$ は連続有限変動過程である．補題2.1より，連続有限変動過程の2次変動はゼロであるから，

$$
[B]_t=0
\tag{2.27}
$$

となる．

ここで，連続局所マルチンゲール $B_t$ については，

$$
B_t^2-[B]_t
$$

も局所マルチンゲールとなる．したがって，式(2.27)を代入すると，$B_t^2$ も局所マルチンゲールとなる．

さらに，局所化によって有界な局所マルチンゲールに停止させることを考える．局所マルチンゲール $B_t$ に対して，停止時刻列 $(\rho_n)$ を適切に選び，$B_{t\wedge\rho_n}$ が有界マルチンゲールとなるようにする．このとき，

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

である．ここでは $B_0=0$ を用いた．

よって，

$$
B_{t\wedge\rho_n}=0
\qquad\text{a.s.}
$$

である．停止時刻列を局所化の極限に近づけると，

$$
\boxed{B_t=0\qquad\text{a.s.}}
$$

を得る．すなわち，連続有限変動局所マルチンゲールは定数過程である．

$$
\tag*{$\square$}
$$

命題2.2より，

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

がすべての $t$ についてほとんど確実に成立する．

この積分は時間に関する絶対連続関数である．絶対連続関数がすべての時刻でゼロであれば，その導関数はルベーグ測度に関してほとんど至るところでゼロとなる．したがって，

$$
Y_{t-}
\left(
\mu_t-\eta\lambda_t^{\mathbb Q}
-r_t+q_t
\right)
=0
\tag{2.30}
$$

がデフォルト前の $dt\otimes d\mathbb Q$-a.e. で成立する．

デフォルト前には $S_{t-}>0$ であり，また割引過程 $D_t>0$ であるため，

$$
Y_{t-}=D_tS_{t-}>0
$$

である．よって，

$$
\mu_t-\eta\lambda_t^{\mathbb Q}-r_t+q_t=0
$$

がデフォルト前の $dt\otimes d\mathbb Q$-a.e. で成立する．

したがって，

$$
\mu_t=r_t-q_t+\eta\lambda_t^{\mathbb Q}
\qquad (t<\tau)
$$

すなわち，

$$
\boxed{
\mu_t
=
r_t-q_t+\eta p_t
\qquad (t<\tau)
}
\tag{2.31}
$$

となる．


### 2.2.4 リスク中立測度のもとでの株価過程

以上より，式(2.31)を仮定1.5の株価過程のSDEに代入すると，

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

微分形式では，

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

と表される．

また，式(2.14)を式(2.33)に代入すれば，デフォルト前の有限変動部分について，

$$
\eta p_t\,dt-\eta p_t\,dt=0
$$

となるため，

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

を得る．

# 3 転換社債の価格評価条件の導出

本セクションでは，Section 1で設定した仮定と価格上下限制約を用い，転換社債価格 $V$ が満たす価格評価条件を導出する．まず，割引累積ゲイン過程の微分形から価格作用素を導出し，停止時刻に関する期待値の関係を得る．次に，各行使領域における最適行使条件を用いて価格評価不等式を導出し，継続領域における価格評価PDEと合わせて最終的な価格評価条件を示す．

## 3.1 割引累積ゲイン過程と価格作用素

無リスク資産の価格過程を

$$
B_t=\exp\left(\int_0^t r_u\,du\right)
$$

とする．また，デフォルト前の転換社債価値とデフォルト時の回収金を考慮した割引累積ゲイン過程を，

$$
\overline G_t
=
\frac{\mathbf 1_{\{t<\tau\}}V(S_t,t)}{B_t}
+
\int_0^t\frac{H(S_{u-})}{B_u}\,dN_u
$$

と定義する．第1項はデフォルト前の転換社債価値を割り引いたものであり，第2項はデフォルト時の回収金を支払時点で割り引いたものである．

まず，デフォルト前の株価過程は

$$
dS_t
=
S_{t-}(r_t-q_t+\eta p_t)\,dt
+\sigma S_{t-}\,dW_t^{\mathbb Q}
$$

である．したがって，仮定1.1より$V(S_t,t)\in C^{1,2}$で， $V(S_t,t)$ に伊藤公式を適用すると，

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

となる．ここで，割引価格について積の公式を適用する．

$$
d(B_t^{-1})=-r_tB_t^{-1}\,dt
$$

であり，$B_t^{-1}$ は有限変動過程であるため，$dV(S_t,t)$ との二次変動項はゼロである.
（補題2.1） 

よって，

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

を得る．

一方，デフォルト時刻 $\tau$ において，第1項は $V(S_{\tau-},\tau)/B_\tau$ だけ減少し，第2項は $H(S_{\tau-})/B_\tau$ だけ増加する．したがって，割引累積ゲイン過程のデフォルト時のジャンプは，

$$
\Delta\overline G_\tau
=
\frac{H(S_{\tau-})-V(S_{\tau-},\tau)}{B_\tau}
$$

である．以上より，割引累積ゲイン過程の微分形は，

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

となる．

ここで，式（2.14）のDoob–Meyer分解

$$
dN_t=dM_t^{N,\mathbb Q}
+p_t\mathbf 1_{\{t\le\tau\}}\,dt
$$

を式 (3.3) に代入する．このとき，デフォルト計数過程の補償過程から生じるドリフト項は，

$$
\frac{\mathbf 1_{\{t\le\tau\}}}{B_t}
p_t\bigl[H(S_{t-})-V(S_{t-},t)\bigr]\,dt
$$

である．これを式 (3.3) のドリフト項に加えると，割引累積ゲイン過程は，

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

と表される．ここで，価格作用素を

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

と定義した．なお，$p_t$ は仮定1.2で定義したデフォルト強度過程である．

## 3.2 停止時刻に関する期待値の関係

時刻 $t<\tau$ について，有界停止時刻 $\rho\ge t$ を考える．式 (3.4) を時刻 $t$ から $\rho$ まで積分すると，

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

となる．

式 (3.6) の2つの確率積分が真のマルチンゲールとなるための可積分性条件を仮定する．このとき，両確率積分の時刻 $t$ に関する条件付き期待値はゼロである．したがって，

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

を得る．

時刻 $t$ にはデフォルトが発生していないため，

$$
\overline G_t=\frac{V(S_t,t)}{B_t}
$$

である．また，デフォルトは一度だけ発生するため，停止時刻 $\rho$ における割引累積ゲイン過程は，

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

と表される．

ここで，割引因子を

$$
D(t,u):=\frac{B_t}{B_u}
=\exp\left(-\int_t^u r_v\,dv\right)
$$

と定義する．式 (3.7) に式 (3.8) を代入し，両辺に $B_t$ を乗じると，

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

右辺の積分では，デフォルト後に被積分関数がゼロとなる．したがって，積分区間を $[t,\rho\wedge\tau]$ と書き換えることができ，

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

を得る．

式 (3.9) は，時刻 $t$ から停止時刻 $\rho$ までCBを保有した場合の将来価値と現在価値との差を，価格作用素の割引累積期待値として表したものである．以下では，この期待値恒等式とSection 1の価格上下限制約

$$
L(S_t)\le V(S_t,t)\le U(S_t),
\tag{3.10}
$$

ただし，

$$
L(S)=\max(B_P,\kappa S),
\qquad
U(S)=\max(B_C,\kappa S)
$$

を用いて，価格評価条件を導出する．

## 3.3 継続領域

$$
L(S_t)<V(S_t,t)<U(S_t)
$$

が成立する領域を継続領域とする．この領域では，投資家によるプット権・転換権の行使も，発行体によるコール権の行使も行われない．したがって，一般的なデリバティブの価格評価と同様に，リスク中立評価のもとで，継続領域から退出するまでの割引累積ゲイン過程は局所マルチンゲールとなる．

式 (3.4) において，確率積分の項は局所マルチンゲールである．したがって，有限変動部分

$$
A_t:=
\int_0^t
\frac{\mathbf 1_{\{u\le\tau\}}}{B_u}
\mathcal F_u[V](S_{u-},u)\,du
$$

も局所マルチンゲールとなる．連続な有限変動局所マルチンゲールは定数過程であるため，

$$
dA_t=0
$$

でなければならない．よって，デフォルト前の継続領域では，

$$
\boxed{
\mathcal F_t[V](S_t,t)=0
}
\tag{3.11}
$$

が成立する．

## 3.4 下側障害への接触領域

$$
V(S_t,t)=L(S_t)<U(S_t)
$$

が成立する領域を考える．この領域では，投資家にとって直ちにプット権または転換権を行使することが最適である．したがって，任意の有界停止時刻 $\rho\ge t$ に対して，

$$
\begin{aligned}
L(S_t)\ge
\mathbb E_t^{\mathbb Q}\left[
D(t,\rho)V(S_\rho,\rho)\mathbf 1_{\{\rho<\tau\}}
+D(t,\tau)H(S_{\tau-})\mathbf 1_{\{\tau\le\rho\}}
\right]
\end{aligned}
$$

が成立する．ここで $V(S_t,t)=L(S_t)$ であるため，式 (3.9) より，

$$
\mathbb E_t^{\mathbb Q}\left[
\int_t^{\rho\wedge\tau}
D(t,u)\mathcal F_u[V](S_{u-},u)\,du
\right]\le0
\tag{3.12}
$$

を得る．

**命題 3.1**

下側障害への接触領域の内部では，

$$
\boxed{
\mathcal F_t[V](S_t,t)\le0
}
\tag{3.13}
$$

が成立する．

**証明：**

下側障害への接触領域を

$$
\mathcal C_L
:=
\left\{
(S,t)\in\mathcal D:
V(S,t)=L(S)
\right\}
$$

と定義する．ここで，$\mathcal D$ は価格関数 $V$ の定義域である．

背理法により，$\mathcal C_L$ の内部にある任意の点 $(S_0,t_0)$ において，

$$
a
:=
\mathcal F_{t_0}[V](S_0,t_0)>0
$$

と仮定する．

まず，$(S_0,t_0)$ が $\mathcal C_L$ の内部にあることから，ある $r_1>0$ が存在し，

$$
\sqrt{(S-S_0)^2+(u-t_0)^2}<r_1
$$

を満たす任意の $(S,u)\in\mathcal D$ に対して，

$$
V(S,u)=L(S)
$$

が成立する．すなわち，$(S_0,t_0)$ の十分小さな近傍では，CB価格が下側障害に接触し続ける．

一方，価格作用素を

$$
f(S,u):=\mathcal F_u[V](S,u)
$$

とおく．仮定より，

$$
f(S_0,t_0)=a>0
$$

である．ここで，$f$ の $(S_0,t_0)$ における連続性を用いる．任意の $\varepsilon>0$ に対して，ある $r_2>0$ が存在し，

$$
\sqrt{(S-S_0)^2+(u-t_0)^2}<r_2
$$

を満たす任意の $(S,u)\in\mathcal D$ に対して，

$$
\left|
f(S,u)-f(S_0,t_0)
\right|<\varepsilon
$$

が成立する．特に，$\varepsilon=a/2$ と選べば，

$$
\left|
f(S,u)-a
\right|<\frac{a}{2}
$$

となるため，

$$
f(S,u)>\frac{a}{2}>0
$$

が成立する．したがって，価格作用素の連続性により，$(S_0,t_0)$ の十分小さな近傍では，価格作用素が正であり続ける．

以上の二つの近傍条件を同時に満たすように，

$$
r:=\min\{r_1,r_2\}
$$

とおき，近傍 $\mathcal N$ を

$$
\mathcal N
:=
\left\{
(S,u)\in\mathcal D:
\sqrt{(S-S_0)^2+(u-t_0)^2}<r
\right\}
$$

と定義する．この定義から，任意の $(S,u)\in\mathcal N$ に対して，

$$
\boxed{
\begin{aligned}
V(S,u)&=L(S),\\
\mathcal F_u[V](S,u)&>\frac{a}{2}>0
\end{aligned}
}
$$

が同時に成立する．すなわち，$\mathcal N$ は下側障害への接触領域に含まれるとともに，その内部では価格作用素が正となる開近傍である．

次に，この近傍からの退出時刻を

$$
\tau_{\mathcal N}
:=
\inf\left\{
u\ge t_0:
(S_{u\wedge\tau},u)\notin\mathcal N
\right\}
$$

と定義する．さらに，十分小さな定数 $\delta>0$ に対して，

$$
\rho:=\tau_{\mathcal N}\wedge(t_0+\delta)
$$

とする．この $\rho$ は有界停止時刻である．また，$t_0<\tau$ であり，デフォルト前の株価過程は連続である．したがって，初期状態 $(S_0,t_0)$ が $\mathcal N$ の内部にあることから，

$$
\rho\wedge\tau>t_0
$$

がほとんど確実に成立する．

$\rho\wedge\tau$ までの区間では，株価と時刻の組 $(S_{u-},u)$ は $\mathcal N$ 内にとどまる．したがって，$\mathcal N$ の定義より，

$$
\mathcal F_u[V](S_{u-},u)>\frac{a}{2}>0
$$

が成立する．また，割引因子 $D(t_0,u)$ は正である．よって，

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

がほとんど確実に成立する．ここで，最後の不等式は，$\rho\wedge\tau>t_0$ と割引因子の正値性による．

したがって，この積分の条件付き期待値も正となる．これは式 (3.12) に矛盾する．

ゆえに，背理法の仮定は誤りであり，下側障害への接触領域の内部では，

$$
\boxed{
\mathcal F_t[V](S_t,t)\le0
}
$$

が成立する．
$$
\tag*{$\square$}
$$



## 3.5 上側障害への接触領域

$$
L(S_t)<V(S_t,t)=U(S_t)
$$

が成立する領域を考える．この領域では，発行体にとって直ちにコール権を行使することが最適である．したがって，任意の有界停止時刻 $\rho\ge t$ に対して，

$$
\begin{aligned}
U(S_t)\le
\mathbb E_t^{\mathbb Q}\left[
D(t,\rho)V(S_\rho,\rho)\mathbf 1_{\{\rho<\tau\}}
+D(t,\tau)H(S_{\tau-})\mathbf 1_{\{\tau\le\rho\}}
\right]
\end{aligned}
$$

が成立する．ここで $V(S_t,t)=U(S_t)$ であるため，式 (3.9) より，

$$
\mathbb E_t^{\mathbb Q}\left[
\int_t^{\rho\wedge\tau}
D(t,u)\mathcal F_u[V](S_{u-},u)\,du
\right]\ge0
\tag{3.14}
$$

を得る．


**命題 3.2**

上側障害への接触領域の内部では，

$$
\boxed{
\mathcal F_t[V](S_t,t)\ge0
}
\tag{3.15}
$$

が成立する．

**証明**

背理法により，上側障害への接触領域の内部にある任意の点 $(S_0,t_0)$ で，

$$
a
:=
\mathcal F_{t_0}[V](S_0,t_0)<0
$$

と仮定する．

命題 3.1 の証明と同様に，$(S_0,t_0)$ が上側障害への接触領域の内部にあること，および価格作用素の連続性から，ある開近傍 $\mathcal N$ を選ぶことができる．この近傍は，上側障害への接触領域に含まれ，かつ，任意の $(S,u)\in\mathcal N$ に対して，

$$
V(S,u)=U(S),
\qquad
\mathcal F_u[V](S,u)<\frac{a}{2}<0
$$

が同時に成立するように選ぶ．

この近傍からの退出時刻を

$$
\tau_{\mathcal N}
:=
\inf\left\{
u\ge t_0:
(S_{u\wedge\tau},u)\notin\mathcal N
\right\}
$$

とし，十分小さな定数 $\delta>0$ に対して，

$$
\rho:=\tau_{\mathcal N}\wedge(t_0+\delta)
$$

とする．命題 3.1 の証明と同様に，$\rho$ は有界停止時刻であり，

$$
\rho\wedge\tau>t_0
$$

がほとんど確実に成立する．したがって，

$$
\mathcal F_u[V](S_{u-},u)<\frac{a}{2}<0
$$

が積分区間内で成立する．割引因子 $D(t_0,u)$ は正であるため，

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

となる．よって，この積分の条件付き期待値も負となり，式 (3.14) に矛盾する．

ゆえに，

$$
\mathcal F_t[V](S_t,t)\ge0
$$

が成立する．
$$
\tag*{$\square$}
$$



## 3.6 価格上下限が一致する領域

価格上下限が一致する領域，

$$
L(S_t)=U(S_t)
$$

を考える．このとき，仮定1.3の価格上下限制約

$$
L(S_t)\le V(S_t,t)\le U(S_t)
$$

より，

$$
\boxed{
V(S_t,t)=L(S_t)=U(S_t)
}
\tag{3.16}
$$

が直接従う．この領域では価格上下限が一致して価格が一意に定まるため，価格作用素に対する符号条件を別途導く必要はない．

## 3.7 最終的な価格評価条件

以上より，転換社債価格 $V$ が満たす価格評価条件は，価格上下限が異なる領域 $L(S_t)<U(S_t)$ では，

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

一方，価格上下限が一致する領域 $L(S_t)=U(S_t)$ では，

$$
\boxed{
V(S_t,t)=L(S_t)=U(S_t)
}
\tag{3.18}
$$

であり，価格作用素の符号条件は課さない．

以上が，Section 1で設定した仮定と価格上下限制約の下で得られる転換社債価格の評価条件である．

# 4 転換社債価格評価モデルの数値解析

このセクションでは，セクション3で導出した転換社債（CB）の価格評価条件に基づき，有限差分法を用いて価格 $V(S,t)$ を求める数値解析手法を導出する．

本モデルでは，継続領域において価格評価PDEが成立し，PutおよびConversionの行使に対応する下側障害，ならびにCallの行使に対応する上側障害によって価格が制約される．したがって，数値解析では，価格評価PDEを単純に解くだけでなく，これらの障害条件を同時に満たす数値解を求める必要がある．

本セクションでは，まず株価方向および時間方向に計算格子を設定し，価格評価条件を有限差分近似する．次に，完全陰解法によって各時間ステップの価格評価問題を連立一次方程式に変換し，障害条件を組み込んだ相補性問題として定式化する．最後に，Projected Successive Over-Relaxation（PSOR）法を用いて，各時間ステップの数値解を求めるアルゴリズムを導出する．

## 4.1 数値解析の基本方針

### 4.1.1 離散化の対象

セクション3で導出した価格評価条件を，有限個の株価格格子点および時間格子点上で近似する．数値計算では，デフォルト前の価格評価作用素を株価格子点上で評価するため，連続変数 $S$ を格子変数 $S_i$ に置き換える．また，時間変数 $t$ についても，時間格子点 $t_n$ 上で評価する．

セクション2で定義したデフォルト強度は，デフォルト前の株価に依存する．そこで，数値計算において株価格子点 $S_i$ で評価したデフォルト強度を，

$$
p_i:=\theta+\frac{c}{S_i^b}
$$

と表す．これは，セクション2で定義したデフォルト強度 $p_t$ を，株価格子点 $S_i$ において評価したものであり，新たな確率過程を定義するものではない．

同様に，時間依存する無リスク金利および配当利回りについて，

$$
r_n:=r(t_n),\qquad q_n:=q(t_n)
$$

と表す．

なお，セクション3では，デフォルト前の株価過程における左極限を明示するため，株価を $S_{t-}$ と表記した．一方，数値計算では，デフォルト前の価格評価問題を株価と時間の関数として離散化するため，状態変数を $S$ と表記し，格子点 $S_i$ で評価する．これは表記上の簡略化であり，デフォルト時の株価ジャンプや回収額の定義を変更するものではない．

### 4.1.2 有限差分法と完全陰解法

価格関数は株価 $S$ と時間 $t$ の2変数関数であるため，株価方向および時間方向を有限個の格子点に分割し，各格子点における価格を未知数として求める．

時間方向には完全陰解法（Fully Implicit Scheme）を用いる．完全陰解法では，時間ステップの更新後に対応する未知価格を用いて株価方向の微分項を近似するため，各時間ステップで連立一次方程式を解くことになる．

さらに，価格には下側障害および上側障害が課されるため，この連立一次方程式は二重障害問題として解く必要がある．本セクションでは，その数値解法としてPSOR法を採用する．

## 4.2 計算格子の設定

### 4.2.1 株価方向の離散化

株価 $S$ は連続変数であるが，数値計算では有限の範囲に制限する．そこで，

$$
S_{\min}\leq S\leq S_{\max}
$$

という計算領域を設定する．ただし，デフォルト強度が $S\to0$ で発散する可能性があるため，

$$
S_{\min}>0
$$

とする．

この範囲を $M$ 個の等間隔に分割し，株価格子を

$$
\boxed{
S_i=S_{\min}+i\Delta S,
\qquad i=0,1,\ldots,M
}
\tag{4.1}
$$

と定義する．ここで，

$$
\Delta S=\frac{S_{\max}-S_{\min}}{M}
$$

である．

各格子点 $S_i$ におけるCB価格を，

$$
V_i(t):=V(S_i,t)
$$

と表す．

### 4.2.2 時間方向の離散化

満期を $T$ とし，時間方向を $N$ 個の等間隔に分割する．時間格子を，

$$
\boxed{
t_n=n\Delta t,
\qquad n=0,1,\ldots,N
}
\tag{4.2}
$$

と定義する．ここで，

$$
\Delta t=\frac{T}{N}
$$

である．

時刻 $t_n$ における株価格子点 $S_i$ 上のCB価格を，

$$
\boxed{
V_i^n:=V(S_i,t_n)
}
\tag{4.3}
$$

と表す．

満期 $T=t_N$ における価格を与え，時間を逆向きに進めることで，時刻 $t_0=0$ における価格を求める．したがって，計算順序は，

$$
n=N-1,N-2,\ldots,0
$$

となる．

## 4.3 価格評価条件の有限差分近似

### 4.3.1 差分近似

各時間ステップ $n$ において，時刻 $t_n$ の価格 $V_i^n$ を未知数とし，既に求められている時刻 $t_{n+1}$ の価格 $V_i^{n+1}$ を既知数として扱う．

時間微分には後退差分を用いる．したがって，

$$
\boxed{
\frac{\partial V}{\partial t}(S_i,t_n)
\approx
\frac{V_i^{n+1}-V_i^n}{\Delta t}
}
\tag{4.4}
$$

となる．

株価方向の一次微分および二次微分には，それぞれ中心差分を用いる．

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

これらの近似を用いることで，価格評価条件を各格子点における代数的な関係に変換する．

なお，中心差分による空間離散化は，解が十分に滑らかな領域では二次精度となる．ただし，障害関数との接触点や行使領域の境界では価格関数の滑らかさが失われる可能性があるため，この精度が計算領域全体で保証されるわけではない．

## 4.4 完全陰解法による連立一次方程式の導出

### 4.4.1 係数の定義

株価格子点 $S_i$ および時間格子点 $t_n$ において，価格評価作用素の係数を次のように定義する．

$$
a_i:=\frac{1}{2}\sigma^2S_i^2
$$

$$
\mu_i^n:=(r_n-q_n+\eta p_i)S_i
$$

$$
\gamma_i^n:=r_n+p_i
$$

また，デフォルト時回収額の株価格子点における評価値を，

$$
H_i:=H(S_i)
$$

とする．ここで，$p_i$ は4.1.1で定義したデフォルト強度の数値評価値である．

これらを用いると，セクション3で導出した価格評価PDEの格子点 $(S_i,t_n)$ における評価式は，

$$
0=
\frac{\partial V}{\partial t}
+a_i\frac{\partial^2V}{\partial S^2}
+\mu_i^n\frac{\partial V}{\partial S}
-\gamma_i^n V+p_iH_i
$$

と表せる．

### 4.4.2 差分近似の代入

式 (4.4)，式 (4.5) および式 (4.6) を代入すると，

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

を得る．

ここで，時刻 $t_n$ の未知価格に関する項を左辺にまとめると，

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

となる．

### 4.4.3 三重対角行列による表現

式 (4.8) を簡潔に表すため，次の係数を定義する．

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

すると，式 (4.8) は，

$$
\boxed{
A_i^nV_{i-1}^n+B_i^nV_i^n+C_i^nV_{i+1}^n=d_i^n
}
\tag{4.10}
$$

となる．

この関係をすべての内部格子点 $i=1,\ldots,M-1$ についてまとめると，

$$
\boxed{
\mathbf A^n\mathbf V^n=\mathbf d^n
}
\tag{4.11}
$$

という連立一次方程式を得る．ここで，未知ベクトルは，

$$
\mathbf V^n=
\begin{pmatrix}
V_1^n\\
V_2^n\\
\vdots\\
V_{M-1}^n
\end{pmatrix}
$$

であり，係数行列は三重対角行列，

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

である．右辺ベクトルは，

$$
\mathbf d^n=
\begin{pmatrix}
d_1^n\\
d_2^n\\
\vdots\\
d_{M-1}^n
\end{pmatrix}
$$

となる．

この行列表現では，計算領域の両端に位置する $V_0^n$ および $V_M^n$ は未知ベクトルに含めていない．したがって，境界値を与えたうえで，その寄与を右辺ベクトルに反映する必要がある．具体的な処理は4.8.4で示す．

## 4.5 離散化された二重障害問題

### 4.5.1 離散化された障害関数

セクション3で定義した下側障害関数および上側障害関数を，株価格子点 $S_i$ で評価する．

$$
L_i:=L(S_i),\qquad U_i:=U(S_i)
$$

とする．したがって，各時間ステップの数値解は，

$$
\boxed{
L_i\leq V_i^n\leq U_i
}
\tag{4.12}
$$

を満たす必要がある．

### 4.5.2 離散化された価格評価作用素の残差

式 (4.10) の左辺と右辺の差を残差として定義する．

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

この残差と，セクション3で定義した価格評価作用素との関係を確認する．

式 (4.7) の右辺を，差分近似された価格評価作用素の評価値とする．これを $\mathcal F_i^n$ と表すと，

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

となる．式 (4.9) および式 (4.13) の定義から，

$$
\boxed{
R_i^n=-\mathcal F_i^n
}
\tag{4.15}
$$

が成立する．

したがって，セクション3で導出した価格評価作用素の符号条件は，離散化された残差について，次のように表される．

- 継続領域では $R_i^n=0$．
- 下側障害への接触では $R_i^n\geq0$．
- 上側障害への接触では $R_i^n\leq0$．

ここで，残差の符号は，価格評価作用素の符号を反転したものであることに注意する．

### 4.5.3 相補性条件

まず，下側障害と上側障害が異なる場合，すなわち $L_i<U_i$ では，数値解は次の条件を満たす．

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

この条件は，価格が障害関数の範囲内にあり，いずれの障害にも接触していない場合には価格評価PDEを満たし，下側障害または上側障害に接触した場合には，それぞれ対応する残差の符号条件を満たすことを表している．

これらの条件は，次の2つの非負変数を導入することで，相補性条件として表現できる．

$$
\lambda_i^L\geq0,\qquad
\lambda_i^U\geq0
$$

これらを用いて，

$$
\boxed{
R_i^n=\lambda_i^L-\lambda_i^U
}
\tag{4.17}
$$

とする．さらに，

$$
\boxed{
\lambda_i^L(V_i^n-L_i)=0
}
\tag{4.18}
$$

および，

$$
\boxed{
\lambda_i^U(U_i-V_i^n)=0
}
\tag{4.19}
$$

を課す．

式 (4.18) は，価格が下側障害に接触していない場合には $\lambda_i^L=0$ となり，下側障害に接触している場合にのみ下側の制約が残差に影響することを表す．式 (4.19) は，上側障害について同様の関係を表す．

なお，$L_i=U_i$ の場合には，価格制約から $V_i^n=L_i=U_i$ が定まる．この場合，価格は共通の障害値に固定され，残差に符号条件は課されない．また，式 (4.17) から式 (4.19) による乗数表現では，両障害が一致する格子点において乗数の分解は一意に定まらない．したがって，この格子点は $L_i<U_i$ の場合とは区別して扱い，価格を共通の障害値に固定する．

以上より，各時間ステップでは，$L_i<U_i$ の格子点について式 (4.12)，式 (4.17)，式 (4.18) および式 (4.19) を満たし，$L_i=U_i$ の格子点については $V_i^n=L_i$ を満たす価格ベクトルを求めればよい．

## 4.6 PSOR法による数値解の計算

### 4.6.1 PSOR法の基本的な考え方

式 (4.11) は，障害条件がなければ，三重対角行列に対する直接法などで解くことができる．しかし，本モデルでは，式 (4.12) の上下限制約と，式 (4.16) の残差に関する条件を同時に満たす必要がある．

そこで，Projected Successive Over-Relaxation（PSOR）法を用いる．

PSOR法は，逐次過緩和法（SOR法）の更新操作に，上下限制約への射影操作を組み合わせた反復解法である．各反復において，価格を更新した後，障害関数が定める区間に射影することで，価格制約を満たす候補解を得る．この操作を繰り返し，相補性条件を満たす解への収束を目指す．

### 4.6.2 更新式の導出

式 (4.13) の残差をゼロにするように，格子点 $i$ における価格を更新することを考える．他の格子点の価格を固定した場合，

$$
R_i^n=
A_i^nV_{i-1}^n
+B_i^nV_i^n
+C_i^nV_{i+1}^n
-d_i^n
$$

である．これを $V_i^n$ について解くと，

$$
V_i^n=
\frac{
d_i^n-A_i^nV_{i-1}^n-C_i^nV_{i+1}^n
}{B_i^n}
$$

となる．

SOR法では，この更新に緩和係数 $\omega$ を導入する．一般に，

$$
0<\omega<2
$$

の範囲で設定するが，この範囲だけでPSOR法の収束が保証されるわけではない．収束には，係数行列の性質も関係する．その条件については4.6.4で検討する．

反復回数を $k$ とし，反復 $k+1$ における更新後の価格を $V_i^{(k+1)}$ と表す．逐次更新では，既に更新された格子点には反復 $k+1$ の値を，まだ更新されていない格子点には反復 $k$ の値を用いる．

このとき，射影前の更新値を，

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

と定義する．ここで，$\widetilde d_i^n$ は境界値の寄与を反映した右辺である．境界値の取り扱いは4.8.4で示す．また，$V_{i-1}^{(k+1)}$ は既に更新された格子点の値を表し，$V_{i+1}^{(k)}$ はまだ更新されていない格子点の値を表す．

次に，価格が上下の障害関数の範囲内に収まるように射影する．射影演算を，

$$
\boxed{
\Pi_{[L_i,U_i]}(x)
=
\min\{U_i,\max(L_i,x)\}
}
\tag{4.21}
$$

と定義する．

これを式 (4.20) に適用すると，PSOR法の更新式は，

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

となる．

すなわち，更新値が下側障害を下回った場合には $L_i$ に，上側障害を上回った場合には $U_i$ に修正する．障害関数の範囲内にある場合には，SOR法による更新値をそのまま採用する．なお，$L_i=U_i$ の格子点では，この射影によって価格が共通の障害値に固定される．

### 4.6.3 PSOR法の反復アルゴリズム

各時間ステップ $n$ について，次の反復計算を行う．

**Step 1：初期値の設定**

反復の初期値として，前の時間ステップで得られた価格を用いる．

$$
V_i^{(0)}=V_i^{n+1}
$$

ただし，初期値が障害関数の範囲外にある場合には，初期値を射影して，

$$
V_i^{(0)}
=
\Pi_{[L_i,U_i]}(V_i^{n+1})
$$

とする．

**Step 2：格子点ごとの価格更新**

内部格子点 $i=1,\ldots,M-1$ について，式 (4.20) および式 (4.22) を用いて価格を順次更新する．

**Step 3：収束判定**

反復前後の価格ベクトルの差を用いて，反復解の更新量を確認する．例えば，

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

を満たした場合に，反復解の更新量が許容誤差以下になったと判定する．ここで，$\varepsilon>0$ は収束判定に用いる許容誤差である．

ただし，この条件だけでは相補性条件を満たすことは保証されない．したがって，更新量が十分に小さくなった後，残差と障害関数の関係も確認する．具体的には，4.6.5で示す相補性条件の検証を行う．

**Step 4：時間ステップの更新**

反復解が収束し，相補性条件を満たしていることを確認できた場合，

$$
V_i^n:=V_i^{(k+1)}
$$

として，時刻 $t_n$ の価格を確定する．

その後，次の時間ステップ $n-1$ に進み，同じ計算を繰り返す．最大反復回数に達しても収束条件を満たさない場合には，その時間ステップの計算を未収束として扱い，価格を確定値として採用しない．

### 4.6.4 中心差分と係数行列の性質

PSOR法の収束性を検討するには，係数行列 $\mathbf A^n$ の性質を確認する必要がある．特に，係数行列がM行列となることは，相補性問題に対する反復解法の収束性や数値解の安定性を考えるうえで重要である．

ここでは，中心差分による離散化がM行列の構造を保つための十分条件を確認する．

まず，非対角成分が非正となるためには，

$$
A_i^n\leq0,\qquad C_i^n\leq0
$$

が必要である．式 (4.9) より，これらの条件は，

$$
-\frac{a_i}{(\Delta S)^2}
+\frac{\mu_i^n}{2\Delta S}
\leq0
$$

および，

$$
-\frac{a_i}{(\Delta S)^2}
-\frac{\mu_i^n}{2\Delta S}
\leq0
$$

である．これらを整理すると，

$$
\boxed{
|\mu_i^n|\Delta S\leq2a_i
}
\tag{4.24}
$$

を得る．さらに，$a_i=\frac12\sigma^2S_i^2$ であるため，

$$
\boxed{
|\mu_i^n|\Delta S\leq\sigma^2S_i^2
}
\tag{4.25}
$$

となる．

この条件は，株価方向のドリフト項に対して拡散項が十分に大きく，中心差分による空間離散化の非対角成分が非正となるための条件である．

次に，対角成分について，

$$
B_i^n=
\frac{1}{\Delta t}
+\frac{2a_i}{(\Delta S)^2}
+\gamma_i^n
$$

である．$A_i^n\leq0$ および $C_i^n\leq0$ のもとでは，

$$
|A_i^n|+|C_i^n|
=
\frac{2a_i}{(\Delta S)^2}
$$

となる．したがって，

$$
B_i^n-(|A_i^n|+|C_i^n|)
=
\frac{1}{\Delta t}+\gamma_i^n
$$

である．よって，

$$
\boxed{
\frac{1}{\Delta t}+\gamma_i^n>0
}
\tag{4.26}
$$

であれば，内部格子点における係数行列は狭義対角優位性を持つ．

以上より，式 (4.25) および式 (4.26) が成立する場合，係数行列は非対角成分が非正であり，対角成分が正で，狭義対角優位性を持つ．したがって，この係数行列は非特異M行列となるための十分条件を満たす．

中心差分を採用する場合には，少なくとも各時間ステップおよび各内部格子点において，これらの条件を確認することが望ましい．特に，$\Delta S$ が大きい場合や，ドリフト係数 $\mu_i^n$ が大きい場合には，式 (4.25) が成立しない可能性がある．

式 (4.25) が成立しない場合，中心差分による離散化では非対角成分が正となり，M行列の構造が失われる可能性がある．その場合には，株価方向の一次微分に対する差分近似を変更することを検討する．例えば，次のような一方向差分を用いることができる．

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

これは，時間を逆向きに進める本問題の離散化において，係数行列の非対角成分を非正に保つための一方向差分である．この近似を用いた場合，式 (4.9) の係数は次のように変更される．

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

この一方向差分では，$a_i\geq0$ のもとで非対角成分が非正となる．したがって，中心差分の条件を満たさない場合の代替的な離散化として利用できる．ただし，実際にM行列の条件を満たすかどうかは，対角成分や境界条件を含めた係数行列全体について確認する必要がある．

なお，係数行列が非特異M行列であることは，PSOR法の収束性を検討するための重要な条件であるが，実際の反復計算では，緩和係数や停止条件も適切に設定する必要がある．したがって，緩和係数を $0<\omega<2$ の範囲で選ぶだけで，あらゆる場合に収束が保証されるわけではない．

### 4.6.5 相補性条件の収束確認

PSOR法によって得られた数値解について，価格制約だけでなく，残差と障害関数との相補性条件を確認する．

各格子点における残差 $R_i^n$ は，式 (4.13) によって計算する．そのうえで，次の条件を確認する．

- 価格制約：

$$
L_i-\delta\leq V_i^n\leq U_i+\delta
$$

- 下側障害における残差：

$$
V_i^n\approx L_i
\quad\Longrightarrow\quad
R_i^n\geq-\delta
$$

- 上側障害における残差：

$$
V_i^n\approx U_i
\quad\Longrightarrow\quad
R_i^n\leq\delta
$$

- 両障害の内部における残差：

$$
L_i+\delta<V_i^n<U_i-\delta
\quad\Longrightarrow\quad
|R_i^n|\leq\delta
$$

ここで，$\delta>0$ は数値誤差を考慮した許容値である．

ただし，この検証では，$L_i=U_i$ の格子点を両障害の内部や上下いずれかの接触領域として分類してはならない．これらの格子点では，価格が共通の障害値に一致することを確認し，残差の符号条件は要求しない．

## 4.7 数値計算アルゴリズム全体

### 4.7.1 入力パラメータ

数値計算には，少なくとも次のパラメータを与える．

| 分類 | パラメータ |
|---|---|
| 契約条件 | 満期 $T$，額面 $X$，Put金額 $B_P$，Call金額 $B_C$，転換比率 $\kappa$，回収率 $R$ |
| 株価過程 | 初期株価 $S_{\mathrm{init}}$，ボラティリティ $\sigma$，配当利回り $q$ |
| デフォルト | $\theta$，$c$，$b$，$\eta$ |
| 金利 | 無リスク金利 $r$ |
| 計算格子 | $S_{\min}$，$S_{\max}$，$M$，$N$ |
| 反復計算 | 緩和係数 $\omega$，許容誤差 $\varepsilon$，許容誤差 $\delta$，最大反復回数 |
| 境界条件 | 下側境界値，上側境界値またはその設定に必要な条件 |
| 満期条件 | 満期ペイオフ関数 |

ここでは，初期株価を $S_{\mathrm{init}}$ と表す．これは，株価格子の最下端 $S_0=S_{\min}$ と区別するためである．

金利や配当利回りが時間依存する場合には，それぞれの時間構造も入力する．また，満期ペイオフおよび境界条件は，契約条件と計算領域に整合するように設定する必要がある．

### 4.7.2 計算手順

数値計算の全体的な流れは，以下のとおりである．

**Step 1：計算格子の生成**

式 (4.1) および式 (4.2) に従って，株価格子 $S_i$ と時間格子 $t_n$ を生成する．

**Step 2：障害関数と回収額の評価**

各株価格子点について，セクション3で定義した下側障害関数，上側障害関数およびデフォルト時回収額を評価する．これらをそれぞれ $L_i$，$U_i$，$H_i$ とする．また，デフォルト強度の評価値 $p_i$ を計算する．

**Step 3：満期条件の設定**

満期 $T=t_N$ におけるCB価格を，

$$
V_i^N=g(S_i)
$$

として設定する．ここで，$g(S)$ は契約上の満期ペイオフ関数である．具体的な設定方法については4.8.1で扱う．

**Step 4：時間ステップのループ**

$$
n=N-1,N-2,\ldots,0
$$

の順に，各時間ステップについて以下を実行する．

1. $r_n$，$q_n$，$a_i$，$\mu_i^n$，$\gamma_i^n$ を計算する．
2. 式 (4.9) に従って，連立一次方程式の係数を計算する．
3. 境界条件を反映して，右辺ベクトルを構成する．
4. PSOR法によって相補性問題を解く．
5. 反復解の更新量と相補性条件を確認する．
6. 収束した価格ベクトルを時刻 $t_n$ の価格として保存する．

**Step 5：初期時刻の価格の取得**

すべての時間ステップが終了した後，時刻 $t=0$ における価格，

$$
V(S_i,0)=V_i^0
$$

を得る．

初期株価 $S_{\mathrm{init}}$ が株価格子点と一致しない場合には，隣接する格子点の価格を用いて補間する．例えば，$S_j\leq S_{\mathrm{init}}\leq S_{j+1}$ の場合には，

$$
\boxed{
V(S_{\mathrm{init}},0)
\approx
V_j^0+
\frac{S_{\mathrm{init}}-S_j}{\Delta S}
\left(V_{j+1}^0-V_j^0\right)
}
$$

によって線形補間できる．ただし，初期株価が計算領域の外側にある場合には，この補間を適用できないため，計算領域を再設定する必要がある．

## 4.8 満期条件および境界条件

### 4.8.1 満期条件

時間を逆向きに進めて価格を求めるため，満期 $T$ における価格 $V(S,T)$ を与える必要がある．これを満期ペイオフ関数 $g(S)$ とし，

$$
\boxed{
V(S,T)=g(S)
}
\tag{4.27}
$$

と表す．

例えば，満期時に投資家が額面償還と転換価値のいずれかを選択できる契約であれば，

$$
g(S)=\max(X,\kappa S)
$$

と表せる．

ただし，これは満期時の契約条件がこの選択を認めている場合の一例であり，本モデルにおける満期ペイオフが必ずこの形になることを意味しない．実際の満期条件は，セクション1で定義した償還条件，転換権および各行使権の有効期間に整合させる必要がある．

また，満期ペイオフは，満期時点の価格制約とも整合していなければならない．したがって，少なくとも計算対象となる株価範囲において，

$$
L(S)\leq g(S)\leq U(S)
$$

が成立することを確認する．この条件を満たさない場合には，満期ペイオフまたは満期時点の障害条件の設定を再検討する必要がある．

### 4.8.2 株価の下側境界条件

株価の計算領域には下限 $S_{\min}>0$ を設定しているため，$S=S_{\min}$ における境界値を与える必要がある．

しかし，セクション2で定義したデフォルト強度は，

$$
p_t=\theta+\frac{c}{S_{t-}^b}
$$

であり，$c>0$ の場合には，株価がゼロに近づくにつれてデフォルト強度が大きくなる可能性がある．この性質だけから，下側境界におけるCB価格を一意に決めることはできない．

したがって，下側境界値は，契約条件およびモデルの性質に基づく漸近解析などによって導出するか，十分に小さい $S_{\min}$ を設定したうえで，境界値の変更に対する数値解の感度を確認して定める必要がある．

境界値を外部から与える場合には，

$$
V_0^n=V(S_{\min},t_n)
$$

として指定する．ただし，この値は価格制約と整合している必要がある．

$$
L(S_{\min})\leq V_0^n\leq U(S_{\min})
$$

を満たさない境界値は採用できない．

### 4.8.3 株価の上側境界条件

同様に，$S=S_{\max}$ における境界値も必要となる．

本モデルでは，

$$
L(S)=\max(B_P,\kappa S)
$$

および，

$$
U(S)=\max(B_C,\kappa S)
$$

であるため，

$$
\kappa S\geq\max(B_P,B_C)
$$

が成立する株価領域では，

$$
L(S)=U(S)=\kappa S
$$

となる．この場合，価格制約から，

$$
V(S,t)=\kappa S
$$

が必然的に成立する．

したがって，計算領域の上端 $S_{\max}$ を，

$$
\boxed{
\kappa S_{\max}\geq\max(B_P,B_C)
}
\tag{4.28}
$$

となるように設定すれば，上側境界値は，

$$
\boxed{
V_M^n=\kappa S_{\max}
}
\tag{4.29}
$$

と定められる．

ただし，この境界条件を採用するには，$\kappa>0$ であること，および式 (4.28) が成立することを確認する必要がある．また，計算領域の上端がこの領域に含まれない場合には，式 (4.29) を境界条件として採用することはできず，別途境界値を導出または設定しなければならない．

### 4.8.4 境界値の連立一次方程式への反映

内部格子点に対する式 (4.10) には，両端の境界値が含まれる．したがって，境界値を与えた場合には，その寄与を右辺ベクトルに移す必要がある．

具体的には，内部格子点 $i=1$ では，

$$
A_1^nV_0^n
$$

を左辺から右辺に移し，内部格子点 $i=M-1$ では，

$$
C_{M-1}^nV_M^n
$$

を左辺から右辺に移す．

したがって，境界条件を反映した右辺の各成分は，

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

となる．ここで，$\mathbf 1_{\{\cdot\}}$ は，添字の条件が成立するときに1，それ以外のときに0となる指示関数である．$\widetilde d_i^n$ は境界値の寄与を反映した右辺であり，PSOR法の更新式では $d_i^n$ の代わりに用いる．

以上のように，境界条件は単に計算領域の端点に価格を与えるだけでなく，内部格子点の連立一次方程式にも反映させる必要がある．

## 4.9 数値解の検証

有限差分法によって得られた価格が妥当な数値解であることを確認するため，以下の検証を行う．

### 4.9.1 価格制約の確認

すべての内部株価格子点および時間格子点について，

$$
\boxed{
L_i\leq V_i^n\leq U_i
}
$$

が数値誤差の範囲内で成立していることを確認する．

また，境界格子点についても，設定した境界値が価格制約を満たしていることを確認する．

### 4.9.2 相補性条件の確認

各内部格子点について，残差 $R_i^n$ を計算し，

- 下側障害に接触する場合には $R_i^n\geq0$．
- 上側障害に接触する場合には $R_i^n\leq0$．
- 両障害の内部にある場合には $R_i^n=0$．

という関係が数値誤差の範囲内で成立することを確認する．

ただし，両障害が一致する格子点では，価格が共通の障害値に一致することを確認すればよく，残差の符号条件は要求しない．

### 4.9.3 格子分割数による収束性の確認

株価方向および時間方向の格子分割数を増加させ，計算結果が収束することを確認する．

例えば，

$$
(M,N),\qquad(2M,2N),\qquad(4M,4N)
$$

のように格子を細分化し，初期株価における価格の変化を比較する．

各格子分割数に対する数値解を $V_{M,N}(S_{\mathrm{init}},0)$ とすると，格子を細分化したときに価格が一定値へ近づくことが望ましい．

ただし，格子分割数を増加させる際には，計算領域の上下限や境界条件を同一の考え方で設定する必要がある．格子の細分化と同時に計算領域や境界条件を大きく変更すると，離散化誤差と境界条件による誤差を区別できなくなるためである．

### 4.9.4 PSOR法の収束性の確認

緩和係数 $\omega$ や許容誤差 $\varepsilon$ を変更し，計算結果が大きく変化しないことを確認する．

また，反復解の更新量が許容誤差以下になった場合でも，相補性条件の充足を別途確認する．最大反復回数に達した場合には，その時間ステップの計算が収束していないことを記録し，最終的な価格を確定値として扱わない．

さらに，4.6.4で示した係数行列の条件が成立しているかを確認する．中心差分による離散化が単調性を保つ条件を満たしていない場合には，格子分割数の変更や一方向差分への変更を検討する．

## 4.10 数値解析手法のまとめ

本セクションでは，セクション3で導出したCB価格評価条件を有限差分法によって離散化し，具体的な数値解を求めるアルゴリズムを構築した．

まず，株価方向および時間方向に計算格子を設定し，価格評価PDEの時間微分には後退差分，株価方向の一次微分および二次微分には中心差分を適用した．これにより，完全陰解法に基づく三重対角連立一次方程式を導出した．

次に，下側障害および上側障害を離散化し，価格評価作用素の残差との相補性条件を定式化した．このとき，残差は差分近似された価格評価作用素の符号を反転したものであり，下側障害では非負，上側障害では非正となる．また，両障害が一致する場合には，価格が共通の障害値に固定され，残差の符号条件は要求されないことを確認した．

さらに，PSOR法の更新式を導出し，係数行列がM行列となるための十分条件を検討した．中心差分を用いる場合には，ドリフト係数と拡散係数の関係によって単調性が損なわれる可能性があるため，その条件を満たさない場合には一方向差分などへの変更が必要となる．

最後に，満期条件および株価の上下側境界条件を設定し，価格制約，相補性条件，格子分割数による収束性およびPSOR法の収束性を検証する手順を整理した．

以上により，本モデルの価格評価問題は，有限差分法によって離散化された二重障害問題として数値的に解くことができる．ただし，実際に数値計算を完結させるには，セクション1で定義した契約条件に整合する満期ペイオフと，下側境界条件を具体的に確定する必要がある．また，中心差分による離散化が単調性を保つ条件を満たすことを確認し，必要に応じて空間離散化の方法を変更する必要がある．