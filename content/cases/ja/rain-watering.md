---
case_id: C0003
language: ja
title: 雨が降りそうなときに庭の散水を止める
categories:
- garden
- weather
- outdoor
tags:
- 散水
- 雨
- 天気予報
trigger:
  description: 天気予報や雨センサーから雨が予想・検知されたことを判断する。
  categories: []
action:
  description: 自動散水を停止する、または予定していた散水を見送る。
  categories:
  - actuator.switch
  - actuator.valve
requirements: 天気予報や雨量情報を取得する仕組み、自動散水を制御できるスイッチやバルブ。
examples: []
isTemplate: false
created_by: Yamawine408
created_at: 2026-12-02T05:28:25Z
updated_by: Yamawine408
updated_at: 2026-12-02T05:28:25Z
---
天気予報や実際の雨の状況を組み合わせることで、水やりの無駄を減らすことができます。土壌湿度を条件に加える方法も考えられます。
