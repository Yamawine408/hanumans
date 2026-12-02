---
case_id: C0002
language: ja
title: 家の電気使用量を見える化する
categories:
- sustainability
- indoor
tags:
- 電力
- 節電
- エネルギー
trigger:
  description: 電力センサーやスマートメーターから消費電力を取得する。
  categories:
  - sensor.power
  - sensor.energy
action:
  description: 消費電力を記録し、グラフや通知で確認できるようにする。
  categories: []
requirements: 電力計測機器とHome Assistantでのデータ記録・表示。
examples: []
isTemplate: false
created_by: Yamawine408
created_at: 2026-12-02T05:28:25Z
updated_by: Yamawine408
updated_at: 2026-12-02T05:28:25Z
---
消費電力の変化を記録すると、いつ電気を多く使っているか、普段と違う消費があるかなどに気づきやすくなります。
