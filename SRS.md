# Software Requirements Specification (SRS)
## Budget Tracker Application (Frontend Only)

## 1. Introduction

### 1.1 Purpose 
This SRS deccribes the requirements and behaviour of the budget tracker Application Built entirely using HTML,CSS, and JavaScrpit. It defines the system functionality, constrains, ,and features.
This SRS deccribes the requirements and behaviour of the budget tracker Application Built entirely using HTML,CSS, and JavaScrpit. It defines the system functionality, constrains, ,and features.

### 1.2 Scope
The application allows users to:
- Add incomee and expense transactions
- View history
- Calculate totals
- Delete transactions

There is **no backend**, **no server**, and **no API**. Data exits only in the browser during usage.

### 1.3 Definitions
- **Transctions:** A financial Entry 
- **Income:** Money Added
- **Expense:** Money removed
- **Balance:** income minus Expense

## 2. Overall Description

### 2.1 Product Perspective
The application is a standalonw client-side web app. All data exists tempoarily in Javascript variables and resets on refresh

### 2.2 Product Functions
- Add transaction
- View transaction history
- Calculate totals
- Delete transactions

### 2.3 User Characteristics
Suitable for any user with basic financial knowledge.

### 2.4 Constraints
- No backend, no API
- Data is temporary (lost on refresh)
- Only HTML, CSS, JavaScript

### 2.5 Assumptions
User enters valid numbers or any numeric Value.

## 3. Functional Requirements
### **FR-1 Add Transaction**
- Inputs: description, type, amount
- The system validates the inputs and updates totals

### **FR-2 Display Transaction History**
- Shows description, amount, type.
- income appears in green; expenses apperars in red.

### **FR-3 Calculate Totals**
- Automatically updates total income, total expenses and balance.

### **FR-4 Delete Transaction**
- User can remove transactions; totals are recalculated.

### **FR-5 Input Validation**
- Prevent empty or invalid inputs.

## 4. Non-Functional Requirements

### 4.1 Performance
- UI loads fsat; updates instantly.

### 4.2 Usability
- Simple, Morden , responsive user interface.

### 4.3 Reliability
- Handles invalid sensitive data stored.

### 4.4 Sercurity
- No Sensitive data is stored.

### 4.5 Assumptions
- The code is modular and easy to update.


## 5. System Models
### 5.1 Use Case Summary
- Add transaction -> UI updates
- Deletes transaction -> totals recalc
- View totals -> system displays computed values

### 5.2 Data Model (Tempoarary Javascrpit Object)
{
"id": "uuid",
"description": "Salary",
"amount": 500,
"type": "income",
"date": "2025-11-20T10:15"
}

### 6. Future Enhancements
- LocalStorage
- Categories
- Charts
- Export to CSV/PDF
- backend integration

## 7. Conclusion
This  SRS descrines all functional and non-functional requirements for the frontend-only Budget Tracker App using HTML, CSS, and JavaScript.
