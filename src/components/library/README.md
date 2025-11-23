# Mitchell Healy Solutions - Component Library

A comprehensive collection of reusable components, design tokens, and layout systems for the Mitchell Healy Solutions website.

## 📦 Installation

Import components from the library:

```tsx
import {
  Button,
  GlassCard,
  SectionHeader,
  Container
} from '@/components/library';
```

## 🎨 Design Tokens

All design tokens are defined in `src/styles/tokens.css` and include:

### Colors
- `--primary`: Electric blue (#3b82f6)
- `--secondary`: Neon purple (#a855f7)
- `--background`: Deep navy (#020617)
- `--surface`: Glass surface (rgba(255, 255, 255, 0.05))
- `--text-primary`: White (#ffffff)
- `--text-secondary`: Soft gray (#94a3b8)

### Spacing (8pt scale)
- `--spacing-xs`: 0.25rem (4px)
- `--spacing-sm`: 0.5rem (8px)
- `--spacing-md`: 1rem (16px)
- `--spacing-lg`: 1.5rem (24px)
- `--spacing-xl`: 2rem (32px)
- `--spacing-2xl`: 3rem (48px)
- `--spacing-3xl`: 4rem (64px)
- `--spacing-4xl`: 6rem (96px)

### Border Radius
- `--radius-sm`: 8px
- `--radius-md`: 12px
- `--radius-lg`: 20px
- `--radius-xl`: 30px
- `--radius-full`: 9999px

### Shadows
- `--shadow-sm`: Subtle shadow
- `--shadow-md`: Medium shadow
- `--shadow-lg`: Large shadow
- `--shadow-glow-blue`: Blue glow effect
- `--shadow-glow-purple`: Purple glow effect
- `--shadow-glow-mixed`: Mixed blue/purple glow

### Transitions
- `--transition-fast`: 150ms
- `--transition-base`: 300ms
- `--transition-slow`: 500ms

## 🧩 Components

### 1. SectionHeader
A reusable header module for sections.

```tsx
<SectionHeader
  title="Our Services"
  subtitle="Professional solutions for your business"
  align="center"
  showAccent={true}
/>
```

**Props:**
- `title` (string): Main heading text
- `subtitle` (string, optional): Subtitle text
- `align` ('left' | 'center', default: 'center'): Text alignment
- `showAccent` (boolean, default: true): Show accent underline
- `className` (string, optional): Additional CSS classes

---

### 2. GlassCard
Glassmorphism card with hover effects.

```tsx
<GlassCard
  icon={Zap}
  title="Fast Performance"
  description="Lightning-fast load times"
  hoverEffect={true}
/>
```

**Props:**
- `icon` (LucideIcon, optional): Icon component
- `title` (string, optional): Card title
- `description` (string | ReactNode, optional): Card description
- `children` (ReactNode, optional): Custom content
- `hoverEffect` (boolean, default: true): Enable hover animation
- `className` (string, optional): Additional CSS classes

---

### 3. IconCard
Small card with icon, title, and description.

```tsx
<IconCard
  icon={Code}
  title="Custom Development"
  description="Tailored solutions for your needs"
  variant="square"
/>
```

**Props:**
- `icon` (LucideIcon): Icon component
- `title` (string): Card title
- `description` (string): Card description
- `variant` ('square' | 'circle', default: 'square'): Icon container shape
- `className` (string, optional): Additional CSS classes

---

### 4. FeatureGrid
Responsive grid layout for features.

```tsx
<FeatureGrid columns={3} gap="lg">
  <IconCard {...feature1} />
  <IconCard {...feature2} />
  <IconCard {...feature3} />
</FeatureGrid>
```

**Props:**
- `children` (ReactNode): Grid items
- `columns` (2 | 3 | 4, default: 3): Number of columns
- `gap` ('sm' | 'md' | 'lg', default: 'lg'): Gap between items
- `className` (string, optional): Additional CSS classes

---

### 5. Timeline
Vertical or horizontal timeline component.

```tsx
<Timeline
  steps={[
    { step: 1, title: "Discovery", description: "Understand your needs" },
    { step: 2, title: "Design", description: "Create the solution" },
    { step: 3, title: "Development", description: "Build and test" },
    { step: 4, title: "Launch", description: "Deploy and support" }
  ]}
  layout="vertical"
/>
```

**Props:**
- `steps` (TimelineStep[]): Array of timeline steps
- `layout` ('vertical' | 'horizontal', default: 'vertical'): Timeline layout
- `className` (string, optional): Additional CSS classes

**TimelineStep:**
- `step` (number): Step number
- `title` (string): Step title
- `description` (string): Step description
- `icon` (LucideIcon, optional): Custom icon

---

### 6. CTABanner
Full-width call-to-action banner.

```tsx
<CTABanner
  title="Ready to Transform Your Business?"
  subtitle="Get started today with a free consultation"
  variant="gradient"
  primaryCTA={{
    text: "Get Started",
    onClick: () => console.log("CTA clicked")
  }}
  secondaryCTA={{
    text: "Learn More",
    onClick: () => console.log("Secondary clicked")
  }}
/>
```

**Props:**
- `title` (string): Banner heading
- `subtitle` (string, optional): Banner subtitle
- `variant` ('gradient' | 'glass' | 'solid', default: 'gradient'): Background style
- `primaryCTA` (object, optional): Primary button config
- `secondaryCTA` (object, optional): Secondary button config
- `children` (ReactNode, optional): Custom content
- `className` (string, optional): Additional CSS classes

---

### 7. TestimonialCard
Client testimonial card.

```tsx
<TestimonialCard
  quote="Mitchell transformed our business with cutting-edge automation!"
  name="John Smith"
  role="CEO"
  company="Tech Corp"
  avatar="/path/to/avatar.jpg"
/>
```

**Props:**
- `quote` (string): Testimonial text
- `name` (string): Client name
- `role` (string, optional): Client role
- `company` (string, optional): Company name
- `avatar` (string, optional): Avatar image URL
- `className` (string, optional): Additional CSS classes

---

### 8. Button
Versatile button component with multiple variants.

```tsx
<Button
  variant="primary"
  size="md"
  icon={ArrowRight}
  iconPosition="right"
  onClick={() => console.log("Clicked!")}
>
  Get Started
</Button>
```

**Props:**
- `children` (ReactNode): Button text/content
- `onClick` (function, optional): Click handler
- `variant` ('primary' | 'secondary' | 'ghost' | 'outline', default: 'primary'): Button style
- `size` ('sm' | 'md' | 'lg', default: 'md'): Button size
- `icon` (LucideIcon, optional): Icon component
- `iconPosition` ('left' | 'right', default: 'right'): Icon position
- `disabled` (boolean, default: false): Disabled state
- `type` ('button' | 'submit' | 'reset', default: 'button'): Button type
- `className` (string, optional): Additional CSS classes

---

### 9. AnimatedIcon
Tech-style animated icon component.

```tsx
<AnimatedIcon
  type="ai"
  size="lg"
  animate={true}
/>

<TechIcon
  icon={Database}
  label="Database"
  size="md"
/>
```

**AnimatedIcon Props:**
- `type` ('ai' | 'automation' | 'phone' | 'crm' | 'code' | 'ecommerce' | 'dashboard' | 'chatbot'): Icon type
- `size` ('sm' | 'md' | 'lg' | 'xl', default: 'md'): Icon size
- `animate` (boolean, default: true): Enable float animation
- `className` (string, optional): Additional CSS classes

**TechIcon Props:**
- `icon` (LucideIcon): Icon component
- `label` (string): Icon label
- `size` ('sm' | 'md' | 'lg', default: 'md'): Icon size
- `animate` (boolean, default: true): Enable hover animation
- `className` (string, optional): Additional CSS classes

---

## 📐 Layout Components

### Container
Page width container with responsive padding.

```tsx
<Container size="xl">
  <p>Content goes here</p>
</Container>
```

**Props:**
- `size` ('sm' | 'md' | 'lg' | 'xl' | 'full', default: 'xl'): Max width
- `className` (string, optional): Additional CSS classes

---

### Section
Section wrapper with spacing and background options.

```tsx
<Section spacing="lg" background="dark">
  <Container>
    <SectionHeader title="About Us" />
  </Container>
</Section>
```

**Props:**
- `spacing` ('sm' | 'md' | 'lg' | 'xl', default: 'lg'): Vertical padding
- `background` ('transparent' | 'dark' | 'darker' | 'gradient', default: 'transparent'): Background style
- `className` (string, optional): Additional CSS classes

---

### TwoColumn
Two-column responsive layout.

```tsx
<TwoColumn
  left={<div>Left content</div>}
  right={<div>Right content</div>}
  reverse={false}
  gap="lg"
  verticalAlign="center"
/>
```

**Props:**
- `left` (ReactNode): Left column content
- `right` (ReactNode): Right column content
- `reverse` (boolean, default: false): Reverse column order on desktop
- `gap` ('sm' | 'md' | 'lg', default: 'lg'): Gap between columns
- `verticalAlign` ('start' | 'center' | 'end', default: 'center'): Vertical alignment
- `className` (string, optional): Additional CSS classes

---

### ThreeColumn
Three-column responsive grid.

```tsx
<ThreeColumn gap="lg">
  <div>Column 1</div>
  <div>Column 2</div>
  <div>Column 3</div>
</ThreeColumn>
```

**Props:**
- `gap` ('sm' | 'md' | 'lg', default: 'lg'): Gap between columns
- `className` (string, optional): Additional CSS classes

---

### HeroSection
Hero section with gradient background and decorative elements.

```tsx
<HeroSection height="lg" align="center">
  <h1>Welcome to Mitchell Healy Solutions</h1>
  <p>Professional automation solutions</p>
</HeroSection>
```

**Props:**
- `height` ('sm' | 'md' | 'lg' | 'full', default: 'lg'): Section height
- `align` ('left' | 'center' | 'right', default: 'center'): Content alignment
- `className` (string, optional): Additional CSS classes

---

### CenteredContent
Centered content with max-width constraint.

```tsx
<CenteredContent maxWidth="lg">
  <p>Centered content</p>
</CenteredContent>
```

**Props:**
- `maxWidth` ('sm' | 'md' | 'lg' | 'xl', default: 'lg'): Maximum width
- `className` (string, optional): Additional CSS classes

---

## 🎭 Animation Classes

Pre-defined animation classes available globally:

- `.animate-fade-in-up`: Fade in with upward motion
- `.animate-fade-in`: Simple fade in
- `.animate-slide-in-left`: Slide in from left
- `.animate-slide-in-right`: Slide in from right
- `.animate-pulse`: Pulsing opacity
- `.animate-float`: Floating effect
- `.animate-glow`: Glowing effect

---

## 💡 Usage Examples

### Example: Service Section

```tsx
import {
  Section,
  Container,
  SectionHeader,
  FeatureGrid,
  IconCard
} from '@/components/library';
import { Zap, Code, Database } from 'lucide-react';

function ServicesSection() {
  return (
    <Section spacing="xl" background="dark">
      <Container>
        <SectionHeader
          title="Our Services"
          subtitle="Professional solutions for modern businesses"
          align="center"
        />

        <FeatureGrid columns={3} gap="lg">
          <IconCard
            icon={Zap}
            title="Automation"
            description="Streamline your workflows"
          />
          <IconCard
            icon={Code}
            title="Development"
            description="Custom software solutions"
          />
          <IconCard
            icon={Database}
            title="Integration"
            description="Connect your systems"
          />
        </FeatureGrid>
      </Container>
    </Section>
  );
}
```

### Example: Process Timeline

```tsx
import { Section, Container, SectionHeader, Timeline } from '@/components/library';

function ProcessSection() {
  const steps = [
    {
      step: 1,
      title: "Discovery",
      description: "We analyze your needs and goals"
    },
    {
      step: 2,
      title: "Design",
      description: "Create a tailored solution"
    },
    {
      step: 3,
      title: "Development",
      description: "Build and test your system"
    },
    {
      step: 4,
      title: "Launch",
      description: "Deploy and provide ongoing support"
    }
  ];

  return (
    <Section spacing="lg">
      <Container>
        <SectionHeader title="How We Work" align="center" />
        <Timeline steps={steps} layout="vertical" />
      </Container>
    </Section>
  );
}
```

### Example: CTA Section

```tsx
import { Section, Container, CTABanner } from '@/components/library';

function CTASection() {
  return (
    <Section spacing="lg">
      <Container>
        <CTABanner
          title="Ready to Transform Your Business?"
          subtitle="Let's build something amazing together"
          variant="gradient"
          primaryCTA={{
            text: "Get Started",
            onClick: () => window.location.href = "/contact"
          }}
          secondaryCTA={{
            text: "View Services",
            onClick: () => window.location.href = "/services"
          }}
        />
      </Container>
    </Section>
  );
}
```

---

## 🎨 Brand Guidelines

### Color Usage
- **Primary (Blue)**: Main actions, links, important elements
- **Secondary (Purple)**: Accents, secondary actions, highlights
- **White/Gray**: Text and borders
- **Gradients**: Heroes, CTAs, special sections

### Typography
- **Headings**: Bold, large, high contrast
- **Body**: Regular weight, readable line-height (1.5-1.75)
- **Labels**: Smaller, medium weight, less contrast

### Spacing
- Use the 8pt spacing scale consistently
- Maintain generous whitespace
- Ensure proper breathing room around elements

### Effects
- Glassmorphism for cards and overlays
- Subtle shadows for depth
- Soft glows for emphasis
- Smooth transitions (300ms default)

---

## 📝 Best Practices

1. **Always use Container** for page-width content
2. **Use Section** to create consistent vertical spacing
3. **Apply animations sparingly** for professional feel
4. **Maintain accessibility** with proper contrast and focus states
5. **Test responsiveness** across mobile, tablet, and desktop
6. **Keep it cohesive** by using the established design tokens

---

## 🚀 Getting Started

1. Import the design tokens in your main CSS:
```css
@import './styles/tokens.css';
```

2. Import components as needed:
```tsx
import { Button, GlassCard } from '@/components/library';
```

3. Build your pages using the layout components:
```tsx
<Section>
  <Container>
    <SectionHeader title="..." />
    <FeatureGrid>
      {/* Your content */}
    </FeatureGrid>
  </Container>
</Section>
```

---

**Mitchell Healy Solutions Component Library v1.0**
Built with React, TypeScript, and Tailwind CSS
