# NotesHub – Notes Sharing Website

A beginner-friendly BCA minor project built with Next.js, React, JavaScript, MongoDB and Mongoose.

## Features
- View notes saved in MongoDB
- Search notes by title or subject
- Upload PDF notes (maximum 5 MB)
- View/download uploaded PDF files
- Delete notes

## Requirements
- Node.js LTS
- VS Code
- MongoDB Atlas account or local MongoDB server

## Setup
1. Extract this ZIP file.
2. Open the `NotesHub_Minor_Project` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run `npm install`.
5. Copy `.env.example` to `.env.local`.
6. Put your MongoDB connection string in `.env.local`:
   `MONGODB_URI=your_connection_string`
7. Run `npm run dev`.
8. Open http://localhost:3000

## Important
This is a classroom/demo project. Uploaded PDFs are saved in `public/uploads`, which is suitable for local development only. For public hosting, use cloud file storage (for example, an object-storage service), add authentication and authorization, and strengthen file validation. The current delete endpoint is not protected by login and should not be exposed publicly.

## Project folders
- `app/` – pages, styling and API routes
- `lib/` – MongoDB connection
- `models/` – Mongoose schema
- `public/uploads/` – local PDF storage during development
