# **App Name**: CircuLite Dashboard

## Core Features:

- User Authentication: Allow business users and admins to log in securely via email/password or Google Sign-In.
- Dashboard Overview (Business User): Display key metrics like total items processed, circularity percentage, active batches, and a chart of repaired/reused/recycled/repurposed items over time.
- Batch Management: Enable users to view batch details and admins to update item statuses within batches.
- Reporting: Generate and display reports with key metrics for each business. The user can view details about a report with counts per category (repaired, reused, recycled, repurposed).
- Admin Overview: Provide an overview of all businesses, their subscription plans, and active batches for admin users, filterable by name or city.
- Data Storage: Store all app data into the Cloud Firestore database
- Circularity Forecaster: Provide circularity suggestions based on repair, reuse, recycle and repurpose data for specific industries. The suggestions provided are based on analyzing trends within similar data sets. The forecast acts as a tool providing insights.

## Style Guidelines:

- Primary color: Deep blue (#293B5F) to convey trust and reliability.
- Background color: Very light gray (#F0F4F8), near white, to maintain a clean and airy feel.
- Accent color: Muted teal (#3D5A80) to add a touch of sophistication and highlight interactive elements.
- Body and headline font: 'Inter' (sans-serif) for a modern and neutral look.
- Use simple, outline-style icons to represent different categories and statuses.
- Employ a clean, card-based layout to present data clearly and concisely. Utilize a sidebar for main navigation.
- Incorporate subtle animations for loading states and transitions to enhance user experience.