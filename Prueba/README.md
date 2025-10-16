# Angular Technical Test - Complete Scaffold (Option A)

This scaffold includes a ready-to-run Angular workspace skeleton prepared for the technical test.
It contains:
- Multilanguage support (TranslationService + assets/i18n JSON files)
- A custom pipe (`CapitalizePipe`)
- Usage of Angular Signals (signal, computed, effect) in a `StateService`
- Standalone components (Login, Dashboard, Detail, Form)
- Route guard and LocalStorage persistence
- Full `angular.json`, `tsconfig`, and `package.json` (no node_modules included)

How to run locally:
1. Install Node.js LTS and Angular CLI globally:
   ```bash
   npm install -g @angular/cli
   ```
2. Unzip and install dependencies:
   ```bash
   unzip angular-grupobimbo-complete.zip
   cd angular-grupobimbo-exam-complete
   npm install
   ng serve --open
   ```
3. The app should open at http://localhost:4200

Notes:
- I used a small, framework-free i18n approach (TranslationService + translate pipe).
- Signals are used in `src/app/state.service.ts` to demonstrate reactive state outside RxJS.
- This is a scaffold meant to be extended; it contains working examples for the requested advanced features.

If you want, I can also push this repo to your GitHub — tell me if you want the `git` commands to run locally.
