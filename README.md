# Collablog: A Collaborative Blog Platform

Welcome to Collablog, a modern, collaborative blog publishing platform built with Next.js and integrated with generative AI capabilities through Genkit. This application allows users to create, edit, and share blog posts, with AI-powered features to assist in content creation and improvement.

## Features

- **Blog Post Management**: Create, edit, and view blog posts.
- **User Profiles**: View author pages with their posts.
- **Tag-based Filtering**: Filter posts by tags on the homepage.
- **AI-Powered Content Assistance**:
  - Get suggestions for improving your blog post drafts.
  - Generate content ideas based on tags.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (with App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI**: [React](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **Generative AI**: [Genkit](https://firebase.google.com/docs/genkit)
- **Fonts**: Google Fonts (Playfair Display & PT Sans)
- **Icons**: [Lucide React](https://lucide.dev/guide/packages/lucide-react)

## Getting Started

Follow these instructions to get the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/en) (v20 or later recommended)
- [npm](https://www.npmjs.com/get-npm) or a compatible package manager

### Installation

1.  Clone the repository to your local machine.
2.  Install the dependencies:
    ```bash
    npm install
    ```

### Running the Application

This project requires two separate processes to be run in parallel: the Next.js development server and the Genkit AI server.

1.  **Start the Next.js development server:**
    Open a terminal and run:
    ```bash
    npm run dev
    ```
    This will start the web application on [http://localhost:9002](http://localhost:9002).

2.  **Start the Genkit server:**
    Open a second terminal and run:
    ```bash
    npm run genkit:dev
    ```
    This will start the Genkit development UI and make the AI flows available for the application. For automatic reloading when AI flow files change, you can use `npm run genkit:watch`.

## Available Scripts

- `npm run dev`: Starts the Next.js development server with Turbopack.
- `npm run build`: Builds the application for production.
- `npm run start`: Starts a production server.
- `npm run lint`: Runs ESLint to check for code quality and style issues.
- `npm run typecheck`: Runs the TypeScript compiler to check for type errors.
- `npm run genkit:dev`: Starts the Genkit server for AI flows.
- `npm run genkit:watch`: Starts the Genkit server in watch mode.

## Project Structure

- `src/app/`: Contains all the routes and pages for the Next.js App Router.
- `src/ai/`: Holds the Genkit AI flows and configuration.
- `src/components/`: Contains reusable React components, organized by feature (e.g., `blog`, `layout`) and the `ui` components from ShadCN.
- `src/lib/`: Includes utility functions (`utils.ts`), mock data (`data.ts`), and type definitions (`types.ts`).
- `src/hooks/`: Custom React hooks used throughout the application.
- `public/`: Static assets.
- `tailwind.config.ts`: Configuration for Tailwind CSS.
- `next.config.ts`: Configuration for Next.js.
# Collablog
