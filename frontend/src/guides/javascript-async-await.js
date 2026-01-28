export default function JavascriptAsyncAwait() {
  return (
    <div className="prose prose-slate dark:prose-invert max-w-none">
      <h2>Understanding Asynchronous JavaScript</h2>
      <p>
        JavaScript is single-threaded, meaning it can only execute one operation at a time. 
        Asynchronous programming allows your code to perform long-running operations without 
        blocking the main thread, keeping your application responsive.
      </p>

      <h2>Evolution of Async JavaScript</h2>
      
      <h3>1. Callbacks (The Old Way)</h3>
      <p>Before promises and async/await, callbacks were the primary way to handle async operations:</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`// Callback example (prone to "callback hell")
function fetchUser(userId, callback) {
  setTimeout(() => {
    callback({ id: userId, name: 'John' });
  }, 1000);
}

fetchUser(1, (user) => {
  console.log(user);
  // What if we need to fetch more data based on this user?
  // This leads to nested callbacks...
});`}</code>
      </pre>

      <h3>2. Promises (Better)</h3>
      <p>Promises provide a cleaner way to handle async operations:</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`function fetchUser(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ id: userId, name: 'John' });
    }, 1000);
  });
}

fetchUser(1)
  .then(user => {
    console.log(user);
    return fetchOrders(user.id);
  })
  .then(orders => {
    console.log(orders);
  })
  .catch(error => {
    console.error(error);
  });`}</code>
      </pre>

      <h3>3. Async/Await (Best!)</h3>
      <p>Async/await makes asynchronous code look and behave like synchronous code:</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`async function getUserData() {
  try {
    const user = await fetchUser(1);
    console.log(user);
    
    const orders = await fetchOrders(user.id);
    console.log(orders);
  } catch (error) {
    console.error(error);
  }
}

getUserData();`}</code>
      </pre>

      <h2>The async Keyword</h2>
      <p>The <code>async</code> keyword is placed before a function declaration to make it asynchronous:</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`// Regular function
async function fetchData() {
  return 'Data';
}

// Arrow function
const fetchData = async () => {
  return 'Data';
};

// Method in an object
const api = {
  async getData() {
    return 'Data';
  }
};`}</code>
      </pre>

      <div className="my-6 p-4 bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-900 rounded-lg">
        <p className="text-yellow-800 dark:text-yellow-200 text-sm">
          <strong>Important:</strong> An async function always returns a Promise. If the function 
          returns a value, it's automatically wrapped in a resolved Promise.
        </p>
      </div>

      <h2>The await Keyword</h2>
      <p>The <code>await</code> keyword can only be used inside async functions. It pauses execution until the Promise resolves:</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`async function example() {
  // Wait for the promise to resolve
  const result = await someAsyncOperation();
  
  // This line won't execute until the promise resolves
  console.log(result);
  
  return result;
}`}</code>
      </pre>

      <h2>Error Handling</h2>
      
      <h3>Using try/catch</h3>
      <p>Handle errors with familiar try/catch syntax:</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`async function fetchUserData(userId) {
  try {
    const response = await fetch(\`/api/users/\${userId}\`);
    
    if (!response.ok) {
      throw new Error('User not found');
    }
    
    const user = await response.json();
    return user;
  } catch (error) {
    console.error('Error fetching user:', error.message);
    throw error; // Re-throw if you want the caller to handle it
  }
}`}</code>
      </pre>

      <h3>Using .catch()</h3>
      <p>You can still use .catch() since async functions return Promises:</p>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`async function fetchData() {
  const response = await fetch('/api/data');
  return response.json();
}

fetchData()
  .then(data => console.log(data))
  .catch(error => console.error(error));`}</code>
      </pre>

      <h2>Practical Examples</h2>

      <h3>Example 1: Fetching Data from an API</h3>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`async function getWeather(city) {
  try {
    const response = await fetch(
      \`https://api.weather.com/v1/weather?city=\${city}\`
    );
    
    if (!response.ok) {
      throw new Error(\`HTTP error! status: \${response.status}\`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to fetch weather:', error);
    return null;
  }
}

// Usage
const weather = await getWeather('New York');
console.log(weather);`}</code>
      </pre>

      <h3>Example 2: Sequential vs Parallel Execution</h3>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`// Sequential (slower - waits for each to complete)
async function sequential() {
  const user = await fetchUser(1);      // Wait 1s
  const posts = await fetchPosts(1);    // Wait 1s
  const comments = await fetchComments(1); // Wait 1s
  // Total: ~3 seconds
}

// Parallel (faster - all start at once)
async function parallel() {
  const [user, posts, comments] = await Promise.all([
    fetchUser(1),
    fetchPosts(1),
    fetchComments(1)
  ]);
  // Total: ~1 second (all run simultaneously)
}`}</code>
      </pre>

      <h3>Example 3: Error Handling with Multiple Operations</h3>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`async function loadUserDashboard(userId) {
  try {
    // Fetch user profile
    const user = await fetchUser(userId);
    console.log('User loaded:', user.name);
    
    // Fetch user's data in parallel
    const [posts, followers, following] = await Promise.all([
      fetchUserPosts(userId),
      fetchUserFollowers(userId),
      fetchUserFollowing(userId)
    ]);
    
    return {
      user,
      posts,
      followers,
      following
    };
  } catch (error) {
    console.error('Dashboard load failed:', error);
    throw new Error('Unable to load user dashboard');
  }
}

// Usage with error handling
loadUserDashboard(123)
  .then(dashboard => {
    console.log('Dashboard loaded:', dashboard);
  })
  .catch(error => {
    console.error('Error:', error.message);
  });`}</code>
      </pre>

      <h3>Example 4: Async Loop</h3>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`async function processUsers(userIds) {
  const results = [];
  
  for (const id of userIds) {
    try {
      const user = await fetchUser(id);
      results.push(user);
    } catch (error) {
      console.error(\`Failed to fetch user \${id}\`, error);
    }
  }
  
  return results;
}

// Or process in parallel
async function processUsersParallel(userIds) {
  const promises = userIds.map(id => fetchUser(id));
  return await Promise.all(promises);
}`}</code>
      </pre>

      <h2>Common Patterns</h2>

      <h3>1. Promise.all() - Wait for all</h3>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`// All promises must succeed, or all fail
const results = await Promise.all([promise1, promise2, promise3]);`}</code>
      </pre>

      <h3>2. Promise.race() - First to finish wins</h3>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`// Returns the first promise that resolves or rejects
const fastest = await Promise.race([promise1, promise2, promise3]);`}</code>
      </pre>

      <h3>3. Promise.allSettled() - Wait for all, even if some fail</h3>
      <pre className="bg-slate-100 dark:bg-slate-950 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm">{`// Returns all results, regardless of success or failure
const results = await Promise.allSettled([promise1, promise2, promise3]);
// results: [{ status: 'fulfilled', value: ... }, { status: 'rejected', reason: ... }]`}</code>
      </pre>

      <h2>Best Practices</h2>
      <ul>
        <li>Always use try/catch for error handling in async functions</li>
        <li>Use Promise.all() for parallel operations when possible</li>
        <li>Don't use await in loops unless you need sequential execution</li>
        <li>Always handle promise rejections to avoid unhandled promise errors</li>
        <li>Consider using Promise.allSettled() when you need all results regardless of success</li>
        <li>Use async/await for cleaner, more readable code compared to .then() chains</li>
      </ul>

      <h2>Common Mistakes</h2>
      <ul>
        <li><strong>Forgetting await:</strong> The function returns a Promise, not the actual value</li>
        <li><strong>Not handling errors:</strong> Unhandled promise rejections can crash your app</li>
        <li><strong>Using await in loops unnecessarily:</strong> Use Promise.all() for parallel execution</li>
        <li><strong>Mixing async/await with .then():</strong> Choose one style for consistency</li>
      </ul>

      <div className="mt-8 p-6 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">Key Takeaway</h3>
        <p className="text-blue-800 dark:text-blue-200">
          Async/await makes asynchronous code easier to write and understand. It's built on top of 
          Promises and provides a cleaner syntax for handling async operations. Always remember to 
          handle errors and consider whether operations should run sequentially or in parallel.
        </p>
      </div>
    </div>
  );
}
