# Relish Backend - The Server Side

> **Note**: This project has evolved to primarily use a **Serverless** approach with Google Sheets for data collection. This Backend folder contains a standard Express.js server setup which is currently **optional** or used for future scalability if a full database is needed.

## ⚙️ Tech Stack
*   **Node.js & Express**: A standard framework for building web servers.
*   **Cors**: Allows the frontend to talk to this backend securely.
*   **Nodemon**: Useful for development (restarts the server automatically when code changes).

## 💡 Why is this here?
Even though we are using Google Sheets right now (because it's free and easy for the staff), having this Backend structure is good for:
1.  **Future Proofing**: If the hotel grows and needs a real SQL database later, this is where it will live.
2.  **Custom Logic**: If we need to process payments or do complex calculations securely in the future.

## 🚀 How to Run (If needed)
1.  Open this folder in a terminal.
2.  Run `npm install`.
3.  Run `npm start` or `npm run dev`.
4.  The server will run typically on port 3000 or similar.
