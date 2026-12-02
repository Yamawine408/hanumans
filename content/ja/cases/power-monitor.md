---
case_id: power-monitor
language: ja
title: "家の電気使用量を見える化する"
categories:
  - "sustainability"
  - "indoor"
tags:
- "電力"
- "節電"
- "エネルギー"
trigger:
  description: "電力センサーやスマートメーターから消費電力を取得する。"
  categories:
    - "sensor.power"
    - "sensor.energy"
action:
  description: "消費電力を記録し、グラフや通知で確認できるようにする。"
  categories:
    []
requirements: "電力計測機器とHome Assistantでのデータ記録・表示。"
examples: []
isTemplate: false
---
消費電力の変化を記録すると、いつ電気を多く使っているか、普段と違う消費があるかなどに気づきやすくなります。
