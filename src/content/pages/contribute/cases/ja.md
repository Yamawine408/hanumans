### 3つの基本要素

Casesは、Home Assistantを使って「何をきっかけに、どのような状況で、何をするか」を共有するページです。HAnumansでは、事例を **Trigger / Context / Action** の3つの要素で整理します。

- **Trigger**：自動化を開始するきっかけとなるイベントや変化です。例：人を検知した、ドアが開いた、温度が変化した。
- **Context**：アクションを決める際に考慮する周囲の状況や情報です。例：明るさ、時刻、在室状況、天候、日射の状態。
- **Action**：TriggerとContextを踏まえて実行する動作です。例：ライトを点ける、通知する、カーテンを閉める。

**ContextはHome AssistantのAutomation YAMLにあるconditionと同じ意味に限定されません。** 自動化の判断に関係する周囲の状況や情報を表す、HAnumans独自の整理概念です。

### 入力フィールド

- **Case ID**：事例を識別するUUIDです。翻訳では同じUUIDを再利用してください。
- **Language**：入力している事例の言語を選びます。
- **Title**：事例の内容がひと目で分かるタイトルにします。
- **Categories**：照明、屋内、屋外、空調、気象など、事例の主題に合う分類を選びます。複数選択できます。
- **Tags**：検索の手掛かりになる自由なキーワードを追加します。
- **Trigger**：きっかけの説明を記入し、該当するSensorまたはIntegrationを関連付けます。
- **Context**：判断に関係する状況を項目ごとに追加します。各項目には説明を記入し、必要に応じてDeviceを関連付けます。
- **Action**：実行する動作を記入し、該当するActuatorまたはIntegrationを関連付けます。
- **Paired Trigger / Paired Context / Paired Action**：対になる動作を同じ事例で説明したい場合に使います。例えば、点灯と消灯を一つの事例として扱う場合です。これらは任意ですが、Paired Triggerを入力した場合はPaired Actionも必ず入力してください。Paired Contextは必要に応じて追加します。
- **Examples / References**：実際の設定例、参考記事、関連資料などのURLをラベル付きで追加できます。
- **Body**：構造化フィールドだけでは伝えきれない補足、設定手順、注意点などをMarkdownで記述します。

### CategoriesとTagsの違い

Categoriesはサイト全体で統一された大分類です。Tagsは投稿者が追加する、より具体的な検索キーワードです。既存のCategoryを別の表記でTagsに重複登録する必要はありません。

### Devicesとの関連付け

Triggerでは主にSensorまたはIntegration、Actionでは主にActuatorまたはIntegrationを関連付けます。Contextでは、その状況を取得・判断するために関係するDeviceを必要に応じて関連付けます。

関連付けるデバイスのページがまだない場合は、無理に別のデバイスを選ばず、必要に応じてDevicesの投稿も検討してください。

### 入力例

**Trigger:** 人感センサーが人を検知する  
**Context:** 周囲が暗い  
**Action:** 廊下のライトを点灯する

対になる動作も説明する場合は、Paired Trigger / Paired Actionに消灯側のきっかけと動作を記入します。
