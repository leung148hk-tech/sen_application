import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../modules/id/id-fifteen-catalogue-lab.js', import.meta.url), 'utf8');
const context = { window: {}, document: {}, console, setTimeout, clearTimeout };
context.window.window = context.window;
vm.createContext(context);
vm.runInContext(source, context, { filename: 'id-fifteen-catalogue-lab.js' });

const lab = context.window.ID_FIFTEEN_CATALOGUE_LAB;
if (!lab) throw new Error('找不到 ID_FIFTEEN_CATALOGUE_LAB API');

const report = ['lower', 'upper', 'junior', 'senior'].map((stage) => {
  const activities = lab.activityCards(stage);
  const malformed = activities.flatMap((activity) => activity.rounds.flatMap((round, index) => {
    const choices = Array.isArray(round.choices) ? round.choices : [];
    const issues = [];
    if (!round.scene || !round.prompt || !round.answer || !round.hint) issues.push(`${activity.id}#${index + 1}:空白欄位`);
    if (![3, 4].includes(choices.length) || new Set(choices).size !== choices.length || !choices.includes(round.answer)) issues.push(`${activity.id}#${index + 1}:選項或答案錯誤`);
    if (activity.generated && choices.length !== 4) issues.push(`${activity.id}#${index + 1}:生成式回合不是四選項`);
    if (round.scene.includes(round.answer)) issues.push(`${activity.id}#${index + 1}:場景直接露出答案`);
    return issues;
  }));
  return { stage, count: activities.length, generated: activities.filter((activity) => activity.generated).length, minRounds: Math.min(...activities.map((activity) => activity.rounds.length)), malformed };
});

console.table(report);
if (report.some((row) => row.count < 15 || row.minRounds < 8 || row.malformed.length)) throw new Error('ID 四學段題庫稽核失敗');
console.log('ID fifteen catalogue audit: OK');
