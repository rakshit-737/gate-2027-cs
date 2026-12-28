(() => {
  "use strict";

  const DATA = window.GATE_DATA || { blobBase: "", rawBase: "", stats: { pdfs: 180 }, files: {} };
  const STORAGE_KEY = "gate2027_cs_state_v1";

  const SHIFTS = {
    CS1: { iso: "2027-02-06T09:30:00+05:30", label: "Sat, 6 Feb 2027 · 09:30 AM IST" },
    CS2: { iso: "2027-02-06T14:30:00+05:30", label: "Sat, 6 Feb 2027 · 02:30 PM IST" },
    CS3: { iso: "2027-02-07T09:30:00+05:30", label: "Sun, 7 Feb 2027 · 09:30 AM IST" },
  };

  const PHASE_LABELS = {
    p1: "P1 · TOC & CD",
    p2: "P2 · Core",
    p3: "P3 · Systems",
    p4: "P4 · Math",
    p5: "P5 · Mocks",
  };

  const SUBJECTS = [
    { id: "06_Theory_of_Computation", code: "TOC", name: "Theory of Computation", weight: 8, section: "Section 6 · ★ Start Here", topics: [
      "Regular expressions & identities", "DFA / NFA / ε-NFA equivalence & minimization", "Mealy & Moore machines",
      "Closure properties of Regular Languages", "Myhill-Nerode theorem & counting DFAs", "Pumping lemma for Regular Languages",
      "Context-free grammars & ambiguity", "CNF / GNF & CYK algorithm", "PDA vs DPDA & DCFL",
      "Closure properties of CFL & DCFL", "Pumping lemma for CFL & unary CFLs", "Turing machines & variants",
      "Recursive vs Recursively Enumerable languages", "Decidability matrix & reductions", "Rice's theorem & countability"
    ]},
    { id: "07_Compiler_Design", code: "CD", name: "Compiler Design", weight: 5, section: "Section 7", topics: [
      "Lexical analysis & tokenization", "Top-down parsing: LL(1), FIRST & FOLLOW", "Bottom-up parsing: LR(0), SLR(1), LALR(1), CLR(1)",
      "Parser conflicts & grammar hierarchy", "Syntax-directed translation (S/L-attributed)", "Runtime environments & activation records",
      "Intermediate code generation (3AC, SSA basics)", "Local optimization & basic blocks", "Data flow: constant propagation",
      "Data flow: liveness analysis", "Data flow: common subexpression elimination"
    ]},
    { id: "02_Digital_Logic", code: "DL", name: "Digital Logic", weight: 5, section: "Section 2", topics: [
      "Boolean algebra & De Morgan minimization", "Karnaugh Maps (K-Maps) & don't cares", "Quine-McCluskey tabular method",
      "Combinational circuits (MUX, decoder, adders, CLA)", "Sequential circuits (SR, JK, D, T flip-flops)", "Counters, shift registers & FSMs",
      "Signed number representations (1's / 2's comp)", "Fixed-point & IEEE-754 floating-point arithmetic"
    ]},
    { id: "04_Programming_and_Data_Structures", code: "PDS", name: "Programming & Data Structures", weight: 10, section: "Section 4", topics: [
      "C pointers, arrays, strings & precedence", "Storage classes, static/dynamic scoping & passing", "Structs, unions & dynamic memory",
      "Recursion tracing & call stacks", "Linked lists (singly, doubly, circular)", "Stacks & queues (infix/postfix/eval)",
      "Binary trees & traversal reconstruction", "Binary Search Trees (BST) & AVL basics", "Binary heaps (build O(n), heapify)", "Graph representations"
    ]},
    { id: "05_Algorithms", code: "ALGO", name: "Algorithms", weight: 8, section: "Section 5", topics: [
      "Asymptotic notations (O, Ω, Θ, o, ω)", "Worst-case time/space & recurrences (Master Theorem)", "Searching & comparison sorting bounds",
      "Merge, Quick, Heap, Insertion, Counting & Radix sort", "Hashing (chaining, linear/quadratic/double)", "Divide & Conquer",
      "Greedy (Huffman, knapsack, activity, MST)", "Dynamic Programming (LCS, MCM, 0/1 knapsack, APSP)", "BFS, DFS, topo sort & SCC",
      "MST (Kruskal, Prim) & shortest paths (Dijkstra, Bellman-Ford)"
    ]},
    { id: "08_Operating_System", code: "OS", name: "Operating System", weight: 9, section: "Section 8", topics: [
      "System calls & fork() puzzles", "Processes, threads (user vs kernel) & IPC", "Critical section, Peterson's & atomic ops",
      "Semaphores, mutexes & classic sync problems", "Deadlock detection, prevention & Banker's", "CPU scheduling (FCFS, SJF, SRTF, RR, priority)",
      "I/O & disk scheduling (SCAN, C-SCAN, LOOK)", "Paging, multi-level paging, TLB & EMAT", "Virtual memory & page replacement (Belady/LRU/Opt)",
      "File systems (inodes, max file size, allocation)"
    ]},
    { id: "03_Computer_Organization_and_Architecture", code: "COA", name: "Computer Organization & Arch", weight: 8, section: "Section 3", topics: [
      "Instruction set formats & addressing modes", "ALU design (CLA, Booth's intuition)", "Control unit: hardwired vs microprogrammed",
      "Memory interfacing & chip count", "Cache mapping (direct, assoc, set-assoc)", "Write policies & AMAT numericals",
      "I/O interface: polling, interrupt & DMA", "Instruction pipelining & speedup", "Pipeline hazards, forwarding & branch penalty"
    ]},
    { id: "09_Databases", code: "DBMS", name: "Databases", weight: 8, section: "Section 9", topics: [
      "ER model & min-table mapping", "Integrity constraints & relational model", "Relational algebra & joins/division",
      "Tuple relational calculus & safety", "SQL (nested, GROUP BY/HAVING, NULL, EXISTS)", "Functional dependencies, closures & minimal cover",
      "Normal forms (1NF, 2NF, 3NF, BCNF)", "Lossless & dependency-preserving decomposition", "File organization, B & B+ trees indexing",
      "Transactions, ACID & conflict/view serializability", "Recoverability, 2PL, strict 2PL & timestamp ordering"
    ]},
    { id: "10_Computer_Networks", code: "CN", name: "Computer Networks", weight: 8, section: "Section 10", topics: [
      "Layering (OSI / TCP-IP) & encapsulation", "Switching (circuit, packet, virtual circuit)", "Performance metrics (delays, throughput, efficiency)",
      "Error detection (CRC, checksum, Hamming)", "Flow control (Stop-Wait, GBN, SR)", "MAC (ALOHA, CSMA/CD min frame, Ethernet)",
      "Distance Vector & Link State routing", "IPv4 fragmentation, CIDR subnetting & NAT", "TCP handshake, seq/ACK, flow & congestion control",
      "Socket API, DNS & HTTP"
    ]},
    { id: "01_Engineering_Mathematics", code: "MATH", name: "Engineering & Discrete Math", weight: 14, section: "Section 1", topics: [
      "Propositional & First-Order Logic", "Sets, relations (equivalence counting) & functions", "Partial orders, Hasse diagrams & lattices",
      "Monoids, groups & Lagrange's theorem", "Graphs: connectivity, matching, planar, colouring", "Combinatorics, recurrences & generating functions",
      "Matrices, rank, determinants & AX=B", "Eigenvalues, eigenvectors & Cayley-Hamilton", "LU decomposition",
      "Limits, continuity & differentiability", "Mean Value Theorem & maxima/minima", "Integration",
      "Conditional probability & Bayes' theorem", "Random variables & distributions (Uniform/Normal/Exp/Poisson/Binomial)", "Mean, median, mode & standard deviation"
    ]},
    { id: "11_General_Aptitude", code: "GA", name: "General Aptitude", weight: 15, section: "Mandatory · Fixed 15M", topics: [
      "Verbal: grammar, tenses & agreement", "Verbal: vocabulary, idioms & RC", "Quant: percentages, ratios, powers & logs",
      "Quant: series, P&C, mensuration & geometry", "Quant: data interpretation (charts/tables)", "Analytical: deduction, analogy & reasoning",
      "Spatial: rotation, folding, mirroring & 3D"
    ]},
    { id: "00_Official_and_PYQs", code: "OFFICIAL", name: "Official Papers & Full PYQ Volumes", weight: 0, section: "GATE 2021–2026 + GO 2027", topics: [] },
  ];

  // 40-day roadmap: Dec 28, 2026 -> Feb 5, 2027
  const ROADMAP_RAW = [
    ["p1","2026-12-28","TOC (Day 1/5)","06_Theory_of_Computation","DFA, NFA, ε-NFA, minimization, Mealy/Moore, Regex & Arden's Theorem.",["Read TOC handwritten notes: FA & Regex section","Drill ~60 FA/Regex PYQs in TOC GO 2027 PDF","Memorize Arden's ε-trap & subset construction 2^n"]],
    ["p1","2026-12-29","TOC (Day 2/5)","06_Theory_of_Computation","Closure properties of RL, Myhill-Nerode, Pumping Lemma (RL), counting DFAs.",["Master Myhill-Nerode min-DFA state counting","Practice RL closure & pumping lemma traps in TOC Lab","Finish all remaining Regular Language PYQs"]],
    ["p1","2026-12-30","TOC (Day 3/5)","06_Theory_of_Computation","CFG, ambiguity, CNF/GNF, CYK, PDA vs DPDA, DCFL vs CFL.",["Cover CFG/CNF/GNF derivation lengths (2n-1 vs n)","Compare NPDA vs DPDA (final state vs empty stack)","Solve ~65 CFG/PDA PYQs"]],
    ["p1","2026-12-31","TOC (Day 4/5)","06_Theory_of_Computation","Closure properties of CFL/DCFL, Pumping Lemma (CFL), unary CFLs.",["Drill CFL ∩ Regular = CFL proofs","Memorize classic RL vs DCFL vs CFL vs CSL examples","Finish all remaining CFL/PDA PYQs"]],
    ["p1","2027-01-01","TOC (Day 5/5)","06_Theory_of_Computation","Turing machines, R vs RE, Decidability Matrix, Rice's theorem, countability.",["Complete ALL TM & Undecidability PYQs","Score 100% on TOC Lab Quiz Mode (both matrices)","Take timed 30-Q TOC checkpoint"]],
    ["p1","2027-01-02","Compiler Design (1/2)","07_Compiler_Design","Lexical analysis & parsing: LL(1), FIRST/FOLLOW, LR(0)/SLR/LALR/CLR.",["Read CD notes: Lexing + Parsing","Compare LL(1)/LR power hierarchy & conflicts","Solve all parsing PYQs"]],
    ["p1","2027-01-03","Compiler Design (2/2)","07_Compiler_Design","SDT, runtime environments, ICG (3AC/SSA), local optimization & Data Flow.",["Review IITM CS3300 SDT & optimization slides","Drill constant prop, liveness & CSE questions","Finish remaining Compiler Design PYQs"]],
    ["p2","2027-01-04","Digital Logic (1/2)","02_Digital_Logic","Boolean algebra, K-Map, tabular method, fixed & IEEE-754 floating point.",["Read DL notes: Minimization + Number Representation","Practice IEEE-754 denormal/range/precision math","Solve K-Map & number system PYQs"]],
    ["p2","2027-01-05","Digital Logic (2/2)","02_Digital_Logic","Combinational circuits (MUX/decoders/adders) & sequential circuits (FFs/counters/FSMs).",["Drill MUX-based function implementation","Practice JK/D/T counter state transitions","Finish all Digital Logic PYQs"]],
    ["p2","2027-01-06","PDS (1/4) — C","04_Programming_and_Data_Structures","Pointers, arrays, strings, storage classes, scoping, structs, operator precedence.",["Read C section notes (+ Beej's Guide for tricky pointers)","Trace pointer arithmetic & static scoping puzzles","Solve 40+ C Programming PYQs"]],
    ["p2","2027-01-07","PDS (2/4)","04_Programming_and_Data_Structures","Recursion tracing, linked lists, stacks, queues, infix/postfix.",["Trace recursion output & call-count PYQs","Practice circular queue & postfix evaluation","Finish C + linear DS PYQs"]],
    ["p2","2027-01-08","PDS (3/4)","04_Programming_and_Data_Structures","Trees, binary trees, traversals/reconstruction, BSTs, AVL basics.",["Master preorder/inorder/postorder reconstruction","Count labelled/unlabelled binary trees (Catalan)","Solve tree & BST PYQs"]],
    ["p2","2027-01-09","PDS (4/4)","04_Programming_and_Data_Structures","Binary heaps (build O(n), heapify, insert/delete) & graph representations.",["Drill min/max-heap array ops & height sums","Complete all remaining PDS PYQs","Daily 5 GA + 5 Math micro-drill"]],
    ["p2","2027-01-10","Algorithms (1/4)","05_Algorithms","Asymptotic analysis, worst-case time/space, recurrences & Master Theorem.",["Read Algo notes: Asymptotics + Recurrences","Solve tricky recursion-tree & asymptotic ranking Qs","Drill asymptotic PYQs"]],
    ["p2","2027-01-11","Algorithms (2/4)","05_Algorithms","Searching, sorting (stability, worst/avg bounds), hashing.",["Compare Merge/Quick/Heap/Insertion/Radix bounds","Practice linear, quadratic & double hashing probing","Solve sorting & hashing PYQs"]],
    ["p2","2027-01-12","Algorithms (3/4)","05_Algorithms","Divide & Conquer, Greedy (Huffman/knapsack/jobs), DP (LCS/MCM/Bellman-Ford/FW).",["Revise Erickson DP/Greedy chapters where fuzzy","Trace Huffman & Matrix Chain Multiplication","Solve D&C, Greedy & DP PYQs"]],
    ["p2","2027-01-13","Algorithms (4/4) + Mock #1","05_Algorithms","BFS/DFS edge classification, topo sort, SCC, MST & shortest paths + GATE 2021 CS.",["Finish all Graph Algorithm PYQs","Attempt GATE 2021 CS (timed 180m) & log score","Review mistakes in Trap Log"]],
    ["p3","2027-01-14","Operating System (1/4)","08_Operating_System","System calls (fork puzzles), processes, threads (user/kernel), IPC.",["Master fork() process-count & output puzzles","Review OSTEP cpu-api & threads-intro","Solve process/thread PYQs"]],
    ["p3","2027-01-15","Operating System (2/4)","08_Operating_System","Concurrency, synchronization (Peterson, mutex, semaphores) & Deadlock.",["Trace producer-consumer, readers-writers, dining philo","Practice Banker's algorithm & RAG cycle checks","Solve sync & deadlock PYQs"]],
    ["p3","2027-01-16","Operating System (3/4)","08_Operating_System","CPU scheduling & I/O + Disk scheduling.",["Drill Gantt charts: SRTF, RR, multilevel, starvation","Practice SCAN, C-SCAN, LOOK head movements","Solve scheduling PYQs"]],
    ["p3","2027-01-17","Operating System (4/4)","08_Operating_System","Paging, multi-level paging, TLB/EMAT, virtual memory & file systems.",["Nail multi-level page table size & EMAT formulas","Practice Belady's anomaly, LRU, Optimal page faults","Compute inode max file size + finish OS PYQs"]],
    ["p3","2027-01-18","COA (1/3)","03_Computer_Organization_and_Architecture","ISA & addressing modes, ALU design, hardwired vs microprogrammed control.",["Decode instruction bit-fields & opcode expansion","Compare horizontal vs vertical microprogramming","Solve ISA/ALU/CU PYQs"]],
    ["p3","2027-01-19","COA (2/3)","03_Computer_Organization_and_Architecture","Memory interfacing, hierarchy, cache mapping & AMAT.",["Drill direct, associative & set-associative tag/index/offset","Practice write-through vs write-back dirty bit math","Solve cache & memory PYQs"]],
    ["p3","2027-01-20","COA (3/3) + Mock #2","03_Computer_Organization_and_Architecture","Interrupts, DMA, instruction pipelining & hazards + GATE 2022 CS.",["Drill pipeline stall cycles, forwarding & branch penalty","Compute DMA cycle-stealing vs burst overhead","Attempt GATE 2022 CS (timed 180m) & log score"]],
    ["p3","2027-01-21","Databases (1/3)","09_Databases","ER model, relational model, integrity constraints, RA & TRC.",["Practice ER-to-table minimum table reductions","Drill RA division, outer joins & safe TRC queries","Review Korth ch2 & ch6 slides as needed"]],
    ["p3","2027-01-22","Databases (2/3)","09_Databases","SQL (joins, correlated, GROUP BY, NULL) & Normalization (1NF–BCNF).",["Drill tricky SQL NULL 3-valued logic & EXISTS","Find candidate keys, minimal cover, lossless & dep-pres","Solve SQL & normalization PYQs"]],
    ["p3","2027-01-23","Databases (3/3)","09_Databases","File organization, B/B+ trees, Transactions & Concurrency Control.",["Compute exact B/B+ tree order & block pointers","Test conflict/view serializability, strict 2PL & timestamps","Finish all DBMS PYQs"]],
    ["p3","2027-01-24","Computer Networks (1/3)","10_Computer_Networks","Layering, switching, delay/throughput metrics, CRC/Hamming, Stop-Wait/GBN/SR.",["Practice transmission + propagation + efficiency formulas","Trace GBN vs SR window/sequence bit counts","Solve DLL & error-detection PYQs"]],
    ["p3","2027-01-25","Computer Networks (2/3)","10_Computer_Networks","MAC (ALOHA, CSMA/CD), Ethernet, DV/LS routing, IPv4 frag/CIDR/NAT.",["Memorize CSMA/CD L ≥ 2·d·B / v min frame size","Practice IPv4 fragmentation offset (÷8!) & CIDR aggregation","Drill distance-vector count-to-infinity"]],
    ["p3","2027-01-26","Computer Networks (3/3) + Mock #3","10_Computer_Networks","TCP flow/congestion control, socket API, DNS, HTTP + GATE 2023 CS.",["Trace TCP slow start, AIMD, fast retransmit & seq nos","Review DNS recursive/iterative & HTTP persistent/pipelined","Attempt GATE 2023 CS (timed 180m) & log score"]],
    ["p4","2027-01-27","Discrete Math (1/2)","01_Engineering_Mathematics","Propositional/FOL logic, sets, relations, functions, posets & lattices.",["Practice quantifier negation & FOL validity","Count reflexive/symmetric/transitive/equivalence relations","Verify Hasse diagram & distributive/complemented lattices"]],
    ["p4","2027-01-28","Discrete Math (2/2)","01_Engineering_Mathematics","Monoids/groups, Graph theory (connectivity/matching/colouring), Combinatorics.",["Review Lagrange's theorem & cyclic groups","Drill planar V-E+F=2, chromatic poly, Euler/Hamilton","Solve recurrences & generating function PYQs"]],
    ["p4","2027-01-29","Linear Algebra","01_Engineering_Mathematics","Matrices, rank, det, AX=B, eigenvalues/eigenvectors, LU decomposition.",["Drill rank/consistency rules for AX=B","Use trace/det/Cayley-Hamilton shortcuts for eigenvalues","Solve CSE + extra all-branch LA PYQs"]],
    ["p4","2027-01-30","Calculus","01_Engineering_Mathematics","Limits, continuity, differentiability, MVT, maxima/minima, integration.",["Practice L'Hôpital & Taylor series limits","Check Rolle's / Lagrange MVT conditions","Solve definite/improper integral shortcuts"]],
    ["p4","2027-01-31","Probability & Stats + Mock #4","01_Engineering_Mathematics","Bayes, RVs, Uniform/Normal/Exp/Poisson/Binomial + GATE 2024 CS1.",["Master conditional prob, Bayes & memoryless Exponential","Drill E[X], Var(X) & standard distribution identities","Attempt GATE 2024 CS1 (timed 180m) & log score"]],
    ["p5","2027-02-01","Mock Sprint #5","00_Official_and_PYQs","GATE 2024 CS2 (9:30–12:30 strict CBT + virtual calculator) & analysis.",["Take GATE 2024 CS2 with virtual calculator only","Deep error review — update Trap Log","Revise top 3 weakest topics immediately"]],
    ["p5","2027-02-02","Mock Sprint #6","00_Official_and_PYQs","GATE 2025 CS1 + revise TOC, Compiler & Digital Logic traps.",["Take GATE 2025 CS1 (timed 180m)","Re-check TOC Decidability & Closure matrices","Re-read CD & DL formula traps"]],
    ["p5","2027-02-03","Mock Sprint #7","00_Official_and_PYQs","GATE 2025 CS2 + revise OS, COA, DBMS & CN formulas.",["Take GATE 2025 CS2 (timed 180m)","Review EMAT, AMAT, pipeline speedup, B+ tree, CIDR, TCP","Re-solve 10 bookmarked mistake-log problems"]],
    ["p5","2027-02-04","Mock Sprint #8","00_Official_and_PYQs","GATE 2026 CS1 + revise Math, Discrete, Algo & PDS formulas.",["Take GATE 2026 CS1 (timed 180m)","Skim Math/Algo/PDS high-yield cheats","Do 15 min Spatial + Quant GA warm-up"]],
    ["p5","2027-02-05","Final Calm Day","00_Official_and_PYQs","Light skim of GATE 2026 CS2, full Mistake Notebook, rest & logistics.",["Light 3–4h skim of GATE 2026 CS2 + Trap Log (no heavy new topics!)","Check admit card, valid ID & exam center route","Sleep 7.5–8 hours — trust your prep!"]],
  ];

  const ROADMAP = ROADMAP_RAW.map((r, idx) => ({
    day: idx + 1,
    phase: r[0],
    date: r[1],
    subject: r[2],
    folderId: r[3],
    summary: r[4],
    subtasks: r[5],
  }));

  const FLASHCARDS = [
    { tag: "Trap · Regular", q: "Is L = { w ∈ {0,1}* | #substrings('01') = #substrings('10') } regular, DCFL, CFL, or non-CFL?", a: "<strong>REGULAR!</strong> Equal counts of substrings <code>01</code> and <code>10</code> holds iff the first symbol equals the last symbol (or |w| ≤ 1): <code>ε + 0 + 1 + 0(0+1)*0 + 1(0+1)*1</code>." },
    { tag: "Arden's Theorem", q: "When does R = Q + RP have the UNIQUE solution R = QP*?", a: "Only when <strong>ε ∉ P</strong>! If P contains ε, the solution is NOT unique (you can add any arbitrary language unioned with QP*)." },
    { tag: "Minimization", q: "State the Myhill-Nerode theorem in one line.", a: "A language L is regular iff its equivalence relation ≡<sub>L</sub> has <strong>finitely many classes</strong>, and that exact index equals the <strong>minimum number of states</strong> in a complete DFA for L." },
    { tag: "Subset Const.", q: "An n-state NFA is converted to a DFA. What is the tight upper bound on DFA states?", a: "<strong>2<sup>n</sup> states</strong> — and it is tight (e.g., strings whose n-th symbol from the right is '1' require exactly 2<sup>n</sup> DFA states)." },
    { tag: "Pumping Lemma", q: "If L satisfies the Pumping Lemma for Regular Languages, is L necessarily regular?", a: "<strong>NO!</strong> The Pumping Lemma is a <strong>necessary, NOT sufficient</strong> condition. It can only disprove regularity by contradiction." },
    { tag: "Trap · Unary CFL", q: "Is every Context-Free Language over a single-letter alphabet Σ = {a} necessarily regular?", a: "<strong>YES!</strong> By Parikh's theorem, every unary CFL is regular (so e.g. {a<sup>p</sup> : p prime} and {a<sup>n²</sup>} are not even CFLs)." },
    { tag: "Normal Forms", q: "How many derivation steps are needed for a string of length n ≥ 1 in CNF vs GNF?", a: "<strong>CNF:</strong> exactly <strong>2n − 1</strong> steps.<br><strong>GNF:</strong> exactly <strong>n</strong> steps." },
    { tag: "PDA vs DPDA", q: "Compare acceptance by final state vs empty stack for NPDA and DPDA.", a: "<strong>NPDA:</strong> Equivalent.<br><strong>DPDA:</strong> Final state is <strong>strictly more powerful</strong> than empty stack (empty-stack DPDA accepts only prefix-free DCFLs)." },
    { tag: "Ambiguity", q: "Give the classic inherently ambiguous CFL.", a: "<strong>{ a<sup>i</sup>b<sup>j</sup>c<sup>k</sup> | i = j or j = k }</strong>. Every CFG generating it is ambiguous. Also remember: every DCFL is unambiguous, but <code>{ww<sup>R</sup>}</code> is unambiguous CFL yet NOT DCFL." },
    { tag: "Decidability Trap", q: "Given CFL L and Regular R: which of L ⊆ R and R ⊆ L is decidable?", a: "<strong>L ⊆ R is DECIDABLE</strong> (check <code>L ∩ R̄ = ∅</code>, which is CFL emptiness!).<br><strong>R ⊆ L is UNDECIDABLE</strong> (requires complementing CFL L)." },
    { tag: "R vs RE", q: "When is a language L guaranteed to be Recursive (Decidable)?", a: "IFF <strong>both L and its complement L̄ are Recursively Enumerable (RE)</strong> (via running both recognizers in parallel / dovetailing)." },
    { tag: "Rice's Theorem", q: "Does Rice's theorem apply to 'Does TM M halt in ≤ 100 steps on blank tape?'", a: "<strong>NO!</strong> That is a syntactic/bounded machine property, NOT a semantic property of L(M). It is <strong>DECIDABLE</strong> (just simulate 100 steps!)." },
    { tag: "TM Variants", q: "Which of these has the SAME power as a single-tape DTM: 2-stack PDA, LBA, 2-way DFA, queue automaton?", a: "<strong>2-stack PDA</strong> and <strong>queue automaton</strong> = full TM.<br>LBA = strictly weaker (CSL).<br>2-way DFA = strictly weaker (still just Regular!)." },
    { tag: "Countability", q: "Is the set of all non-regular languages countable or uncountable? What about all TMs?", a: "All TMs / DFAs / CFGs / RE / Regular languages: <strong>countably infinite (ℵ<sub>0</sub>)</strong>.<br>All languages, non-regular languages, non-RE languages: <strong>uncountable (2<sup>ℵ₀</sup>)</strong>." },
  ];

  const DEC_HEADERS = ["Problem", "RL", "DCFL", "CFL", "CSL", "R", "RE"];
  const DEC_ROWS = [
    ["Membership (w ∈ L?)", "D", "D", "D", "D", "D", "UD"],
    ["Emptiness (L = ∅?)", "D", "D", "D", "UD", "UD", "UD"],
    ["Finiteness (L finite?)", "D", "D", "D", "UD", "UD", "UD"],
    ["Universality (L = Σ*?)", "D", "D", "UD", "UD", "UD", "UD"],
    ["Equivalence (L₁ = L₂?)", "D", "D", "UD", "UD", "UD", "UD"],
    ["Containment (L₁ ⊆ L₂?)", "D", "UD", "UD", "UD", "UD", "UD"],
    ["Disjointness (L₁∩L₂ = ∅?)", "D", "UD", "UD", "UD", "UD", "UD"],
    ["Regularity (is L reg?)", "D", "D", "UD", "UD", "UD", "UD"],
    ["L ⊆ R (L class, R reg)", "D", "D", "D", "UD", "UD", "UD"],
    ["R ⊆ L (R reg, L class)", "D", "D", "UD", "UD", "UD", "UD"],
    ["Is G ambiguous?", "—", "—", "UD", "—", "—", "—"],
  ];

  const CL_HEADERS = ["Operation", "RL", "DCFL", "CFL", "CSL", "R", "RE"];
  const CL_ROWS = [
    ["Union (∪)", "Yes", "No", "Yes", "Yes", "Yes", "Yes"],
    ["Intersection (∩)", "Yes", "No", "No", "Yes", "Yes", "Yes"],
    ["Complement (L̄)", "Yes", "Yes", "No", "Yes", "Yes", "No"],
    ["Difference (L₁ − L₂)", "Yes", "No", "No", "Yes", "Yes", "No"],
    ["Concatenation (·)", "Yes", "No", "Yes", "Yes", "Yes", "Yes"],
    ["Kleene Star (*)", "Yes", "No", "Yes", "Yes", "Yes", "Yes"],
    ["Reversal (Lᴿ)", "Yes", "No", "Yes", "Yes", "Yes", "Yes"],
    ["∩ with Regular", "Yes", "Yes", "Yes", "Yes", "Yes", "Yes"],
    ["Homomorphism h(L)", "Yes", "No", "Yes", "No", "No", "Yes"],
    ["Inverse Hom h⁻¹(L)", "Yes", "Yes", "Yes", "Yes", "Yes", "Yes"],
    ["Quotient w/ Reg (L/R)", "Yes", "Yes", "Yes", "—", "—", "Yes"],
  ];

  const DEFAULT_MOCKS = [
    { id: "m2021", name: "GATE 2021 CS", scheduled: "Jan 13", qp: "00_Official_and_PYQs/Official_Papers_2021_to_2026/GATE2021_CS_QP.pdf", key: "00_Official_and_PYQs/Official_Papers_2021_to_2026/GATE2021_CS_Key.pdf" },
    { id: "m2022", name: "GATE 2022 CS", scheduled: "Jan 20", qp: "00_Official_and_PYQs/Official_Papers_2021_to_2026/GATE2022_CS_QP.pdf", key: "00_Official_and_PYQs/Official_Papers_2021_to_2026/GATE2022_CS_Key.pdf" },
    { id: "m2023", name: "GATE 2023 CS", scheduled: "Jan 26", qp: "00_Official_and_PYQs/Official_Papers_2021_to_2026/GATE2023_CS_QP.pdf", key: "00_Official_and_PYQs/Official_Papers_2021_to_2026/GATE2023_CS_Key.pdf" },
    { id: "m2024a", name: "GATE 2024 CS1", scheduled: "Jan 31", qp: "00_Official_and_PYQs/Official_Papers_2021_to_2026/GATE2024_CS1_QP.pdf", key: "00_Official_and_PYQs/Official_Papers_2021_to_2026/GATE2024_CS1_Key.pdf" },
    { id: "m2024b", name: "GATE 2024 CS2", scheduled: "Feb 1", qp: "00_Official_and_PYQs/Official_Papers_2021_to_2026/GATE2024_CS2_QP.pdf", key: "00_Official_and_PYQs/Official_Papers_2021_to_2026/GATE2024_CS2_Key.pdf" },
    { id: "m2025a", name: "GATE 2025 CS1", scheduled: "Feb 2", qp: "00_Official_and_PYQs/Official_Papers_2021_to_2026/GATE2025_CS1_QP.pdf", key: "00_Official_and_PYQs/Official_Papers_2021_to_2026/GATE2025_CS1_Key.pdf" },
    { id: "m2025b", name: "GATE 2025 CS2", scheduled: "Feb 3", qp: "00_Official_and_PYQs/Official_Papers_2021_to_2026/GATE2025_CS2_QP.pdf", key: "00_Official_and_PYQs/Official_Papers_2021_to_2026/GATE2025_CS2_Key.pdf" },
    { id: "m2026a", name: "GATE 2026 CS1", scheduled: "Feb 4", qp: "00_Official_and_PYQs/Official_Papers_2021_to_2026/GATE2026_CS1_QP.pdf", key: "00_Official_and_PYQs/Official_Papers_2021_to_2026/GATE2026_CS1_Key.pdf" },
    { id: "m2026b", name: "GATE 2026 CS2", scheduled: "Feb 5 (skim)", qp: "00_Official_and_PYQs/Official_Papers_2021_to_2026/GATE2026_CS2_QP.pdf", key: "00_Official_and_PYQs/Official_Papers_2021_to_2026/GATE2026_CS2_Key.pdf" },
  ];

  const DEFAULT_TRAPS = [
    { id: "t1", subject: "TOC", text: "Equal number of substrings '01' and '10' is REGULAR (just first symbol == last symbol!).", reviewed: false },
    { id: "t2", subject: "CN", text: "IPv4 Fragmentation Offset is stored in units of 8 bytes — every non-last fragment's payload must be a multiple of 8.", reviewed: false },
    { id: "t3", subject: "TOC", text: "For CFL L and Regular R: L ⊆ R is DECIDABLE, while R ⊆ L is UNDECIDABLE.", reviewed: false },
  ];

  function defaultState() {
    return {
      theme: "dark",
      shift: "CS1",
      daysDone: {},
      subtasks: {},
      dayNotes: {},
      dayHours: {},
      topics: {},
      confidence: {},
      fcMastered: {},
      sessions: [],
      traps: DEFAULT_TRAPS,
      mockScores: {},
      customMocks: [],
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return { ...defaultState(), ...JSON.parse(raw) };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    updateKPIs();
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function encodePath(p) {
    return p.split("/").map(encodeURIComponent).join("/");
  }
  function blobUrl(p) { return DATA.blobBase + encodePath(p); }
  function rawUrl(p) { return DATA.rawBase + encodePath(p); }

  function todayIsoLocal() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  // Theme
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.getElementById("themeToggle").textContent = state.theme === "dark" ? "☀" : "☾";
  }
  document.getElementById("themeToggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
    saveState();
  });

  // Shift & Countdown
  function applyShift() {
    const s = SHIFTS[state.shift] || SHIFTS.CS1;
    document.getElementById("shiftDateLabel").textContent = s.label;
    document.querySelectorAll(".shift-btn").forEach(b => b.classList.toggle("active", b.dataset.shift === state.shift));
    tickCountdown();
  }
  function tickCountdown() {
    const target = new Date((SHIFTS[state.shift] || SHIFTS.CS1).iso).getTime();
    const diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    document.getElementById("cdDays").textContent = String(d).padStart(2, "0");
    document.getElementById("cdHours").textContent = String(h).padStart(2, "0");
    document.getElementById("cdMins").textContent = String(m).padStart(2, "0");
    document.getElementById("cdSecs").textContent = String(s).padStart(2, "0");
  }
  document.querySelectorAll(".shift-btn").forEach(b => {
    b.addEventListener("click", () => { state.shift = b.dataset.shift; applyShift(); saveState(); });
  });

  // Tabs
  function switchTab(id) {
    document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t.dataset.tab === id));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === `tab-${id}`));
  }
  document.querySelectorAll(".tab").forEach(t => t.addEventListener("click", () => switchTab(t.dataset.tab)));

  // KPIs
  function updateKPIs() {
    const daysDoneCount = ROADMAP.filter(r => state.daysDone[r.day]).length;
    document.getElementById("kpiDays").textContent = daysDoneCount;
    document.getElementById("barDays").style.width = `${(daysDoneCount / ROADMAP.length) * 100}%`;

    let totalTopics = 0, doneTopics = 0, weighted = 0;
    SUBJECTS.forEach(s => {
      if (!s.topics.length) return;
      totalTopics += s.topics.length;
      const done = s.topics.filter((_, i) => state.topics[`${s.id}:${i}`]).length;
      doneTopics += done;
      weighted += s.weight * (done / s.topics.length);
    });
    document.getElementById("kpiTopics").textContent = doneTopics;
    document.getElementById("kpiTopicsTotal").textContent = `/ ${totalTopics}`;
    document.getElementById("barTopics").style.width = totalTopics ? `${(doneTopics / totalTopics) * 100}%` : "0%";
    document.getElementById("kpiMarks").textContent = Math.round(weighted);
    document.getElementById("barMarks").style.width = `${Math.min(100, weighted)}%`;

    let hrs = 0;
    Object.values(state.dayHours).forEach(v => { hrs += parseFloat(v) || 0; });
    state.sessions.forEach(s => { hrs += (s.mins || 0) / 60; });
    document.getElementById("kpiHours").textContent = hrs.toFixed(1);

    // Streak: consecutive done days from Day 1 or highest run ending at latest done
    let streak = 0;
    for (let i = ROADMAP.length; i >= 1; i--) {
      if (state.daysDone[i]) {
        streak++;
      } else if (streak > 0) {
        break;
      }
    }
    document.getElementById("kpiStreak").textContent = streak;
    if (DATA.stats && DATA.stats.pdfs) {
      document.getElementById("kpiVaultStats").textContent = `${DATA.stats.pdfs} PDFs · ${DATA.stats.pages.toLocaleString()}p`;
    }
  }

  // Roadmap rendering
  let roadmapFilter = "all";
  function getDayLinks(folderId) {
    const items = DATA.files[folderId] || [];
    const out = [];
    const note = items.find(x => x.group === "Notes" && x.ext === "pdf");
    const pyq = items.find(x => x.group === "PYQs" && x.ext === "pdf");
    const guide = items.find(x => x.ext === "md");
    if (note) out.push({ label: `Notes (${note.pages}p)`, url: blobUrl(note.path) });
    if (pyq) out.push({ label: `PYQs (${pyq.pages}p)`, url: blobUrl(pyq.path) });
    if (guide) out.push({ label: guide.name, url: blobUrl(guide.path) });
    const refs = items.filter(x => x.group === "Reference_Books" && !x.sub && x.ext === "pdf").slice(0, 2);
    refs.forEach(r => out.push({ label: r.name.replace(/\.pdf$/i, "").replace(/_/g, " "), url: blobUrl(r.path) }));
    return out;
  }

  function renderRoadmap() {
    const q = (document.getElementById("roadmapSearch").value || "").trim().toLowerCase();
    const today = todayIsoLocal();
    const list = document.getElementById("roadmapList");
    list.innerHTML = "";

    const filtered = ROADMAP.filter(r => {
      if (roadmapFilter === "today" && r.date !== today) return false;
      if (roadmapFilter === "incomplete" && state.daysDone[r.day]) return false;
      if (roadmapFilter.startsWith("p") && r.phase !== roadmapFilter) return false;
      if (q && !(r.subject + " " + r.summary + " " + r.subtasks.join(" ") + " " + r.date).toLowerCase().includes(q)) return false;
      return true;
    });

    if (!filtered.length) {
      list.innerHTML = `<div class="lab-card muted">No days match this filter. Try switching to <strong>All (40)</strong>.</div>`;
      return;
    }

    filtered.forEach(r => {
      const isToday = r.date === today;
      const isDone = !!state.daysDone[r.day];
      const subDone = r.subtasks.filter((_, i) => state.subtasks[`${r.day}:${i}`]).length;
      const card = document.createElement("article");
      card.className = `day-card${isToday ? " is-today open" : ""}${isDone ? " is-done" : ""}${r.day === 1 && !document.querySelector(".day-card.open") && roadmapFilter === "all" && today < "2026-12-28" ? " open" : ""}`;
      if (r.day === 1 && roadmapFilter === "all" && !q) card.classList.add("open");

      const dateNice = new Date(r.date + "T12:00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
      const linksHtml = getDayLinks(r.folderId).map(l => `<a class="res-chip" href="${l.url}" target="_blank" rel="noopener">${escapeHtml(l.label)} ↗</a>`).join("");

      card.innerHTML = `
        <div class="day-card-head">
          <input type="checkbox" class="day-check" data-day="${r.day}" ${isDone ? "checked" : ""} aria-label="Mark Day ${r.day} complete" />
          <div>
            <div class="day-title-row">
              <span class="day-num">DAY ${String(r.day).padStart(2, "0")}</span>
              <span class="badge-phase phase-${r.phase}">${PHASE_LABELS[r.phase]}</span>
              ${isToday ? `<span class="badge-today">TODAY</span>` : ""}
              <span class="day-subject">${escapeHtml(r.subject)}</span>
            </div>
            <p class="day-summary">${escapeHtml(r.summary)}</p>
          </div>
          <div class="day-right">
            <span>${dateNice}</span>
            <span>${subDone}/${r.subtasks.length}</span>
            <span>▾</span>
          </div>
        </div>
        <div class="day-body">
          <ul class="subtask-list">
            ${r.subtasks.map((st, i) => {
              const ck = !!state.subtasks[`${r.day}:${i}`];
              return `<li><label class="${ck ? "checked" : ""}"><input type="checkbox" data-st="${r.day}:${i}" ${ck ? "checked" : ""} /><span>${escapeHtml(st)}</span></label></li>`;
            }).join("")}
          </ul>
          <div class="day-links">${linksHtml}</div>
          <div class="day-footer-inputs">
            <div>
              <label>Day ${r.day} notes / mistakes / weak spots</label>
              <textarea data-note="${r.day}" placeholder="Jot formulas, traps, or questions to re-solve...">${escapeHtml(state.dayNotes[r.day] || "")}</textarea>
            </div>
            <div>
              <label>Extra hours logged</label>
              <input type="number" step="0.5" min="0" max="18" data-hrs="${r.day}" value="${escapeHtml(state.dayHours[r.day] || "")}" placeholder="e.g., 6.5" />
            </div>
          </div>
        </div>`;

      const head = card.querySelector(".day-card-head");
      head.addEventListener("click", e => {
        if (e.target.matches("input")) return;
        card.classList.toggle("open");
      });
      card.querySelector(".day-check").addEventListener("change", e => {
        state.daysDone[r.day] = e.target.checked;
        card.classList.toggle("is-done", e.target.checked);
        saveState();
      });
      card.querySelectorAll("[data-st]").forEach(cb => {
        cb.addEventListener("change", e => {
          state.subtasks[cb.dataset.st] = e.target.checked;
          cb.closest("label").classList.toggle("checked", e.target.checked);
          saveState();
        });
      });
      card.querySelector("[data-note]").addEventListener("input", e => {
        state.dayNotes[r.day] = e.target.value;
        saveState();
      });
      card.querySelector("[data-hrs]").addEventListener("input", e => {
        state.dayHours[r.day] = e.target.value;
        saveState();
      });
      list.appendChild(card);
    });
  }

  document.querySelectorAll("#phaseFilters .pill").forEach(p => {
    p.addEventListener("click", () => {
      document.querySelectorAll("#phaseFilters .pill").forEach(x => x.classList.remove("active"));
      p.classList.add("active");
      roadmapFilter = p.dataset.phase;
      renderRoadmap();
    });
  });
  document.getElementById("roadmapSearch").addEventListener("input", renderRoadmap);

  // Vault & Syllabus
  let vaultMode = "all";
  function renderVault() {
    const q = (document.getElementById("vaultSearch").value || "").trim().toLowerCase();
    const wrap = document.getElementById("vaultContainer");
    wrap.innerHTML = "";

    SUBJECTS.forEach(subj => {
      let files = (DATA.files[subj.id] || []).slice();
      if (vaultMode === "notes") files = files.filter(f => f.group === "Notes");
      if (vaultMode === "pyqs") files = files.filter(f => f.group === "PYQs" || f.group === "GATEOverflow_PYQ_Books_2027" || f.group === "Official_Papers_2021_to_2026");
      if (vaultMode === "books") files = files.filter(f => f.group === "Reference_Books" || f.group === "Practice_and_Extras");

      if (q) {
        const hitSubj = (subj.name + " " + subj.code + " " + subj.topics.join(" ")).toLowerCase().includes(q);
        const matchFiles = files.filter(f => f.name.toLowerCase().includes(q) || (f.sub || "").toLowerCase().includes(q));
        if (!hitSubj && !matchFiles.length) return;
        if (!hitSubj) files = matchFiles;
      }

      const done = subj.topics.filter((_, i) => state.topics[`${subj.id}:${i}`]).length;
      const card = document.createElement("div");
      card.className = `subject-card${subj.id === "06_Theory_of_Computation" || q ? " open" : ""}`;

      // Group files by group & subfolder
      const byGroup = {};
      files.forEach(f => {
        const g = f.group || "Other";
        (byGroup[g] = byGroup[g] || []).push(f);
      });

      let filesHtml = "";
      Object.keys(byGroup).sort().forEach(g => {
        filesHtml += `<div class="file-group-title">${escapeHtml(g.replace(/_/g, " "))}</div>`;
        const loose = [];
        const nested = {};
        byGroup[g].forEach(f => {
          if (f.sub) (nested[f.sub] = nested[f.sub] || []).push(f);
          else loose.push(f);
        });
        loose.forEach(f => {
          filesHtml += `<div class="file-row">
            <span class="file-name">${escapeHtml(f.name)}</span>
            <span class="file-actions">
              <span class="file-meta">${f.pages ? f.pages + "p · " : ""}${f.mb} MB</span>
              <a class="mini-link" href="${blobUrl(f.path)}" target="_blank" rel="noopener">View</a>
              ${f.ext === "pdf" ? `<a class="mini-link" href="${rawUrl(f.path)}" target="_blank" rel="noopener">Raw</a>` : ""}
            </span>
          </div>`;
        });
        Object.keys(nested).sort().forEach(sf => {
          const arr = nested[sf];
          const sumMb = arr.reduce((a, b) => a + b.mb, 0).toFixed(1);
          filesHtml += `<details class="sub-folder" ${q ? "open" : ""}>
            <summary>${escapeHtml(sf.replace(/_/g, " "))} — ${arr.length} files (${sumMb} MB)</summary>
            ${arr.map(f => `<div class="file-row">
              <span class="file-name">${escapeHtml(f.name)}</span>
              <span class="file-actions">
                <span class="file-meta">${f.pages ? f.pages + "p · " : ""}${f.mb} MB</span>
                <a class="mini-link" href="${blobUrl(f.path)}" target="_blank" rel="noopener">View</a>
              </span>
            </div>`).join("")}
          </details>`;
        });
      });

      const conf = state.confidence[subj.id] || "Not started";
      card.innerHTML = `
        <div class="subject-head">
          <div class="subject-title">
            <span class="day-num">${subj.code}</span>
            <span>${escapeHtml(subj.name)}</span>
          </div>
          <div class="subject-meta">
            <span>${escapeHtml(subj.section)}</span>
            ${subj.weight ? `<span>· ~${subj.weight}M</span>` : ""}
            ${subj.topics.length ? `<span>· ${done}/${subj.topics.length} topics</span>` : ""}
            <span>· ${files.length} files</span>
            <select class="select-input conf-sel" data-conf="${subj.id}" onclick="event.stopPropagation()">
              ${["Not started", "Shaky", "Solid", "Mastered"].map(o => `<option ${conf === o ? "selected" : ""}>${o}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="subject-body">
          <div>
            ${subj.topics.length ? `<div class="file-group-title">Official Syllabus Checklist</div><div class="topic-checks">${subj.topics.map((t, i) => {
              const ck = !!state.topics[`${subj.id}:${i}`];
              return `<label class="${ck ? "checked" : ""}"><input type="checkbox" data-topic="${subj.id}:${i}" ${ck ? "checked" : ""} /><span>${escapeHtml(t)}</span></label>`;
            }).join("")}</div>` : `<p class="muted small">Reference &amp; official papers archive (2021–2026 QPs, answer keys, brochure, and all 4 full GATE Overflow 2027 volumes).</p>`}
          </div>
          <div>${filesHtml || `<p class="muted small">No files in this filter.</p>`}</div>
        </div>`;

      card.querySelector(".subject-head").addEventListener("click", () => card.classList.toggle("open"));
      card.querySelector(".conf-sel").addEventListener("change", e => {
        state.confidence[subj.id] = e.target.value;
        saveState();
      });
      card.querySelectorAll("[data-topic]").forEach(cb => {
        cb.addEventListener("change", e => {
          state.topics[cb.dataset.topic] = e.target.checked;
          cb.closest("label").classList.toggle("checked", e.target.checked);
          saveState();
        });
      });
      wrap.appendChild(card);
    });
  }
  document.querySelectorAll("#vaultFilterMode .pill").forEach(p => {
    p.addEventListener("click", () => {
      document.querySelectorAll("#vaultFilterMode .pill").forEach(x => x.classList.remove("active"));
      p.classList.add("active");
      vaultMode = p.dataset.vmode;
      renderVault();
    });
  });
  document.getElementById("vaultSearch").addEventListener("input", renderVault);

  // TOC Mastery Lab
  document.getElementById("tocNotesLink").href = blobUrl("06_Theory_of_Computation/Notes/TOC_Handwritten_Notes_AIR379.pdf");
  document.getElementById("tocPyqLink").href = blobUrl("06_Theory_of_Computation/PYQs/TOC_GATEOverflow_2027_PYQs.pdf");
  document.getElementById("tocSheetLink").href = blobUrl("06_Theory_of_Computation/TOC_Cheat_Sheet_and_Study_Guide.md");

  let fcOrder = FLASHCARDS.map((_, i) => i);
  let fcIdx = 0;
  function renderFlashcard() {
    const idx = fcOrder[fcIdx];
    const c = FLASHCARDS[idx];
    const cardEl = document.getElementById("flashcard");
    cardEl.classList.remove("flipped");
    document.getElementById("fcTag").textContent = `${c.tag} · ${fcIdx + 1}/${FLASHCARDS.length}`;
    document.getElementById("fcTagBack").textContent = state.fcMastered[idx] ? "Mastered ✓" : "Answer";
    document.getElementById("fcQuestion").innerHTML = c.q;
    document.getElementById("fcAnswer").innerHTML = c.a;
    const mCount = FLASHCARDS.filter((_, i) => state.fcMastered[i]).length;
    document.getElementById("fcProgress").textContent = `${mCount} / ${FLASHCARDS.length} mastered`;
  }
  document.getElementById("flashcard").addEventListener("click", e => e.currentTarget.classList.toggle("flipped"));
  document.getElementById("flashcard").addEventListener("keydown", e => {
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); e.currentTarget.classList.toggle("flipped"); }
  });
  document.getElementById("fcPrev").addEventListener("click", () => { fcIdx = (fcIdx - 1 + fcOrder.length) % fcOrder.length; renderFlashcard(); });
  document.getElementById("fcNext").addEventListener("click", () => { fcIdx = (fcIdx + 1) % fcOrder.length; renderFlashcard(); });
  document.getElementById("fcMaster").addEventListener("click", () => {
    state.fcMastered[fcOrder[fcIdx]] = true;
    saveState();
    fcIdx = (fcIdx + 1) % fcOrder.length;
    renderFlashcard();
  });
  document.getElementById("fcReview").addEventListener("click", () => {
    delete state.fcMastered[fcOrder[fcIdx]];
    saveState();
    fcIdx = (fcIdx + 1) % fcOrder.length;
    renderFlashcard();
  });
  document.getElementById("fcShuffle").addEventListener("click", () => {
    fcOrder.sort(() => Math.random() - 0.5);
    fcIdx = 0;
    renderFlashcard();
    toast("Flashcards shuffled");
  });
  document.getElementById("fcReset").addEventListener("click", () => {
    state.fcMastered = {};
    saveState();
    renderFlashcard();
  });

  let decQuiz = false, clQuiz = false;
  function renderMatrix(wrapId, headers, rows, quiz) {
    const wrap = document.getElementById(wrapId);
    const tbl = document.createElement("table");
    tbl.className = "data-table";
    tbl.innerHTML = `<thead><tr>${headers.map((h, i) => `<th${i ? ' style="text-align:center"' : ""}>${h}</th>`).join("")}</tr></thead>
      <tbody>${rows.map(r => `<tr><td><strong>${r[0]}</strong></td>${r.slice(1).map(val => {
        const cls = (val === "Yes" || val === "D") ? "cell-D" : (val === "No" || val === "UD") ? "cell-UD" : "cell-mid";
        const hide = quiz && val !== "—";
        return `<td class="matrix-cell ${cls}${hide ? " cell-hidden" : ""}" data-val="${val}">${val}</td>`;
      }).join("")}</tr>`).join("")}</tbody>`;
    tbl.querySelectorAll(".matrix-cell").forEach(td => {
      td.addEventListener("click", () => td.classList.remove("cell-hidden"));
    });
    wrap.innerHTML = "";
    wrap.appendChild(tbl);
  }
  document.getElementById("decQuizToggle").addEventListener("click", e => {
    decQuiz = !decQuiz;
    e.target.textContent = `Quiz Mode: ${decQuiz ? "ON" : "OFF"}`;
    renderMatrix("decidabilityWrap", DEC_HEADERS, DEC_ROWS, decQuiz);
  });
  document.getElementById("decRevealAll").addEventListener("click", () => {
    document.querySelectorAll("#decidabilityWrap .cell-hidden").forEach(c => c.classList.remove("cell-hidden"));
  });
  document.getElementById("clQuizToggle").addEventListener("click", e => {
    clQuiz = !clQuiz;
    e.target.textContent = `Quiz Mode: ${clQuiz ? "ON" : "OFF"}`;
    renderMatrix("closureWrap", CL_HEADERS, CL_ROWS, clQuiz);
  });
  document.getElementById("clRevealAll").addEventListener("click", () => {
    document.querySelectorAll("#closureWrap .cell-hidden").forEach(c => c.classList.remove("cell-hidden"));
  });

  // Populate subject dropdowns
  const subjOpts = SUBJECTS.filter(s => s.code !== "OFFICIAL").map(s => `<option value="${s.code}">${s.code} — ${s.name}</option>`).join("");
  document.getElementById("timerSubject").innerHTML = subjOpts;
  document.getElementById("trapSubject").innerHTML = subjOpts;

  // Timer
  let timerBaseMins = 25;
  let timerLeftSec = 25 * 60;
  let timerInt = null;
  function updateTimerDisplay() {
    const m = Math.floor(timerLeftSec / 60);
    const s = timerLeftSec % 60;
    document.getElementById("timerDisplay").textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }
  function logSession(mins) {
    if (mins < 1) return;
    const subj = document.getElementById("timerSubject").value;
    state.sessions.unshift({ subj, mins: Math.round(mins), at: new Date().toLocaleString("en-IN", { dateStyle: "short", timeStyle: "short" }) });
    state.sessions = state.sessions.slice(0, 20);
    saveState();
    renderSessions();
    toast(`Logged ${Math.round(mins)} min for ${subj}`);
  }
  function renderSessions() {
    const ul = document.getElementById("sessionList");
    ul.innerHTML = state.sessions.length
      ? state.sessions.slice(0, 8).map(s => `<li><span><strong>${escapeHtml(s.subj)}</strong> · ${s.mins} min</span><span class="mono muted">${escapeHtml(s.at)}</span></li>`).join("")
      : `<li class="muted">No focus sessions logged yet.</li>`;
  }
  document.querySelectorAll(".timer-presets .pill").forEach(p => {
    p.addEventListener("click", () => {
      clearInterval(timerInt); timerInt = null;
      document.getElementById("timerStart").textContent = "Start";
      document.querySelectorAll(".timer-presets .pill").forEach(x => x.classList.remove("active"));
      p.classList.add("active");
      timerBaseMins = Number(p.dataset.mins);
      timerLeftSec = timerBaseMins * 60;
      updateTimerDisplay();
    });
  });
  document.getElementById("timerStart").addEventListener("click", e => {
    if (timerInt) {
      clearInterval(timerInt); timerInt = null; e.target.textContent = "Resume";
    } else {
      e.target.textContent = "Pause";
      timerInt = setInterval(() => {
        timerLeftSec = Math.max(0, timerLeftSec - 1);
        updateTimerDisplay();
        if (timerLeftSec === 0) {
          clearInterval(timerInt); timerInt = null;
          e.target.textContent = "Start";
          logSession(timerBaseMins);
        }
      }, 1000);
    }
  });
  document.getElementById("timerReset").addEventListener("click", () => {
    clearInterval(timerInt); timerInt = null;
    document.getElementById("timerStart").textContent = "Start";
    timerLeftSec = timerBaseMins * 60;
    updateTimerDisplay();
  });
  document.getElementById("timerLogBtn").addEventListener("click", () => {
    const elapsed = (timerBaseMins * 60 - timerLeftSec) / 60;
    if (elapsed >= 1) {
      logSession(elapsed);
      timerLeftSec = timerBaseMins * 60;
      updateTimerDisplay();
    } else {
      toast("Run the timer at least 1 minute to log.");
    }
  });

  // Traps
  function renderTraps() {
    const q = (document.getElementById("trapSearch").value || "").trim().toLowerCase();
    const ul = document.getElementById("trapList");
    const items = state.traps.filter(t => !q || (t.subject + " " + t.text).toLowerCase().includes(q));
    ul.innerHTML = items.length ? items.map(t => `
      <li class="trap-item${t.reviewed ? " reviewed" : ""}">
        <input type="checkbox" data-tr-ck="${t.id}" ${t.reviewed ? "checked" : ""} />
        <div><span class="trap-subj">${escapeHtml(t.subject)}</span>${escapeHtml(t.text)}</div>
        <button class="del-btn" data-tr-del="${t.id}" title="Delete">✕</button>
      </li>`).join("") : `<li class="muted small">No traps yet — add tricky PYQ mistakes above!</li>`;
    ul.querySelectorAll("[data-tr-ck]").forEach(cb => cb.addEventListener("change", () => {
      const it = state.traps.find(x => x.id === cb.dataset.trCk);
      if (it) it.reviewed = cb.checked;
      saveState(); renderTraps();
    }));
    ul.querySelectorAll("[data-tr-del]").forEach(btn => btn.addEventListener("click", () => {
      state.traps = state.traps.filter(x => x.id !== btn.dataset.trDel);
      saveState(); renderTraps();
    }));
  }
  document.getElementById("trapForm").addEventListener("submit", e => {
    e.preventDefault();
    const txt = document.getElementById("trapText").value.trim();
    if (!txt) return;
    state.traps.unshift({ id: "t" + Date.now(), subject: document.getElementById("trapSubject").value, text: txt, reviewed: false });
    document.getElementById("trapText").value = "";
    saveState(); renderTraps(); toast("Added to Trap Log");
  });
  document.getElementById("trapSearch").addEventListener("input", renderTraps);
  document.getElementById("exportTrapsMd").addEventListener("click", () => {
    const md = ["# GATE 2027 CS — Mistake & Trap Log", "", ...state.traps.map(t => `- [${t.reviewed ? "x" : " "}] **${t.subject}:** ${t.text}`)].join("\n");
    downloadBlob(md, "GATE2027_Trap_Log.md", "text/markdown");
  });

  // Mock Tracker + SVG chart
  function allMocks() { return [...DEFAULT_MOCKS, ...state.customMocks]; }
  function renderMockChart() {
    const wrap = document.getElementById("mockChartWrap");
    const pts = allMocks()
      .map(m => ({ name: m.name.replace("GATE ", ""), score: parseFloat((state.mockScores[m.id] || {}).score) }))
      .filter(p => !Number.isNaN(p.score));
    if (!pts.length) {
      wrap.innerHTML = `<p class="muted small">Enter at least one mock score below to see your live trend chart.</p>`;
      return;
    }
    const W = 760, H = 220, pad = 38;
    const xStep = pts.length > 1 ? (W - pad * 2) / (pts.length - 1) : 0;
    const yPos = s => H - pad - (Math.max(0, Math.min(100, s)) / 100) * (H - pad * 2);
    const coords = pts.map((p, i) => [pts.length > 1 ? pad + i * xStep : W / 2, yPos(p.score)]);
    const poly = coords.map(c => c.join(",")).join(" ");
    wrap.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-height:240px">
      ${[0,25,50,75,100].map(g => `<line x1="${pad}" y1="${yPos(g)}" x2="${W-pad}" y2="${yPos(g)}" stroke="var(--border)" stroke-dasharray="3 3" /><text x="${pad-8}" y="${yPos(g)+4}" fill="var(--text-dim)" font-size="11" text-anchor="end" font-family="monospace">${g}</text>`).join("")}
      ${pts.length > 1 ? `<polyline points="${poly}" fill="none" stroke="var(--accent-toc)" stroke-width="2.5" stroke-linejoin="round" />` : ""}
      ${coords.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="5" fill="var(--accent-toc)" /><text x="${x}" y="${y-10}" fill="var(--text)" font-size="11" text-anchor="middle" font-family="monospace">${pts[i].score}</text><text x="${x}" y="${H-12}" fill="var(--text-muted)" font-size="10" text-anchor="middle">${escapeHtml(pts[i].name)}</text>`).join("")}
    </svg>`;
  }
  function renderMocks() {
    const tbody = document.getElementById("mockTbody");
    tbody.innerHTML = "";
    allMocks().forEach(m => {
      const rec = state.mockScores[m.id] || {};
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${escapeHtml(m.name)}</strong></td>
        <td class="mono muted small">${escapeHtml(m.scheduled || "Custom")}</td>
        <td><input class="mock-input" type="number" step="0.33" min="-25" max="100" data-mf="score" value="${escapeHtml(rec.score ?? "")}" placeholder="--" /></td>
        <td><input class="mock-input" type="number" min="0" max="240" data-mf="time" value="${escapeHtml(rec.time ?? "")}" placeholder="180" /></td>
        <td><input class="mock-input" type="number" min="0" max="65" data-mf="silly" value="${escapeHtml(rec.silly ?? "")}" placeholder="0" /></td>
        <td><input class="mock-input mock-note-input" type="text" data-mf="note" value="${escapeHtml(rec.note ?? "")}" placeholder="Key takeaway..." /></td>
        <td>${m.qp ? `<a class="mini-link" href="${blobUrl(m.qp)}" target="_blank" rel="noopener">QP</a> <a class="mini-link" href="${blobUrl(m.key)}" target="_blank" rel="noopener">Key</a>` : `<button class="del-btn" data-mdel="${m.id}">✕</button>`}</td>`;
      tr.querySelectorAll("[data-mf]").forEach(inp => inp.addEventListener("input", () => {
        state.mockScores[m.id] = state.mockScores[m.id] || {};
        state.mockScores[m.id][inp.dataset.mf] = inp.value;
        saveState();
        if (inp.dataset.mf === "score") renderMockChart();
      }));
      const del = tr.querySelector("[data-mdel]");
      if (del) del.addEventListener("click", () => {
        state.customMocks = state.customMocks.filter(x => x.id !== m.id);
        delete state.mockScores[m.id];
        saveState(); renderMocks();
      });
      tbody.appendChild(tr);
    });
    renderMockChart();
  }
  document.getElementById("addMockBtn").addEventListener("click", () => {
    const name = prompt("Mock test name (e.g., AimTest #1 or GO Full Mock 1):");
    if (!name || !name.trim()) return;
    state.customMocks.push({ id: "mc" + Date.now(), name: name.trim(), scheduled: todayIsoLocal() });
    saveState(); renderMocks();
  });

  // Export / Import / Reset
  function downloadBlob(text, filename, type) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type }));
    a.download = filename;
    a.click();
    URL.revokeObjectURL(a.href);
  }
  document.getElementById("exportBtn").addEventListener("click", () => {
    downloadBlob(JSON.stringify(state, null, 2), `gate2027-cs-backup-${todayIsoLocal()}.json`, "application/json");
    toast("Backup exported!");
  });
  document.getElementById("importInput").addEventListener("change", e => {
    const f = e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        state = { ...defaultState(), ...JSON.parse(reader.result) };
        saveState(); initUI(); toast("Backup restored!");
      } catch {
        toast("Invalid backup JSON file.");
      }
    };
    reader.readAsText(f);
  });
  document.getElementById("resetAllBtn").addEventListener("click", () => {
    if (!confirm("Reset ALL saved checkboxes, notes, flashcards, sessions, traps, and mock scores?")) return;
    state = defaultState();
    saveState(); initUI(); toast("Progress reset.");
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", e => {
    if (["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
    const tabMap = { "1": "roadmap", "2": "vault", "3": "toc", "4": "focus", "5": "mocks" };
    if (tabMap[e.key]) switchTab(tabMap[e.key]);
    if (e.key === "/") {
      e.preventDefault();
      const active = document.querySelector(".tab-panel.active input[type='search']");
      if (active) active.focus();
    }
  });

  function initUI() {
    applyTheme();
    applyShift();
    renderRoadmap();
    renderVault();
    renderFlashcard();
    renderMatrix("decidabilityWrap", DEC_HEADERS, DEC_ROWS, decQuiz);
    renderMatrix("closureWrap", CL_HEADERS, CL_ROWS, clQuiz);
    renderSessions();
    renderTraps();
    renderMocks();
    updateKPIs();
  }

  initUI();
  setInterval(tickCountdown, 1000);
})();
