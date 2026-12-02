---
case_id: C0001
language: ja
title: 帰宅したら玄関や廊下の照明を点ける
tags:
- 帰宅
- 人感センサー
- 照明
requirements: スマート照明またはスマートスイッチ。暗い時間帯だけ点灯する場合は照度や時刻の条件を追加する。
isTemplate: false
examples: []
action:
  description: 玄関や廊下の照明を点灯する。
  categories:
  - actuator.light
trigger:
  description: 帰宅したことを人感センサーや位置情報などで検知する。
  categories:
  - sensor.motion
categories:
- lighting
- indoor
created_by: Yamawine408
created_at: 2026-12-02T05:28:25Z
updated_by: Yamawine408
updated_at: 2026-12-02T05:28:25Z
---
帰宅時に暗い玄関でスイッチを探さなくても済むようにするアイデアです。時間帯や周囲の明るさを条件に加えれば、昼間は点灯しないようにもできます。
