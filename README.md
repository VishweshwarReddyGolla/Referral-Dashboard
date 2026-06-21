# Referral Dashboard

A modern React-based Referral Dashboard application that allows users to authenticate, view referral statistics, manage referrals, and view detailed referral information.

## Features

### Authentication

* User Login
* JWT Token Authentication
* Protected Routes
* Logout Functionality

### Dashboard

* Referral Overview Metrics
* Service Summary
* Referral Link & Referral Code Sharing
* Copy Referral Link
* Copy Referral Code

### Referral Management

* View All Referrals
* Search Referrals by Name or Service
* Sort Referrals by Date
* Pagination (10 Records Per Page)
* Clickable Referral Rows
* Detailed Referral Information Page

### UI Features

* Responsive Design
* Modern Navigation Bar
* Professional Dashboard Layout
* Custom 404 Page
* Modern Footer
* Mobile Friendly

---

## Tech Stack

### Frontend

* React.js
* React Router DOM
* Axios
* JS Cookie
* CSS3
* Vite

### API

* REST API Integration

---

## Project Structure

```text
referral-dashboard
│
├── public
├── src
│   ├── components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── ProtectedRoute.jsx
│   │
│   ├── pages
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── ReferralDetails.jsx
│   │   └── NotFound.jsx
│   │
│   ├── utils
│   │   └── api.js
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── package.json
├── vite.config.js
└── README.md
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/VishweshwarReddyGolla/Referral-Dashboard
```

Navigate to the project folder:

```bash
cd referral-dashboard
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Application will run at:

```text
http://localhost:5173
```

---

## Build for Production

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

---

## Deployment

This project can be deployed using:

* Vercel
* Netlify
* GitHub Pages

### Vercel Deployment

1. Push code to GitHub
2. Login to Vercel
3. Import GitHub Repository
4. Click Deploy

---

## Authentication Flow

1. User enters credentials.
2. Login API validates user.
3. JWT token is stored in browser cookies.
4. Protected routes verify token existence.
5. Logout removes token and redirects to login.

---

## Future Enhancements

* Dark Mode
* Referral Analytics Charts
* Export Referral Data
* User Profile Management
* Advanced Filters
* Real Backend Integration

---

## Author

**Vishweshwar Reddy Golla**

MERN Stack Developer

---

## License

This project is developed for learning and assessment purposes.
