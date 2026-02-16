# GST Invoice & Billing SaaS -- Frontend UI PRD

**Version:** 1.0\
**Scope:** Frontend UI with dummy data only\
**Theme:** Light theme\
**Framework Target:** Next.js + TailwindCSS + shadcn/ui

------------------------------------------------------------------------

# 1. Objective

Design and develop a modern, sleek, professional SaaS frontend for GST
Invoice & Billing with focus on:

-   Invoice creation & management
-   GST, TDS, TCS tax calculation UI
-   Billing dashboard with charts & statistics
-   Accounting overview

This frontend will use mock/dummy data only and will be production-ready
for backend integration later.

------------------------------------------------------------------------

# 2. Target Users

-   Small business owners
-   Freelancers
-   Agencies
-   GST‑registered businesses

UX Goals:

-   Clean
-   Fast
-   Professional
-   Easy to use

------------------------------------------------------------------------

# 3. Design System

## Colors

Primary: `#2563EB`\
Background: `#F8FAFC`\
Card: `#FFFFFF`\
Text Primary: `#0F172A`\
Text Secondary: `#64748B`\
Border: `#E2E8F0`\
Success: `#16A34A`\
Danger: `#DC2626`\
Warning: `#D97706`

## Typography

Font: Inter

Sizes:

-   Page Title: 24px
-   Section Title: 18px
-   Body: 14px
-   Small Text: 12px

## Style

-   Light theme
-   Minimal design
-   Soft shadows
-   Rounded corners (10px)
-   Clean spacing

------------------------------------------------------------------------

# 4. Application Layout

Structure:

Sidebar (collapsible)\
Topbar\
Main Content Area

Sidebar Menu:

-   Dashboard
-   Invoices
-   Accounting
-   Customers
-   Settings

------------------------------------------------------------------------

# 5. Module 1: Dashboard

## Stats Cards

-   Total Revenue
-   Total Invoices
-   Pending Amount
-   Paid Amount

## Charts

-   Revenue Trend (Line Chart)
-   Invoice Status (Pie Chart)
-   Tax Summary (Bar Chart)

## Recent Invoices Table

Columns:

-   Invoice Number
-   Customer
-   Amount
-   Status
-   Date

------------------------------------------------------------------------

# 6. Module 2: Invoices

## Invoice List Page

Features:

-   Table view
-   Search
-   Filters
-   Create Invoice button

Columns:

-   Invoice Number
-   Customer
-   Date
-   Amount
-   Tax
-   Total
-   Status

Actions:

-   View
-   Edit
-   Delete

------------------------------------------------------------------------

## Create Invoice Page

Sections:

Customer Section: - Customer dropdown - Add new customer

Invoice Details: - Invoice number - Invoice date - Due date

Line Items:

-   Item Name
-   Quantity
-   Rate
-   Discount
-   GST %
-   Total

Tax Options:

-   GST
-   TDS toggle
-   TCS toggle

Summary:

-   Subtotal
-   GST
-   TDS
-   TCS
-   Total

Buttons:

-   Save Invoice
-   Save Draft
-   Cancel

------------------------------------------------------------------------

## Invoice View Page

Displays:

-   Business info
-   Customer info
-   Items table
-   Tax breakdown
-   Total

Actions:

-   Edit
-   Download PDF (UI only)
-   Mark Paid

------------------------------------------------------------------------

# 7. Module 3: Accounting

## Overview Page

Cards:

-   Total Receivable
-   Total Collected
-   GST Payable
-   TDS Deducted

## Transactions Table

Columns:

-   Invoice
-   Customer
-   Amount
-   GST
-   TDS
-   TCS
-   Status
-   Date

## Tax Summary

Charts:

-   GST collected monthly
-   TDS deducted monthly
-   TCS collected monthly

------------------------------------------------------------------------

# 8. Required Components

## UI Components

Buttons: - Primary - Secondary - Danger

Inputs: - Text - Number - Date - Dropdown

Tables: - Data tables

Cards: - Stats cards

Charts: - Line chart - Bar chart - Pie chart

Badges: - Paid - Pending - Draft

Modals: - Add customer

------------------------------------------------------------------------

# 9. Dummy Data Requirements

Invoices: 50 records\
Customers: 20 records\
Revenue: Monthly data\
Tax: GST, TDS, TCS

------------------------------------------------------------------------

# 10. Responsive Requirements

Support:

-   Desktop (Primary)
-   Tablet
-   Mobile

Sidebar collapses on mobile.

------------------------------------------------------------------------

# 11. Recommended Tech Stack

Framework: Next.js (App Router)\
Styling: TailwindCSS\
UI: shadcn/ui\
Charts: Recharts\
Table: TanStack Table\
State: Zustand\
Icons: Lucide Icons

------------------------------------------------------------------------

# 12. Folder Structure

    /app
      /dashboard
      /invoices
      /accounting

    /components
      /ui
      /charts
      /tables

    /data
      invoices.ts
      customers.ts

    /layout
      sidebar.tsx
      header.tsx

------------------------------------------------------------------------

# 13. MVP Screens

Required Screens:

-   Dashboard
-   Invoice List
-   Create Invoice
-   View Invoice
-   Accounting Overview
-   Transactions List

------------------------------------------------------------------------

# 14. Success Criteria

UI must be:

-   Professional
-   Modern
-   Clean
-   Fast
-   Comparable to Stripe / Zoho / Vercel dashboards

------------------------------------------------------------------------

# End of PRD
