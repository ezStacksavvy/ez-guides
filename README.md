# ezstacksavvy - HTML Guides Website

A modern, responsive website for HTML, CSS, and JavaScript guides by [@ezstacksavvy](https://www.instagram.com/ezstacksavvy/).

## Features

✅ **Responsive Design** - Works perfectly on desktop, tablet, and mobile
✅ **Light & Dark Mode** - Toggle between themes with preference saving
✅ **Search Functionality** - Find guides quickly by title or description
✅ **Category Filters** - Filter by HTML, CSS, or JavaScript
✅ **Sort Options** - Sort guides by newest or oldest
✅ **Professional UI** - Clean, modern design with smooth animations
✅ **SEO Optimized** - Proper meta tags and semantic HTML
✅ **No Backend Required** - Pure frontend solution with static guide data

## Tech Stack

- **React** - UI framework
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Modern icon library
- **Shadcn UI** - High-quality UI components

## How to Add New Guides

### Step 1: Add Guide Data

Edit `/app/frontend/src/data/guides.js` and add your new guide to the `guides` array:

```javascript
{
  id: "your-guide-id",
  title: "Your Guide Title",
  description: "Short description of your guide",
  category: "HTML", // or "CSS" or "JavaScript"
  date: "2026-01-25",
  readTime: "5 min read"
}
```

### Step 2: Create Guide Content

Create a new file at `/app/frontend/src/guides/your-guide-id.js`:

```javascript
export default function YourGuideName() {
  return (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <h2>Your Guide Title</h2>
      <p>Your content here...</p>
      
      {/* Code examples */}
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`
// Your code example
const example = "Hello World";
        `}</code>
      </pre>

      {/* Pro tip box */}
      <div className="mt-8 p-6 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">Pro Tip</h3>
        <p className="text-blue-800 dark:text-blue-200">
          Your tip here
        </p>
      </div>
    </div>
  );
}
```

### Step 3: Register Guide Component

Edit `/app/frontend/src/pages/GuidePage.js` and add your guide to the imports and mapping:

```javascript
// Add import
import YourGuideName from "../guides/your-guide-id";

// Add to guideComponents object
const guideComponents = {
  "your-guide-id": YourGuideName,
  // ... other guides
};
```

That's it! Your new guide will automatically appear on the homepage.

## Styling Components

### Headers
```jsx
<h2>Section Title</h2>
<h3>Subsection Title</h3>
```

### Code Blocks
```jsx
<pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
  <code className="text-sm">{`your code here`}</code>
</pre>
```

### Lists
```jsx
<ul>
  <li>List item 1</li>
  <li>List item 2</li>
</ul>
```

### Highlight Boxes
```jsx
<div className="mt-8 p-6 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-lg">
  <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">Title</h3>
  <p className="text-blue-800 dark:text-blue-200">Content</p>
</div>
```

### Warning Boxes
```jsx
<div className="my-6 p-4 bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-900 rounded-lg">
  <p className="text-yellow-800 dark:text-yellow-200 text-sm">
    <strong>Warning:</strong> Your warning message
  </p>
</div>
```

## Project Structure

```
/app/frontend/
├── src/
│   ├── data/
│   │   └── guides.js              # Guide metadata
│   ├── guides/                    # Individual guide content
│   │   ├── html-semantic-elements.js
│   │   ├── css-flexbox-complete.js
│   │   ├── javascript-async-await.js
│   │   └── html-forms-advanced.js
│   ├── pages/
│   │   ├── HomePage.js            # Main guide listing page
│   │   └── GuidePage.js           # Individual guide viewer
│   ├── components/ui/             # Shadcn UI components
│   ├── App.js                     # Main app component
│   ├── App.css                    # Global styles
│   └── index.css                  # Tailwind config
└── public/
    └── index.html                 # HTML template
```

## Running the Project

```bash
# Install dependencies
cd /app/frontend
yarn install

# Start development server
yarn start

# Build for production
yarn build
```

## Customization

### Change Branding
- Logo: Edit the "ES" text in `HomePage.js` and `GuidePage.js`
- Colors: Modify the gradient in the logo background
- Instagram link: Already set to @ezstacksavvy

### Add Categories
1. Add category to `/app/frontend/src/data/guides.js`
2. Update category badge colors in `HomePage.js` and `GuidePage.js`

### Modify Theme Colors
Edit `/app/frontend/src/index.css` to customize light/dark theme colors:
```css
:root {
  --primary: /* your color */;
  --secondary: /* your color */;
}
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

© 2026 ezstacksavvy. All rights reserved.

## Contact

Follow [@ezstacksavvy](https://www.instagram.com/ezstacksavvy/) on Instagram for more web development guides!
