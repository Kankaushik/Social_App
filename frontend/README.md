3W Full Stack Assignment : SocialApp —" Mini Social Post Application"

## Features

*Account Creation — Signup and login with email and password
*Create Post — Post text, image, or both (neither is mandatory alone)
*Public Feed — All posts from all users visible in one feed
*Like / Unlike — Toggle likes with instant UI update
*Comments — Add comments on any post, usernames saved
*Delete Post — Post owner can delete their own post
*Filter Feed — Sort by All Posts, Most Liked, Most Commented
*Responsive UI — Works on mobile and desktop

## Tech Stack

![alt text](image.png)

## Project Structure

social-app/
├── frontend/ # React.js application
│ ├── public/
│ └── src/
│ ├── components/
│ │ ├── Navbar.jsx
│ │ ├── CreatePost.jsx
│ │ └── PostCard.jsx
│ ├── context/
│ │ └── AuthContext.jsx
│ ├── pages/
│ │ ├── Login.jsx
│ │ ├── Signup.jsx
│ │ └── Feed.jsx
│ ├── api.js
│ └── App.js
│
└── backend/ # Node.js + Express API
├── models/
│ ├── User.js
│ └── Post.js
├── routes/
│ ├── auth.js
│ └── posts.js
├── middleware/
│ └── auth.js
└── server.js

## Database Collections

Only 2 collections used as per requirements:
Users Collection
json{
"\_id": "ObjectId",
"username": "string",
"email": "string",
"password": "hashed string",
"createdAt": "date"
}
Posts Collection
json{
"\_id": "ObjectId",
"author": "ObjectId (ref: User)",
"username": "string",
"text": "string (optional)",
"image": "base64 string (optional)",
"likes": [{ "userId": "string", "username": "string" }],
"comments": [{ "userId": "string", "username": "string", "text": "string" }],
"createdAt": "date"
}
