# ✅ PROJECT TASK LIST

---

## 🔧 BACKEND TASKS

### 1. **Order Management**
- **Issue**: Latest orders not showing in Admin Order Management panel.
- **Action**: Fix the API to return latest orders.

### 2. **Order Details – Get Image**
- **Issue**: API not returning product images for Order ID Details.
- **Action**: Ensure image URLs are sent in the response.

### 3. **Admin Dashboard**
- **Issues**:
  - Profile and Notification Toggle not implemented.
  - Notifications like *"New product added"* not showing in header.
- **Action**: Add toggle logic and backend support for notifications.

### 4. **Webhook on Chat**
- **Action**: Implement webhook for chat events.

### 5. **Limited Deals**
- **Issue**: Limited Deals section returning empty, but products exist.
- **Action**: Fix data fetching logic in backend API.

### 6. **Bulk Upload (Admin Products)**
- **Issue**:
  - CSV file not generated for download.
  - Bulk upload functionality not working.
- **Actions**:
  - Generate latest CSV file for product bulk upload.
  - Place it in the `/public` folder for download.
  - Fix backend upload endpoint to accept and process CSV.

---

## 🎨 FRONTEND TASKS

### 1. **AI Chatbot – Admin Panel**
- **Path**: `/admin/dashboard/chatbot`
- **Issues**:
  - Backend not sending all required data (previous chats, total conversations, qualified leads).
  - Only training data is available.
- **Remaining Tasks**:
  - Fetch complete chatbot data.
  - Implement Add/Edit/Delete for training data.

### 2. **Admin Dashboard & Analytics**
- **Paths**: 
  - `/admin/dashboard`
  - `/admin/dashboard/analytics`
- **Issue**: Missing data for overview and analytics.
- **Reason**: API data not yet integrated.
- **Action**: Fetch and bind all necessary analytics/overview data from backend.

### 3. **Category & Product Listing**
- **Task**: Add categories and products according to catalog provided by Admin.
- **Note**: This task is **not only for frontend**, involve the team as needed.
- **Action**: Coordinate with backend and design teams to complete it.

### 4. **Signup / Login (Google & Facebook Auth)**
- **Paths**:
  - `/login`
  - `/signup`
- **Issues**:
  - **Google**: Callback issue from backend.
  - **Facebook**: Not implemented in backend yet.
- **Action**: Blocked until backend fixes are done.

---

## 📌 NOTES
- Please **coordinate with the backend team** for missing data and endpoints.
- Tasks marked as blocked should be tracked but are dependent on backend fixes.
- Let the **team lead know if you’re overloaded**, and reassign tasks accordingly.
