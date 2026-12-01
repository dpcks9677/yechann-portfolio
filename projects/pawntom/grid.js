// 칸 범위 그림. <div class="tg" data-p="이름">을 GDD의 판정 규칙대로 채운다.
// 클래스: r 피해, w 예고, g 착지 후보, m 플레이어, e 적·보스, d 검은 칸
const KNIGHT = [[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]];
const DIAG = [[1,1],[1,-1],[-1,1],[-1,-1]];
const ALL8 = DIAG.concat([[1,0],[-1,0],[0,1],[0,-1]]);
const square = (cx, cy, r) => {
  const out = [];
  for (let x = -r; x <= r; x++) for (let y = -r; y <= r; y++) out.push([cx + x, cy + y]);
  return out;
};
const rays = (c, dirs, len) => dirs.flatMap(([dx, dy]) =>
  Array.from({ length: len }, (_, i) => [c + dx * (i + 1), c + dy * (i + 1)]));

const PATTERNS = {
  'enemy-pawn': { n: 5, r: rays(2, DIAG, 1), e: [[2,2]] },
  'enemy-knight': { n: 5, r: KNIGHT.map(([x, y]) => [2 + x, 2 + y]), e: [[2,2]] },
  'dodge': { n: 9, g: KNIGHT.map(([x, y]) => [4 + x, 4 + y]), r: square(6, 3, 1), m: [[4,4]] },
  'rook': { n: 11, r: rays(5, [[1,0]], 5), m: [[5,5]] },
  'bishop': { n: 11, r: rays(5, [[1,-1]], 5), m: [[5,5]] },
  'special': { n: 9, r: rays(4, ALL8, 4), m: [[4,4]] },
  'stamp': { n: 9, r: square(2, 6, 1), w: square(6, 4, 1), e: [[2,6]] },
  'bishop-bolt': { n: 7, checker: true, r: square(3, 3, 1).filter(([x, y]) => (x + y) % 2 === 0) },
  'matador': { n: 11, w: square(5, 5, 5).filter(([x, y]) => Math.abs(x - 5) <= 1 || Math.abs(y - 5) <= 1),
               m: [[5,5]], e: [[0,5],[5,0]] },
  'queen-attack': { n: 7, r: rays(3, ALL8, 3), e: [[3,3]] },
  'queen-bolt': { n: 7, r: square(3, 3, 1).concat([[5,3],[1,3],[3,5],[3,1]]) },
};

for (const el of document.querySelectorAll('.tg')) {
  const p = PATTERNS[el.dataset.p];
  if (!p) throw new Error('unknown pattern: ' + el.dataset.p);
  el.style.gridTemplateColumns = `repeat(${p.n},1fr)`;
  const cells = Array.from({ length: p.n * p.n }, (_, i) => {
    const cell = document.createElement('i');
    if (p.checker && (i % p.n + Math.floor(i / p.n)) % 2 === 0) cell.className = 'd';
    return cell;
  });
  // 뒤에 오는 층이 덮는다
  for (const key of ['w', 'r', 'g', 'e', 'm']) {
    for (const [x, y] of p[key] || []) {
      console.assert(x >= 0 && y >= 0 && x < p.n && y < p.n, el.dataset.p, x, y);
      cells[y * p.n + x].className = key;
    }
  }
  el.append(...cells);
}
