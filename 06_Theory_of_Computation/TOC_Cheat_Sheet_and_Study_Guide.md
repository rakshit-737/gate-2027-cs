# Theory of Computation (TOC) — GATE 2027 Cheat Sheet & Mastery Guide

> **Why start here?** TOC is your favourite subject, carries **6–9 marks** almost every year in GATE CS, is heavily interconnected with **Compiler Design** (lexical analysis, CFG/parsing, syntax-directed translation), and rewards pure logical precision over rote memorization. Mastering it first in **5 days (Dec 28, 2026 – Jan 1, 2027)** builds huge momentum and locks down high-accuracy marks early.

## Official GATE 2027 Syllabus (Section 6)
- Regular expressions and finite automata
- Context-free grammars and push-down automata
- Regular and context-free languages, pumping lemma
- Turing machines and undecidability

---

## Your Local TOC Study Pack (Read in This Order)
1. **Core Fast-Track Notes (GATE-focused):** [TOC_Handwritten_Notes_AIR379.pdf](./Notes/TOC_Handwritten_Notes_AIR379.pdf) *(74 pages)*
2. **PYQ Drill & Topic-wise Key Concepts (DO ALL 293!):** [TOC_GATEOverflow_2027_PYQs.pdf](./PYQs/TOC_GATEOverflow_2027_PYQs.pdf) *(83 pages — includes Quick Formula Reference, Common Pitfalls & Answer Keys)*
3. **Intuitive Textbook Reference (clear & crisp):** [Models_of_Computation_Jeff_Erickson.pdf](./Reference_Books/Models_of_Computation_Jeff_Erickson.pdf)
4. **Concise Alternative Textbook:** [Intro_to_Theory_of_Computation_Maheshwari_Smid.pdf](./Reference_Books/Intro_to_Theory_of_Computation_Maheshwari_Smid.pdf)
5. **Deep Theory / Complexity Reference (Harvard):** [Intro_to_Theoretical_CS_Boaz_Barak.pdf](./Reference_Books/Intro_to_Theoretical_CS_Boaz_Barak.pdf)
6. **MIT 18.404J Lectures (Prof. Michael Sipser!):** [MIT_18404_Sipser_Lectures/](./Reference_Books/MIT_18404_Sipser_Lectures/) *(Lectures 02–25)*
7. **Extra Proof & Exam Practice:** [MIT_18404_Problem_Sets/](./Practice_and_Extras/MIT_18404_Problem_Sets/) *(HW1, Midterm, Final + Final Solutions)*

---

## 1. Chomsky Hierarchy (At a Glance)

| Type | Language Class | Grammar Form ($u \to v$) | Automaton | Key Structural Property |
| :--- | :--- | :--- | :--- | :--- |
| **Type 3** | Regular (RL) | $A \to aB \mid a$ (right-linear) or $A \to Ba \mid a$ (left-linear) | DFA $\equiv$ NFA $\equiv$ $\varepsilon$-NFA | Finite memory; no unbounded counting |
| **Type 2** | Context-Free (CFL) | $A \to \alpha$ ($\lvert \text{LHS}\rvert = 1, A \in V$) | NPDA (strictly more powerful than DPDA!) | Single stack; nested matching ($a^n b^n$) |
| **Type 2 (det)** | DCFL | LR($k$) / deterministic CFG | DPDA | $\text{RL} \subsetneq \text{DCFL} \subsetneq \text{CFL}$ |
| **Type 1** | Context-Sensitive (CSL) | $\alpha \to \beta$ with $\lvert\alpha\rvert \le \lvert\beta\rvert$ (non-contracting) | Linear Bounded Automaton (LBA) | Tape size $= O(n)$; $a^n b^n c^n$ |
| **Type 0 (dec)** | Recursive (Decidable, R) | — | Always-halting TM (Decider) | Closed under complement! |
| **Type 0** | Recursively Enumerable (RE) | Unrestricted ($\alpha \to \beta$, $\alpha$ has $\ge 1$ variable) | Turing Machine (TM) | Recognizable / semi-decidable |

> **Strict Inclusions:**
> $$\text{Finite} \subsetneq \text{Regular} \subsetneq \text{DCFL} \subsetneq \text{CFL} \subsetneq \text{CSL} \subsetneq \text{Recursive (R)} \subsetneq \text{RE} \subsetneq \text{All Languages}$$

*(Note: $\text{CSL} \subsetneq \text{R}$ is strict; $\text{Non-RE}$ languages exist by Cantor diagonalization — e.g., $\overline{H_{\text{TM}}}$ and $L_d$, the diagonalization language.)*

---

## 2. Regular Languages — High-Yield GATE Rules

- **Equivalence:** DFA $\equiv$ NFA $\equiv$ $\varepsilon$-NFA $\equiv$ Regular Expression $\equiv$ Regular Grammar.
- **Subset Construction Blow-up:** An $n$-state NFA converts to a DFA with at most **$2^n$** states (and sometimes actually requires $2^n$, e.g., $n$-th symbol from the end is `1`).
- **Arden's Theorem:** If $P$ does **not** contain $\varepsilon$, the unique solution of $R = Q + RP$ is $R = QP^*$. *(Trap: if $\varepsilon \in P$, the solution is NOT unique!)*
- **Myhill-Nerode Theorem (fastest way to prove non-regularity AND count minimum DFA states!):**
  - $x \equiv_L y \iff \forall z \in \Sigma^*,\; (xz \in L \iff yz \in L)$.
  - **$L$ is regular $\iff$ $\equiv_L$ has finitely many equivalence classes (index $k$).**
  - **Minimum number of states in a complete DFA for $L$ equals the exact index of $\equiv_L$.**
- **Product Construction (Union / Intersection / Difference):** If min DFAs have $m$ and $n$ states, the resulting language needs at most $m \times n$ states.
- **Complementation of DFA:** Swap final and non-final states (**only works on complete DFAs**, NOT on NFAs!).
- **Minimization Trap:** Remove unreachable states first; merge indistinguishable states. Never assume an NFA minimized gives a min DFA directly.
- **Pumping Lemma (Regular):** Necessary, **NOT sufficient**!
  - Always check: can it prove a language *is* regular? **NO.** Only used to prove **non-regularity** (by contradiction).
  - Classic non-regular example that *satisfies* the pumping lemma: $\{a^i b^j c^k \mid i=0 \text{ or } j=k\}$ (Wait: check $\{a^i b^j c^k \mid i \ge 1 \implies j = k\} \cup \{b^j c^k\}$ — union trick!).
- **Mealy vs Moore Machines:**
  - Moore output depends only on state ($\lvert\text{output}\rvert = n+1$ for length-$n$ input).
  - Mealy output depends on state + input ($\lvert\text{output}\rvert = n$ for length-$n$ input).
  - Equivalent in power (every Moore with $s$ states $\to$ Mealy with $\le s$ states; Mealy with $s$ states and $k$ outputs $\to$ Moore with $\le s \cdot k$ states).
- **Counting:** Number of DFAs over $n$ states, alphabet size $k$ (with fixed start state): $n^{nk} \cdot 2^n$ (labelled, not necessarily minimal/connected).

---

## 3. CFL, CFG, PDA & DCFL — High-Yield GATE Rules

- **Chomsky Normal Form (CNF):** $A \to BC$ or $A \to a$ (plus $S \to \varepsilon$ if $\varepsilon \in L$).
  - Derivation length of a string $w$ with $\lvert w \rvert = n \ge 1$ is **EXACTLY $2n - 1$ steps**.
  - CYK membership algorithm runs in **$O(n^3 \cdot \lvert G \rvert)$** time.
- **Greibach Normal Form (GNF):** $A \to a\alpha$ ($\alpha \in V^*$).
  - Derivation length of a string of length $n \ge 1$ is **EXACTLY $n$ steps**.
- **Ambiguity:**
  - A grammar is ambiguous if some string has $\ge 2$ distinct parse trees (equivalently $\ge 2$ LMDs or $\ge 2$ RMDs).
  - **Inherently ambiguous CFL:** every CFG generating $L$ is ambiguous. Classic example: $\{a^i b^j c^k \mid i=j \text{ or } j=k\}$.
  - Note: Every **DCFL** has an unambiguous CFG, but NOT every unambiguous CFL is a DCFL (e.g., $\{ww^R \mid w \in \{a,b\}^*\}$ is unambiguous CFL, NOT DCFL!).
- **PDA Equivalence:**
  - **NPDA:** Acceptance by final state $\equiv$ acceptance by empty stack.
  - **DPDA:** Acceptance by final state is **strictly more powerful** than acceptance by empty stack (empty-stack DPDA only recognizes prefix-free DCFLs!).
- **Classic Examples to Memorize Instantly:**
  - **Regular:** $(0+1)^*$, equal number of substrings `01` and `10` (Wait! Equal **substrings** `01` and `10` IS **REGULAR**! Because it just means first symbol == last symbol — one of GATE's all-time favorite traps!).
  - **DCFL (not RL):** $\{a^n b^n\}$, $\{w c w^R\}$, balanced parentheses, $\{a^n b^n c^m\}$.
  - **CFL (not DCFL):** $\{ww^R\}$, $\{a^n b^n \cup a^n b^{2n}\}$, $\{a^i b^j c^k \mid i=j \text{ or } j=k\}$, $\{w \in \{a,b\}^* \mid \#a(w) = \#b(w)\}$? *(Careful! $\{w : \#a(w) = \#b(w)\}$ **IS** a DCFL! Push/pop imbalance with sign on top of stack!)*
  - **Not CFL (CSL/Recursive):** $\{a^n b^n c^n\}$, $\{ww \mid w \in \{a,b\}^*\}$, $\{a^p \mid p \text{ prime}\}$, $\{a^{n^2}\}$, $\{a^{2^n}\}$, $\{a^i b^j c^k \mid i < j < k\}$, $\{a^i b^j c^i d^j\}$.
  - **Single-letter alphabet ($\lvert\Sigma\rvert = 1$, unary):** Every unary CFL is **REGULAR** (Parikh's theorem!). Watch out for that GATE trap!

---

## 4. Closure Properties Matrix (MEMORIZE COLD!)

| Operation | Regular | DCFL | CFL | CSL | Recursive (R) | RE |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Union ($\cup$)** | Yes | **No** | Yes | Yes | Yes | Yes |
| **Intersection ($\cap$)** | Yes | **No** | **No** | Yes | Yes | Yes |
| **Complementation ($\overline{L}$)** | Yes | **Yes** | **No** | Yes | **Yes** | **No** |
| **Set Difference ($L_1 - L_2$)** | Yes | **No** | **No** | Yes | Yes | **No** |
| **Concatenation ($\cdot$)** | Yes | **No** | Yes | Yes | Yes | Yes |
| **Kleene Star ($^*$)** | Yes | **No** | Yes | Yes | Yes | Yes |
| **Reversal ($L^R$)** | Yes | **No** | Yes | Yes | Yes | Yes |
| **Intersection with Regular ($L \cap R$)** | Yes | **Yes** | **Yes** | Yes | Yes | Yes |
| **Homomorphism ($h(L)$)** | Yes | **No** | Yes | **No** | **No** | Yes |
| **Inverse Homomorphism ($h^{-1}(L)$)** | Yes | **Yes** | Yes | Yes | Yes | Yes |
| **Substitution** | Yes | **No** | Yes | **No** | **No** | Yes |
| **Quotient with Regular ($L / R$)** | Yes | **Yes** | Yes | — | — | Yes |
| **Finite Union / Intersection with Finite** | Yes | **Yes** | Yes | Yes | Yes | Yes |
| **Prefix / Suffix / Substring** | Yes | Yes (prefix?) | Yes | Yes | — | Yes |

> **Golden Shortcut:**
> - **CFL $\cap$ Regular = CFL** and **DCFL $\cap$ Regular = DCFL** — used in almost every single non-CFL proof on GATE! (Intersect with a regular filter like $a^*b^*c^*$ to simplify the language before applying pumping lemma.)
> - **Union/Difference with a finite set** NEVER changes membership in RL, DCFL, CFL, CSL, R, or RE.
> - **Both $L$ and $\overline{L}$ are RE $\iff$ $L$ is Recursive (Decidable).** (Guaranteed GATE staple!)
> - If $L$ is **not RE**, then $\overline{L}$ could be RE (e.g., $L = \overline{H_{\text{TM}}}$) or non-RE (e.g., $L = \text{EQ}_{\text{TM}}$).

*(Note on Prefix/Suffix for DCFL: check carefully — $L$ prefix-closed isn't automatic, `INIT(DCFL)` is DCFL, suffix closure is generally NOT guaranteed; double-check in `TOC_GATEOverflow_2027_PYQs.pdf` for specific GATE variants!)*

---

## 5. Decidability Matrix (#1 Highest-Yield Table in GATE TOC!)

Key: **D** = Decidable, **UD** = Undecidable (RE / semi-decidable = **UD (RE)**, non-RE = **UD (non-RE)**)

| Problem | RL (DFA/RE) | DCFL (DPDA) | CFL (CFG/PDA) | CSL (LBA) | R (Decider) | RE (TM) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Membership** ($w \in L$?) | **D** | **D** | **D** | **D** | **D** | **UD (RE)** |
| **Emptiness** ($L = \emptyset$?) | **D** | **D** | **D** | **UD** | **UD** | **UD (co-RE)** |
| **Finiteness** ($L$ finite?) | **D** | **D** | **D** | **UD** | **UD** | **UD (non-RE)** |
| **Completeness / Universality** ($L = \Sigma^*$?) | **D** | **D** | **UD (co-RE)** | **UD** | **UD** | **UD (non-RE)** |
| **Equivalence** ($L_1 = L_2$?) | **D** | **D** *(Senizergues)* | **UD (co-RE)** | **UD** | **UD** | **UD (non-RE)** |
| **Subset / Containment** ($L_1 \subseteq L_2$?) | **D** | **UD** | **UD** | **UD** | **UD** | **UD** |
| **Disjointness** ($L_1 \cap L_2 = \emptyset$?) | **D** | **UD** | **UD** | **UD** | **UD** | **UD** |
| **Regularity** (Is $L$ regular?) | **D** *(trivially Yes)* | **D** *(Stearns)* | **UD** | **UD** | **UD** | **UD** |
| **Ambiguity** (Is CFG $G$ ambiguous?) | N/A | — | **UD (RE)** | — | — | — |
| **Is $L_1 \cap L_2$ a CFL?** | **D** | **UD** | **UD** | **UD** | **UD** | **UD** |
| **Is $L = R$ (given CFL $L$ & Reg $R$)?** | **D** | **D** | **UD** | **UD** | **UD** | **UD** |
| **Is $R \subseteq L$ (given Reg $R$ & CFL $L$)?** | **D** | **D** | **UD** | **UD** | **UD** | **UD** |
| **Is $L \subseteq R$ (given CFL $L$ & Reg $R$)?** | **D** | **D** | **D** *(check $L \cap \overline{R} = \emptyset$!)* | **UD** | **UD** | **UD** |
| **Is $\overline{L}$ a CFL?** | **D** | **D** *(Yes)* | **UD** | **UD** | **UD** | **UD** |

> **Genius Trick to Remember $L \subseteq R$ vs $R \subseteq L$ for CFL $L$ & Regular $R$:**
> - $L \subseteq R \iff L \cap \overline{R} = \emptyset$. Since $\overline{R}$ is regular, $L \cap \overline{R}$ is a **CFL**, and CFL emptiness is **Decidable**!
> - $R \subseteq L \iff R \cap \overline{L} = \emptyset$ — needs complement of CFL ($\overline{L}$), which is NOT CFL, so **Undecidable**!

---

## 6. Turing Machines, Reductions & Rice's Theorem

- **Many-One Reduction ($A \le_m B$):**
  - If $B$ is Decidable $\implies$ $A$ is Decidable.
  - If $A$ is Undecidable $\implies$ $B$ is Undecidable.
  - If $B$ is RE $\implies$ $A$ is RE.
  - If $A$ is **not RE** $\implies$ $B$ is **not RE**.
  - **Same holds for complements:** $A \le_m B \iff \overline{A} \le_m \overline{B}$.
- **Rice's Theorem (Instant Answer for TM Language Properties!):**
  - Let $\mathcal{P}$ be a **semantic (non-trivial)** property of the **language $L(M)$** recognized by a TM $M$ — i.e.,
    1. It depends ONLY on $L(M)$ (if $L(M_1) = L(M_2)$, both have $\mathcal{P}$ or neither does).
    2. It is non-trivial ($\exists$ some RE language with $\mathcal{P}$ and some RE language without $\mathcal{P}$).
  - Then deciding whether $L(M) \in \mathcal{P}$ is **ALWAYS UNDECIDABLE**!
  - **Watch the TRAP!** Rice's theorem does **NOT** apply to:
    - Properties of the **machine description $M$ itself** (e.g., "does $M$ have $\le 10$ states?", "does $M$ move left on input $w$?", "does $M$ halt in $\le 100$ steps on blank tape?" — all **Decidable**!).
    - **Note on "does $M$ accept $w$ in $\le k$ steps?":** **DECIDABLE** (just simulate $k$ steps!).
    - **Note on "does $M$ ever reach state $q$ on input $w$?"**: **UNDECIDABLE** (reduces from halting problem!).
    - **Note on "does $M$ accept at least 10 strings?"**: **UD, and IS RE** (semi-decidable via dovetailing!).
    - **Note on "does $M$ accept infinitely many strings?"**: **UD, and neither RE nor co-RE**!
- **Countability Quick Check:**
  - Set of all **languages** over $\Sigma$ ($\mathcal{P}(\Sigma^*)$): **Uncountable** ($2^{\aleph_0}$).
  - Set of all **TMs / algorithms / RE languages / Recursive languages / CFGs / Regexes / DFAs**: **Countably infinite** ($\aleph_0$).
  - Set of all **finite languages**: Countably infinite ($\aleph_0$).
  - Set of all **co-finite languages**: Countably infinite ($\aleph_0$).
  - Set of all **regular / non-regular**? Regular = countably infinite; non-regular = **uncountable**!
  - Set of all **non-RE languages**: **Uncountable**!
- **TM Variants (all equivalent in computability power to single-tape DTM):**
  - Multi-tape TM, Multi-track TM, Non-deterministic TM (NTM), 2-stack PDA, Queue automaton, Enumerator, Two-way infinite tape TM, Stay-option TM.
  - **NOT equivalent (strictly weaker):** LBA (bounded tape), 1-stack PDA, 2-way DFA (still only Regular!).

---

## 7. Your 5-Day TOC Mastery Checklist (Dec 28, 2026 – Jan 1, 2027)
- [ ] **Day 1 (Dec 28):** Finite Automata, DFA/NFA/$\varepsilon$-NFA, Minimization, Mealy/Moore, Regex & Arden's Theorem + ~60 FA/Regex PYQs
- [ ] **Day 2 (Dec 29):** Closure Properties of RL, Myhill-Nerode, Pumping Lemma (RL), Counting DFAs + remaining RL PYQs
- [ ] **Day 3 (Dec 30):** CFG, Ambiguity, CNF/GNF, CYK, PDA vs DPDA, DCFL vs CFL + ~65 CFG/PDA PYQs
- [ ] **Day 4 (Dec 31):** Closure Properties of CFL/DCFL, Pumping Lemma (CFL), Unary CFLs, Language Identification Drills + remaining CFL PYQs
- [ ] **Day 5 (Jan 1):** Turing Machines, Variants, Recursively Enumerable vs Recursive, Decidability Matrix, Rice's Theorem, Reductions, Countability + ALL TM/Undecidability PYQs + Timed 30-Q TOC Checkpoint!

> **Error-Log Rule:** Every time a GATE PYQ tricks you (e.g., "equal substrings `01` and `10` is regular!"), write a 1-line trap note right at the bottom of your notebook. Review those traps 48 hours before Feb 6!
