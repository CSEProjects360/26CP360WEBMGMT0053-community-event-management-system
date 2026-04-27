# Module Description

Community Event Management System is divided into modules so each part of the system has a clear responsibility.

## Core Modules

- Dashboard: Shows Community Event Beneficiaries, Community Event Volunteers, Community Event Donations, Community Event Requests, and Community Event Campaigns statistics, insight panels, and domain workflow status.
- Community Event Beneficiaries: Manages community event beneficiaries with community event beneficiary code, community event beneficiary name, community event category, ngo & community management owner, community event beneficiary status, community event beneficiary code, community event need type, community event location.
- Community Event Volunteers: Manages community event volunteers with community event volunteer code, community event volunteer name, community event category, ngo & community management owner, community event volunteer status, community event volunteer code, community event skill, community event availability.
- Community Event Donations: Manages community event donations with community event donation code, community event donation name, community event category, ngo & community management owner, community event donation status, community event donation number, community event donor name, community event amount.
- Community Event Requests: Manages community event requests with community event request code, community event request name, community event category, ngo & community management owner, community event request status, community event request number, community event request type, community event priority.
- Community Event Campaigns: Manages community event campaigns with community event campaign code, community event campaign name, community event category, ngo & community management owner, community event campaign status, community event campaign code, community event target amount, community event impact count.
- Register Volunteer: Supports workflow steps such as Capture Profile, Verify Availability, Assign Campaign, Activate Volunteer.
- Record Donation: Supports workflow steps such as Add Donor, Capture Amount, Issue Receipt, Update Fund.
- Resolve Community Request: Supports workflow steps such as Review Request, Assign Volunteer, Deliver Support, Close Request.
- Reports: Provides summary views for Community Event Beneficiaries, Community Event Volunteers, Community Event Donations, Community Event Requests, and Community Event Campaigns and configured workflows.
- Audit Trail: Tracks important actions performed in the system.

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

## Dashboard Statistics

- Active Volunteers
- Total Donations
- Open Requests
- Running Campaigns

## Unique Domain Features

- Register Volunteer: Register Volunteer for community event with clear steps, ownership, and audit-ready status updates.
- Record Donation: Record Donation for community event with clear steps, ownership, and audit-ready status updates.
- Resolve Community Request: Resolve Community Request for community event with clear steps, ownership, and audit-ready status updates.

## Seed Data Theme

- Primary Data: domain records with code, title, description, and status
- People / Owners: staff users and administrators
- Workflows: Register Volunteer, Record Donation, Resolve Community Request
