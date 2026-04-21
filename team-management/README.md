# 🚀 TeamHub – Student Team Members Management Application

> **Course**: 21CSS301T – Full Stack Development  
> **Assessment**: CLAT-2 (Online Group Assessment)  
> **Institution**: SRM Institute of Science and Technology, Kattankulathur

---

## 📋 Project Description

TeamHub is a full-stack web application that allows teams to manage their members efficiently. Users can add new members with profile photos, view all registered members, and drill into individual member profiles.

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js, React Router v6, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB (via Mongoose) |
| File Upload | Multer |
| Styling | Custom CSS (Dark Theme) |

---

## 📁 Project Structure

```
team-management/
├── backend/
│   ├── models/
│   │   └── Member.js          # Mongoose schema
│   ├── routes/
│   │   └── members.js         # REST API routes
│   ├── uploads/               # Uploaded profile images
│   ├── .env                   # Environment variables
│   ├── server.js              # Express server entry point
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   └── Navbar.css
    │   ├── pages/
    │   │   ├── HomePage.js         # Landing page
    │   │   ├── AddMemberPage.js    # Add member form
    │   │   ├── ViewMembersPage.js  # Members list
    │   │   └── MemberDetailsPage.js # Single member view
    │   ├── App.js                  # React Router setup
    │   ├── App.css                 # Global styles
    │   └── index.js                # React entry point
    └── package.json
```

---

## ⚙️ Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) v16 or higher
- [MongoDB](https://www.mongodb.com/) running locally (or a MongoDB Atlas URI)
- [MongoDB Compass](https://www.mongodb.com/products/compass) (optional, for GUI)

### 1. Clone the Repository
```bash
git clone https://github.com/<your-team-name>/team-management.git
cd team-management
```

### 2. Setup Backend
```bash
cd backend
npm install
```

Create a `.env` file (already included):
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/teammanagement
```

Start the backend server:
```bash
npm run dev      # Development (with nodemon)
# or
npm start        # Production
```

Backend runs at: `http://localhost:5000`

### 3. Setup Frontend
```bash
cd ../frontend
npm install
npm start
```

Frontend runs at: `http://localhost:3000`

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/members` | Retrieve all team members |
| `GET` | `/api/members/:id` | Retrieve a single member by ID |
| `POST` | `/api/members` | Add a new team member (with image upload) |
| `DELETE` | `/api/members/:id` | Delete a member by ID |

### Testing in Browser
- All members: [http://localhost:5000/api/members](http://localhost:5000/api/members)
- Single member: [http://localhost:5000/api/members/{id}](http://localhost:5000/api/members/{id})

### Sample POST Request (FormData)
```
POST /api/members
Content-Type: multipart/form-data

Fields:
  name        - Full name (required)
  role        - Member's role (required)
  email       - Email address (required)
  phone       - Phone number (optional)
  department  - Department (optional)
  bio         - Short bio (optional)
  profileImage - Image file (optional, max 5MB)
```

---

## 📱 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page with navigation |
| Add Member | `/add-member` | Form to register a new member |
| View Members | `/members` | Grid of all team members |
| Member Details | `/members/:id` | Full profile of a single member |

---

## 👥 Team Members

| Name | Register No. | Role |
|------|-------------|------|
| _(Add your names here)_ | | |

---

## 📝 Notes

- Images are stored in `backend/uploads/` and served at `/uploads/<filename>`
- The React proxy in `package.json` forwards `/api/*` calls to `http://localhost:5000`
- Make sure MongoDB is running before starting the backend

---

*Submitted for CLAT-2 Assessment – Full Stack Development (21CSS301T)*
