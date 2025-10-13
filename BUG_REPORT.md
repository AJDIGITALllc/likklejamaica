# Bug Report: Multiple Firebase Emulator Connections on Hot-Reload

**File:** `apps/web/src/lib/firebase.ts`
**Line Numbers:** 17-20

## Bug Description

The current implementation of the Firebase initialization in `apps/web/src/lib/firebase.ts` causes a new connection to be made to the Firebase emulators every time the module is re-evaluated. In a development environment with Next.js's Fast Refresh (hot-reloading), this results in multiple connection attempts, which can lead to errors and unexpected behavior.

## Impact

This bug negatively impacts the development workflow by causing unnecessary re-connections to the Firebase emulators. This can lead to console warnings, errors, and a generally unstable development environment.

## Proposed Fix

The proposed fix is to introduce a global flag (`(globalThis as any).emulators`) to track whether the emulators have already been connected. This ensures that the connection logic is only executed once per page load, even when the module is re-evaluated by Fast Refresh. This is a common and effective pattern for preventing re-initialization issues in environments with hot-reloading.
