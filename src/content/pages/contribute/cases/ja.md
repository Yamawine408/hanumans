### 3つの基本要素

Casesは、Home Assistantを使って「何をきっかけに、どのような状況で、何をするか」を共有するページです。
HAnumansでは、事例を **Trigger / Context / Action** の3つ（あるいは４つ）の要素で整理します。

- **Trigger**：自動化を開始するきっかけとなるイベントや変化です。例：人を検知した、ドアが開いた、温度が変化した。
- **Context**：アクションを決める際に考慮する周囲の状況や情報です。例：明るさ、時刻、在室状況、天候、日射の状態。
- **Action**：TriggerとContextを踏まえて実行する動作です。例：ライトを点ける、通知する、カーテンを閉める。

**ContextはHome AssistantのAutomation YAMLにあるconditionと同じ意味に限定されません。** 自動化の判断に関係する周囲の状況や情報を表す、HAnumans独自の整理概念です。

### 対となる事例

例えば「朝になったらカーテンを開ける」という事例では「夜になったらカーテンを閉める」という反対の**Action**を伴うものが少なくありません。
このような場合、それぞれを別の事例とするのではなく、対（**Paired**）となったものも一つの事例にまとめて記述します。
この記述のために **Paired Trigger / Paired Context / Paired Actions** があります。

事例には以下に示す項目を記述します。

1. LANGUAGE（必須）
   本文を記述する言語（現在は日本語と英語のみ）を選択します。新たな言語サポートを希望する場合は[Githubのディスカッションページ](https://github.com/Yamawine408/hanumans/discussions)にて新たなディスカッションを作ってください。
1. タイトル（必須）
   何をする事例なのか、なるべく一般化した内容で記述してください。
1. **CATEGORIES（必須）**
   この事例のカテゴリを選択します。もし新たないカテゴリが必要な場合は[Githubのディスカッションページ](https://github.com/Yamawine408/hanumans/discussions)
   にて新たなディスカッションを作ってください。
1. **TRIGGER（必須）**
   この事例のトリガーの簡単な説明とそれに必要なデバイスを記述します。ここではこの事例に非町な最も重要なデバイスを一つだけ書きます。例えば、
   「人を検知したらライトをつける」という事例の場合、「暗かったら」という条件に関しては次の**CONTEXT**に記述してください。
1. **CONTEXT（オプション）**
   この事例で考えられる条件をそれぞれ記述してください。ここでの記述は、実際のオートメーションではtriggerであったりconditionであったり、
   またはactionにcaseやtemplateで描かれる類の条件とその結果です。
1. **ACTIONS（必須）**
   TRIGGERで起動されたオートメーションがとるアクションとそれに必要なデバイスを一つだけ書いてください。
1. **PAIRED TRIGGER（オプション）**
   例えば「ライトをつける」事例では「ライトを消す」ACTIONが同時に必要になります。これを本サイトでは"PAIRED ACTION"と呼んでいます。
   別な事例とせず、対を一つの事例に書いてください。
1. **PAIRED CONTEXT（オプション）**
   PAIRED TRIGGERに対するCONTEXTです。
1. **PAIRED ACTIONS（オプション）**
   PAIRED TRIGGERに対するACTIONです。
1. **EXAMPLES/REFERENCES（オプション）**
   実際の設定例、参考記事、関連資料などのURLをラベル付きで追加できます。
1. **Body**
   上記構造化フィールドだけでは伝えきれない補足、意点などをMarkdownで記述します。

### Devicesとの関連付け

Triggerでは主にSensorまたはIntegration、Actionでは主にActuatorまたはIntegrationを関連付けます。
Contextでは、その状況を取得・判断するために関係するDeviceを必要に応じて関連付けます。

関連付けるデバイスのページがまだない場合は、無理に別のデバイスを選ばず、必要に応じてDevicesの投稿も検討してください。

### 入力例

**Trigger:** 人感センサーが人を検知する  
**Context:** 周囲が暗い  
**Action:** 廊下のライトを点灯する

対になる動作も説明する場合は、Paired Trigger / Paired Actionに消灯側のきっかけと動作を記入します。
