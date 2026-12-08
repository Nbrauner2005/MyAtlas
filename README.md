
# MyAtlas 🌍

### Your World. Your Journey.

A full-stack MERN travel journal, trip planner and personal destination management application developed for Web App Development 2 — Continuous Assessment 2.

**Developer:** Nathan Brauner  
**Course:** Software Systems Development — Year 4  
**Institution:** South East Technological University (SETU)  
**Academic Year:** 2026/2027  

---

## 1. Project Overview

MyAtlas is a personal travel management application that allows users to record previous travel experiences, organise upcoming trips and maintain a wishlist of destinations they would like to visit.

The inspiration for MyAtlas came from a travel application developed during my previous Mobile App Development module. This project expands upon that concept by creating a full-stack web application with persistent data storage, secure authentication and a personalised user experience.

Each user has their own private collection of destinations and favourites, providing a central platform for managing their travel experiences.

---

## 2. Key Features

### Personal Travel Dashboard

- Personalised welcome message.
- Total destinations statistics.
- Number of countries visited.
- Planned trips and wishlist statistics.
- Recently added destinations.
- Quick access to destination creation.

### Destination Management

- Create, view, edit and delete destinations.
- Record destination names, countries and descriptions.
- Record activities and travel experiences.
- Specify arrival and departure dates.
- Assign travel status.
- Rate visited destinations.
- Add destination images with live previews.
- Search destinations by name or country.
- Filter destinations by country and travel status.

### Travel Journal

- Dedicated view for previously visited destinations.
- Record travel memories and activities.
- View personal destination ratings.

### Trip Planner

- Dedicated view for planned destinations.
- Organise upcoming trips.
- Display planned destinations in chronological order.

### Wishlist

- Maintain a collection of future travel destinations.
- Update destination status as travel plans develop.

### Favourites

- Add and remove favourite destinations.
- Dedicated favourites page.
- Assign low, medium or high priorities.
- Add and edit personal notes.
- Prevent duplicate favourites.
- Automatically remove associated favourite references when a destination is deleted.

### Authentication

- User registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected frontend and backend routes.
- User-specific destination and favourite collections.
- Persistent login sessions.
- Secure logout and query cache clearing.

### User Interface

- Custom Material UI theme.
- Consistent teal colour scheme.
- Responsive navigation sidebar.
- Mobile navigation drawer.
- Loading indicators and error messages.
- Confirmation dialogs.
- Image fallback components.
- Reusable React components.

---

## 3. Technology Stack

| Technology | Purpose |
|------------|---------|
| React | Frontend development |
| Vite | Frontend development and build tooling |
| Material UI | User interface and responsive design |
| React Router | Client-side navigation |
| React Context | Authentication and favourites state |
| TanStack React Query | API requests and server state management |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Persistent database storage |
| Mongoose | Database modelling and validation |
| JSON Web Tokens | Authentication |
| bcrypt | Password hashing |
| dotenv | Environment configuration |
| Postman | API testing |
| ESLint | Frontend code quality |
| Git and GitHub | Version control |

---

## 4. Application Architecture

MyAtlas follows a full-stack MERN architecture with separate frontend and backend applications.

```text
React Frontend
    |
    | React Context
    | TanStack React Query
    |
    | HTTP / JSON / JWT
    |
Express REST API
    |
    | Authentication Middleware
    | Business Logic
    | Mongoose Models
    |
MongoDB Database
```

The frontend communicates with the Express REST API through reusable API functions. Protected requests include a JWT in the Authorization header.

The backend verifies authentication, enforces resource ownership, validates submitted data and communicates with MongoDB through Mongoose.

---

## 5. Project Structure

```text
MyAtlas/
├── myatlas-api/
│   ├── api/
│   │   ├── destinations/
│   │   ├── favourites/
│   │   └── users/
│   ├── authenticate/
│   ├── db/
│   ├── .env.example
│   ├── index.js
│   └── package.json
│
├── myatlas-app/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── contexts/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── theme/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 6. Installation and Setup

### Prerequisites

Ensure the following are installed:

- Node.js and npm
- MongoDB Community Server
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/Nbrauner2005/MyAtlas.git
cd MyAtlas
```

### Step 2: Configure the Backend

```bash
cd myatlas-api
npm install
```

Create a `.env` file using `.env.example` as a template.

```env
PORT=8080
MONGO_DB=mongodb://localhost:27017/myatlas
JWT_SECRET=replace_with_your_own_secure_secret
```

Generate a secure JWT secret using:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Replace the placeholder JWT secret with the generated value.

### Step 3: Start MongoDB

Ensure the local MongoDB service is running.

Alternatively, start MongoDB manually if required by your installation:

```bash
mongod
```

### Step 4: Start the Backend

From the `myatlas-api` directory:

```bash
npm run dev
```

The backend will be available at:

http://localhost:8080

### Step 5: Configure the Frontend

Open a separate terminal from the main repository directory:

```bash
cd myatlas-app
npm install
```

Create a `.env` file using `.env.example` as a template.

```env
VITE_API_URL=http://localhost:8080/api
```

### Step 6: Start the Frontend

```bash
npm run dev
```

Open the local URL displayed by Vite, normally:

http://localhost:5173

### Step 7: Create an Account

Register a new account through the application and log in to begin managing your personal travel collection.

---

## 7. REST API Documentation

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/users?action=register | Register a new user |
| POST | /api/users?action=authenticate | Authenticate a user and return a JWT |

### Destinations

All destination endpoints require authentication.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/destinations | Retrieve user destinations |
| GET | /api/destinations/:id | Retrieve a specific destination |
| POST | /api/destinations | Create a destination |
| PUT | /api/destinations/:id | Update a destination |
| DELETE | /api/destinations/:id | Delete a destination |

### Filtering

The destination API supports filtering through query parameters.

```text
GET /api/destinations?status=visited
GET /api/destinations?status=planned
GET /api/destinations?status=wishlist
GET /api/destinations?country=Spain
GET /api/destinations?status=visited&country=Spain
```

### Favourites

All favourite endpoints require authentication.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/favourites | Retrieve user favourites |
| POST | /api/favourites | Add a destination to favourites |
| PUT | /api/favourites/:id | Update favourite notes and priority |
| DELETE | /api/favourites/:id | Remove a favourite |

The favourites feature is implemented as a dedicated REST resource, providing full CRUD functionality for the user's saved list.

### Authentication Header

Protected API requests require:

```text
Authorization: Bearer <JWT_TOKEN>
```

---

## 8. Database Design

The application uses MongoDB with Mongoose schemas to manage persistent data.

### User Model

- Username
- Hashed password
- Favourites array
- Created and updated timestamps

### Destination Model

- Name
- Country
- Description
- Activities array
- Travel status
- Arrival date
- Departure date
- Rating
- Image URL
- User reference
- Created and updated timestamps

### Favourite Subdocument

Each favourite is stored within the user's favourites array.

- Destination reference
- Personal notes
- Priority
- Date added

### Relationships

Each destination contains an ObjectId reference to its owner.

Each favourite contains an ObjectId reference to an existing destination.

Mongoose population is used to retrieve destination information associated with favourites.

### Custom Validation

The database and API enforce several validation rules:

- Destination name and country are required.
- Travel status must be visited, planned or wishlist.
- Departure dates cannot precede arrival dates.
- Visited destinations cannot have future arrival dates.
- Only visited destinations can have ratings.
- Ratings must be between 1 and 5.
- Usernames must be unique.
- Passwords must contain at least eight characters.
- Favourite notes cannot exceed 500 characters.
- Favourite priorities must be low, medium or high.

---

## 9. Authentication and Security

Several security measures have been implemented:

- Password hashing using bcrypt with 12 salt rounds.
- Password hashes excluded from normal user queries.
- JWT authentication with a 24-hour expiration period.
- Restricted JWT verification algorithm.
- Authentication middleware for protected endpoints.
- Resource ownership checks for destinations and favourites.
- Request field whitelisting.
- Query parameter validation.
- Duplicate username and favourite prevention.
- Centralised API error handling.
- Environment variables for sensitive configuration.
- Authentication cache clearing during login and logout.

Actual `.env` files are excluded from version control.

Example environment files are provided to support local installation without exposing sensitive credentials.

---

## 10. React State Management and API Integration

React Context is used to manage authentication and favourites across the application.

### Authentication Context

The authentication context manages:

- Authentication tokens.
- Current username.
- Login and registration.
- Authentication status.
- Logout.

### Favourites Context

The favourites context provides:

- Access to the user's favourites.
- Favourite status checking.
- Adding and removing favourites.
- Updating notes and priorities.
- Shared favourite functionality across pages.

### TanStack React Query

TanStack React Query is used to manage server state through:

- useQuery for retrieving destinations and favourites.
- useMutation for creating, updating and deleting data.
- Query invalidation following successful mutations.
- Loading and error states.
- User-specific query keys.
- Cache clearing when authentication changes.

---

## 11. Testing

The application was tested throughout development using Postman and manual frontend testing.

### Backend Testing

- User registration and authentication.
- Duplicate username prevention.
- Invalid and expired JWT handling.
- Protected endpoint access.
- Destination CRUD operations.
- Destination filtering.
- Custom database validation.
- User-specific resource access.
- Favourites CRUD operations.
- Duplicate favourite prevention.
- Favourite reference cleanup.

### Frontend Testing

- Registration and login forms.
- Protected page navigation.
- Session persistence.
- Destination creation and editing.
- Destination deletion.
- Search and filtering.
- Travel journal, planner and wishlist.
- Favourite creation and removal.
- Favourite notes and priority updates.
- Responsive navigation.
- Image previews and fallback images.
- Error and loading states.

### Code Quality

The frontend was checked using:

```bash
npm run lint
npm run build
```

The production build completed successfully, and ESLint errors identified during development were resolved.

---

## 12. Known Limitations and Future Improvements

MyAtlas was developed primarily as a locally hosted academic application.

Potential future improvements include:

- Interactive destination maps.
- Direct image uploads.
- Travel budget management.
- Detailed itinerary planning.
- Integration with external travel APIs.
- Automated frontend and backend test suites.
- Production deployment.
- Authentication rate limiting.
- Improved token storage and revocation.
- Database transactions for multi-document operations.
- Frontend bundle-size optimisation.

---

## 13. Development Tools and AI Assistance

Git and GitHub were used throughout development to maintain version control and record incremental changes.

ChatGPT was used during development for planning, implementation assistance, debugging, technical explanations and code review.

A separate AI use declaration and reflection accompanies the assignment submission.

---

## 14. Author

**Nathan Brauner**

Software Systems Development — Year 4  
South East Technological University

Web App Development 2 — CA2  
Academic Year 2026/2027

GitHub: https://github.com/Nbrauner2005

---

**MyAtlas — Your World. Your Journey.**

