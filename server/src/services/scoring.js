const round = (n) => Math.round(n * 100) / 100;

export function scoreDecision(criteria, options) {
  const totalWeight = criteria.reduce((sum, c) => sum + c.weight, 0);
  if (totalWeight <= 0) {
    throw new Error("Total weight must be greater than 0");
  }

  const results = options.map((option) => {
    let total = 0;
    const contributions = criteria.map((c) => {
      const score = option.scores[c.id];
      if (score === undefined) {
        throw new Error(`${option.name} is missing a score for ${c.name}`);
      }
      const value = (c.weight / totalWeight) * score;
      total += value;
      return { criterionId: c.id, name: c.name, value: round(value) };
    });
    return { id: option.id, name: option.name, total: round(total), contributions };
  });

  results.sort((a, b) => b.total - a.total);

  return results.map((r) => ({
    ...r,
    rank: results.findIndex((x) => x.total === r.total) + 1,
  }));
}