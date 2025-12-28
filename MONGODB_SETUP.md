# MongoDB Atlas Setup Guide for T2T

## Quick Setup Steps

### 1. Create MongoDB Atlas Account
1. Go to [https://www.mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register)
2. Sign up for a free account (M0 Sandbox - FREE tier)

### 2. Create a Cluster
1. After login, click **"Build a Database"**
2. Choose **FREE** tier (M0 Sandbox)
3. Select your preferred cloud provider & region
4. Click **"Create"** (this takes 2-3 minutes)

### 3. Configure Database Access
1. Go to **"Database Access"** in the left sidebar
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Set username (e.g., `t2t_user`) and password (remember this!)
5. User Privileges: **"Atlas Admin"** or **"Read and write to any database"**
6. Click **"Add User"**

### 4. Configure Network Access
1. Go to **"Network Access"** in the left sidebar
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (0.0.0.0/0) - for development only
4. Click **"Confirm"**

### 5. Get Connection String
1. Go to **"Database"** in the left sidebar
2. Click **"Connect"** on your cluster
3. Choose **"Connect your application"**
4. Copy the connection string (looks like):
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. Replace `<username>` with your database username
6. Replace `<password>` with your database password
7. Add `/t2t_db` before the `?` to specify the database name

### Example Connection String:
```
mongodb+srv://t2t_user:myPassword123@cluster0.ab1cd.mongodb.net/t2t_db?retryWrites=true&w=majority
```

## Update Your .env File
Once you have your connection string, I'll update the `.env` file with it.
