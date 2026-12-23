import type { Lesson } from "@/lib/types";

export type ChessPuzzle = {
  id: string;
  title: string;
  level: "beginner" | "intermediate" | "advanced";
  fen: string;
  /** Full expected line in UCI (white, black reply, white…). User plays the odd moves. */
  line: string[];
  goal: string;
  goalType: "mate" | "promote";
  hint: string;
  explanation: string;
};

export const CHESS_PUZZLES: ChessPuzzle[] = [
  {
    id: "puzzle-backrank",
    title: "Back-Rank Basics",
    level: "beginner",
    fen: "6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",
    line: ["d1d8"],
    goal: "White to move — checkmate in 1.",
    goalType: "mate",
    hint: "The black king is boxed in by its own pawns. Which line does that make fatal?",
    explanation: "Rd8# — the rook owns the 8th rank while f7/g7/h7 block every escape. The back-rank mate is the most common finishing pattern in chess; giving your king 'luft' (h3/h6) prevents it.",
  },
  {
    id: "puzzle-ladder",
    title: "The Ladder Mate",
    level: "beginner",
    fen: "7k/R7/1R6/8/8/8/8/6K1 w - - 0 1",
    line: ["b6b8"],
    goal: "White to move — checkmate in 1.",
    goalType: "mate",
    hint: "One rook already fences the 7th rank. What does the other rook do?",
    explanation: "Rb8# — two rooks on adjacent ranks climb like a ladder: one cuts the escape rank, the other delivers check. This is the standard two-rook endgame technique.",
  },
  {
    id: "puzzle-promotion",
    title: "The Promotion",
    level: "beginner",
    fen: "8/P6k/8/8/8/8/8/6K1 w - - 0 1",
    line: ["a7a8q"],
    goal: "White to move — promote the pawn to a queen.",
    goalType: "promote",
    hint: "One square from glory. The pawn becomes the strongest piece on the board.",
    explanation: "a8=Q. A passed pawn on the 7th is a queued queen — endgames are largely the art of creating and escorting passers while stopping your opponent's.",
  },
  {
    id: "puzzle-arabian",
    title: "The Arabian Mate",
    level: "intermediate",
    fen: "7k/R7/5N2/8/8/8/8/6K1 w - - 0 1",
    line: ["a7h7"],
    goal: "White to move — checkmate in 1.",
    goalType: "mate",
    hint: "The knight on f6 covers g8 and h7. Where can the rook land, protected?",
    explanation: "Rh7# — the classic rook+knight pattern: the knight guards g8 and the rook's square, so Kxh7 fails and g7 is covered by the rook itself. One of the oldest recorded mates.",
  },
  {
    id: "puzzle-greek",
    title: "Queen & Knight Teamwork",
    level: "intermediate",
    fen: "7k/6pp/8/6N1/8/3Q4/8/6K1 w - - 0 1",
    line: ["d3h7"],
    goal: "White to move — checkmate in 1.",
    goalType: "mate",
    hint: "The long diagonal d3–h7 is open, and the knight defends the landing square.",
    explanation: "Qxh7# — the queen takes the pawn right next to the king, protected by the knight on g5. Queen+knight is the most dangerous attacking duo; the defender's pawn shield became the target.",
  },
  {
    id: "puzzle-deflection",
    title: "Philidor's Legacy — The Smothered Mate",
    level: "advanced",
    fen: "5r1k/6pp/8/6N1/8/1Q6/5PPP/6K1 w - - 0 1",
    line: ["g5f7", "h8g8", "f7h6", "g8h8", "b3g8", "f8g8", "h6f7"],
    goal: "White to move — force the famous smothered mate in 4.",
    goalType: "mate",
    hint: "Check with the knight, then a double check to drive the king into the corner… and then give away your queen on g8.",
    explanation: "1.Nf7+ Kg8 2.Nh6+! (double check) Kh8 3.Qg8+!! Rxg8 4.Nf7# — the 1749 Philidor's Legacy. The queen sacrifice forces the rook to bury its own king; the knight alone delivers mate. The queen is cheap if it buys immortality.",
  },
];

export function puzzleById(id: string): ChessPuzzle | undefined {
  return CHESS_PUZZLES.find((p) => p.id === id);
}

export const CHESS_LESSONS: Lesson[] = [
  {
    id: "chess-rules",
    title: "The Rules & the Board",
    level: "beginner",
    minutes: 14,
    xp: 30,
    summary: "How every piece moves, special rules (castling, en passant, promotion), and the three ways a game ends.",
    sections: [
      { h: "Piece movement", body: [
        "Rooks slide along ranks and files; bishops along diagonals; the queen combines both. The knight leaps in an L (2+1) and is the only piece that jumps over others. The king steps one square. Pawns march forward one (or two from the start), capture diagonally, and promote on the last rank — usually to a queen.",
        "Check means the king is attacked; you must respond immediately (move, block, capture). Checkmate is check with no legal response — game over. Stalemate is NO check but no legal move — a draw, and the classic beginner's heartbreak when winning.",
      ]},
      { h: "Special rules", body: [
        "Castling: king moves two squares toward a rook, rook hops over — only if neither has moved, squares between are empty, and the king isn't in, through, or into check. En passant: a pawn that just advanced two squares can be captured by an adjacent enemy pawn as if it moved one — only on the very next move. Promotion: reaching the last rank, the pawn becomes queen/rook/bishop/knight (choose queen unless a specific reason).",
        "Draws also happen by threefold repetition, the 50-move rule (no pawn move/capture), insufficient material, or agreement. Use the Play tab to feel all of this — the board enforces every rule for you.",
      ]},
    ],
    keyPoints: ["Knight = L-shape jumper; pawns capture diagonally.", "Check must be answered; mate ends; stalemate draws.", "Castling needs: unmoved pair, empty path, no check on the route.", "En passant expires immediately; promote to queen by default."],
    quiz: [
      { q: "Your king is NOT in check but has no legal move, and no other piece can move. Result?", options: ["Stalemate — draw", "Checkmate — you lose", "You win", "Replay the game"], answer: 0, explain: "No check + no legal moves = stalemate. The winning side must keep one escape square open or give check." },
      { q: "Which piece can jump over others?", options: ["Knight", "Bishop", "Queen", "Rook"], answer: 0, explain: "Only the knight leaps — which is why closed positions favor knights." },
      { q: "Castling is illegal when…", options: ["The king would pass through an attacked square", "The rook is on the h-file", "You have lost a pawn", "It's move 20"], answer: 0, explain: "The king may not start in, cross, or land in check; both pieces must be unmoved." },
    ],
    assignment: "Play one full game vs the Academy Engine in the Play tab. Notice at least one special rule or draw condition in practice.",
  },
  {
    id: "chess-values",
    title: "Piece Values & Smart Trades",
    level: "beginner",
    minutes: 11,
    xp: 30,
    summary: "The arithmetic of material — and when to break it.",
    sections: [
      { h: "The price list", body: [
        "Pawn 1, knight 3, bishop 3, rook 5, queen 9. Before every capture sequence, count attackers vs defenders and sum the exchanges: taking a defended pawn with a queen loses 8 even though you 'won' a pawn. The habit: 'if I take, they take, I take…' — count the whole chain, not the first bite.",
        "Exceptions are real: a bishop pair in open positions outperforms bishop+knight; a knight on a protected outpost can dominate a '5-point' rook; and any material is cheap if it forces mate (see Philidor's Legacy, where a whole queen is thrown away). Values are defaults, not laws.",
      ]},
    ],
    keyPoints: ["1/3/3/5/9 — count the full exchange chain.", "Equal trades simplify when ahead; avoid when behind.", "Outposts and bishop pairs bend the price list.", "Mate outranks material, always."],
    quiz: [
      { q: "You capture a defended pawn with your queen; they recapture. Net?", options: ["You lost about 8 points", "You won 1", "Even trade", "You won 9"], answer: 0, explain: "Q(9) for P(1): the chain ends with you down 8." },
      { q: "You're up a rook. The simplest winning plan is usually…", options: ["Trade pieces (not pawns), simplify toward an endgame", "Avoid all trades forever", "Sacrifice the rook for fun", "Only push pawns"], answer: 0, explain: "Each trade shrinks counterplay; a rook-up endgame is technically won." },
    ],
    assignment: "In your next engine game, before every capture write (or say) the full exchange count. Aim for zero losing trades.",
  },
  {
    id: "chess-openings",
    title: "Opening Principles",
    level: "beginner",
    minutes: 12,
    xp: 30,
    summary: "Three jobs in the first ten moves — center, development, king safety. Everything else is decoration.",
    sections: [
      { h: "The three jobs", body: [
        "One: claim the center (pawns to e4/d4 or contest them) — central pieces reach everything. Two: develop knights and bishops toward the center, each piece once before moving any twice. Three: castle early, usually by move 10. A lead in development is a temporary loan — cash it with open lines and activity, or it evaporates.",
        "The classic sins: early queen raids (she gets chased, developing the opponent for free), flank pawn marathons while the center burns, and moving the same piece four times in ten moves. Sound simple openings to start: Italian Game (1.e4 e5 2.Nf3 Nc6 3.Bc4) as White; meet 1.e4 with e5 and develop; meet 1.d4 with d5.",
      ]},
    ],
    keyPoints: ["Center → develop → castle, in that order.", "One move per piece in the opening, roughly.", "Early queen sorties develop your opponent.", "Development leads are loans — open the position to cash them."],
    quiz: [
      { q: "Best general move 2 plan after 1.e4 e5 2.Nf3 Nc6?", options: ["3.Bc4 or 3.Bb5 — develop with purpose", "3.h4 — flank pawn", "3.Qh5 — early raid", "3.a3 — wait"], answer: 0, explain: "Develop toward the center, prepare castling; raids and waiting violate the three jobs." },
      { q: "Why avoid bringing the queen out early?", options: ["She becomes a target that develops the opponent with tempo", "She is weak", "It's illegal", "She blocks the king only"], answer: 0, explain: "Every chase gains the opponent a developing move for free." },
    ],
    assignment: "Play one game where by move 10 you have: two center pawns advanced, both knights + one bishop out, and castled. Log the move count.",
  },
  {
    id: "chess-tactics1",
    title: "Tactics I: Forks, Pins, Skewers",
    level: "intermediate",
    minutes: 14,
    xp: 40,
    summary: "The three double-attack patterns behind most won material — and the scan that finds them.",
    sections: [
      { h: "The patterns", body: [
        "Fork: one piece attacks two targets (knight forks are the deadliest because nothing blocks a knight). Pin: an attacker freezes a piece against a more valuable one behind it — absolute pins (against the king) are legally binding. Skewer: the inverse pin — attack a valuable piece, it moves, you take what stood behind.",
        "The scan, every move: (1) checks — what does each forcing check drag into the open? (2) captures — count the chains; (3) threats — what undefended or loosely defended enemy pieces exist? 'Loose pieces drop off': most tactics punish undefended pieces. Train them daily in the Puzzles tab.",
      ]},
    ],
    keyPoints: ["Fork = one attacks two; knights specialize.", "Pin freezes; absolute pins bind legally.", "Skewer = valuable in front, prize behind.", "Scan: checks, captures, threats — every move."],
    quiz: [
      { q: "A knight checks the king while attacking the queen. That's…", options: ["A royal fork", "A pin", "A skewer", "Zugzwang"], answer: 0, explain: "One piece, two targets — and the check forces the king to abandon the queen." },
      { q: "A bishop attacks a rook; behind the rook on the same line stands the queen. Pattern?", options: ["Skewer", "Pin", "Fork", "Stalemate"], answer: 0, explain: "Valuable piece in front, bigger prize behind — the rook must move and the queen falls." },
    ],
    assignment: "Solve the Back-Rank, Ladder and Arabian puzzles. Then spot one fork or pin in an engine game and note the square.",
  },
  {
    id: "chess-tactics2",
    title: "Tactics II: Discovery & Deflection",
    level: "advanced",
    minutes: 14,
    xp: 55,
    summary: "Discovered attacks, removing the defender, and deflection — the geometry of forced wins.",
    sections: [
      { h: "Hidden batteries", body: [
        "Discovered attack: moving one piece unveils an attacker behind it. Discovered check is even stronger — the moving piece can go anywhere (even en prise) because the check must be answered. Double check (both pieces give check) forces a king move — the most forcing move in chess.",
        "Deflection & removal: a defender is a load-bearing wall. Deflect it with a threat it must answer; remove it by capture; overload it by giving it two jobs; or decoy it onto a fatal square — in Philidor's Legacy, 3.Qg8+!! forces the rook to capture onto g8, burying its own king for the smothered mate. Before concluding 'it's defended', ask: can the defender be bribed, bullied, killed or misdirected?",
      ]},
    ],
    keyPoints: ["Discovery: the mover is free; the unveiled piece attacks.", "Double check forces a king move — nothing else is legal.", "Deflect, remove or overload defenders before trusting them.", "Forcing moves first: checks, captures, threats."],
    quiz: [
      { q: "In Philidor's Legacy, 3.Qg8+!! Rxg8 wins because…", options: ["The forced capture decoys the rook onto g8, sealing its own king's last flight", "The queen was worthless", "It wins the rook", "It promotes a pawn"], answer: 0, explain: "After Rxg8 the king is smothered by its own army — Nf7# follows." },
      { q: "Double check is special because…", options: ["Only a king move is legal — no blocks or captures can answer two checks", "It's illegal", "It draws", "It wins the queen"], answer: 0, explain: "You cannot block or capture two attackers at once — the king must move." },
    ],
    assignment: "Solve Philidor's Legacy without the hint. Then find one 'load-bearing defender' in an engine game.",
  },
  {
    id: "chess-mate-patterns",
    title: "Checkmate Patterns Library",
    level: "intermediate",
    minutes: 13,
    xp: 40,
    summary: "Mate is pattern recognition: back rank, ladder, Arabian, smothered, and the queen-knight kiss.",
    sections: [
      { h: "The core library", body: [
        "Back rank: rook/queen on the 8th vs a pawn-boxed king. Ladder: two rooks (or Q+R) climb adjacent ranks. Arabian: rook on h7 + knight f6 vs a cornered king. Smothered: knight mates a king boxed by its own pieces (classic: Nf7# with king h8, rook g8, pawns g7/h7). Queen kiss: queen adjacent to the king, protected by any piece — KxQ illegal, every flight covered.",
        "Study method: don't memorize moves, memorize the geometry — which pieces cover which flights. Then in games, ask 'which known picture am I one move from?' The Puzzles tab drills exactly these pictures until recognition is instant.",
      ]},
    ],
    keyPoints: ["Learn geometries, not move lists.", "Back rank + ladder: the two workhorse mates.", "Arabian & smothered: knight-powered corners.", "Ask: which pattern am I one move from?"],
    quiz: [
      { q: "King h8, own rook g8, own pawns g7 h7; knight lands f7 checking. Result?", options: ["Smothered mate — the king's own pieces bury it", "Stalemate", "Escape via g8", "Draw"], answer: 0, explain: "Every flight is occupied by the king's own army; knights check through walls." },
      { q: "The 'queen kiss' mate requires…", options: ["The queen adjacent to the king, defended by another piece", "Two queens", "A pawn check", "The king in the center"], answer: 0, explain: "Adjacency covers all flights; the defender makes KxQ illegal." },
    ],
    assignment: "Solve all three intermediate puzzles, then name the pattern each one used from memory.",
  },
  {
    id: "chess-positional",
    title: "Positional Understanding",
    level: "advanced",
    minutes: 15,
    xp: 55,
    summary: "When there are no tactics: pawn structure, good/bad pieces, outposts, and improving your worst piece.",
    sections: [
      { h: "The quiet questions", body: [
        "When forcing moves run out, ask structural questions: which pawns are weak (isolated, doubled, backward)? Which files are open for rooks? Which minor piece is 'bad' (blocked by its own pawns) vs 'good'? Where are the outposts — squares no enemy pawn can ever attack?",
        "The master heuristic: improve your worst-placed piece. Maneuvering a passive bishop to a diagonal or a knight to an outpost compounds; beginners shuffle the piece that already looks active. Plans flow from structure: pawn majority → create a passer; open file → double rooks; space advantage → avoid trades, squeeze.",
      ]},
    ],
    keyPoints: ["No tactics? Read structure: weak pawns, open files, outposts.", "Improve the worst piece — the compounding heuristic.", "Bad bishop = blocked by own pawns; trade it or free it.", "Plans derive from structure, not mood."],
    quiz: [
      { q: "An outpost is…", options: ["A square that no enemy pawn can attack, ideally protected by your pawn", "Any center square", "The corner", "A castled king"], answer: 0, explain: "A knight there can never be chased by pawns — a permanent asset." },
      { q: "Best general plan when no tactic exists?", options: ["Improve your worst-placed piece", "Shuffle the queen", "Push random pawns", "Offer a draw"], answer: 0, explain: "Small permanent improvements compound into winning positions." },
    ],
    assignment: "In one engine game, pause at move 15: list both sides' weakest pawn and worst piece, then improve yours.",
  },
  {
    id: "chess-endgame",
    title: "Endgame Essentials",
    level: "intermediate",
    minutes: 14,
    xp: 40,
    summary: "King activation, the square rule, opposition, and converting a won game without accidents.",
    sections: [
      { h: "The endgame switch", body: [
        "When queens leave, the king becomes a fighting piece — march it to the center. Passed pawns become the currency: create them with your majority, escort them with the king, stop the enemy's with yours. The square rule: draw a square from the pawn to its promotion side; if the enemy king can step into it, he catches the pawn — no counting needed.",
        "Opposition: kings facing each other with one square between — the side NOT to move 'has' it, forcing the other king to yield ground. In K+P vs K, gain opposition in front of your pawn to force promotion. And the conversion discipline: when winning, calculate stalemate traps before every 'obvious' move — keep one flight square or keep checking.",
      ]},
    ],
    keyPoints: ["Endgame = activate the king.", "Square rule: can the king step into the pawn's square?", "Opposition forces the enemy king to yield.", "Winning? Audit stalemate before every move."],
    quiz: [
      { q: "Queens are traded. Your king should…", options: ["March toward the center/action", "Stay castled forever", "Hide on h1", "Follow the queen's old path"], answer: 0, explain: "Without mating threats, the king is a strong escort and blocker — use it." },
      { q: "You're up a queen vs bare king. The main accident to avoid is…", options: ["Stalemate — no check, no legal moves", "Losing the queen to a fork", "Promotion", "En passant"], answer: 0, explain: "Box the king with checks or leave a flight square; a stalemate swindle is the only hope left." },
    ],
    assignment: "Solve the Promotion puzzle, then play one engine game to a finished result — no early resignations or abandons.",
  },
];
