# Internship Task 2 – Templating & Bundler Implementation

## Objective
The objective of this task is to recreate the UI from Internship Task 1 using a **strict technology stack**.  
The final output looks the same as Task 1, but the internal structure and development approach are different.

This task focuses on **real-world frontend architecture**, not just UI design.

---

## Tech Stack Used

- **Bootstrap 5**
  - Used for UI components and responsive layout.
- **Nunjucks**
  - Used as the templating engine to reuse common components.
- **Vite**
  - Used as a bundler to build and generate production-ready HTML files.

---

## Why Task 2 is Different from Task 1

- Task 1 used **plain HTML files** with repeated code.
- Task 2 uses **templates** to avoid repetition.
- Common parts like navbar and footer are written once and reused.
- Pages extend a base layout instead of duplicating structure.
- A build process is used to generate final HTML output.

Although the UI looks the same, the **code structure is more scalable and maintainable**.


---

## How the Project Works

- `layout.njk` contains the base HTML structure.
- `header.njk` and `footer.njk` are included in the layout.
- Each page (`index`, `about`, `contact`) extends the layout.
- Vite runs the build process and outputs final HTML files into the `dist` folder.

---

## Outcome

- Clean and reusable frontend structure
- Same UI as Task 1 with better code organization
- Demonstrates templating, bundling, and real-world workflow
- Suitable for scalable frontend development

---

## Conclusion

This task demonstrates the ability to:
- Work with existing UI requirements
- Implement templating engines
- Use a bundler for production builds
- Follow professional frontend project structure


