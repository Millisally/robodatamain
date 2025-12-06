# **App Name**: Robot Trainer

## Core Features:

- Task Definition: Define the robotics tasks that need to be recorded, specifying the environment, objects, and actions involved.
- Data Ordering: Allow users to request a specific amount of video data based on hours or budget, with options for view types (egocentric, hands-only, multi-angle, full scene).
- Dataset Curation Tool: Implement a tool to organize training examples and find incorrect robot predictions using Active Learning and Similarity Search. Leverage LLMs as a tool in identifying similar data and guiding efficient refinement of datasets.
- Custom Data Request: Enable users to submit detailed requests for custom datasets, specifying tasks, scenes, view types, data volume, and budget.
- Progress Tracking: Display the amount of gathered vs requested data with the respective budget spendings

## Style Guidelines:

- Primary color: Deep blue (#293B5F) to convey trust and expertise.
- Background color: Light gray (#F0F2F5) for a clean and professional look.
- Accent color: Teal (#309F93) to highlight important actions and information.
- Body and headline font: 'Inter' sans-serif for a modern and accessible design.
- Use a set of consistent line icons to represent data types, tasks, and actions. Use the same teal accent color as above to bring them to life.
- Divide the UI into clear sections for data requests, task definitions, and order summaries. Employ a grid layout to maintain consistency.