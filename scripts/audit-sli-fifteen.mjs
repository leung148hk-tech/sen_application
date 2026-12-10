import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../modules/sli/sli-fifteen-catalogue-lab.js', import.meta.url), 'utf8');
const context = { window: {}, document: {}, console, setTimeout, clearTimeout };
context.window.window = context.window;
vm.createContext(context);
vm.runInContext(source, context, { filename: 'sli-fifteen-catalogue-lab.js' });

const lab = context.window.SLI_FIFTEEN_CATALOGUE_LAB;
if (!lab) throw new Error('找不到 SLI_FIFTEEN_CATALOGUE_LAB API');

const report = ['lower', 'upper', 'junior', 'senior'].map((stage) => {
  const activities = lab.activityCards(stage);
  const underEight = activities.filter((activity) => activity.rounds.length < 8).map((activity) => activity.id);
  const repeatedScenes = activities.filter((activity) => new Set(activity.rounds.map((round) => round.scene)).size !== activity.rounds.length).map((activity) => activity.id);
  const directAnswerHints = activities.filter((activity) => activity.rounds.some((round) => round.hint.includes('可先選「') || round.hint.includes('正確答案是'))).map((activity) => activity.id);
  return { stage, count: activities.length, minRounds: Math.min(...activities.map((activity) => activity.rounds.length)), underEight, repeatedScenes, directAnswerHints };
});

console.table(report);
if (report.some((row) => row.count !== 15 || row.minRounds < 8 || row.underEight.length || row.repeatedScenes.length || row.directAnswerHints.length)) {
  throw new Error('SLI 十五項活動稽核失敗');
}
console.log('SLI fifteen catalogue audit: OK');
