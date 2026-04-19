# SE4458 - AI Agent & MCP Integration Project

## 🔗 Project Deliverables
- **Presentation Video:**[https://youtu.be/u2_TATqE0H4] 
- **Source Code:** [https://github.com/DilaraKuyar/AI-Agent_SE4458.git]

## 🏗️ System Architecture
The project is built on a 5-tier microservices architecture, fully containerized using Docker:

1. **Frontend (React):** A modern, responsive chat interface that communicates with the Agent Backend.
2. **Agent Backend (Node.js):** The "brain" of the system. It uses **Llama 3.1 (via Groq)** to parse user intents and decide which tools to call.
3. **MCP Server (Model Context Protocol):** Acts as the logic layer. It receives tool calls from the Agent and routes them to the appropriate API endpoints.
4. **API Gateway:** A central entry point for the Midterm API. It ensures all internal communication is routed securely and follows the project requirements.
5. **Midterm API (Stay API):** The core service providing hotel listing and booking functionalities.

## 💡 Design Decisions & Assumptions
- **Stateless Agent Design:** To ensure maximum reliability and performance, the agent is designed as a stateless service. Each request is processed independently to maintain consistency across the Docker network.
- **LLM Selection:** **Groq (Llama 3.1 8B)** was chosen over OpenAI due to superior speed and stable API performance in local environments.
- **Security:** A constant Bearer token (`MOCK_TOKEN`) and a fixed `guest_id: 1` are used for authentication between services, as permitted by the project requirements.
- **Gateway Pattern:** All tool calls are routed through the API Gateway (port 8080) before hitting the Midterm API, ensuring a decoupled architecture.

## ⚠️ Issues Encountered & Solutions
- **Model Deprecation:** Several older Llama models were decommissioned by Groq during development. The system was successfully migrated to `llama-3.1-8b-instant`.
- **Port Conflicts:** Port 8080 was initially occupied by local system processes. This was resolved using Docker network isolation and process management.
- **Tool Schema Validation:** The LLM occasionally failed to provide optional parameters (like `no_of_people`). The tool schema was updated to make these parameters optional, preventing request failures.
- **CORS Policies:** Cross-Origin Resource Sharing issues between the Frontend and Agent Backend were resolved using the `cors` middleware in Node.js.

## 🚀 How to Run
1. Ensure Docker Desktop is running.
2. Clone the repository.
3. Run the following command in the root directory:
   ```bash
   docker-compose up --build
# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
