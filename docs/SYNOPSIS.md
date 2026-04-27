# Synopsis

## Project Title

Community Event Management System

## Project Category

Management

## Synopsis

Community Event Management System is a web-based management system designed to help users manage Community Event Beneficiaries, Community Event Volunteers, Community Event Donations, Community Event Requests, and Community Event Campaigns through a secure dashboard, structured CRUD workflows, reports, and audit history.

The project uses the Student Project Factory management template and adapts it for the community event domain. It includes domain-specific modules, sample seed data, dashboard statistics, API documentation, and demo credentials so students can run and explain the project confidently.

## Main Features

- Register Volunteer: Register Volunteer for community event with clear steps, ownership, and audit-ready status updates.
- Record Donation: Record Donation for community event with clear steps, ownership, and audit-ready status updates.
- Resolve Community Request: Resolve Community Request for community event with clear steps, ownership, and audit-ready status updates.

## Main Modules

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

## Technology Stack

- Frontend: HTML + Tailwind
- Backend: .NET C#
- Database: MySQL
- API Docs: Swagger
- Runtime: Docker Compose

## Domain Entities

- Community Event Beneficiaries: Community Event Beneficiary Code, Community Event Beneficiary Name, Community Event Category, NGO & Community Management Owner, Community Event Beneficiary Status, Community Event Beneficiary Code, Community Event Need Type, Community Event Location
- Community Event Volunteers: Community Event Volunteer Code, Community Event Volunteer Name, Community Event Category, NGO & Community Management Owner, Community Event Volunteer Status, Community Event Volunteer Code, Community Event Skill, Community Event Availability
- Community Event Donations: Community Event Donation Code, Community Event Donation Name, Community Event Category, NGO & Community Management Owner, Community Event Donation Status, Community Event Donation Number, Community Event Donor Name, Community Event Amount
- Community Event Requests: Community Event Request Code, Community Event Request Name, Community Event Category, NGO & Community Management Owner, Community Event Request Status, Community Event Request Number, Community Event Request Type, Community Event Priority
- Community Event Campaigns: Community Event Campaign Code, Community Event Campaign Name, Community Event Category, NGO & Community Management Owner, Community Event Campaign Status, Community Event Campaign Code, Community Event Target Amount, Community Event Impact Count

## Domain Workflows

- Register Volunteer: Capture Profile -> Verify Availability -> Assign Campaign -> Activate Volunteer
- Record Donation: Add Donor -> Capture Amount -> Issue Receipt -> Update Fund
- Resolve Community Request: Review Request -> Assign Volunteer -> Deliver Support -> Close Request

## Demo Access

```txt
Email: admin@example.com
Password: Admin@123
```
