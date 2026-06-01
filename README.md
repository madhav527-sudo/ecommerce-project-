# MadCart – Shop Smart. Shop MadCart.

Production-ready full-stack e-commerce platform with React, Node.js, MongoDB, and Python DSA algorithms.

## Stack

| Layer | Technologies |
|-------|--------------|
| Frontend | React 18, Redux Toolkit, React Router, Vite |
| Backend | Node.js, Express.js, Socket.io |
| Database | MongoDB (Mongoose) |
| Algorithms | Python 3 (Trie, Graph, Quick/Merge Sort) |
| Auth | JWT, bcrypt, Google OAuth, OTP |
| Payments | Razorpay, UPI, COD |

## Project Structure

```
madcart/
├── frontend/          # React SPA
├── backend/           # Express API
├── python-algorithms/ # DSA microservices
└── database/          # Seed scripts & docs
```

## Quick Start

### Prerequisites

- Node.js 18+
- MongoDB 6+
- Python 3.10+

### 1. Environment

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Edit `backend/.env` with your MongoDB URI, JWT secret, Razorpay keys, and Google OAuth credentials.

### 2. Backend

```bash
cd backend
npm install
npm run seed          # Seed categories & 140 products
npm run dev
```

API runs at `http://localhost:5000`

### 3. Python Algorithms

```bash
cd python-algorithms
pip install -r requirements.txt
python api_server.py   # Port 8000
```

### 4. Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs at `http://localhost:5173`

## Default Accounts

After seeding:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@madcart.com | Admin@123 |
| User | demo@madcart.com | Demo@123 |

## API Overview

- `POST /api/auth/register` – Register
- `POST /api/auth/login` – Login
- `POST /api/auth/otp/send` – Send OTP
- `GET /api/products` – List products (pagination, filters)
- `POST /api/search` – Trie-powered search
- `GET /api/recommendations` – Graph recommendations
- `POST /api/orders` – Create order
- `POST /api/payments/razorpay/create` – Razorpay order

## Deployment

### Backend (Render / Railway)

- Set `NODE_ENV=production`
- Configure MongoDB Atlas URI
- Set all env vars from `.env.example`

### Frontend (Vercel / Netlify)

- `VITE_API_URL=https://your-api.com`
- `npm run build` → deploy `dist/`

### Python Service

- Deploy `python-algorithms/api_server.py` on any Python host
- Set `PYTHON_API_URL` in backend `.env`

## Theme

- Primary: `#111111`
- Secondary: `#F5F5F5`
- Accent: `#E5E5E5`
- Buttons: `#000000`
- Text: `#222222`

## License

MIT
