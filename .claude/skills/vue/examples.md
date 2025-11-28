# Vue.js 3 Official Examples

All examples are from the official Vue.js documentation.

**Official Examples Page:** https://vuejs.org/examples/

**Source Code Repository:** https://github.com/vuejs/docs/tree/main/src/examples/src

---

## How to Use These Examples

1. Click the live demo link to see the example in action on the Vue.js playground
2. Click the source code link to view the implementation on GitHub
3. Each example demonstrates specific Vue.js concepts and patterns
4. Examples use both Composition API and Options API where applicable

---

## Basic Examples

### 1. Hello World

**Demo:** https://vuejs.org/examples/#hello-world
**Source:** https://github.com/vuejs/docs/tree/main/src/examples/src/hello-world

**What it demonstrates:**
- Basic Vue.js application structure
- Reactive data with `ref()`
- Template interpolation with `{{ }}`

**Composition API:**
```javascript
import { ref } from 'vue'

export default {
  setup() {
    const message = ref('Hello World!')
    return { message }
  }
}
```

**Template:**
```html
<h1>{{ message }}</h1>
```

---

### 2. Handling User Input

**Demo:** https://vuejs.org/examples/#handling-input
**Source:** https://github.com/vuejs/docs/tree/main/src/examples/src/handling-input

**What it demonstrates:**
- Event handling with `@click` or `v-on:click`
- Updating reactive state
- Method definitions

**Key concepts:**
- Event listeners
- Reactive state mutations
- Method handlers

---

### 3. Attribute Bindings

**Demo:** https://vuejs.org/examples/#attribute-bindings
**Source:** https://github.com/vuejs/docs/tree/main/src/examples/src/attribute-bindings

**What it demonstrates:**
- Dynamic attribute binding with `v-bind` or `:`
- Binding classes, styles, and HTML attributes
- Reactive attribute updates

**Key concepts:**
- `v-bind:id` or `:id`
- `:class` and `:style` bindings
- Boolean attributes

---

### 4. Conditionals and Loops

**Demo:** https://vuejs.org/examples/#conditionals-and-loops
**Source:** https://github.com/vuejs/docs/tree/main/src/examples/src/conditionals-and-loops

**What it demonstrates:**
- Conditional rendering with `v-if`, `v-else-if`, `v-else`
- List rendering with `v-for`
- Using `:key` for list items

**Key concepts:**
- `v-if` / `v-show` directives
- `v-for` with arrays
- Unique keys for performance

---

### 5. Form Bindings

**Demo:** https://vuejs.org/examples/#form-bindings
**Source:** https://github.com/vuejs/docs/tree/main/src/examples/src/form-bindings

**What it demonstrates:**
- Two-way data binding with `v-model`
- Text inputs, checkboxes, radio buttons
- Select dropdowns
- Form modifiers (`.lazy`, `.number`, `.trim`)

**Key concepts:**
- `v-model` for form inputs
- Multiple input types
- Form validation patterns

---

### 6. Simple Component

**Demo:** https://vuejs.org/examples/#simple-component
**Source:** https://github.com/vuejs/docs/tree/main/src/examples/src/simple-component

**What it demonstrates:**
- Creating reusable components
- Component registration
- Props and component composition
- Using components in templates

**Key concepts:**
- Component definition
- Local registration
- Props passing
- Component reusability

---

## Practical Examples

### 7. Markdown Editor

**Demo:** https://vuejs.org/examples/#markdown
**Source:** https://github.com/vuejs/docs/tree/main/src/examples/src/markdown

**What it demonstrates:**
- Real-time text processing
- Integrating third-party libraries (marked)
- Computed properties for derived state
- `v-html` for rendering HTML content

**Key concepts:**
- External library integration
- Computed properties
- Dynamic HTML rendering
- Textarea binding

**Pattern:**
```javascript
import { marked } from 'marked'
import { ref, computed } from 'vue'

const input = ref('# hello')
const output = computed(() => marked(input.value))
```

---

### 8. Fetching Data

**Demo:** https://vuejs.org/examples/#fetching-data
**Source:** https://github.com/vuejs/docs/tree/main/src/examples/src/fetching-data

**What it demonstrates:**
- Async data fetching from APIs
- Loading states
- Error handling
- Watchers for reactive fetching
- Using `watchEffect()` for automatic dependency tracking

**Key concepts:**
- `fetch()` API
- Async/await in Vue
- Loading and error states
- `watchEffect()` for reactive side effects

**Pattern:**
```javascript
import { ref, watchEffect } from 'vue'

const data = ref(null)
const url = ref('https://api.example.com/data')

watchEffect(async () => {
  const response = await fetch(url.value)
  data.value = await response.json()
})
```

---

### 9. Grid with Sort and Filter

**Demo:** https://vuejs.org/examples/#grid
**Source:** https://github.com/vuejs/docs/tree/main/src/examples/src/grid

**What it demonstrates:**
- Data table component
- Sorting functionality
- Filtering/searching
- Computed properties for data transformation
- Props for component configuration

**Key concepts:**
- Array sorting and filtering
- Computed properties for derived data
- Reusable table component
- Search functionality

---

### 10. Tree View

**Demo:** https://vuejs.org/examples/#tree
**Source:** https://github.com/vuejs/docs/tree/main/src/examples/src/tree

**What it demonstrates:**
- Recursive components
- Hierarchical data structures
- Toggle functionality
- Dynamic class binding
- Component self-reference

**Key concepts:**
- Recursive component pattern
- Tree data structure
- Expand/collapse state
- Parent-child relationships

---

### 11. SVG Graph

**Demo:** https://vuejs.org/examples/#svg
**Source:** https://github.com/vuejs/docs/tree/main/src/examples/src/svg

**What it demonstrates:**
- SVG manipulation with Vue
- Reactive data visualization
- Computed properties for SVG coordinates
- Interactive graphics

**Key concepts:**
- SVG with Vue
- Data-driven visualization
- Computed SVG attributes
- Reactive graphics

---

### 12. Modal with Transitions

**Demo:** https://vuejs.org/examples/#modal
**Source:** https://github.com/vuejs/docs/tree/main/src/examples/src/modal

**What it demonstrates:**
- Modal dialog component
- Vue transitions with `<Transition>`
- Slots for content projection
- Event handling (open/close)
- CSS transition classes

**Key concepts:**
- `<Transition>` component
- Transition enter/leave classes
- Slots
- Component events
- Modal patterns

---

### 13. List with Transitions

**Demo:** https://vuejs.org/examples/#list-transition
**Source:** https://github.com/vuejs/docs/tree/main/src/examples/src/list-transition

**What it demonstrates:**
- `<TransitionGroup>` for list animations
- Adding/removing items with animation
- Move transitions
- Stagger effects
- List reordering

**Key concepts:**
- `<TransitionGroup>` component
- List animations
- Move transitions
- `v-move` class
- Animated lists

---

## 7 GUIs Examples

These examples are based on the "7 GUIs" benchmark for testing UI frameworks.

### 14. Counter

**Demo:** https://vuejs.org/examples/#counter
**Source:** https://github.com/vuejs/docs/tree/main/src/examples/src/counter

**What it demonstrates:**
- Simple state management
- Button click handling
- Reactive updates

---

### 15. Temperature Converter

**Demo:** https://vuejs.org/examples/#temperature-converter
**Source:** https://github.com/vuejs/docs/tree/main/src/examples/src/temperature-converter

**What it demonstrates:**
- Bidirectional data flow
- Computed properties with getters and setters
- Number input handling
- Unit conversion logic

---

### 16. Flight Booker

**Demo:** https://vuejs.org/examples/#flight-booker
**Source:** https://github.com/vuejs/docs/tree/main/src/examples/src/flight-booker

**What it demonstrates:**
- Complex form validation
- Conditional form fields
- Date handling
- Business logic in components

---

### 17. Timer

**Demo:** https://vuejs.org/examples/#timer
**Source:** https://github.com/vuejs/docs/tree/main/src/examples/src/timer

**What it demonstrates:**
- Interval timers with `setInterval`
- Lifecycle hooks (`onMounted`, `onUnmounted`)
- Progress indicators
- Cleanup in components

---

### 18. CRUD (Create, Read, Update, Delete)

**Demo:** https://vuejs.org/examples/#crud
**Source:** https://github.com/vuejs/docs/tree/main/src/examples/src/crud

**What it demonstrates:**
- Full CRUD operations
- Form handling
- List management
- Filtering and selection
- State management patterns

---

### 19. Circle Drawer

**Demo:** https://vuejs.org/examples/#circle-drawer
**Source:** https://github.com/vuejs/docs/tree/main/src/examples/src/circle-drawer

**What it demonstrates:**
- Canvas drawing with Vue
- Undo/redo functionality
- Mouse event handling
- Complex state management
- Dialog interactions

---

### 20. Cells (Spreadsheet)

**Demo:** https://vuejs.org/examples/#cells
**Source:** https://github.com/vuejs/docs/tree/main/src/examples/src/cells

**What it demonstrates:**
- Spreadsheet-like functionality
- Formula evaluation
- Cell dependencies
- Dynamic computed properties
- Complex data relationships

---

## Example Categories Summary

### Beginner (1-6)
Start here if you're new to Vue.js. These cover fundamental concepts.

### Intermediate (7-13)
Real-world patterns and practical applications.

### Advanced (14-20)
Complex state management and advanced patterns from the 7 GUIs benchmark.

---

## Additional Learning Resources

### Vue.js Guide
**URL:** https://vuejs.org/guide/introduction.html
Comprehensive guide covering all Vue.js concepts

### Vue.js Tutorial
**URL:** https://vuejs.org/tutorial/
Interactive step-by-step tutorial

### Vue.js API Reference
**URL:** https://vuejs.org/api/
Complete API documentation

### Vue.js Playground
**URL:** https://play.vuejs.org/
Try Vue.js code online without setup

---

## How to Run Examples Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/vuejs/docs.git
   cd docs/src/examples/src
   ```

2. **Navigate to an example:**
   ```bash
   cd hello-world
   ```

3. **Copy files to your Vue project:**
   - Copy code from `App/composition.js` or `App/options.js`
   - Copy template from `App/template.html`
   - Adapt as needed for your project structure

4. **Or use Vue Playground:**
   - Visit https://play.vuejs.org/
   - Copy and paste the code
   - Experiment and modify

---

## Tips for Learning from Examples

1. **Start with basics** - Work through examples 1-6 sequentially
2. **Read the source** - Don't just run examples, study the code
3. **Experiment** - Modify examples to see how changes affect behavior
4. **Build variations** - Create your own versions with different features
5. **Combine concepts** - Mix patterns from multiple examples
6. **Check docs** - Reference the official guide when concepts are unclear

---

## Contributing Examples

If you find issues or want to improve examples, contribute to the official docs:

**Repository:** https://github.com/vuejs/docs
**Contributing Guide:** https://github.com/vuejs/docs/blob/main/.github/contributing.md

---

## Example File Structure

Each example follows this structure:
```
example-name/
├── App/
│   ├── composition.js  # Composition API version
│   ├── options.js      # Options API version (if applicable)
│   └── template.html   # Template markup
└── description.txt     # Brief description
```

Some examples may include additional files for components, utilities, or styles.
