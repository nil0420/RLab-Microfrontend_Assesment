PROJECT AND THE OVERVIEW
--------------------------

This project demonstrates a modular microfrontend architecture for a scalable customer portal u, and a mock GraphQL backend. It supports independent development, testing, and deployment across teams.

Projects Structure
--------------------------

Host App

- Serves as the shell container.
- Manages global layout, navigation, and communication.

Microfrontend 1 (MF1)

- Displays customer Account Overview.
- Fetches data from the GraphQL backend.

Microfrontend 2 (MF2)

- Displays detailed Transaction History.
- Reacts to events triggered by MF1 via a global event bus.

UI Kit

- A shared component library (e.g., Navbar, Footer, Buttons).
- Ensures consistent UI/UX across apps.

GraphQL Server

- Mock backend using json-graphql-server.

- Serves data to MF1 and MF2 via a GraphQL API.


 Getting Started
-------------------

1. Clone the Repository
bash
Copy
Edit

git clone <your-repo-url>
cd <project-root>

2. Install Dependencies

Make sure to bash npm install for all projects before run
Run the following in each subproject directory:

bash
Copy
Edit
cd ui-kit && npm install
cd ../mf1 && npm install
cd ../mf2 && npm install
cd ../host-app && npm install
cd ../graphql && npm install
3. Start All Apps (in order)

Use separate terminal windows or tabs:

bash
Copy
Edit
# Terminal 1 - UI Kit
cd ui-kit
npm run dev

# Terminal 2 - GraphQL Server ( Rexomanded to start First )
cd graphql
node server.js

# Terminal 3 - Microfrontend 1
cd mf1
npm run dev

# Terminal 4 - Microfrontend 2
cd mf2
npm run dev

# Terminal 5 - Host App
cd host-app
npm run dev

Technologies Used : - 

- GraphQL ( Backend Databa base ) 
- React native web
- TypeScript
- HTML5
- CSS3

With this project files I am also attacing a folder of my work on UI ( Professional and Personal ) projects for the reference

