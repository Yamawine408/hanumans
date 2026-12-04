---
language: ja
name: 明るさセンサー
type: sensor
class: illuminance
description: 明るさを検知する。
integrations_apps: []
related_device_ids:
  - D0001
isTemplate: false
---
<!-- Writing guide
Describe the purpose of this case and when it is useful.
Explain the relationship between Trigger, Context, and Action.
-->

## Implementation

フォトトランジスタ等で周囲の明るさを検知する。

## Variations and considerations

検出原理は一緒だが、単に「明／暗」しか分からないもの、照度が数値で分かるもの、ちゃんとルックスなどの値を返すものなどがある。\
\
人感センサーと組み合わされている場合が多いが、この場合は明暗しかわからないことが多い。
