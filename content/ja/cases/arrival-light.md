---
case_id: arrival-light
language: ja
title: "帰宅したら玄関や廊下の照明を点ける"
categories:
  - "lighting"
  - "indoor"
tags:
- "帰宅"
- "人感センサー"
- "照明"
trigger:
  description: "帰宅したことを人感センサーや位置情報などで検知する。"
  categories:
    - "sensor.motion"
action:
  description: "玄関や廊下の照明を点灯する。"
  categories:
    - "actuator.light"
requirements: "スマート照明またはスマートスイッチ。暗い時間帯だけ点灯する場合は照度や時刻の条件を追加する。"
examples: []
isTemplate: false
---
帰宅時に暗い玄関でスイッチを探さなくても済むようにするアイデアです。時間帯や周囲の明るさを条件に加えれば、昼間は点灯しないようにもできます。
