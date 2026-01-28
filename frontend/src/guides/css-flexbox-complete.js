export default function CssFlexboxComplete() {
  return (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <h2>Introduction to Flexbox</h2>
      <p>
        CSS Flexbox (Flexible Box Layout) is a powerful one-dimensional layout method for arranging 
        items in rows or columns. It provides an efficient way to distribute space and align content, 
        even when sizes are unknown or dynamic.
      </p>

      <h2>Flex Container Properties</h2>
      <p>To start using flexbox, you need to define a flex container:</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`.container {
  display: flex; /* or inline-flex */
}`}</code>
      </pre>

      <h3>1. flex-direction</h3>
      <p>Defines the direction flex items are placed in the flex container.</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`.container {
  flex-direction: row; /* default */
  /* Options: row | row-reverse | column | column-reverse */
}`}</code>
      </pre>

      <div className="grid grid-cols-2 gap-4 my-6">
        <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg">
          <p className="text-sm font-semibold mb-2">row (default)</p>
          <div className="flex gap-2">
            <div className="w-12 h-12 bg-blue-500 rounded flex items-center justify-center text-white text-xs">1</div>
            <div className="w-12 h-12 bg-blue-500 rounded flex items-center justify-center text-white text-xs">2</div>
            <div className="w-12 h-12 bg-blue-500 rounded flex items-center justify-center text-white text-xs">3</div>
          </div>
        </div>
        <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg">
          <p className="text-sm font-semibold mb-2">column</p>
          <div className="flex flex-col gap-2">
            <div className="w-12 h-12 bg-blue-500 rounded flex items-center justify-center text-white text-xs">1</div>
            <div className="w-12 h-12 bg-blue-500 rounded flex items-center justify-center text-white text-xs">2</div>
            <div className="w-12 h-12 bg-blue-500 rounded flex items-center justify-center text-white text-xs">3</div>
          </div>
        </div>
      </div>

      <h3>2. justify-content</h3>
      <p>Aligns items along the main axis (horizontally for row, vertically for column).</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`.container {
  justify-content: flex-start; /* default */
  /* Options: flex-start | flex-end | center | 
              space-between | space-around | space-evenly */
}`}</code>
      </pre>

      <div className="space-y-4 my-6">
        <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg">
          <p className="text-sm font-semibold mb-2">center</p>
          <div className="flex justify-center gap-2">
            <div className="w-12 h-12 bg-green-500 rounded"></div>
            <div className="w-12 h-12 bg-green-500 rounded"></div>
            <div className="w-12 h-12 bg-green-500 rounded"></div>
          </div>
        </div>
        <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg">
          <p className="text-sm font-semibold mb-2">space-between</p>
          <div className="flex justify-between gap-2">
            <div className="w-12 h-12 bg-green-500 rounded"></div>
            <div className="w-12 h-12 bg-green-500 rounded"></div>
            <div className="w-12 h-12 bg-green-500 rounded"></div>
          </div>
        </div>
      </div>

      <h3>3. align-items</h3>
      <p>Aligns items along the cross axis (vertically for row, horizontally for column).</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`.container {
  align-items: stretch; /* default */
  /* Options: flex-start | flex-end | center | 
              stretch | baseline */
}`}</code>
      </pre>

      <h3>4. flex-wrap</h3>
      <p>Controls whether flex items wrap onto multiple lines.</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`.container {
  flex-wrap: nowrap; /* default */
  /* Options: nowrap | wrap | wrap-reverse */
}`}</code>
      </pre>

      <h3>5. gap</h3>
      <p>Creates space between flex items (modern browsers).</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`.container {
  gap: 16px; /* uniform gap */
  /* or */
  row-gap: 16px;
  column-gap: 24px;
}`}</code>
      </pre>

      <h2>Flex Item Properties</h2>

      <h3>1. flex-grow</h3>
      <p>Defines how much a flex item should grow relative to others.</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`.item {
  flex-grow: 0; /* default - don't grow */
  flex-grow: 1; /* grow to fill space */
  flex-grow: 2; /* grow twice as much as flex-grow: 1 */
}`}</code>
      </pre>

      <h3>2. flex-shrink</h3>
      <p>Defines how much a flex item should shrink if needed.</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`.item {
  flex-shrink: 1; /* default - allow shrinking */
  flex-shrink: 0; /* prevent shrinking */
}`}</code>
      </pre>

      <h3>3. flex-basis</h3>
      <p>Defines the initial size of a flex item before space distribution.</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`.item {
  flex-basis: auto; /* default */
  flex-basis: 200px; /* fixed size */
  flex-basis: 50%; /* percentage */
}`}</code>
      </pre>

      <h3>4. flex (Shorthand)</h3>
      <p>Combines flex-grow, flex-shrink, and flex-basis.</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`.item {
  flex: 0 1 auto; /* default: grow shrink basis */
  flex: 1; /* shorthand for: 1 1 0 */
  flex: 2; /* grow twice as much */
}`}</code>
      </pre>

      <h3>5. align-self</h3>
      <p>Overrides align-items for individual flex items.</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`.item {
  align-self: auto; /* default */
  /* Options: auto | flex-start | flex-end | 
              center | stretch | baseline */
}`}</code>
      </pre>

      <h2>Practical Examples</h2>

      <h3>Example 1: Navigation Bar</h3>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`<nav class="navbar">
  <div class="logo">Logo</div>
  <ul class="nav-links">
    <li><a href="#">Home</a></li>
    <li><a href="#">About</a></li>
    <li><a href="#">Contact</a></li>
  </ul>
</nav>

<style>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: #333;
  color: white;
}

.nav-links {
  display: flex;
  gap: 2rem;
  list-style: none;
}
</style>`}</code>
      </pre>

      <h3>Example 2: Card Layout</h3>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`<div class="card-container">
  <div class="card">Card 1</div>
  <div class="card">Card 2</div>
  <div class="card">Card 3</div>
</div>

<style>
.card-container {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.card {
  flex: 1 1 300px; /* grow, shrink, min-width */
  padding: 2rem;
  background: #f0f0f0;
  border-radius: 8px;
}
</style>`}</code>
      </pre>

      <h3>Example 3: Centered Content</h3>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`.center-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

.content {
  /* Your content here */
}`}</code>
      </pre>

      <h2>Common Flexbox Patterns</h2>
      <ul>
        <li><strong>Equal height columns:</strong> Use display: flex on parent</li>
        <li><strong>Sticky footer:</strong> Use flex-direction: column with flex-grow on main content</li>
        <li><strong>Holy grail layout:</strong> Combine flex containers for header, main, and footer</li>
        <li><strong>Responsive navigation:</strong> Use flex-wrap: wrap with appropriate breakpoints</li>
      </ul>

      <h2>Browser Support</h2>
      <p>
        Flexbox is well-supported in all modern browsers. For older browsers (IE 10-11), 
        use vendor prefixes or consider a fallback layout.
      </p>

      <div className="mt-8 p-6 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">Pro Tips</h3>
        <ul className="text-blue-800 dark:text-blue-200 space-y-2">
          <li>Start with flex-direction to establish your main axis</li>
          <li>Use justify-content for main axis alignment and align-items for cross axis</li>
          <li>The flex shorthand is preferred over individual properties</li>
          <li>Combine flexbox with CSS Grid for complex layouts</li>
          <li>Use gap instead of margins for consistent spacing</li>
        </ul>
      </div>
    </div>
  );
}
