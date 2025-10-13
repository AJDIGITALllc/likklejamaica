// Mock the window object using plain JavaScript to avoid syntax errors
global.window = {};

async function runTest() {
  try {
    console.log("Attempting first import of firebase.ts...");
    // Import the module for the first time. The .ts extension needs to be resolved by the loader.
    await import('./firebase.ts');
    console.log("First import successful.");

    console.log("Attempting second import of firebase.ts to test the fix...");
    // The second import should not throw an error because the global flag will prevent re-initialization.
    // We use a cache-busting query string to ensure the module is re-evaluated.
    await import('./firebase.ts?cache-bust=1');
    console.log("Second import successful.");

    console.log("✅ Test passed: firebase.ts was imported twice without errors.");
  } catch (error) {
    console.error("❌ Test failed:", error);
    process.exit(1);
  }
}

runTest();
