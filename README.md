# Architecture Website

A modern, responsive architecture portfolio website built with [Next.js](https://nextjs.org/) and React.

## Overview

This project showcases architectural work and services. It includes a complete set of pages designed to highlight projects, provide information about the firm, and allow clients to get in touch easily.

### Key Pages
- **Home**: Landing page with an overview of the architecture firm.
- **About**: Information about the architects and the firm's history/philosophy.
- **Portfolio**: A showcase of past and ongoing architectural projects.
- **Services**: Detailed descriptions of the architectural services offered.
- **Contact**: A form and contact details for prospective clients to reach out.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Library:** [React](https://react.dev/)
- **Styling:** CSS Modules
- **Language:** TypeScript

## Getting Started

First, install the dependencies if you haven't already:

```bash
npm install
# or
yarn install
# or
pnpm install
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

- `/src/app`: Contains the routing and pages for the application (Next.js App Router).
- `/src/components`: Reusable UI components like `Navbar` and `Footer`.
- `/src/lib`: The project list and the photo helper.
- `/stitch_html`: Raw HTML mockups/templates for reference.

## Notes

- Lumina is a fictional studio. The contact forms check what is typed but do not send or store it.
- Photos come from [Unsplash](https://unsplash.com/license).

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.
