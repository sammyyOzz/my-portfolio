/**
 * The hero chessboard plays a short Italian Game. Each white move is a step in
 * Samuel's career, explained by a "tutor" note, the way his AI chess tutor
 * explains moves.
 */

export type Ply = { from: string; to: string; /** rook hop when castling */ also?: { from: string; to: string } };

export type CareerMove = {
  san: string;
  year: string;
  title: string;
  note: string;
  white: Ply;
  black?: Ply;
};

export const careerGame: CareerMove[] = [
  {
    san: "1. e4 e5",
    year: "2018",
    title: "Feedfo",
    note: "A classic start: claim the centre. Samuel began as a frontend developer at Feedfo, shipping React, Redux and a Google Maps feature.",
    white: { from: "e2", to: "e4" },
    black: { from: "e7", to: "e5" },
  },
  {
    san: "2. Nf3 Nc6",
    year: "2020",
    title: "Myrkle",
    note: "Develop a piece and widen the reach. At Myrkle he went full stack: XRP Ledger wallets, Node APIs, and a 20% faster app.",
    white: { from: "g1", to: "f3" },
    black: { from: "b8", to: "c6" },
  },
  {
    san: "3. Bc4 Bc5",
    year: "2023",
    title: "OneDoc AI",
    note: "The bishop takes the long diagonal. At OneDoc AI he moved into AI engineering, streaming LLM output so it felt 50% faster.",
    white: { from: "f1", to: "c4" },
    black: { from: "f8", to: "c5" },
  },
  {
    san: "4. c3 Nf6",
    year: "2024",
    title: "E-Global",
    note: "A quiet move that supports everything around it. At E-Global he led a team of 8 engineers on a real-time logistics platform.",
    white: { from: "c2", to: "c3" },
    black: { from: "g8", to: "f6" },
  },
  {
    san: "5. O-O",
    year: "2026",
    title: "Teknowledge",
    note: "Castle and build for the long game. Today at Teknowledge he builds AI search and RAG over enterprise CRM data on Azure.",
    white: { from: "e1", to: "g1", also: { from: "h1", to: "f1" } },
  },
];

export const startingPosition: Record<string, string> = {
  a8: "r", b8: "n", c8: "b", d8: "q", e8: "k", f8: "b", g8: "n", h8: "r",
  a7: "p", b7: "p", c7: "p", d7: "p", e7: "p", f7: "p", g7: "p", h7: "p",
  a2: "P", b2: "P", c2: "P", d2: "P", e2: "P", f2: "P", g2: "P", h2: "P",
  a1: "R", b1: "N", c1: "B", d1: "Q", e1: "K", f1: "B", g1: "N", h1: "R",
};
