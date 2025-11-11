# Tags Component

A **reusable tag component** built with **React + TypeScript**, designed to be lightweight, customizable, and completely independent from CSS frameworks like Tailwind or Bootstrap.  

Perfect for displaying categories, statuses, or label-like info in your React projects.

---

## Features

- Fully written in **TypeScript** (strongly typed).  
- Highly customizable — color, size, shape, and text style.  
- Automatically converts **HEX to RGBA** for opacity backgrounds.  
- No external dependencies (just React).  
- Easily reusable in any project.  

## Basic Usage
```tsx
import { Tags } from "./Tags"

export default function App() {
  return (
    <div style={{ display: "flex", gap: 10 }}>
      <Tags color="#78cc74" text="Healthy" />
      <Tags color="#f97316" text="Spicy" size="lg" uppercase />
      <Tags color="#3b82f6" text="New" rounded={false} />
    </div>
  )
}
```

## Props
| Prop        | Type                   | Description                                                     | Default      |
| ----------- | ---------------------- | --------------------------------------------------------------- | ------------ |
| `color`     | `string`               | Base color in HEX format. Used for text and background opacity. | — (required) |
| `text`      | `string`               | The text displayed on the tag.                                  | — (required) |
| `size`      | `'sm' \| 'md' \| 'lg'` | Controls the overall tag size.                                  | `'md'`       |
| `uppercase` | `boolean`              | Converts the text to uppercase.                                 | `false`      |
| `rounded`   | `boolean`              | Defines if corners are rounded.                                 | `true`       |

```tsx
<Tags color="#ef4444" text="Important" />
<Tags color="#10b981" text="Approved" size="lg" uppercase />
<Tags color="#3b82f6" text="New" rounded={false} />
<Tags color="#f59e0b" text="Warning" size="sm" />
```

# Visual Example
```tsx
<Tags color="#ef4444" text="Important" />
<Tags color="#10b981" text="Approved" size="lg" uppercase />
<Tags color="#3b82f6" text="New" rounded={false} />
<Tags color="#f59e0b" text="Warning" size="sm" />
```

## Internal Logic
The component converts a HEX color into RGBA to create soft background opacity:
```tsx
function colorHEX({ hex, alpha = 1 }: { hex: string; alpha: number }): string {
  hex = hex.replace("#", "")
  if (hex.length === 3) hex = hex.split("").map(c => c + c).join("")
  const r = parseInt(hex.substring(0, 2), 16)
  const g = parseInt(hex.substring(2, 4), 16)
  const b = parseInt(hex.substring(4, 6), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}
```

The tag design includes a colored background and a circular indicator of the same color.

## Use Cases

1. Recipe categories: ``Spicy``, ``Vegan``, ``Dessert``, ``Healthy``.
2. Task status indicators: ``Completed``, ``Pending``, ``Urgent``.
3. Modern UI elements such as filter chips or status badges.

## Folder Structure
```
TagsComponent
 ┣ Tags.tsx
 ┣ README.md
 ┗ package.json
```

## Author

Freddy Rodríguez,
**GitHub:** freddyrdev