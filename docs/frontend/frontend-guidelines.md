# Frontend Development Guidelines - TrabAppo

## 🎯 **Overview**

This document outlines the frontend development standards and best practices for the TrabAppo platform. These guidelines ensure consistency, maintainability, and excellent user experience across all frontend components.

## 📐 **Layout & Positioning**

### **Positioning Rules**
- ✅ **Use Flexbox and Grid by default** for responsive layouts
- ✅ **Avoid absolute positioning** unless absolutely necessary
- ✅ **Prefer relative positioning** for component relationships
- ✅ **Use CSS Grid** for complex layouts (2D layouts)
- ✅ **Use Flexbox** for 1D layouts (rows/columns)

### **Responsive Design**
```css
/* ✅ Good: Responsive layout */
.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1rem;
}

/* ❌ Bad: Fixed positioning */
.container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
}
```

## 🧹 **Code Quality**

### **Refactoring Guidelines**
- ✅ **Refactor code as you go** - don't let technical debt accumulate
- ✅ **Extract reusable components** when you see patterns
- ✅ **Keep functions small** (max 20-30 lines)
- ✅ **Use meaningful variable names**
- ✅ **Add comments for complex logic**

### **File Organization**
- ✅ **Keep file sizes small** (max 300-400 lines)
- ✅ **Put helper functions in separate files**
- ✅ **Create dedicated component files**
- ✅ **Use index files for clean imports**

```typescript
// ✅ Good: Separate helper file
// utils/dateHelpers.ts
export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('es-AR', { 
    day: 'numeric', 
    month: 'short' 
  });
};

// ✅ Good: Clean component file
// components/WorkerCard.tsx
import { formatDate } from '@/utils/dateHelpers';
```

## 📱 **Typography**

### **Base Font Size**
- ✅ **Use 14px as base font size**
- ✅ **Scale typography proportionally**
- ✅ **Ensure readability on mobile devices**

```css
/* ✅ Good: Base typography */
:root {
  font-size: 14px;
}

h1 { font-size: 2rem; }    /* 28px */
h2 { font-size: 1.5rem; }  /* 21px */
h3 { font-size: 1.25rem; } /* 17.5px */
body { font-size: 1rem; }  /* 14px */
small { font-size: 0.875rem; } /* 12.25px */
```

## 📅 **Date Formatting**

### **Date Display Rules**
- ✅ **Always use "10 Jun" format** for Argentina (DD MMM)
- ✅ **Be consistent across the application**
- ✅ **Use Spanish locale-aware formatting**

```typescript
// ✅ Good: Consistent date formatting for Argentina
export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('es-AR', {
    day: 'numeric',
    month: 'short'
  });
};

// Usage
formatDate(new Date('2024-06-10')); // "10 Jun"
```

## 📱 **Mobile Navigation**

### **Bottom Toolbar Rules**
- ✅ **Maximum 4 items** in bottom toolbar
- ✅ **Never use floating action button** with bottom toolbar
- ✅ **Use clear, recognizable icons**
- ✅ **Ensure touch-friendly sizing** (44px minimum)

```typescript
// ✅ Good: Bottom navigation structure
const bottomNavItems = [
  { icon: 'home', label: 'Home', href: '/' },
  { icon: 'search', label: 'Search', href: '/search' },
  { icon: 'user', label: 'Profile', href: '/profile' },
  { icon: 'settings', label: 'Settings', href: '/settings' }
]; // Maximum 4 items
```

### **Floating Action Button**
- ✅ **Use FAB for primary actions** (create, add, etc.)
- ✅ **Never combine with bottom toolbar**
- ✅ **Position strategically** (bottom-right typically)

## 🏷️ **Chips & Tags**

### **Chip Display Rules**
- ✅ **Always show 3 or more chips** when displaying sets
- ✅ **Use consistent spacing** between chips
- ✅ **Implement proper overflow handling**

```typescript
// ✅ Good: Chip display logic
const displayChips = (chips: string[]) => {
  if (chips.length < 3) {
    return null; // Don't show if less than 3
  }
  return chips.slice(0, 6); // Show up to 6 chips
};
```

## 📋 **Form Controls**

### **Dropdown Usage**
- ✅ **Don't use dropdown for 2 or fewer options**
- ✅ **Use radio buttons** for 2-3 options
- ✅ **Use chips/buttons** for 3-6 options
- ✅ **Use dropdown** for 7+ options

```typescript
// ✅ Good: Form control logic
const renderFormControl = (options: string[]) => {
  if (options.length <= 2) {
    return <RadioGroup options={options} />;
  }
  if (options.length <= 6) {
    return <ChipGroup options={options} />;
  }
  return <Dropdown options={options} />;
};
```

## 🔘 **Button Component**

### **Design System**

The Button component is a fundamental interactive element in our design system, designed to trigger actions or navigate users through the application. It provides visual feedback and clear affordances to enhance user experience.

### **Usage Guidelines**
- ✅ **Use for important actions** (form submissions, confirmations)
- ✅ **Use clear, action-oriented labels**
- ✅ **Provide visual feedback** (hover, active states)
- ✅ **Ensure accessibility** (keyboard navigation, screen readers)

### **Button Variants**
```typescript
// ✅ Good: Button component structure
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'ghost' | 'danger';
  size: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
}

// Usage examples
<Button variant="primary" size="md">Register as Worker</Button>
<Button variant="secondary" size="sm">Cancel</Button>
<Button variant="ghost" size="lg">Learn More</Button>
```

### **Button Best Practices**
```typescript
// ✅ Good: Clear, action-oriented labels
<Button>Save Changes</Button>        // Clear action
<Button>Confirm Booking</Button>     // Specific action
<Button>Contact Worker</Button>      // Descriptive action

// ❌ Bad: Vague labels
<Button>OK</Button>                  // Too vague
<Button>Click Here</Button>          // Not descriptive
<Button>Submit</Button>              // Generic
```

## 🎨 **Color System**

### **Primary Colors**
```css
:root {
  /* Primary Brand Colors */
  --primary-50: #eff6ff;
  --primary-500: #2563eb;
  --primary-600: #1d4ed8;
  --primary-700: #1e40af;
  
  /* Secondary Colors */
  --secondary-50: #ecfdf5;
  --secondary-500: #10b981;
  --secondary-600: #059669;
  
  /* Accent Colors */
  --accent-50: #fffbeb;
  --accent-500: #f59e0b;
  --accent-600: #d97706;
}
```

### **Semantic Colors**
```css
:root {
  /* Success */
  --success-500: #10b981;
  --success-600: #059669;
  
  /* Warning */
  --warning-500: #f59e0b;
  --warning-600: #d97706;
  
  /* Error */
  --error-500: #ef4444;
  --error-600: #dc2626;
  
  /* Neutral */
  --gray-50: #f8fafc;
  --gray-100: #f1f5f9;
  --gray-900: #0f172a;
}
```

## 📱 **Mobile-First Design**

### **Breakpoints**
```css
/* Mobile-first approach */
.container {
  padding: 1rem;
}

/* Tablet */
@media (min-width: 768px) {
  .container {
    padding: 2rem;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .container {
    padding: 3rem;
  }
}
```

### **Touch Targets**
- ✅ **Minimum 44px** for touch targets
- ✅ **Adequate spacing** between interactive elements
- ✅ **Clear visual feedback** for touch interactions

## ♿ **Accessibility**

### **WCAG Guidelines**
- ✅ **Minimum contrast ratio** of 4.5:1 for normal text
- ✅ **Keyboard navigation** support
- ✅ **Screen reader** compatibility
- ✅ **Focus indicators** for all interactive elements

```typescript
// ✅ Good: Accessible button
<Button
  aria-label="Register as a new worker"
  onClick={handleRegister}
  onKeyDown={(e) => e.key === 'Enter' && handleRegister()}
>
  Register as Worker
</Button>
```

## 🧪 **Testing Guidelines**

### **Component Testing**
- ✅ **Test all variants** of components
- ✅ **Test accessibility** features
- ✅ **Test responsive behavior**
- ✅ **Test user interactions**

```typescript
// ✅ Good: Component test structure
describe('Button Component', () => {
  it('renders with correct variant', () => {
    render(<Button variant="primary">Test</Button>);
    expect(screen.getByRole('button')).toHaveClass('btn-primary');
  });
  
  it('handles click events', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Test</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalled();
  });
});
```

## 📦 **Performance Guidelines**

### **Bundle Optimization**
- ✅ **Code splitting** for routes
- ✅ **Lazy loading** for heavy components
- ✅ **Tree shaking** for unused code
- ✅ **Image optimization** and lazy loading

```typescript
// ✅ Good: Lazy loading
const WorkerDashboard = lazy(() => import('./WorkerDashboard'));
const CustomerSearch = lazy(() => import('./CustomerSearch'));

// ✅ Good: Code splitting
const routes = [
  {
    path: '/worker',
    component: () => import('./pages/WorkerDashboard')
  }
];
```

## 🔄 **State Management**

### **Zustand Best Practices**
- ✅ **Keep stores small** and focused
- ✅ **Use selectors** for derived state
- ✅ **Persist only necessary** data
- ✅ **Handle loading states** properly

```typescript
// ✅ Good: Zustand store structure
interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  login: async (credentials) => {
    set({ isLoading: true });
    // ... login logic
    set({ isLoading: false, isAuthenticated: true });
  },
  logout: () => set({ user: null, isAuthenticated: false })
}));
```

## 📝 **Code Style**

### **TypeScript Guidelines**
- ✅ **Use strict TypeScript** configuration
- ✅ **Define interfaces** for all props
- ✅ **Use type guards** for runtime checks
- ✅ **Avoid `any` type** - use proper typing

```typescript
// ✅ Good: Proper TypeScript usage
interface WorkerCardProps {
  worker: Worker;
  onContact: (workerId: string) => void;
  variant?: 'compact' | 'detailed';
}

const WorkerCard: React.FC<WorkerCardProps> = ({
  worker,
  onContact,
  variant = 'detailed'
}) => {
  // Component implementation
};
```

## 🚀 **Deployment Guidelines**

### **Build Optimization**
- ✅ **Minimize bundle size**
- ✅ **Optimize images** and assets
- ✅ **Enable compression** (gzip/brotli)
- ✅ **Use CDN** for static assets

### **Environment Configuration**
```typescript
// ✅ Good: Environment handling
const config = {
  apiUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api',
  environment: process.env.NODE_ENV || 'development',
  version: process.env.NEXT_PUBLIC_APP_VERSION || '1.0.0'
};
```

---

## 📋 **Checklist for New Components**

Before creating a new component, ensure:

- [ ] **Responsive design** implemented
- [ ] **Accessibility** features added
- [ ] **TypeScript** interfaces defined
- [ ] **Tests** written
- [ ] **Documentation** updated
- [ ] **Performance** optimized
- [ ] **Code review** completed

---

*These guidelines ensure consistent, maintainable, and user-friendly frontend development for TrabAppo.*
