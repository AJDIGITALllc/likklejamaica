# Likkle Jamaica Monorepo

This repository contains the source code for the Likkle Jamaica platform, a monorepo that includes the web, mobile, and admin applications, as well as shared packages and cloud functions.

## Overview

The Likkle Jamaica platform is a marketplace for deals and bundles, built with a modern technology stack. The monorepo is organized into the following directories:

-   `apps`: Contains the source code for the web, mobile, and admin applications.
-   `packages`: Contains shared code, including the core Firebase configuration and UI components.
-   `functions`: Contains the Firebase Cloud Functions for handling payments and redemptions.

## Getting Started

To get started with the Likkle Jamaica platform, you will need to have the following tools installed:

-   [Node.js](https://nodejs.org/en/) (v18 or later)
-   [pnpm](https://pnpm.io/)

Once you have these tools installed, you can clone the repository and install the dependencies:

```bash
git clone https://github.com/your-username/likkle-jamaica.git
cd likkle-jamaica
pnpm install
```

## Running the Applications

To run the applications, you can use the following commands:

-   `pnpm dev:web`: Starts the web application in development mode.
-   `pnpm dev:mobile`: Starts the mobile application in development mode.
-   `pnpm dev:admin`: Starts the admin application in development mode.

## Building the Applications

To build the applications for production, you can use the following commands:

-   `pnpm build:web`: Builds the web application for production.
-   `pnpm build:mobile`: Builds the mobile application for production.
-   `pnpm build:admin`: Builds the admin application for production.

## Running the Tests

To run the tests for the applications, you can use the following command:

```bash
pnpm test
```

## Deployment

The applications are deployed to Firebase. To deploy the applications, you will need to have the Firebase CLI installed and configured.

Once you have the Firebase CLI installed and configured, you can deploy the applications using the following command:

```bash
firebase deploy
```

## Contributing

Contributions are welcome! If you would like to contribute to the Likkle Jamaica platform, please follow these steps:

1.  Fork the repository.
2.  Create a new branch for your feature or bug fix.
3.  Make your changes and commit them with a descriptive commit message.
4.  Push your changes to your fork.
5.  Create a pull request to the `main` branch of the original repository.

## License

The Likkle Jamaica platform is licensed under the MIT License. See the `LICENSE` file for more information.
