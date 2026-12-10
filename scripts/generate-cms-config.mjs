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

  const deviceLabels = lang === 'ja'
    ? { sensor: 'センサー', actuator: 'アクチュエーター', integration: 'インテグレーション', app: 'アプリ' }
    : { sensor: 'Sensors', actuator: 'Actuators', integration: 'Integrations', app: 'Apps' };
  // Render category IDs as localized labels in the CMS collection list.
  // Decap's summary template receives the multi-select value as an array;
  // joining it avoids the raw Immutable List representation.
  const categorySummary = sorted.reduce((template, { id, name }) => {
    const label = name?.[lang] ?? id;
    return template.replaceAll(id, label);
  }, "{{categories | join(' / ')}}");

  const caseSummary = lang === 'ja'
    ? "{{title}} · " + categorySummary + " · {{created_by}} · 更新 {{commit_date | date('YYYY-MM-DD')}} · 作成 {{created_at | date('YYYY-MM-DD')}}"
    : "{{title}} · " + categorySummary + " · {{created_by}} · Updated {{commit_date | date('YYYY-MM-DD')}} · Created {{created_at | date('YYYY-MM-DD')}}";
  const deviceSummary = lang === 'ja'
    ? "{{name}} · 種別 {{type}} · {{created_by}} · 更新 {{commit_date | date('YYYY-MM-DD')}} · 作成 {{created_at | date('YYYY-MM-DD')}}"
    : "{{name}} · {{type}} · {{created_by}} · Updated {{commit_date | date('YYYY-MM-DD')}} · Created {{created_at | date('YYYY-MM-DD')}}";

  const caseSortableFields = [
    { field: 'title', label: lang === 'ja' ? '名前' : 'Name' },
    { field: 'categories', label: lang === 'ja' ? 'カテゴリー' : 'Category' },
    { field: 'created_by', label: lang === 'ja' ? '作成者' : 'Created by' },
    { field: 'commit_date', label: lang === 'ja' ? '更新日時' : 'Updated date', default_sort: 'desc' },
    { field: 'created_at', label: lang === 'ja' ? '作成日時' : 'Created date' },
  ];

  const deviceSortableFields = [
    { field: 'name', label: lang === 'ja' ? '名前' : 'Name' },
    { field: 'type', label: lang === 'ja' ? '種別' : 'Type' },
    { field: 'created_by', label: lang === 'ja' ? '作成者' : 'Created by' },
    { field: 'commit_date', label: lang === 'ja' ? '更新日時' : 'Updated date', default_sort: 'desc' },
    { field: 'created_at', label: lang === 'ja' ? '作成日時' : 'Created date' },
  ];

  const caseViewFilters = sorted.map(({ id, name }) => ({
    label: name?.[lang] ?? id,
    field: 'categories',
    pattern: id,
  }));

  const deviceViewFilters = Object.entries(deviceLabels).map(([type, label]) => ({
    label,
    field: 'type',
    pattern: type,
  }));

  const config = template
    .replaceAll('__LANG__', lang)
    .replace('__CATEGORY_OPTIONS__', options)
    .replace('__CASE_SUMMARY__', JSON.stringify(caseSummary))
    .replace('__DEVICE_SUMMARY__', JSON.stringify(deviceSummary))
    .replace('__CASE_SORTABLE_FIELDS__', JSON.stringify(caseSortableFields))
    .replace('__DEVICE_SORTABLE_FIELDS__', JSON.stringify(deviceSortableFields))
    .replace('__CASE_VIEW_FILTERS__', JSON.stringify(caseViewFilters))
    .replace('__DEVICE_VIEW_FILTERS__', JSON.stringify(deviceViewFilters));

  await writeFile(resolve(root, `public/admin/config-${lang}.yml`), config);
  console.log(`Generated public/admin/config-${lang}.yml`);
}