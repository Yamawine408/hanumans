---
case_id: C0003
language: en
title: Skip garden watering when rain is expected
categories:
- garden
- weather
- outdoor
tags:
- Irrigation
- Rain
- Weather forecast
trigger:
  description: Use forecast data or a rain sensor to determine that rain is expected or detected.
  categories: []
action:
  description: Stop automatic watering or skip the scheduled irrigation.
  categories:
  - actuator.switch
  - actuator.valve
requirements: A weather/rain data source and a switch or valve controlling irrigation.
examples: []
isTemplate: false
created_by: Yamawine408
created_at: 2026-12-02T05:28:25Z
updated_by: Yamawine408
updated_at: 2026-12-02T05:28:25Z
---
Combining forecast data with actual rainfall can reduce unnecessary watering. Soil moisture can also be included as an additional condition.
