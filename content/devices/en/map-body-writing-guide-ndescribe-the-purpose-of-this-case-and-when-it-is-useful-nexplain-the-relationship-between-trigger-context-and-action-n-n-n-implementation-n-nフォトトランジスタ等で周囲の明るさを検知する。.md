---
device_id: a4884d86-86e4-4149-97b5-5aeb6fcf92fe
language: en
name: Illuminance Sensor
type: sensor
description: A sensor that detects ambient light levels.
references: []
related_device_ids:
  - 90534b4f-8da1-4cfd-b183-5797f09e3204
isTemplate: false
---
## Overview

An illuminance sensor measures the brightness of its surroundings. In Home Assistant, its readings can be used to trigger automations or as contextual information when deciding what action to take.

## Implementation

Phototransistors and other light-sensitive components can be used to detect ambient brightness.

## Variations and considerations

Sensors differ in the kind of output they provide. Some only distinguish between light and dark, while others report illuminance as a numerical value, often in lux.

Some motion sensors include a light sensor, but these often provide only a simple bright/dark indication.
