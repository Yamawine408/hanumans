---
device_id: a4884d86-86e4-4149-97b5-5aeb6fcf92fe
language: ja
name: 明るさセンサー
type: sensor
description: 明るさを検知する。
related_device_ids:
  - 90534b4f-8da1-4cfd-b183-5797f09e3204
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
