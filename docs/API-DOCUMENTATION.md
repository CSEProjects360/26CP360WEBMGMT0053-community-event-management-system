# API Documentation

The backend exposes REST APIs for Community Event Management System. Swagger documentation is available at:

```txt
http://localhost:18080/api/docs
```

## Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Login and receive an access token |

## Common APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check backend health |
| GET | `/api/dashboard/stats` | Fetch dashboard statistics |
| GET | `/api/reports/summary` | View report summary |
| GET | `/api/audit-log` | View audit history |

## Domain APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/domain/CommunityEventBeneficiary` | List Community Event Beneficiaries |
| POST | `/api/domain/CommunityEventBeneficiary` | Create Community Event Beneficiaries entry |
| GET | `/api/domain/CommunityEventVolunteer` | List Community Event Volunteers |
| POST | `/api/domain/CommunityEventVolunteer` | Create Community Event Volunteers entry |
| GET | `/api/domain/CommunityEventDonation` | List Community Event Donations |
| POST | `/api/domain/CommunityEventDonation` | Create Community Event Donations entry |
| GET | `/api/domain/CommunityEventRequest` | List Community Event Requests |
| POST | `/api/domain/CommunityEventRequest` | Create Community Event Requests entry |
| GET | `/api/domain/CommunityEventCampaign` | List Community Event Campaigns |
| POST | `/api/domain/CommunityEventCampaign` | Create Community Event Campaigns entry |

## Demo Login

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```
