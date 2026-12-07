### The three core elements

Cases explain what Home Assistant should do, **what triggers it, and what surrounding circumstances matter**. HAnumans organizes each use case around three elements: **Trigger / Context / Action**.

- **Trigger**: The event or change that starts the automation. Examples: motion is detected, a door opens, or the temperature changes.
- **Context**: Surrounding circumstances or information considered when deciding how or when to act. Examples: brightness, time, occupancy, weather, or sunlight.
- **Action**: What should happen in response to the Trigger and Context. Examples: turn on a light, send a notification, or close a curtain.

**Context is not limited to the meaning of condition in Home Assistant Automation YAML.** It is HAnumans' broader concept for the circumstances and information relevant to a decision.

### CMS fields

- **Case ID**: The UUID that identifies the use case. Reuse it for translations.
- **Language**: The language of this entry.
- **Title**: A concise title that makes the use case easy to understand.
- **Categories**: Select one or more predefined topics, such as Lighting, Indoor, Outdoor, Air Conditioning, or Weather.
- **Tags**: Add free-form keywords that help readers find the use case.
- **Trigger**: Describe the event or change and associate a relevant Sensor or Integration.
- **Context**: Add each relevant circumstance as a separate item. Describe it and optionally associate a Device.
- **Action**: Describe what should happen and associate a relevant Actuator or Integration.
- **Paired Trigger / Paired Context / Paired Action**: Use these optional fields when you want to describe a paired behavior in the same use case, such as turning a light on and later turning it off. If you enter a Paired Trigger, you must also enter a Paired Action. Paired Context is optional.
- **Examples / References**: Optionally add labeled URLs to working examples, related articles, or reference material.
- **Body**: Use Markdown for additional explanation, setup steps, or considerations that do not fit in the structured fields.

### Categories and Tags

Categories are predefined, shared classifications used across the site. Tags are more specific search keywords chosen by the contributor. There is no need to repeat a Category as a Tag using a different spelling.

### Linking Devices

For Trigger, associate a relevant Sensor or Integration when appropriate. For Action, associate a relevant Actuator or Integration. For Context, associate a Device when it helps explain where the information comes from or how it is used.

If the relevant Device page does not exist yet, do not select an unrelated device just to fill the field. Consider contributing the missing Devices page separately.

### Example

**Trigger:** A motion sensor detects a person.  
**Context:** The hallway is dark.  
**Action:** Turn on the hallway light.

If you also want to explain the paired behavior, use Paired Trigger and Paired Action for the event and action that turn the light off.
