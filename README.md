# Sukalyan Roy — Portfolio

A Next.js App Router portfolio with an interactive Three.js walkthrough of a travel CRM, project case studies, and an on-site résumé.

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run lint` and `npm run build` to check the project before deployment.

Update the profile, project summaries, and CRM workflow in `app/portfolio.js`. The homepage and CRM case study share that data. The homepage follows the layout of [sanidhyy/3d-portfolio](https://github.com/sanidhyy/3d-portfolio): a 3D desktop in the hero, tilt cards, an experience timeline, 3D technology balls, and a contact form beside a 3D planet over a star field. The scenes live in `app/three/` and load only in the browser; if WebGL fails they are hidden and the page still works. Experience and technologies are also in `app/portfolio.js`. The CRM walkthrough uses React Three Fiber with a static workflow diagram for reduced-motion and WebGL fallback. The contact form opens the visitor’s email app; there is no backend.

The 3D models in `public/desktop_pc` and `public/planet` are CC BY 4.0 and credited in the footer; keep that credit if you reuse them. The document chatbot case study uses a fictional travel policy to demonstrate retrieval.
