# Mini Social Feed (MERN Stack)

## 📌 Project Description

Mini Social Feed is a MERN Stack application that allows users to create posts by uploading an image and adding a caption. The backend uploads the image to ImageKit, receives a hosted image URL, stores the image URL and caption in MongoDB, and displays all posts in the feed.

---

✨ Features
Upload an image from your device
Add a caption to the post
Upload images using ImageKit
Store post data in MongoDB
Display all uploaded posts in a feed
RESTful API built with Express.js
---

⚙️ How It Works
User selects an image and enters a caption.
React sends the data to the Express backend.
Multer processes the uploaded image.
The backend uploads the image to ImageKit.
ImageKit returns a public image URL.
The backend stores the image URL and caption in MongoDB.
The frontend fetches and displays all posts in the feed.

## 🛠️ Tech Stack

### Frontend
- React.js
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Multer 
  ImageKit

---

## 📂 Project Structure

backend-project/
│
├── frontend/
├── src/
├── server.js
├── package.json
└── README.md

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/your-username/your-repository-name.git
```

### Install Backend Dependencies

```bash
npm install
```

### Install Frontend Dependencies

```bash
cd frontend
npm install
```

### Start Backend

```bash
npm start
```

### Start Frontend

```bash
npm run dev
```

