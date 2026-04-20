Professional HR Workflow Dashboard

Hey there! This project is a professional-grade tool designed for HR teams to build and test their internal processes visually. Whether it's onboarding a new hire or managing leave approvals, this dashboard makes it easy to drag, drop, and validate complex workflows in a sleek, modern interface.

What’s inside?

- Build with ease: Just drag components from the sidebar and drop them onto the canvas.
- Smart validation: The app automatically checks if your nodes are connected and configured correctly.
- Pre-built templates: Don't start from scratch—load the Onboarding or Leave Approval presets to see how it works.
- Interactive simulation: Once your flow is ready, run the "Test Workflow" to see a live walkthrough of how the data will move from start to finish.
- Professional design: Clean, dark-themed UI that feels high-end and focuses on what matters—your processes.

Getting started

To get this project running on your local machine, just follow these simple steps:

1. Install everything
First, make sure you have Node.js installed. Then, open your terminal in the project folder and run:
`npm install`

2. Start the development server
Once the install is finished, run:
`npm run dev`
This will give you a local link (usually http://localhost:5173) that you can open in your browser.

3. Prepare for production
If you're ready to build the final version, use:
`npm run build`

The technical setup

The project uses a modern stack to keep everything fast and maintainable:
- React: For the user interface.
- React Flow: The engine behind the drag-and-drop canvas.
- Zustand: For managing the complex state of your workflows.
- Lucide React: For clean and consistent iconography.

A glance at the structure

I’ve organized the code to be as modular as possible:

- api: Contains the simulation logic and mock data handlers.
- hooks: Custom React hooks that handle the workflow logic separately from the UI.
- store: The brain of the app where all the workflow state lives.
- types: Centralized TypeScript definitions for consistent data handling.
- components:
  - Header: The top navigation and preset controls.
  - Sidebar: Your tray of workflow components.
  - Canvas: The interactive building area (now includes nested Edges).
  - Nodes: The library of card-style workflow steps.
  - NodeEditor: The panel that opens when you select a node to edit its properties.
  - Sandbox: Where the simulation magic happens.

---
This project was built with a focus on both user experience and clean engineering. Enjoy building your workflows!
