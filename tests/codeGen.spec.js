import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
});


/**
 * npx playwright --help
 * npx playwright test --help
 * npx playwright codegen --help
 * 
 * //file crewate
 * npx playwright codegen --output (or) -o tests/fileName.spec.js
 * 
 * //device
 * npx playwright codegen --device "iphone 12"
 * 
 * //viewport
 * npx playwright codegen --viewport-size="720,480"
 * 
 * //language changing
 * npx playwright codegen --target=java
 */