# Frontend Quick Reference - TrabAppo

## 🚨 **Critical Rules (Always Follow)**

### **Layout & Positioning**
- ✅ **Use Flexbox/Grid** by default
- ❌ **Avoid absolute positioning** unless necessary
- ✅ **14px base font size**
- ✅ **Mobile-first** approach

### **Navigation**
- ✅ **Max 4 items** in bottom toolbar
- ❌ **Never FAB + bottom toolbar** together
- ✅ **44px minimum** touch targets

### **Form Controls**
- ❌ **No dropdowns** for ≤2 options
- ✅ **Use radio buttons** for 2-3 options
- ✅ **Use chips** for 3-6 options
- ✅ **Use dropdown** for 7+ options

### **Chips & Tags**
- ✅ **Always show 3+ chips** in sets
- ❌ **Don't show** if <3 chips

### **Dates**
- ✅ **Always "10 Jun" format** (Argentina)
- ✅ **Consistent** across app

## 🔘 **Button Guidelines**

### **Usage**
- ✅ **Important actions only**
- ✅ **Clear, action-oriented labels**
- ✅ **Visual feedback** (hover/active)

### **Examples**
```typescript
// ✅ Good
<Button>Register as Worker</Button>
<Button>Contact Worker</Button>
<Button>Confirm Booking</Button>

// ❌ Bad
<Button>OK</Button>
<Button>Click Here</Button>
<Button>Submit</Button>
```

## 📱 **Mobile-First Breakpoints**

```css
/* Mobile: 320px+ */
.container { padding: 1rem; }

/* Tablet: 768px+ */
@media (min-width: 768px) {
  .container { padding: 2rem; }
}

/* Desktop: 1024px+ */
@media (min-width: 1024px) {
  .container { padding: 3rem; }
}
```

## 🎨 **Color System**

```css
/* Primary */
--primary-500: #2563eb;
--primary-600: #1d4ed8;

/* Secondary */
--secondary-500: #10b981;
--secondary-600: #059669;

/* Semantic */
--success-500: #10b981;
--warning-500: #f59e0b;
--error-500: #ef4444;
```

## 📋 **Component Checklist**

Before creating any component:

- [ ] **Responsive** design
- [ ] **Accessible** (ARIA, keyboard)
- [ ] **TypeScript** interfaces
- [ ] **Tests** written
- [ ] **Performance** optimized
- [ ] **Documentation** updated

## 🧹 **Code Quality**

- ✅ **Refactor as you go**
- ✅ **Small files** (max 400 lines)
- ✅ **Helper functions** in separate files
- ✅ **Meaningful names**
- ✅ **Comments** for complex logic

## ♿ **Accessibility**

- ✅ **4.5:1 contrast ratio**
- ✅ **Keyboard navigation**
- ✅ **Screen reader** support
- ✅ **Focus indicators**

## 📦 **Performance**

- ✅ **Code splitting**
- ✅ **Lazy loading**
- ✅ **Image optimization**
- ✅ **Bundle analysis**

---

**Remember: These guidelines ensure consistent, maintainable, and user-friendly development! 🚀**
