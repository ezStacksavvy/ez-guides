export default function HtmlFormsAdvanced() {
  return (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <h2>Building Professional HTML Forms</h2>
      <p>
        Forms are the primary way users interact with web applications. Creating accessible, 
        user-friendly forms with proper validation is essential for a great user experience.
      </p>

      <h2>Form Structure Basics</h2>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`<form action="/submit" method="POST">
  <label for="username">Username:</label>
  <input type="text" id="username" name="username" required>
  
  <button type="submit">Submit</button>
</form>`}</code>
      </pre>

      <h2>Essential Input Types</h2>

      <h3>1. Text Inputs</h3>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`<!-- Basic text -->
<input type="text" name="username" placeholder="Enter username">

<!-- Email with validation -->
<input type="email" name="email" required>

<!-- Password -->
<input type="password" name="password" minlength="8">

<!-- Phone number -->
<input type="tel" name="phone" pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}">

<!-- URL -->
<input type="url" name="website" placeholder="https://example.com">

<!-- Search -->
<input type="search" name="query" placeholder="Search...">`}</code>
      </pre>

      <h3>2. Number and Range Inputs</h3>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`<!-- Number with min/max -->
<input type="number" name="age" min="18" max="100" step="1">

<!-- Range slider -->
<input type="range" name="volume" min="0" max="100" value="50">`}</code>
      </pre>

      <h3>3. Date and Time Inputs</h3>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`<!-- Date picker -->
<input type="date" name="birthday">

<!-- Time picker -->
<input type="time" name="appointment">

<!-- Date and time -->
<input type="datetime-local" name="meeting">

<!-- Month picker -->
<input type="month" name="start-month">

<!-- Week picker -->
<input type="week" name="start-week">`}</code>
      </pre>

      <h3>4. Selection Inputs</h3>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`<!-- Checkbox -->
<label>
  <input type="checkbox" name="subscribe" value="yes">
  Subscribe to newsletter
</label>

<!-- Radio buttons -->
<label>
  <input type="radio" name="gender" value="male"> Male
</label>
<label>
  <input type="radio" name="gender" value="female"> Female
</label>

<!-- Select dropdown -->
<select name="country">
  <option value="">Select a country</option>
  <option value="us">United States</option>
  <option value="uk">United Kingdom</option>
  <option value="ca">Canada</option>
</select>

<!-- Multiple select -->
<select name="skills" multiple>
  <option value="html">HTML</option>
  <option value="css">CSS</option>
  <option value="js">JavaScript</option>
</select>`}</code>
      </pre>

      <h3>5. File and Color Inputs</h3>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`<!-- File upload -->
<input type="file" name="avatar" accept="image/*">

<!-- Multiple files -->
<input type="file" name="documents" multiple accept=".pdf,.doc,.docx">

<!-- Color picker -->
<input type="color" name="theme-color" value="#3b82f6">`}</code>
      </pre>

      <h2>Form Validation</h2>

      <h3>HTML5 Validation Attributes</h3>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`<!-- Required field -->
<input type="text" name="username" required>

<!-- Minimum/maximum length -->
<input type="text" name="username" minlength="3" maxlength="20">

<!-- Pattern validation (regex) -->
<input type="text" name="zip" pattern="[0-9]{5}">

<!-- Min/max for numbers -->
<input type="number" name="quantity" min="1" max="10">

<!-- Custom validation message -->
<input type="email" name="email" required 
       title="Please enter a valid email address">`}</code>
      </pre>

      <h3>Custom Validation with JavaScript</h3>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`<form id="signupForm">
  <input type="password" id="password" name="password" required>
  <input type="password" id="confirmPassword" name="confirmPassword" required>
  <button type="submit">Sign Up</button>
</form>

<script>
const form = document.getElementById('signupForm');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');

form.addEventListener('submit', (e) => {
  if (password.value !== confirmPassword.value) {
    e.preventDefault();
    confirmPassword.setCustomValidity('Passwords do not match');
    confirmPassword.reportValidity();
  } else {
    confirmPassword.setCustomValidity('');
  }
});

confirmPassword.addEventListener('input', () => {
  confirmPassword.setCustomValidity('');
});
</script>`}</code>
      </pre>

      <h2>Advanced Form Features</h2>

      <h3>1. Fieldset and Legend</h3>
      <p>Group related form controls together:</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`<form>
  <fieldset>
    <legend>Personal Information</legend>
    <label for="firstName">First Name:</label>
    <input type="text" id="firstName" name="firstName">
    
    <label for="lastName">Last Name:</label>
    <input type="text" id="lastName" name="lastName">
  </fieldset>
  
  <fieldset>
    <legend>Contact Information</legend>
    <label for="email">Email:</label>
    <input type="email" id="email" name="email">
    
    <label for="phone">Phone:</label>
    <input type="tel" id="phone" name="phone">
  </fieldset>
</form>`}</code>
      </pre>

      <h3>2. Datalist for Autocomplete</h3>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`<label for="browser">Choose your browser:</label>
<input list="browsers" id="browser" name="browser">

<datalist id="browsers">
  <option value="Chrome">
  <option value="Firefox">
  <option value="Safari">
  <option value="Edge">
  <option value="Opera">
</datalist>`}</code>
      </pre>

      <h3>3. Textarea for Multi-line Input</h3>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`<label for="message">Message:</label>
<textarea 
  id="message" 
  name="message" 
  rows="5" 
  cols="50" 
  maxlength="500"
  placeholder="Enter your message..."
></textarea>`}</code>
      </pre>

      <h3>4. Output Element</h3>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`<form oninput="result.value=parseInt(a.value)+parseInt(b.value)">
  <input type="number" id="a" value="0"> +
  <input type="number" id="b" value="0"> =
  <output name="result" for="a b">0</output>
</form>`}</code>
      </pre>

      <h2>Accessibility Best Practices</h2>
      <ul>
        <li><strong>Always use labels:</strong> Associate every input with a label using the <code>for</code> attribute</li>
        <li><strong>Use descriptive labels:</strong> Make it clear what information is expected</li>
        <li><strong>Group related fields:</strong> Use fieldset and legend for better structure</li>
        <li><strong>Provide helpful error messages:</strong> Use aria-describedby for additional context</li>
        <li><strong>Use appropriate input types:</strong> Mobile users get better keyboards</li>
        <li><strong>Indicate required fields:</strong> Use the required attribute and visual indicators</li>
      </ul>

      <h2>Complete Form Example</h2>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`<form action="/register" method="POST" id="registrationForm">
  <fieldset>
    <legend>Account Information</legend>
    
    <div class="form-group">
      <label for="username">Username *</label>
      <input 
        type="text" 
        id="username" 
        name="username" 
        required 
        minlength="3"
        maxlength="20"
        pattern="[a-zA-Z0-9_]+"
        aria-describedby="username-help">
      <small id="username-help">
        3-20 characters, letters, numbers, and underscores only
      </small>
    </div>
    
    <div class="form-group">
      <label for="email">Email *</label>
      <input 
        type="email" 
        id="email" 
        name="email" 
        required
        aria-describedby="email-help">
      <small id="email-help">We'll never share your email</small>
    </div>
    
    <div class="form-group">
      <label for="password">Password *</label>
      <input 
        type="password" 
        id="password" 
        name="password" 
        required
        minlength="8"
        aria-describedby="password-help">
      <small id="password-help">
        At least 8 characters
      </small>
    </div>
  </fieldset>
  
  <fieldset>
    <legend>Personal Information</legend>
    
    <div class="form-group">
      <label for="age">Age</label>
      <input type="number" id="age" name="age" min="13" max="120">
    </div>
    
    <div class="form-group">
      <label for="country">Country</label>
      <select id="country" name="country">
        <option value="">Select a country</option>
        <option value="us">United States</option>
        <option value="uk">United Kingdom</option>
        <option value="ca">Canada</option>
      </select>
    </div>
  </fieldset>
  
  <div class="form-group">
    <label>
      <input type="checkbox" name="terms" required>
      I agree to the terms and conditions *
    </label>
  </div>
  
  <div class="form-actions">
    <button type="submit">Create Account</button>
    <button type="reset">Clear Form</button>
  </div>
</form>

<style>
.form-group {
  margin-bottom: 1rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.25rem;
  font-weight: 500;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.form-group small {
  display: block;
  margin-top: 0.25rem;
  color: #666;
  font-size: 0.875rem;
}

.form-actions {
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
}

button {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
}

button[type="submit"] {
  background: #3b82f6;
  color: white;
}

button[type="reset"] {
  background: #e5e7eb;
  color: #374151;
}
</style>`}</code>
      </pre>

      <h2>Form Security Tips</h2>
      <ul>
        <li>Always validate on the server-side (client-side validation can be bypassed)</li>
        <li>Use HTTPS for forms that handle sensitive data</li>
        <li>Implement CSRF protection for state-changing operations</li>
        <li>Sanitize user input to prevent XSS attacks</li>
        <li>Use appropriate autocomplete attributes for sensitive fields</li>
      </ul>

      <div className="mt-8 p-6 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">Pro Tips</h3>
        <ul className="text-blue-800 dark:text-blue-200 space-y-2">
          <li>Use appropriate input types for better mobile experience</li>
          <li>Provide real-time validation feedback when possible</li>
          <li>Keep forms as short as possible - only ask for essential information</li>
          <li>Use placeholder text for examples, not instructions</li>
          <li>Test your forms with keyboard navigation and screen readers</li>
          <li>Consider using form libraries for complex validation needs</li>
        </ul>
      </div>
    </div>
  );
}
