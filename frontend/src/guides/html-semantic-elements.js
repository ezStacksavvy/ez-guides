export default function HtmlSemanticElements() {
  return (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <h2>What are Semantic Elements?</h2>
      <p>
        Semantic HTML elements clearly describe their meaning in a human- and machine-readable way. 
        They provide information about the content they contain, making your code more accessible 
        and easier to understand for both developers and search engines.
      </p>

      <h2>Why Use Semantic Elements?</h2>
      <ul>
        <li><strong>Accessibility:</strong> Screen readers and assistive technologies can better understand your content structure</li>
        <li><strong>SEO:</strong> Search engines can more accurately index and rank your content</li>
        <li><strong>Maintainability:</strong> Code becomes more readable and easier to maintain</li>
        <li><strong>Consistency:</strong> Provides a standard way to structure documents</li>
      </ul>

      <h2>Common Semantic Elements</h2>

      <h3>1. &lt;header&gt;</h3>
      <p>Represents introductory content or navigational links. Typically contains logos, navigation menus, or headings.</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`<header>
  <h1>My Website</h1>
  <nav>
    <ul>
      <li><a href="#home">Home</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>
</header>`}</code>
      </pre>

      <h3>2. &lt;nav&gt;</h3>
      <p>Defines a section of navigation links. Use it for major navigation blocks.</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`<nav>
  <ul>
    <li><a href="/home">Home</a></li>
    <li><a href="/products">Products</a></li>
    <li><a href="/services">Services</a></li>
  </ul>
</nav>`}</code>
      </pre>

      <h3>3. &lt;main&gt;</h3>
      <p>Specifies the main content of the document. There should only be one &lt;main&gt; element per page.</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`<main>
  <h1>Welcome to Our Website</h1>
  <p>This is the primary content of the page.</p>
</main>`}</code>
      </pre>

      <h3>4. &lt;article&gt;</h3>
      <p>Represents independent, self-contained content that could be distributed independently.</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`<article>
  <h2>Blog Post Title</h2>
  <p>Published on January 20, 2026</p>
  <p>This is the content of the blog post...</p>
</article>`}</code>
      </pre>

      <h3>5. &lt;section&gt;</h3>
      <p>Defines a thematic grouping of content, typically with a heading.</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`<section>
  <h2>Our Services</h2>
  <p>We offer a wide range of services...</p>
</section>`}</code>
      </pre>

      <h3>6. &lt;aside&gt;</h3>
      <p>Content that is tangentially related to the content around it (like sidebars).</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`<aside>
  <h3>Related Articles</h3>
  <ul>
    <li><a href="#">Getting Started with HTML</a></li>
    <li><a href="#">CSS Basics</a></li>
  </ul>
</aside>`}</code>
      </pre>

      <h3>7. &lt;footer&gt;</h3>
      <p>Represents the footer of a document or section. Usually contains copyright, links, and contact info.</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`<footer>
  <p>&copy; 2026 ezstacksavvy. All rights reserved.</p>
  <nav>
    <a href="/privacy">Privacy Policy</a>
    <a href="/terms">Terms of Service</a>
  </nav>
</footer>`}</code>
      </pre>

      <h2>Complete Example</h2>
      <p>Here's how these elements work together in a complete page structure:</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Semantic HTML Example</title>
</head>
<body>
  <header>
    <h1>My Website</h1>
    <nav>
      <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <article>
      <h2>Main Article</h2>
      <p>This is the main content...</p>
      
      <section>
        <h3>Section 1</h3>
        <p>Content for section 1...</p>
      </section>
      
      <section>
        <h3>Section 2</h3>
        <p>Content for section 2...</p>
      </section>
    </article>

    <aside>
      <h3>Related Content</h3>
      <p>Additional information...</p>
    </aside>
  </main>

  <footer>
    <p>&copy; 2026 My Website</p>
  </footer>
</body>
</html>`}</code>
      </pre>

      <h2>Best Practices</h2>
      <ul>
        <li>Always use semantic elements when appropriate instead of generic &lt;div&gt; tags</li>
        <li>Don't use semantic elements just for styling - use CSS for that</li>
        <li>Use headings (h1-h6) in hierarchical order</li>
        <li>Test your pages with screen readers to ensure accessibility</li>
        <li>Remember: semantic HTML is about meaning, not appearance</li>
      </ul>

      <h2>Common Mistakes to Avoid</h2>
      <ul>
        <li><strong>Multiple &lt;main&gt; elements:</strong> Use only one per page</li>
        <li><strong>Overusing &lt;section&gt;:</strong> Not every div needs to be a section</li>
        <li><strong>Skipping heading levels:</strong> Don't go from h1 to h3 without h2</li>
        <li><strong>Using &lt;article&gt; incorrectly:</strong> Only use for independent, redistributable content</li>
      </ul>

      <div className="mt-8 p-6 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">Key Takeaway</h3>
        <p className="text-blue-800 dark:text-blue-200">
          Semantic HTML improves accessibility, SEO, and code maintainability. Use semantic elements 
          to describe the structure and meaning of your content, not just its appearance.
        </p>
      </div>
    </div>
  );
}
