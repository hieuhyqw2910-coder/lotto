const WARNING_TEXT = 'Phân tích chỉ mang tính tham khảo, xổ số là trò chơi may rủi, không đảm bảo trúng thưởng.';

const sortNumbers = (nums) => [...nums].sort((a, b) => a - b);

const countOccurrences = (draws) => {
  const freq = Array.from({ length: 45 }, (_, i) => ({ number: i + 1, count: 0 }));
  draws.forEach((draw) => draw.numbers.forEach((n) => (freq[n - 1].count += 1)));
  return freq;
};

export const analyzeFrequency = (draws) => {
  const freq = countOccurrences(draws);
  const sorted = [...freq].sort((a, b) => b.count - a.count);
  const hotNumbers = sorted.slice(0, 10);
  const coldNumbers = [...sorted].reverse().slice(0, 10);

  let odd = 0;
  let even = 0;
  let low = 0;
  let high = 0;
  const pairCount = {};

  draws.forEach(({ numbers }) => {
    numbers.forEach((n) => {
      n % 2 === 0 ? even++ : odd++;
      n <= 22 ? low++ : high++;
    });

    for (let i = 0; i < numbers.length; i++) {
      for (let j = i + 1; j < numbers.length; j++) {
        const key = `${numbers[i]}-${numbers[j]}`;
        pairCount[key] = (pairCount[key] || 0) + 1;
      }
    }
  });

  const topPairs = Object.entries(pairCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([pair, count]) => ({ pair, count }));

  return {
    hotNumbers,
    coldNumbers,
    oddEven: { odd, even },
    lowHigh: { low, high },
    topPairs,
    warning: WARNING_TEXT,
  };
};

const uniqueRandomSet = (pool, size = 6) => {
  const selected = new Set();
  while (selected.size < size) {
    const idx = Math.floor(Math.random() * pool.length);
    selected.add(pool[idx]);
  }
  return sortNumbers(Array.from(selected));
};

export const generateSmartSet = (mode, draws) => {
  const analysis = analyzeFrequency(draws);
  const all = Array.from({ length: 45 }, (_, i) => i + 1);

  if (mode === 'Số nóng') return uniqueRandomSet(analysis.hotNumbers.map((x) => x.number));
  if (mode === 'Số lạnh') return uniqueRandomSet(analysis.coldNumbers.map((x) => x.number));

  if (mode === 'Cân bằng') {
    const odds = all.filter((n) => n % 2 !== 0);
    const evens = all.filter((n) => n % 2 === 0);
    const lows = all.filter((n) => n <= 22);
    const highs = all.filter((n) => n > 22);

    const set = new Set();
    while (set.size < 3) set.add(odds[Math.floor(Math.random() * odds.length)]);
    while (set.size < 6) set.add(evens[Math.floor(Math.random() * evens.length)]);

    const balanced = Array.from(set);
    if (balanced.filter((n) => n <= 22).length < 2) balanced[0] = lows[Math.floor(Math.random() * lows.length)];
    if (balanced.filter((n) => n > 22).length < 2) balanced[1] = highs[Math.floor(Math.random() * highs.length)];

    return sortNumbers(Array.from(new Set(balanced)).slice(0, 6));
  }

  return uniqueRandomSet(all);
};

export const generateMultipleSets = (count, mode, draws) =>
  Array.from({ length: count }, () => generateSmartSet(mode, draws));

export const checkTicket = (ticketNumbers, latestDraw) => {
  const sortedTicket = sortNumbers(ticketNumbers);
  const matchCount = sortedTicket.filter((n) => latestDraw.numbers.includes(n)).length;
  const bonusMatch = sortedTicket.includes(latestDraw.bonus);

  let result = 'Không trúng';
  if (matchCount === 6) result = 'Trúng Jackpot';
  else if (matchCount === 5 && bonusMatch) result = 'Trúng giải nhì (5 + bonus)';
  else if (matchCount === 5) result = 'Trúng giải ba';
  else if (matchCount === 4) result = 'Trúng giải tư';
  else if (matchCount === 3) result = 'Trúng giải năm';

  return { result, matchCount, bonusMatch, warning: WARNING_TEXT };
};

export const appWarningText = WARNING_TEXT;
