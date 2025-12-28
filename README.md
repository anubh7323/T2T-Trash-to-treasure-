# T2T — Trash to Treasure

**T2T** is a sustainability-focused e-commerce platform that promotes a circular economy. Users can buy, sell, or recycle used products. The platform connects eco-conscious recyclers, small sellers, and buyers in a rustic, cool digital environment.

## 🚀 Tech Stack

### Frontend
- **Framework**: React.js (Vite)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Context API
- **Routing**: React Router
- **Analytics**: Chart.js / Recharts

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB + Mongoose
- **Auth**: JWT + RBAC (Customer, Seller, Admin)
- **Email**: Nodemailer

## 🛠 Features
- **User Roles**: Customer, Seller, Admin.
- **Product Management**: Listings for Used/Recyclable items.
- **Order System**: Inventory tracking with MongoDB Transactions.
- **Analytics Dashboard**: Visual insights for admins.
- **Sustainability Focus**: Encouraging waste reduction.

## 📦 Installation

1. **Clone the repo**
   ```bash
   git clone <repo-url>
   cd t2t-trash-to-treasure
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   # Create .env file with MONGO_URI, JWT_SECRET, etc.
   npm start
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
