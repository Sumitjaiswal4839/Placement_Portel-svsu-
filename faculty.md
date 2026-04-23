# Faculty / Admin Portal Features (SVSU Placement Platform)

The Faculty Portal empowers university staff to efficiently manage the placement process, communicate with students, and oversee placement drives.

## Core Features Implemented:

### 1. Faculty Dashboard Overview
* **Quick Statistics:** High-level metrics showing Total Students, Active Drives, and Total Placed Students.
* **Verified Workflow Badge:** Indicates that the faculty member has been approved by the root admin.
* **Global Theme Control:** Seamless integration with the platform's Light/Dark mode toggle.

### 2. Communication Hub (Broadcast Tool)
* **Mass Messaging:** A dedicated interface to draft messages and announcements.
* **Smart Filtering:** Options to target specific groups (e.g., "All Final Year", "CS/IT Dept Only", "Eligible for TCS").
* **WhatsApp Integration:** A specialized "Broadcast via WhatsApp" feature that visually simulates sending instant messages to student cohorts.

### 3. Placement Drive Management (Firebase Connected)
* **Create New Drives:** A comprehensive form to add new companies to the platform.
* **Detailed Input Fields:** Collects Company Name, Role, Package/Stipend, Location, Eligibility criteria, and Required Skills.
* **Real-time Database:** Directly saves new drives to the Firebase `jobs` collection, which instantly reflects on the Student Portal and HomePage.

### 4. Mentorship & Session Management
* **Pending Requests:** UI to review and approve 1-on-1 mentorship requests from students.
* **Video Integration:** Links to start Google Meet or Zoom sessions directly from the dashboard.

### 5. Secure Authentication & Authorization
* **Role-Based Access:** Requires an official `@svsu.ac.in` email to register.
* **Admin Approval Workflow:** New faculty signups are assigned a `pending_faculty` role and must be approved by the root admin before accessing the dashboard.
