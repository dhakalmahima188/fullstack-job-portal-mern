job-portal/
│
├── backend/
│   ├── config/
│   │   └── db.js                # Database connection
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   └── jobController.js     # Job management logic
│   ├── middleware/
│   │   └── authMiddleware.js    # Auth middleware
│   ├── models/
│   │   ├── User.js              # User model
│   │   ├── Job.js               # Job model
│   │   └── Application.js       # Application model
│   ├── routes/
│   │   ├── authRoutes.js        # Auth routes
│   │   ├── jobRoutes.js         # Job routes
│   │   └── appRoutes.js         # Application routes
│   ├── .env                     # Environment variables
│   ├── app.js                   # Express app setup
│   └── server.js                # Server configuration
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── Auth/
    │   │   ├── JobList/
    │   │   ├── JobDetails/
    │   │   └── Dashboard/
    │   ├── context/
    │   │   └── AuthContext.js    # Authentication context
    │   ├── pages/
    │   │   ├── Home.js           # Job listing page
    │   │   ├── Register.js       # Register page
    │   │   └── Login.js          # Login page
    │   ├── App.js                # Main React app
    │   ├── index.js              # Entry point
    │   └── api.js                # Axios API configuration
    ├── .env                      # Frontend environment variables
    └── package.json

