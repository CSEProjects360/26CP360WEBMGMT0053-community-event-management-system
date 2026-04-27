# Presentation Content

## Project

Community Event Management System

## Slide 1: Title

Community Event Management System

Final Year Major Project using HTML + Tailwind, .NET C#, MySQL, Swagger, Docker, and config-driven generation.

## Slide 2: Problem Statement

Manual handling of Community Event Beneficiaries, Community Event Volunteers, Community Event Donations, Community Event Requests, and Community Event Campaigns causes delays, duplicate entries, weak reporting, and poor tracking in the community event domain.

## Slide 3: Objectives

Provide secure login, domain workflows, analytics dashboard, reports, audit history, seed data, documented APIs, and student-ready project material.

## Slide 4: Existing System

Existing work is usually managed using paper registers, spreadsheets, or disconnected tools with limited validation and reporting.

## Slide 5: Proposed System

Community Event Management System centralizes Community Event Beneficiaries, Community Event Volunteers, Community Event Donations, Community Event Requests, and Community Event Campaigns in one web application with a frontend dashboard, backend REST API, and MySQL storage.

## Slide 6: Technology Stack

Frontend: HTML + Tailwind
Backend: .NET C#
Database: MySQL
API Docs: Swagger
Runtime: Docker Compose

## Slide 7: System Architecture

Browser frontend communicates with the .NET C# API. The API validates requests, applies authentication, stores data in MySQL, and exposes Swagger documentation.

## Slide 8: Modules

- Dashboard
- Community Event Beneficiaries
- Community Event Volunteers
- Community Event Donations
- Community Event Requests
- Community Event Campaigns
- Register Volunteer
- Record Donation
- Resolve Community Request
- Reports
- Audit Trail

## Slide 9: Database Design

The data model includes users, roles, audit logs, and domain collections for Community Event Beneficiaries, Community Event Volunteers, Community Event Donations, Community Event Requests, Community Event Campaigns. Key fields include Community Event Beneficiaries with Community Event Beneficiary Code, Community Event Beneficiary Name, Community Event Category, NGO & Community Management Owner, Community Event Beneficiary Status, Community Event Beneficiary Code, Community Event Need Type, Community Event Location; Community Event Volunteers with Community Event Volunteer Code, Community Event Volunteer Name, Community Event Category, NGO & Community Management Owner, Community Event Volunteer Status, Community Event Volunteer Code, Community Event Skill, Community Event Availability; Community Event Donations with Community Event Donation Code, Community Event Donation Name, Community Event Category, NGO & Community Management Owner, Community Event Donation Status, Community Event Donation Number, Community Event Donor Name, Community Event Amount; Community Event Requests with Community Event Request Code, Community Event Request Name, Community Event Category, NGO & Community Management Owner, Community Event Request Status, Community Event Request Number, Community Event Request Type, Community Event Priority; Community Event Campaigns with Community Event Campaign Code, Community Event Campaign Name, Community Event Category, NGO & Community Management Owner, Community Event Campaign Status, Community Event Campaign Code, Community Event Target Amount, Community Event Impact Count.

## Slide 10: Screenshots Placeholder

Use screenshots from docs/screenshots: login page, dashboard, management pages, reports, audit log, and Swagger.

## Slide 11: Testing

Testing includes backend build, frontend build, Docker config, migration, seed, health endpoint, Swagger endpoint, login API, CRUD smoke test, browser smoke test, screenshots, and uniqueness validation.

## Slide 12: Future Scope

- Register Volunteer: Register Volunteer for community event with clear steps, ownership, and audit-ready status updates.
- Record Donation: Record Donation for community event with clear steps, ownership, and audit-ready status updates.
- Resolve Community Request: Resolve Community Request for community event with clear steps, ownership, and audit-ready status updates.
- PDF/Excel export
- role-based permissions
- email/SMS notifications
- advanced analytics

## Slide 13: Conclusion

Community Event Management System is major-project ready because it includes working code, workflows, analytics scope, seed data, Docker setup, validation, browser testing, screenshots, config-driven project material, and complete submission documentation.
