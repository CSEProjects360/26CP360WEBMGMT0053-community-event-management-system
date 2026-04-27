# ER Diagram

This ER diagram describes the main database relationships for Community Event Management System.

```mermaid
erDiagram
  USERS ||--o{ AUDIT_LOGS : performs
  USERS ||--o{ DOMAIN_ITEMS : manages
  DOMAIN_ITEMS ||--o{ AUDIT_LOGS : tracks
  USERS {
    uuid id
    string name
    string email
    string role
  }
  DOMAIN_ITEMS {
    uuid id
    string entityName
    json payload
    string status
  }
  AUDIT_LOGS {
    uuid id
    string action
    string entity
    datetime createdAt
  }
```

## Domain Mapping

The data model includes users, roles, audit logs, and domain collections for Community Event Beneficiaries, Community Event Volunteers, Community Event Donations, Community Event Requests, Community Event Campaigns. Key fields include Community Event Beneficiaries with Community Event Beneficiary Code, Community Event Beneficiary Name, Community Event Category, NGO & Community Management Owner, Community Event Beneficiary Status, Community Event Beneficiary Code, Community Event Need Type, Community Event Location; Community Event Volunteers with Community Event Volunteer Code, Community Event Volunteer Name, Community Event Category, NGO & Community Management Owner, Community Event Volunteer Status, Community Event Volunteer Code, Community Event Skill, Community Event Availability; Community Event Donations with Community Event Donation Code, Community Event Donation Name, Community Event Category, NGO & Community Management Owner, Community Event Donation Status, Community Event Donation Number, Community Event Donor Name, Community Event Amount; Community Event Requests with Community Event Request Code, Community Event Request Name, Community Event Category, NGO & Community Management Owner, Community Event Request Status, Community Event Request Number, Community Event Request Type, Community Event Priority; Community Event Campaigns with Community Event Campaign Code, Community Event Campaign Name, Community Event Category, NGO & Community Management Owner, Community Event Campaign Status, Community Event Campaign Code, Community Event Target Amount, Community Event Impact Count.

## Entity Field Summary

- Community Event Beneficiaries: Community Event Beneficiary Code, Community Event Beneficiary Name, Community Event Category, NGO & Community Management Owner, Community Event Beneficiary Status, Community Event Beneficiary Code, Community Event Need Type, Community Event Location
- Community Event Volunteers: Community Event Volunteer Code, Community Event Volunteer Name, Community Event Category, NGO & Community Management Owner, Community Event Volunteer Status, Community Event Volunteer Code, Community Event Skill, Community Event Availability
- Community Event Donations: Community Event Donation Code, Community Event Donation Name, Community Event Category, NGO & Community Management Owner, Community Event Donation Status, Community Event Donation Number, Community Event Donor Name, Community Event Amount
- Community Event Requests: Community Event Request Code, Community Event Request Name, Community Event Category, NGO & Community Management Owner, Community Event Request Status, Community Event Request Number, Community Event Request Type, Community Event Priority
- Community Event Campaigns: Community Event Campaign Code, Community Event Campaign Name, Community Event Category, NGO & Community Management Owner, Community Event Campaign Status, Community Event Campaign Code, Community Event Target Amount, Community Event Impact Count
