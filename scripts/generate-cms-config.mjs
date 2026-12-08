import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = process.cwd();
const templatePath = resolve(root, 'scripts/config.template.yml');
const categoriesPath = resolve(root, 'src/data/case-categories.json');

const [template, categoryData] = await Promise.all([
  readFile(templatePath, 'utf8'),
  readFile(categoriesPath, 'utf8'),
]);
const { categories } = JSON.parse(categoryData);

for (const lang of ['ja', 'en']) {
  const collator = new Intl.Collator(lang);
  const sorted = [...categories].sort((a, b) =>
    collator.compare(a.name?.[lang] ?? a.id, b.name?.[lang] ?? b.id),
  );
  const options = sorted.map(({ id, name }) => {
    const label = name?.[lang] ?? id;
    return `          - { label: ${JSON.stringify(label)}, value: ${JSON.stringify(id)} }`;
  }).join('\n');

  const deviceGroupLabels = lang === 'ja'
    ? { sensor: 'センサー', actuator: 'アクチュエーター', integration: 'インテグレーション', app: 'アプリ' }
    : { sensor: 'Sensors', actuator: 'Actuators', integration: 'Integrations', app: 'Apps' };

  const deviceViewGroups = Object.entries(deviceGroupLabels).map(([value, label]) => [
    '        - label: ' + JSON.stringify(label),
    '          field: type',
    "          pattern: '^" + value + "

  const config = template
    .replaceAll('__LANG__', lang)
    .replaceAll('__LANG_LABEL__', lang === 'ja' ? '日本語' : 'English')
    .replace('__CATEGORY_OPTIONS__', options)
    .replace('__CASE_VIEW_GROUPS__', caseViewGroups)
    .replace('__DEVICE_VIEW_GROUPS__', deviceViewGroups);

  await writeFile(resolve(root, `public/admin/config-${lang}.yml`), config);
  console.log(`Generated public/admin/config-${lang}.yml`);
}
",
  ].join('\n')).join('\n');

  const caseViewGroups = sorted.map(({ id, name }) => {
    const label = name?.[lang] ?? id;
    return [
      '        - label: ' + JSON.stringify(label),
      '          field: categories',
      '          pattern: ' + JSON.stringify(id),
    ].join('\n');
  }).join('\n');

  const config = template
    .replaceAll('__LANG__', lang)
    .replaceAll('__LANG_LABEL__', lang === 'ja' ? '日本語' : 'English')
    .replace('__CATEGORY_OPTIONS__', options)
    .replace('__CASE_VIEW_GROUPS__', caseViewGroups)
    .replace('__DEVICE_VIEW_GROUPS__', deviceViewGroups);

  await writeFile(resolve(root, `public/admin/config-${lang}.yml`), config);
  console.log(`Generated public/admin/config-${lang}.yml`);
}
