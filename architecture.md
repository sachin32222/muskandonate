# Architecture and design

The home page now uses the reference’s own server-rendered HTML, stylesheet, page/client bundles, local image set, and Geist font assets. This preserves its original section composition, typography, spacing, color treatment, animation/scroll behavior, controls, and text instead of reimplementing them from an approximation. Assets are served from this project; Vite provides a local image-optimizer compatibility route for the original `/_next/image` URLs. The preview runs on port 3000. No external reference-site requests are needed for the page’s visible assets after the project has loaded.

The project retains the initial React recreation under `src/` as an implementation fallback, but the root page is the source-faithful version. `public/manus-routes.json` declares the root route. The production build writes static files to `dist`; the local `/_next/image` compatibility middleware is specifically part of the Vite preview runtime.
