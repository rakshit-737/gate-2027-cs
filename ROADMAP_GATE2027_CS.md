# GATE 2027 CS — Master Study Roadmap (Starting with Theory of Computation)

> **Organizing Institute:** IIT Madras
> **Exam Dates:**
> - **CS1:** Saturday, **6 February 2027** (9:30 AM – 12:30 PM)
> - **CS2:** Saturday, **6 February 2027** (2:30 PM – 5:30 PM)
> - **CS3:** Sunday, **7 February 2027** (9:30 AM – 12:30 PM)
> *(Check your official admit card for your exact assigned shift.)*
>
> **Today:** Monday, **28 December 2026** → **40 Days to Exam Day** (Dec 28 → Feb 5 = 40 study days!).

---

## 1. Exam Pattern & Marking Rules (65 Questions · 100 Marks · 180 Minutes)

| Section | Weightage | Question Types |
| :--- | :---: | :--- |
| **General Aptitude (GA)** | **15 marks** (5 × 1M + 5 × 2M) | MCQ, MSQ, NAT |
| **Engineering + Discrete Math** | **~13–15 marks** | MCQ, MSQ, NAT |
| **Core CS (Sections 2–10)** | **~70–72 marks** | MCQ, MSQ, NAT |
| **Total** | **100 marks** (30 × 1M + 35 × 2M) | No sectional cutoff |

- **Negative Marking:**
  - **MCQ (1-mark):** `-1/3`
  - **MCQ (2-mark):** `-2/3`
  - **MSQ (Multiple Select):** **NO negative marking**, NO partial credit (all correct options required).
  - **NAT (Numerical Answer Type):** **NO negative marking** — always attempt every NAT!
- Official rules & brochure: [GATE2027_Information_Brochure.pdf](./00_Official_and_PYQs/Official_Info/GATE2027_Information_Brochure.pdf)
- Syllabi: [CS_GATE2027_Syllabus.pdf](./CS_GATE2027_Syllabus.pdf) · [GA_GATE2027_Syllabus.pdf](./00_Official_and_PYQs/Official_Info/GA_GATE2027_Syllabus.pdf)

---

## 2. Historical Weightage & ROI Guide (How to Spend Your 40 Days)

| Priority | Subject | Typical Marks | Days Allocated | Core Pairing / Synergy |
| :---: | :--- | :---: | :---: | :--- |
| **★ First** | **Theory of Computation (TOC)** | 6–9 | **5 days** | Feeds directly into Compiler Design |
| **High** | **General Aptitude (GA)** | **15 (fixed!)** | **20–30 min/day** | Highest marks/hour ROI in all of GATE! |
| **High** | **Engineering + Discrete Math** | 13–15 | **5 days** + daily drill | Feeds Graphs (Algos), Logic (DL/TOC), Prob |
| **High** | **Programming & Data Structures** | 9–12 | **4 days** | Feeds directly into Algorithms |
| **High** | **Algorithms** | 7–10 | **4 days** | Pairs directly with PDS & Discrete Math |
| **High** | **Operating Systems (OS)** | 8–10 | **4 days** | Pairs with COA (virtual memory, I/O) |
| **High** | **Databases (DBMS)** | 7–9 | **3 days** | High-scoring & predictable numericals |
| **High** | **Computer Networks (CN)** | 7–9 | **3 days** | Heavy formula/numerical payoff (CIDR, TCP, IPv4) |
| **Med-High** | **COA** | 7–10 | **3 days** | Cache, Pipelining, ALU, Addressing = core 80% |
| **Med** | **Compiler Design** | 4–6 | **2 days** | Directly follows TOC — fast high-accuracy win! |
| **Med** | **Digital Logic** | 4–6 | **2 days** | K-Map, Circuits, IEEE 754 — very scoring! |
| **Critical** | **Full Mocks & Final Revision** | — | **5 days** | Official 2021–2026 CBTs + error log + formulas |

*(Total: 5 + 2 + 4 + 4 + 3 + 4 + 3 + 3 + 2 + 5 + 5 = **40 days** — exact fit to Feb 5, 2027!)*

---

## 3. Daily Time-Block Template (8–10 Focused Hours / Day)

| Block | Duration | What to Do |
| :--- | :---: | :--- |
| **Block 1 — Deep Concepts** | 2.5 hrs | Read the subject's `Notes/*_Handwritten_Notes_AIR379.pdf` (use `Reference_Books/` only where a concept feels fuzzy!) |
| **Block 2 — Topic-wise PYQs** | 2.5 hrs | Solve the matching chapter from `<Subject>/PYQs/*_GATEOverflow_2027_PYQs.pdf` (Last 15 years first: 2012–2026!) |
| **Block 3 — Concepts / Second Topic** | 2.0 hrs | Continue next sub-topic + PYQs |
| **Block 4 — Error Log + Active Recall** | 1.0 hr | Redo wrong/guessed questions from memory; write 1-line trap rules in a running mistake notebook |
| **Block 5 — Daily GA + Math Micro-Drill** | 0.5–1.0 hr | 5 GA questions (`11_General_Aptitude/PYQs/`) + 5 Math/Probability/LA questions (`01_Engineering_Mathematics/PYQs/`) |

> **Golden 40-Day Rule:** Do **NOT** read entire reference textbooks cover-to-cover! Use Handwritten Notes + GATE Overflow Key Concepts + PYQs as your primary engine. Open textbooks (Erickson, Sipser/MIT 18.404, OSTEP, Bonaventure, Korth slides, Tarnoff, Hefferon, etc.) **surgically** only when you don't understand *why* a theorem or formula works.

---

## 4. Exact 40-Day Schedule (Dec 28, 2026 → Feb 5, 2027)

### Phase 1: Favourite Subject Momentum + Immediate Follow-On (Days 1–7 · Dec 28 – Jan 3)

| Day | Date | Subject | Exact Topics & Deliverables |
| :---: | :---: | :--- | :--- |
| **1** | Dec 28 | **TOC (Day 1/5)** | DFA, NFA, $\varepsilon$-NFA, minimization, Mealy/Moore, Regex & Arden's Theorem. Start [TOC_Cheat_Sheet_and_Study_Guide.md](./06_Theory_of_Computation/TOC_Cheat_Sheet_and_Study_Guide.md) + ~60 FA/Regex PYQs. |
| **2** | Dec 29 | **TOC (Day 2/5)** | Closure properties of RL, Myhill-Nerode theorem, Pumping Lemma (RL), counting DFAs. Finish all RL PYQs in `06_Theory_of_Computation/PYQs/`. |
| **3** | Dec 30 | **TOC (Day 3/5)** | CFG, ambiguity, CNF/GNF, CYK algorithm, PDA vs DPDA, DCFL vs CFL. ~65 CFG/PDA PYQs. |
| **4** | Dec 31 | **TOC (Day 4/5)** | Closure properties of CFL/DCFL, Pumping Lemma (CFL), unary CFLs, language-class identification speed drills. Finish all CFL/PDA PYQs. |
| **5** | Jan 1 | **TOC (Day 5/5)** | Turing machines, variants, R vs RE, **Decidability Matrix**, Rice's Theorem, reductions, countability. Finish ALL TM/Undecidability PYQs + timed 30-Q TOC checkpoint! |
| **6** | Jan 2 | **Compiler Design (1/2)** | Lexical analysis, parsing (LL(1), FIRST/FOLLOW, LR(0), SLR(1), LALR(1), CLR(1), conflicts). Seamless continuation right after TOC! |
| **7** | Jan 3 | **Compiler Design (2/2)** | Syntax-Directed Translation (SDT — S/L-attributed), Runtime environments, ICG (3AC, SSA basics), Local Optimization & **Data Flow Analysis** (constant prop, liveness, CSE). Finish CD PYQs. |

### Phase 2: High-Scoring Core Foundations (Days 8–17 · Jan 4 – Jan 13)

| Day | Date | Subject | Exact Topics & Deliverables |
| :---: | :---: | :--- | :--- |
| **8** | Jan 4 | **Digital Logic (1/2)** | Boolean algebra, minimization (algebraic, K-Map, Quine-McCluskey tabular), Number representation (1's/2's comp, fixed & IEEE-754 floating point). |
| **9** | Jan 5 | **Digital Logic (2/2)** | Combinational circuits (MUX, decoders, adders, carry lookahead), Sequential circuits (latches, SR/JK/D/T FFs, counters, shift registers, FSMs). Finish DL PYQs. |
| **10** | Jan 6 | **PDS (1/4)** | **Programming in C:** pointers, arrays, strings, storage classes, scoping (static/dynamic), parameter passing, structs, operator precedence. (Use *Beej's Guide to C* for tricky pointer rules!) |
| **11** | Jan 7 | **PDS (2/4)** | Recursion tracing (GATE classic!), linked lists, stacks, queues, infix/postfix evaluation. |
| **12** | Jan 8 | **PDS (3/4)** | Trees, binary trees, traversals (reconstructing trees), BSTs, AVL basics. |
| **13** | Jan 9 | **PDS (4/4)** | Binary heaps (build-heap $O(n)$, heapify, insert/delete), Graph representations + finish ALL PDS PYQs. |
| **14** | Jan 10 | **Algorithms (1/4)** | Asymptotic analysis ($\Theta, O, \Omega, o, \omega$), worst-case time/space, recurrences (Master Theorem, Akra-Bazzi intuition, recursion tree). |
| **15** | Jan 11 | **Algorithms (2/4)** | Searching, sorting (comparison bounds, stability, Merge/Quick/Heap/Insertion/Counting/Radix), Hashing (chaining, linear/quadratic/double hashing). |
| **16** | Jan 12 | **Algorithms (3/4)** | Divide & Conquer, Greedy (Huffman, fractional knapsack, job sequencing, activity selection), Dynamic Programming (LCS, MCM, 0/1 knapsack, Bellman-Ford, Floyd-Warshall). |
| **17** | Jan 13 | **Algorithms (4/4)** | Graph traversals (BFS/DFS, edge classification, topo sort, SCC), MST (Kruskal, Prim), Shortest paths (Dijkstra, negative edges) + **Timed Mock #1: GATE 2021 CS** (evening review!). |

### Phase 3: Systems Core — OS, DBMS, COA, CN (Days 18–30 · Jan 14 – Jan 26)

| Day | Date | Subject | Exact Topics & Deliverables |
| :---: | :---: | :--- | :--- |
| **18** | Jan 14 | **Operating System (1/4)** | System calls (`fork()` puzzles!), processes, threads (user vs kernel), IPC, context switch. |
| **19** | Jan 15 | **Operating System (2/4)** | Concurrency & Synchronization (critical section, Peterson's, atomic ops, mutexes, semaphores, producer-consumer, readers-writers, dining philosophers) + Deadlock (Banker's, RAG). |
| **20** | Jan 16 | **Operating System (3/4)** | CPU scheduling (FCFS, SJF, SRTF, RR, priority, starvation/aging) + I/O & Disk scheduling (FCFS, SSTF, SCAN, C-SCAN, LOOK). |
| **21** | Jan 17 | **Operating System (4/4)** | Memory management (paging, multi-level paging, TLB & EMAT, segmentation) + Virtual memory (demand paging, FIFO/Belady/LRU/Optimal, thrashing) + File systems (inodes, max file size, FAT, free space). Finish OS PYQs. |
| **22** | Jan 18 | **COA (1/3)** | Instruction set & addressing modes, ALU design (ripple/CLA, Booth's intuition), Control unit (hardwired vs microprogrammed, horizontal vs vertical control signals). |
| **23** | Jan 19 | **COA (2/3)** | Memory interfacing (chip count, address decoding), Memory hierarchy & **Cache mapping** (direct, associative, set-associative, tag/index/offset bits, write-through/back, AMAT). |
| **24** | Jan 20 | **COA (3/3)** | I/O interface (polling, interrupt, DMA cycle stealing/burst), **Instruction pipelining** (speedup, stalls, structural/data/control hazards, operand forwarding, branch penalties) + **Timed Mock #2: GATE 2022 CS**. |
| **25** | Jan 21 | **Databases (1/3)** | ER model (mapping to tables, min tables!), Relational model, Integrity constraints, **Relational Algebra** & Tuple Relational Calculus (TRC safety!). |
| **26** | Jan 22 | **Databases (2/3)** | **SQL** (joins, nested correlated queries, `GROUP BY`/`HAVING`, `NULL` 3-valued logic, `EXISTS`/`NOT EXISTS`, division) + **Normal forms** (attribute closure, candidate keys, minimal cover, 1NF/2NF/3NF/BCNF, lossless & dependency-preserving decomposition). |
| **27** | Jan 23 | **Databases (3/3)** | File organization, Indexing (**B and B+ trees** — order, max/min keys, splits, block pointers), Transactions & Concurrency Control (ACID, conflict/view serializability, precedence graph, recoverability/cascadeless/strict, 2PL, strict 2PL, timestamp ordering, Thomas write rule). Finish DBMS PYQs. |
| **28** | Jan 24 | **Computer Networks (1/3)** | Layering (OSI/TCP-IP), Switching (circuit, packet, virtual circuit), Performance metrics (transmission, propagation, queuing, processing delay, throughput, efficiency), Data link layer (CRC, checksum, Hamming, Stop-and-Wait, GBN, SR). |
| **29** | Jan 25 | **Computer Networks (2/3)** | MAC protocols (ALOHA, Slotted ALOHA, CSMA/CD — min frame size!), Ethernet, Routing (Distance Vector + count-to-infinity, Link State / Dijkstra), **IPv4** (fragmentation, CIDR/subnetting/supernetting, NAT, header fields). |
| **30** | Jan 26 | **Computer Networks (3/3)** | **TCP** (3-way handshake, sequence/ACK numbers, flow control, congestion control — slow start/AIMD/fast retransmit, timers), Socket API basics, DNS & HTTP + **Timed Mock #3: GATE 2023 CS**. |

### Phase 4: Engineering & Discrete Mathematics Lock-In (Days 31–35 · Jan 27 – Jan 31)

*(Remember: you've already been doing 5 Math + 5 GA micro-drills every day! These 5 days consolidate EVERY Math & Discrete topic and solve remaining PYQs.)*

| Day | Date | Subject | Exact Topics & Deliverables |
| :---: | :---: | :--- | :--- |
| **31** | Jan 27 | **Discrete Math (1/2)** | Propositional & First-Order Logic (quantifier negation, validity, inference), Sets, Relations (equivalence, reflexive/symmetric/transitive counting!), Functions (surjections/Stirling!), Partial orders, Hasse diagrams, Lattices (distributive, complemented, Boolean). |
| **32** | Jan 28 | **Discrete Math (2/2)** | Monoids & Groups (Lagrange's theorem, cyclic, abelian, subgroups), **Graph Theory** (handshaking, planar $V-E+F=2$, Euler/Hamilton, bipartite, connectivity, matching, vertex/edge colouring, chromatic polynomial), **Combinatorics** (inclusion-exclusion, derangements, pigeonhole, recurrences, generating functions). |
| **33** | Jan 29 | **Linear Algebra** | Matrices, rank, determinants, system of linear equations ($AX=B$ consistency), **eigenvalues & eigenvectors** (trace, det, Cayley-Hamilton, diagonalizability, symmetric/orthogonal matrices), **LU decomposition**. |
| **34** | Jan 30 | **Calculus** | Limits (L'Hôpital, Taylor expansions), continuity & differentiability, **Mean Value Theorem** (Rolle's, Lagrange's), maxima & minima (local/global, inflection), definite & improper integration + area/symmetry tricks. |
| **35** | Jan 31 | **Probability & Statistics** | Conditional probability, Bayes' theorem, random variables, PDF/PMF/CDF, expectation/variance, Uniform, Normal, Exponential (memoryless!), Poisson, Binomial, mean/median/mode/SD + **Timed Mock #4: GATE 2024 CS1**. |

### Phase 5: Final Mock Sprint & Surgical Revision (Days 36–40 · Feb 1 – Feb 5)

| Day | Date | Focus | Exact Plan |
| :---: | :---: | :--- | :--- |
| **36** | Feb 1 | **Mock + Analysis** | Morning (9:30–12:30): **GATE 2024 CS2** (strict exam conditions, virtual calculator practice!). Afternoon: Deep error analysis + revise top 3 weak topics. |
| **37** | Feb 2 | **Mock + Analysis** | Morning (9:30–12:30): **GATE 2025 CS1**. Afternoon: Revise TOC + Compiler + Digital Logic error logs & formula sheets. |
| **38** | Feb 3 | **Mock + Analysis** | Morning (9:30–12:30): **GATE 2025 CS2**. Afternoon: Revise OS + COA + DBMS + CN formulas (EMAT, AMAT, pipeline speedup, B+ tree order, CIDR, TCP, GBN/SR, CSMA/CD). |
| **39** | Feb 4 | **Mock + Light GA** | Morning (9:30–12:30): **GATE 2026 CS1** *(or CS2 — keep the other for a quick untimed skim or swap!)*. Afternoon: Review Maths/Discrete/Algo/PDS formulas & **ALL trap rules** from your mistake log. |
| **40** | Feb 5 | **Final Calm Day** | Light 3–4 hr skim of **GATE 2026 CS2** + Mistake Notebook + Formula Sheets (NO heavy new topics!). Check admit card, ID, exam center route, virtual calculator shortcuts. **Sleep 7.5–8 hours!** |

---

## 5. Exam-Day Strategy (CS1 / CS2 / CS3)

1. **Practice with the GATE Virtual Calculator!** (No physical calculator allowed — it slows people down if they don't rehearse logs, exponentials, powers, and memory keys!)
2. **Recommended 2-Pass Strategy:**
   - **Pass 1 (Minutes 0–100):** Attempt **General Aptitude first** (15–20 min to bank calm marks!) OR your strongest core section (TOC/CD!), skipping anything taking > 3 minutes or looking messy. Mark doubtful Qs for review.
   - **Pass 2 (Minutes 100–160):** Solve remaining 2-mark numericals, MSQs (check *every* option independently as True/False!), and multi-step proofs.
   - **Pass 3 (Minutes 160–180):** Re-check **units** (bits vs bytes, KB = $2^{10}$ vs $10^3$, bps vs Bps, ms vs $\mu$s!), NAT rounding/decimal instructions, and make sure **0 NAT/MSQ questions are left blank** (no negative marking!).
3. **Top Silly Mistakes to Guard Against (IIT Madras Paper Favorites):**
   - `log` base 2 vs base 10 vs `ln`.
   - Indexed from **0 vs 1** (arrays, heaps, pages, TCP seq nos).
   - **Inclusive vs exclusive** bounds (fragmentation offsets, CIDR usable hosts vs total IPs).
   - Reading "**NOT** true" / "**INCORRECT**" / "**FALSE**" carefully!
   - Multiple Select Questions (MSQs): stop stopping after finding 1 true option — test all 4!

---

## 6. High-Yield Folder Map
Every subject folder has the same clean structure:
- `Notes/` → Crisp topper handwritten notes (1,062 pages total across all 12 PDFs — fast primary study!).
- `PYQs/` → Standalone **2027 GATE Overflow PYQ PDFs** extracted for that exact subject (with Topic-wise Key Concepts, Quick Formula Reference, Common Pitfalls & Answer Keys!).
- `Reference_Books/` → Legitimate, free, open-access university textbooks & lecture notes (MIT, Harvard, IIT Madras, UIUC, Wisconsin, Dartmouth, ETSU, etc.).
- Plus [00_Official_and_PYQs/](./00_Official_and_PYQs/) has official GATE 2021–2026 Question Papers + Final Answer Keys + the 4 full GATE Overflow 2027 Volumes!
- See [RESOURCES_INDEX.md](./RESOURCES_INDEX.md) for the complete catalog of every downloaded file and best online practice/mock portals.
