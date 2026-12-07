### What should a Devices page cover?

Devices pages explain **device types and concepts** that can be used with Home Assistant. They are not a catalog of specific products.

Examples include motion sensors, illuminance sensors, smart lights, curtains, and gateways. Explain the role and general operation of the device type, and what it can be used for. Focus on the category as a whole rather than reviewing a particular product or comparing prices.

### CMS fields

- **Device ID**: The UUID that identifies the entry. Reuse it when creating a translation.
- **Language**: The language of this page.
- **Name**: A concise name for the device type. Do not use only a manufacturer name or model number.
- **Type**: Choose one of the following:
  - Sensor: detects a condition or change in the environment
  - Actuator: performs an action, such as controlling a light or switch
  - Integration: connects Home Assistant with external devices or services
  - App: an application or add-on used with Home Assistant
- **Description**: A concise overview of the device type and its common uses.
- **References**: Optional links to official documentation or other reliable sources.
- **Related devices**: Optional links to related device pages.
- **Body**: Use Markdown to add an overview, Home Assistant usage, variations, and considerations.

### Keep classification terms distinct

Device Type is the broad classification Sensor / Actuator / Integration / App. Terms such as Motion, Temperature, and Illuminance describe the function or subject of a device and belong to the Device Class concept.

Zigbee, Wi-Fi, and Bluetooth are communication technologies or protocols, not Device Types. Keep these concepts distinct in your descriptions.

### Example

**Name:** Motion sensor  
**Type:** Sensor  
**Description:** A sensor that detects people or movement and provides information that can be used in Home Assistant automations. Detection range and behavior vary by sensing technology.

Describe the device type as a whole rather than a specific product.
