# AngledBorder Component

A reusable utility component for creating angled border containers with polygon-style borders that can wrap around elements.

## Features

- **Polygon Borders**: Creates terminal-style angled borders with cut corners
- **Design System Integration**: Uses proper design system colors and variants
- **Customizable**: Configurable corner size, border width, and colors
- **Multiple Variants**: Default, terminal, and cyberpunk styles
- **Accessible**: Proper z-indexing and pointer events handling

## Usage

```tsx
import AngledBorder from '../../design-system/components/AngledBorder';

// Basic usage
<AngledBorder>
  <div>Your content here</div>
</AngledBorder>

// Terminal variant with custom corner size
<AngledBorder variant="terminal" cornerSize={16}>
  <nav className="flex flex-col gap-2 p-4">
    <a href="#command">Command Center</a>
    <a href="#development">Development Zone</a>
  </nav>
</AngledBorder>

// Cyberpunk variant with custom colors
<AngledBorder 
  variant="cyberpunk" 
  cornerSize={12}
  borderWidth={2}
>
  <div className="p-4">Cyberpunk content</div>
</AngledBorder>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `React.ReactNode` | - | Content to wrap with angled border |
| `className` | `string` | - | Additional CSS classes |
| `borderColor` | `string` | `'rgb(6 182 212 / 0.4)'` | Custom border color |
| `backgroundColor` | `string` | `'rgb(15 23 42 / 0.95)'` | Custom background color |
| `cornerSize` | `number` | `12` | Size of cut corners in pixels |
| `borderWidth` | `number` | `1` | Border width in pixels |
| `variant` | `'default' \| 'terminal' \| 'cyberpunk'` | `'default'` | Predefined style variant |

## Variants

### Default
- Border: Cyan with opacity
- Background: Slate with opacity
- Shadow: Subtle cyan glow

### Terminal
- Border: Green with opacity
- Background: Dark slate
- Shadow: Green glow effect

### Cyberpunk
- Border: Cyan to purple gradient
- Background: Dark slate
- Shadow: Enhanced cyan glow

## Design System Integration

The component automatically uses colors from the design system:

- **Command Zone**: `#06b6d4` (cyan)
- **Development Zone**: `#10b981` (green)
- **Design Zone**: `#8b5cf6` (purple)
- **GameDev Zone**: `#f97316` (orange)

## Examples

### Mobile Navigation Dropdown
```tsx
<AngledBorder variant="terminal" cornerSize={12} borderWidth={1}>
  <nav className="flex flex-col gap-2 p-2">
    <MobileNavButton href="#command">
      <Terminal className="w-6 h-6" style={{ color: zoneColors.command.primary }} />
    </MobileNavButton>
    {/* More navigation items */}
  </nav>
</AngledBorder>
```

### Status Panel
```tsx
<AngledBorder variant="cyberpunk" cornerSize={16} borderWidth={2}>
  <div className="p-4">
    <h3>System Status</h3>
    <div className="text-green-400">ONLINE</div>
  </div>
</AngledBorder>
```

### Terminal Window
```tsx
<AngledBorder variant="terminal" cornerSize={8}>
  <div className="p-4 font-mono text-sm">
    <div className="text-green-400">$ system_status</div>
    <div className="text-cyan-400">All systems operational</div>
  </div>
</AngledBorder>
``` 