# eGov Global theme

The eGov Global theme for DIGIT components, from the eGov Global brand palette used on lnp.egov.org.in. Bright eGov Orange is used for buttons and selected states, Primary 2 navy for button text, outlines, links and focus, the DM Sans typeface and soft corners.

Live documentation: https://niharikasuri-bit.github.io/Global-Theme/

Every value below comes from `assets/theming.js`, the same data the site renders. Rebuild this file with `node tools/build-design-md.js`.

## Color

### Main Color Palette

| Token | Hex |
| --- | --- |
| Primary 1 | `#F58522` |
| Primary 2 | `#0B3C5D` |
| Primary 1 bg | `#FAF4E8` |
| Primary 2 bg | `#E8ECF2` |

### Text

| Token | Hex |
| --- | --- |
| Primary | `#363636` |
| Secondary | `#6B6B6B` |
| Disabled | `#C5C5C5` |

### Alert

| Token | Hex |
| --- | --- |
| Error | `#B91900` |
| Success | `#00703C` |
| Warning | `#9E5F00` |
| Info | `#0057BD` |
| Error bg | `#FFF5F4` |
| Success bg | `#F1FFF8` |
| Warning bg | `#FFF9F0` |
| Info bg | `#EFF8FF` |

### Generic

| Token | Hex |
| --- | --- |
| Generic Background | `#EEEEEE` |
| Divider | `#D6D5D4` |
| Input Border | `#505A5F` |

### Paper

| Token | Hex |
| --- | --- |
| Primary | `#FFFFFF` |
| Secondary | `#FAFAFA` |

### How the colours are used

- **Primary 1 `#F58522` is a fill.** Use it for primary buttons, selected toggles, tags and options, the active side nav item, and completed stepper and timeline markers.
- **Text on Primary 1 is Primary 2 `#0B3C5D`** (4.54:1). Never put white text on Primary 1: white on `#F58522` is 2.54:1.
- **Primary 1 is never used as text or a line on white** (2.54:1). Secondary buttons, links, breadcrumbs, tabs, checkboxes, radios, switches and focus outlines use Primary 2 `#0B3C5D` (11.54:1 on white).
- **Icons beside a text label can be Primary 1.** The label carries the meaning, so the icon is decorative (WCAG 1.4.11). Examples: Filter Card heading icon, Landing Page Card icons, Menu Card icon, Accordion title icon.
- **Icons on their own stay Primary 2 or text colours.** Close, search, menu and icon-only buttons need 3:1, and Primary 1 does not reach it.
- **Primary 2 bg `#E8ECF2` is Light Grey**, so it is not mistaken for the Info bg `#EFF8FF`.
- Primary 2 `#0B3C5D` is Global Deep `#0B3D5E` darkened by one step, so text on Primary 1 passes 4.5:1 (`#0B3D5E` would be 4.48:1).

## Typography

Typeface: **DM Sans** (`'DM Sans', sans-serif`).

| Style | Mobile | Tablet | Desktop |
| --- | --- | --- | --- |
| `headingXl` | 32px | 36px | 40px |
| `headingL` | 24px | 28px | 32px |
| `headingM` | 20px | 22px | 24px |
| `headingS` | 16px | 16px | 16px |
| `headingXS` | 12px | 14px | 14px |
| `bodyL` | 16px | 20px | 20px |
| `bodyS` | 14px | 16px | 16px |
| `bodyXS` | 12px | 14px | 14px |
| `captionL` | 24px | 28px | 28px |
| `captionM` | 20px | 24px | 24px |
| `captionS` | 16px | 20px | 20px |
| `linkL` | 20px | 20px | 20px |
| `linkM` | 16px | 16px | 16px |
| `linkS` | 14px | 14px | 14px |
| `buttonL` | 20px | 20px | 20px |
| `buttonM` | 16px | 16px | 16px |
| `buttonS` | 14px | 14px | 14px |

Line height 1.14 for headings, captions and buttons; 1.37 for body and links. Headings and buttons are bold; links are underlined.

## Radius

Corner set: **Soft**. No component is fully rounded.

| Radius token | Value | Used for |
| --- | --- | --- |
| Radius 2 | 6px | Checkbox, Dropdown - Multi Select, Dropdown - Single Select, Input Fields |
| Radius 3 | 8px | Accordion, Alert Card, Button, Callout, Chips, File Uploader, Menu Card, OTP Input, Panel, Panel Card, Selection Tags, Tabs, Tags, Toast, Toggles, Tooltip |
| Radius 7 | 16px | Bottom Sheet, Filter Card, Footer, Landing Page Card, Panel Card, Pop Ups, Side Nav, Side Panel |

## Components

35 themed components: 24 atoms and 11 molecules. Each lists the theme tokens it uses.

### Atoms

#### Accordion

| Element | Token | Value |
| --- | --- | --- |
| Title icon (optional, beside the title) | Primary 1 | `#F58522` |
| Accordion section corners | Radius | 8px |
| Title and content text | Font | DM Sans |

#### Alert Card

| Element | Token | Value |
| --- | --- | --- |
| Alert card icon, title and stroke | Info | `#0057BD` |
| Alert card background | Info bg | `#EFF8FF` |
| Alert card corners | Radius | 8px |
| Alert title and message | Font | DM Sans |

#### Breadcrumbs

| Element | Token | Value |
| --- | --- | --- |
| Links to previous levels | Primary 2 | `#0B3C5D` |
| Breadcrumb links and current page | Font | DM Sans |

#### Button

| Element | Token | Value |
| --- | --- | --- |
| Primary button fill and stroke | Primary 1 | `#F58522` |
| Primary button label | Primary 2 | `#0B3C5D` |
| Secondary button stroke and label | Primary 2 | `#0B3C5D` |
| Tertiary button label | Primary 2 | `#0B3C5D` |
| Link button label and underline | Primary 2 | `#0B3C5D` |
| Primary and secondary button corners | Radius | 8px |
| Button labels | Font | DM Sans |

#### Callout

| Element | Token | Value |
| --- | --- | --- |
| Callout corners | Radius | 8px |
| Message | Font | DM Sans |

#### Checkbox

| Element | Token | Value |
| --- | --- | --- |
| Checked checkbox stroke and tick | Primary 2 | `#0B3C5D` |
| Indeterminate checkbox stroke and fill | Primary 2 | `#0B3C5D` |
| Checkbox corners | Radius | 6px |
| Checkbox labels | Font | DM Sans |

#### Chips

| Element | Token | Value |
| --- | --- | --- |
| Chip corners | Radius | 8px |
| Chip labels | Font | DM Sans |

#### Dropdown - Multi Select

| Element | Token | Value |
| --- | --- | --- |
| Dropdown field stroke when open | Primary 2 | `#0B3C5D` |
| Selected option fill | Primary 1 | `#F58522` |
| Selected option text | Primary 2 | `#0B3C5D` |
| Dropdown field corners | Radius | 6px |
| Label, field value and option text | Font | DM Sans |

#### Dropdown - Single Select

| Element | Token | Value |
| --- | --- | --- |
| Dropdown field stroke when open | Primary 2 | `#0B3C5D` |
| Selected option fill | Primary 1 | `#F58522` |
| Selected option text | Primary 2 | `#0B3C5D` |
| Dropdown field corners | Radius | 6px |
| Label, field value and option text | Font | DM Sans |

#### File Uploader

| Element | Token | Value |
| --- | --- | --- |
| Remove (X) button on file previews | Primary 2 | `#0B3C5D` |
| Upload field corners | Radius | 8px |
| Label and field text | Font | DM Sans |

#### Input Fields

| Element | Token | Value |
| --- | --- | --- |
| Field stroke when focused | Primary 2 | `#0B3C5D` |
| Input field corners | Radius | 6px |
| Label, value, help text and character count | Font | DM Sans |

#### Loader

| Element | Token | Value |
| --- | --- | --- |
| Loader dots | Primary 2 | `#0B3C5D` |
| Loading text | Primary 2 | `#0B3C5D` |
| Loading text | Font | DM Sans |

#### OTP Input

| Element | Token | Value |
| --- | --- | --- |
| Focused box stroke | Primary 2 | `#0B3C5D` |
| OTP box corners | Radius | 8px |
| Label and digits | Font | DM Sans |

#### Panel

| Element | Token | Value |
| --- | --- | --- |
| Panel corners | Radius | 8px |
| Message, description and number | Font | DM Sans |

#### Radio

| Element | Token | Value |
| --- | --- | --- |
| Selected radio ring and dot | Primary 2 | `#0B3C5D` |
| Radio labels | Font | DM Sans |

#### Selection Tags

| Element | Token | Value |
| --- | --- | --- |
| Selected tag fill and stroke | Primary 1 | `#F58522` |
| Selected tag label | Primary 2 | `#0B3C5D` |
| Selection tag corners | Radius | 8px |
| Tag labels | Font | DM Sans |

#### Stepper

| Element | Token | Value |
| --- | --- | --- |
| Completed and current step circle | Primary 1 | `#F58522` |
| Number and tick in those circles | Primary 2 | `#0B3C5D` |
| Connector between completed steps | Primary 1 | `#F58522` |
| Step labels and numbers | Font | DM Sans |

#### Switch

| Element | Token | Value |
| --- | --- | --- |
| Switch track when on | Primary 2 | `#0B3C5D` |
| Switch labels | Font | DM Sans |

#### Tabs

| Element | Token | Value |
| --- | --- | --- |
| Active tab stroke and label | Primary 2 | `#0B3C5D` |
| Tab top corners | Radius | 8px |
| Tab labels | Font | DM Sans |

#### Tags

| Element | Token | Value |
| --- | --- | --- |
| Tag stroke, label and icon | Primary 2 | `#0B3C5D` |
| Tag corners | Radius | 8px |
| Tag labels | Font | DM Sans |

#### Timeline

| Element | Token | Value |
| --- | --- | --- |
| Completed and in-progress markers | Primary 1 | `#F58522` |
| Tick in completed markers | Primary 2 | `#0B3C5D` |
| Connector between completed events | Primary 1 | `#F58522` |
| View Details link | Primary 2 | `#0B3C5D` |
| Event titles, dates and link | Font | DM Sans |

#### Toast

| Element | Token | Value |
| --- | --- | --- |
| Info toast background | Info | `#0057BD` |
| Toast corners | Radius | 8px |
| Toast message | Font | DM Sans |

#### Toggles

| Element | Token | Value |
| --- | --- | --- |
| Selected toggle item fill | Primary 1 | `#F58522` |
| Selected toggle item label | Primary 2 | `#0B3C5D` |
| Toggle corners | Radius | 8px |
| Toggle item labels | Font | DM Sans |

#### Tooltip

| Element | Token | Value |
| --- | --- | --- |
| Tooltip corners | Radius | 8px |
| Tooltip title and text | Font | DM Sans |

### Molecules

#### Bottom Sheet

| Element | Token | Value |
| --- | --- | --- |
| Bottom sheet top corners | Radius | 16px |
| Heading and body text | Font | DM Sans |

#### Filter Card

| Element | Token | Value |
| --- | --- | --- |
| Filter heading | Primary 2 | `#0B3C5D` |
| Filter heading icon | Primary 1 | `#F58522` |
| Clear Filters link | Primary 2 | `#0B3C5D` |
| Filter card corners | Radius | 16px |
| Heading and link text | Font | DM Sans |

#### Footer

| Element | Token | Value |
| --- | --- | --- |
| Footer top corners | Radius | 16px |
| Footer text | Font | DM Sans |

#### Hamburger

| Element | Token | Value |
| --- | --- | --- |
| Drawer background | Primary 2 | `#0B3C5D` |
| Profile and menu item text | Font | DM Sans |

#### Header

| Element | Token | Value |
| --- | --- | --- |
| Header bar background | Primary 2 | `#0B3C5D` |
| Logo text, city and language labels | Font | DM Sans |

#### Landing Page Card

| Element | Token | Value |
| --- | --- | --- |
| Card title | Primary 2 | `#0B3C5D` |
| Card icon | Primary 1 | `#F58522` |
| Menu links | Primary 2 | `#0B3C5D` |
| Menu link icons | Primary 1 | `#F58522` |
| Card corners | Radius | 16px |
| Card title, metrics and menu links | Font | DM Sans |

#### Menu Card

| Element | Token | Value |
| --- | --- | --- |
| Menu icon | Primary 1 | `#F58522` |
| Menu title | Primary 2 | `#0B3C5D` |
| Menu card corners | Radius | 8px |
| Menu title and description | Font | DM Sans |

#### Panel Card

| Element | Token | Value |
| --- | --- | --- |
| Panel card corners | Radius | 16px |
| Green panel corners | Radius | 8px |
| Message and description | Font | DM Sans |

#### Pop Ups

| Element | Token | Value |
| --- | --- | --- |
| Popup card corners | Radius | 16px |
| Heading, sub heading and body text | Font | DM Sans |

#### Side Nav

| Element | Token | Value |
| --- | --- | --- |
| Light: Menu item text and icons | Primary 2 | `#0B3C5D` |
| Light: Search icon | Primary 2 | `#0B3C5D` |
| Light: Active menu item fill | Primary 1 | `#F58522` |
| Light: Active menu item text and icon | Primary 2 | `#0B3C5D` |
| Light: Help, Settings and Logout text and icons | Primary 2 | `#0B3C5D` |
| Dark: Navigation background | Primary 2 | `#0B3C5D` |
| Dark: Active menu item fill | Primary 1 | `#F58522` |
| Dark: Active menu item text and icon | Primary 2 | `#0B3C5D` |
| Dark: Logout button label | Primary 2 | `#0B3C5D` |
| Dark: Help, Settings and Logout section background | Primary 2 (tint) | `#305975` |
| Side nav exposed corners | Radius | 16px |
| Search and menu item text | Font | DM Sans |

#### Side Panel

| Element | Token | Value |
| --- | --- | --- |
| Header title | Primary 2 | `#0B3C5D` |
| Side panel corners | Radius | 16px |
| Header title and body text | Font | DM Sans |

## Accessibility

Target: **WCAG 2.2 AA**. Text needs 4.5:1 (3:1 when large); outlines, ticks, focus rings and other parts that show state need 3:1.

| Pairing | Ratio | Needs | Result |
| --- | --- | --- | --- |
| Primary 2 text on Primary 1 (button labels) | 4.54:1 | 4.5:1 | Pass |
| Primary 2 text and lines on white | 11.54:1 | 4.5:1 | Pass |
| Primary 2 text on Paper secondary | 11.06:1 | 4.5:1 | Pass |
| White text on Primary 2 (header, dark side nav) | 11.54:1 | 4.5:1 | Pass |
| White text on Primary 2 tint (side nav footer) | 7.46:1 | 4.5:1 | Pass |
| Text primary on white | 12.08:1 | 4.5:1 | Pass |
| Text secondary on white | 5.32:1 | 4.5:1 | Pass |
| Info on Info bg | 6.30:1 | 4.5:1 | Pass |
| Text secondary on Info bg | 4.95:1 | 4.5:1 | Pass |
| White text on Info (toast) | 6.77:1 | 4.5:1 | Pass |

Every component page on the site runs a live check under its preview. All 35 components pass.
