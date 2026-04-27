# Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class CommunityEventBeneficiary {
    +beneficiaryCode
    +name
    +category
    +ownerName
    +status
    +beneficiaryCode
  }
  class CommunityEventVolunteer {
    +volunteerCode
    +name
    +category
    +ownerName
    +status
    +volunteerCode
  }
  class CommunityEventDonation {
    +donationCode
    +name
    +category
    +ownerName
    +status
    +donationNo
  }
  class CommunityEventRequest {
    +requestCode
    +name
    +category
    +ownerName
    +status
    +requestNo
  }
  class CommunityEventCampaign {
    +campaignCode
    +name
    +category
    +ownerName
    +status
    +campaignCode
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }
  CommunityEventBeneficiary --> CommunityEventVolunteer
  CommunityEventBeneficiary --> CommunityEventDonation
  CommunityEventBeneficiary --> CommunityEventRequest
  CommunityEventBeneficiary --> CommunityEventCampaign
  User --> AuditLog
```
