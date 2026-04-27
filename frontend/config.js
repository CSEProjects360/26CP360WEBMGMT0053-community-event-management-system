window.PROJECT_CONFIG = {
  "projectName": "community-event-management-system",
  "displayName": "Community Event",
  "shortDescription": "Community Event for ngo & community workflows, dashboard tracking, domain records, reports, and audit history.",
  "longDescription": "A student-ready community event generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation.",
  "targetUsers": [
    "NGO Admin",
    "Volunteer Coordinator",
    "Donor Manager",
    "Community Worker"
  ],
  "useCases": [
    "Manage community event beneficiaries for Community Event",
    "Track community event volunteers and operational ownership",
    "Run register volunteer workflow",
    "Generate community event reports and audit history"
  ],
  "projectCategory": "web",
  "projectCategoryName": "Web Application",
  "category": "Management",
  "layoutVariant": "sidebar-ops",
  "visualIdentity": {
    "icon": "HeartHandshake",
    "heroTitle": "Community Event Workspace",
    "heroSubtitle": "Community Event workspace for community event beneficiaries, community event volunteers, community event donations, community event requests, guided workflows, reports, and audit history.",
    "vectorTitle": "Community Event vector dashboard",
    "vectorMotifs": [
      "Community Event Beneficiaries",
      "Community Event Volunteers",
      "Community Event Donations",
      "Community Event Requests",
      "Community Event Campaigns"
    ],
    "badge": "Community Major Project",
    "vectorStyle": "ngo-community-vector"
  },
  "sidebarGroups": [
    {
      "group": "Community Operations",
      "items": [
        {
          "label": "Dashboard",
          "icon": "HeartHandshake",
          "route": "/dashboard",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 1
        },
        {
          "label": "Community Event Beneficiaries",
          "icon": "UsersRound",
          "route": "/community-event-beneficiaries",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 2
        },
        {
          "label": "Community Event Volunteers",
          "icon": "UserRoundCheck",
          "route": "/community-event-volunteers",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 3
        },
        {
          "label": "Community Event Donations",
          "icon": "HandCoins",
          "route": "/community-event-donations",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 4
        },
        {
          "label": "Community Event Requests",
          "icon": "MessageSquareWarning",
          "route": "/community-event-requests",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 5
        },
        {
          "label": "Community Event Campaigns",
          "icon": "Megaphone",
          "route": "/community-event-campaigns",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 6
        },
        {
          "label": "Register Volunteer",
          "icon": "HelpingHand",
          "route": "/community-event-workflows/register-volunteer",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 7
        },
        {
          "label": "Record Donation",
          "icon": "HelpingHand",
          "route": "/community-event-workflows/record-donation",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 8
        },
        {
          "label": "Resolve Community Request",
          "icon": "HelpingHand",
          "route": "/community-event-workflows/resolve-community-request",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 9
        },
        {
          "label": "Reports",
          "icon": "FileText",
          "route": "/reports",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 10
        },
        {
          "label": "Audit Trail",
          "icon": "History",
          "route": "/audit-logs",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 11
        }
      ]
    }
  ],
  "entities": [
    {
      "name": "CommunityEventBeneficiary",
      "plural": "Community Event Beneficiaries",
      "route": "/community-event-beneficiaries",
      "icon": "UsersRound",
      "fields": [
        {
          "name": "beneficiaryCode",
          "label": "Community Event Beneficiary Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Community Event Beneficiary Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Community Event Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "NGO & Community Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Community Event Beneficiary Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "beneficiaryCode",
          "label": "Community Event Beneficiary Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "needType",
          "label": "Community Event Need Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "location",
          "label": "Community Event Location",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Community Event Beneficiaries",
        "createAction": "Add Community Event Beneficiary",
        "intro": "Community Event uses community event beneficiaries to handle community event operations with domain-specific tracking.",
        "searchPlaceholder": "Search community event beneficiaries by code, name, category, owner, or status...",
        "emptyState": "No community event beneficiaries have been added yet.",
        "successMessage": "Community Event Beneficiary saved successfully.",
        "validationMessage": "Please enter valid community event beneficiaries details."
      },
      "seed": [
        {
          "beneficiaryCode": "CEB-2026-0001",
          "name": "Aarav Sharma",
          "category": "Community Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "needType": "Community Operations",
          "location": "Pune",
          "title": "Community Event Donation Request"
        },
        {
          "beneficiaryCode": "CEB-2026-0002",
          "name": "Diya Patel",
          "category": "Community Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "needType": "Community Service",
          "location": "Mumbai",
          "title": "Community Event Community Complaint"
        },
        {
          "beneficiaryCode": "CEB-2026-0003",
          "name": "Rohan Mehta",
          "category": "Community Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "needType": "Community Review",
          "location": "Bengaluru",
          "title": "Community Event Awareness Campaign"
        },
        {
          "beneficiaryCode": "CEB-2026-0004",
          "name": "Ananya Rao",
          "category": "Community Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "needType": "Community Support",
          "location": "Hyderabad",
          "title": "Community Event Volunteer Drive"
        },
        {
          "beneficiaryCode": "CEB-2026-0005",
          "name": "Kabir Singh",
          "category": "Community Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "needType": "Community Operations",
          "location": "Ahmedabad",
          "title": "Community Event Donation Request"
        },
        {
          "beneficiaryCode": "CEB-2026-0006",
          "name": "Isha Nair",
          "category": "Community Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "needType": "Community Service",
          "location": "Jaipur",
          "title": "Community Event Community Complaint"
        },
        {
          "beneficiaryCode": "CEB-2026-0007",
          "name": "Arjun Verma",
          "category": "Community Review",
          "ownerName": "Arjun Verma",
          "status": "Active",
          "needType": "Community Review",
          "location": "Chennai",
          "title": "Community Event Awareness Campaign"
        },
        {
          "beneficiaryCode": "CEB-2026-0008",
          "name": "Meera Iyer",
          "category": "Community Support",
          "ownerName": "Meera Iyer",
          "status": "Pending Review",
          "needType": "Community Support",
          "location": "Kochi",
          "title": "Community Event Volunteer Drive"
        },
        {
          "beneficiaryCode": "CEB-2026-0009",
          "name": "Vivaan Joshi",
          "category": "Community Operations",
          "ownerName": "Vivaan Joshi",
          "status": "Approved",
          "needType": "Community Operations",
          "location": "Indore",
          "title": "Community Event Donation Request"
        },
        {
          "beneficiaryCode": "CEB-2026-0010",
          "name": "Sara Khan",
          "category": "Community Service",
          "ownerName": "Sara Khan",
          "status": "In Progress",
          "needType": "Community Service",
          "location": "Lucknow",
          "title": "Community Event Community Complaint"
        }
      ]
    },
    {
      "name": "CommunityEventVolunteer",
      "plural": "Community Event Volunteers",
      "route": "/community-event-volunteers",
      "icon": "UserRoundCheck",
      "fields": [
        {
          "name": "volunteerCode",
          "label": "Community Event Volunteer Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Community Event Volunteer Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Community Event Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "NGO & Community Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Community Event Volunteer Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "volunteerCode",
          "label": "Community Event Volunteer Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "skill",
          "label": "Community Event Skill",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "availability",
          "label": "Community Event Availability",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Community Event Volunteers",
        "createAction": "Manage Community Event Volunteer",
        "intro": "Community Event uses community event volunteers to handle community event operations with domain-specific tracking.",
        "searchPlaceholder": "Search community event volunteers by code, name, category, owner, or status...",
        "emptyState": "No community event volunteers have been added yet.",
        "successMessage": "Community Event Volunteer saved successfully.",
        "validationMessage": "Please enter valid community event volunteers details."
      },
      "seed": [
        {
          "volunteerCode": "CEV-2026-0001",
          "name": "Aarav Sharma",
          "category": "Community Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "skill": "Northstar Operations Community Event Volunteer 1",
          "availability": "Active",
          "title": "Community Event Donation Request"
        },
        {
          "volunteerCode": "CEV-2026-0002",
          "name": "Diya Patel",
          "category": "Community Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "skill": "Greenfield Services Community Event Volunteer 2",
          "availability": "Pending Review",
          "title": "Community Event Community Complaint"
        },
        {
          "volunteerCode": "CEV-2026-0003",
          "name": "Rohan Mehta",
          "category": "Community Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "skill": "BluePeak Solutions Community Event Volunteer 3",
          "availability": "Approved",
          "title": "Community Event Awareness Campaign"
        },
        {
          "volunteerCode": "CEV-2026-0004",
          "name": "Ananya Rao",
          "category": "Community Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "skill": "MetroCare Group Community Event Volunteer 4",
          "availability": "In Progress",
          "title": "Community Event Volunteer Drive"
        },
        {
          "volunteerCode": "CEV-2026-0005",
          "name": "Kabir Singh",
          "category": "Community Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "skill": "Sunrise Associates Community Event Volunteer 5",
          "availability": "Closed",
          "title": "Community Event Donation Request"
        },
        {
          "volunteerCode": "CEV-2026-0006",
          "name": "Isha Nair",
          "category": "Community Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "skill": "Vertex Admin Office Community Event Volunteer 6",
          "availability": "Escalated",
          "title": "Community Event Community Complaint"
        }
      ]
    },
    {
      "name": "CommunityEventDonation",
      "plural": "Community Event Donations",
      "route": "/community-event-donations",
      "icon": "HandCoins",
      "fields": [
        {
          "name": "donationCode",
          "label": "Community Event Donation Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Community Event Donation Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Community Event Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "NGO & Community Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Community Event Donation Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "donationNo",
          "label": "Community Event Donation Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "donorName",
          "label": "Community Event Donor Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Community Event Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Community Event Donations",
        "createAction": "Manage Community Event Donation",
        "intro": "Community Event uses community event donations to handle community event operations with domain-specific tracking.",
        "searchPlaceholder": "Search community event donations by code, name, category, owner, or status...",
        "emptyState": "No community event donations have been added yet.",
        "successMessage": "Community Event Donation saved successfully.",
        "validationMessage": "Please enter valid community event donations details."
      },
      "seed": [
        {
          "donationCode": "CED-2026-0001",
          "name": "Aarav Sharma",
          "category": "Community Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "donationNo": "CED-2026-0001",
          "donorName": "Aarav Sharma",
          "amount": 1250,
          "title": "Community Event Donation Request"
        },
        {
          "donationCode": "CED-2026-0002",
          "name": "Diya Patel",
          "category": "Community Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "donationNo": "CED-2026-0002",
          "donorName": "Diya Patel",
          "amount": 2500,
          "title": "Community Event Community Complaint"
        },
        {
          "donationCode": "CED-2026-0003",
          "name": "Rohan Mehta",
          "category": "Community Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "donationNo": "CED-2026-0003",
          "donorName": "Rohan Mehta",
          "amount": 3750,
          "title": "Community Event Awareness Campaign"
        },
        {
          "donationCode": "CED-2026-0004",
          "name": "Ananya Rao",
          "category": "Community Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "donationNo": "CED-2026-0004",
          "donorName": "Ananya Rao",
          "amount": 5000,
          "title": "Community Event Volunteer Drive"
        },
        {
          "donationCode": "CED-2026-0005",
          "name": "Kabir Singh",
          "category": "Community Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "donationNo": "CED-2026-0005",
          "donorName": "Kabir Singh",
          "amount": 6250,
          "title": "Community Event Donation Request"
        },
        {
          "donationCode": "CED-2026-0006",
          "name": "Isha Nair",
          "category": "Community Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "donationNo": "CED-2026-0006",
          "donorName": "Isha Nair",
          "amount": 7500,
          "title": "Community Event Community Complaint"
        }
      ]
    },
    {
      "name": "CommunityEventRequest",
      "plural": "Community Event Requests",
      "route": "/community-event-requests",
      "icon": "MessageSquareWarning",
      "fields": [
        {
          "name": "requestCode",
          "label": "Community Event Request Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Community Event Request Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Community Event Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "NGO & Community Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Community Event Request Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "requestNo",
          "label": "Community Event Request Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "requestType",
          "label": "Community Event Request Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "priority",
          "label": "Community Event Priority",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Community Event Requests",
        "createAction": "Manage Community Event Request",
        "intro": "Community Event uses community event requests to handle community event operations with domain-specific tracking.",
        "searchPlaceholder": "Search community event requests by code, name, category, owner, or status...",
        "emptyState": "No community event requests have been added yet.",
        "successMessage": "Community Event Request saved successfully.",
        "validationMessage": "Please enter valid community event requests details."
      },
      "seed": [
        {
          "requestCode": "CER-2026-0001",
          "name": "Aarav Sharma",
          "category": "Community Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "requestNo": "CER-2026-0001",
          "requestType": "Community Operations",
          "priority": "High",
          "title": "Community Event Donation Request"
        },
        {
          "requestCode": "CER-2026-0002",
          "name": "Diya Patel",
          "category": "Community Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "requestNo": "CER-2026-0002",
          "requestType": "Community Service",
          "priority": "Medium",
          "title": "Community Event Community Complaint"
        },
        {
          "requestCode": "CER-2026-0003",
          "name": "Rohan Mehta",
          "category": "Community Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "requestNo": "CER-2026-0003",
          "requestType": "Community Review",
          "priority": "Low",
          "title": "Community Event Awareness Campaign"
        },
        {
          "requestCode": "CER-2026-0004",
          "name": "Ananya Rao",
          "category": "Community Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "requestNo": "CER-2026-0004",
          "requestType": "Community Support",
          "priority": "Critical",
          "title": "Community Event Volunteer Drive"
        },
        {
          "requestCode": "CER-2026-0005",
          "name": "Kabir Singh",
          "category": "Community Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "requestNo": "CER-2026-0005",
          "requestType": "Community Operations",
          "priority": "High",
          "title": "Community Event Donation Request"
        },
        {
          "requestCode": "CER-2026-0006",
          "name": "Isha Nair",
          "category": "Community Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "requestNo": "CER-2026-0006",
          "requestType": "Community Service",
          "priority": "Medium",
          "title": "Community Event Community Complaint"
        }
      ]
    },
    {
      "name": "CommunityEventCampaign",
      "plural": "Community Event Campaigns",
      "route": "/community-event-campaigns",
      "icon": "Megaphone",
      "fields": [
        {
          "name": "campaignCode",
          "label": "Community Event Campaign Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Community Event Campaign Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Community Event Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "NGO & Community Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Community Event Campaign Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "campaignCode",
          "label": "Community Event Campaign Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "targetAmount",
          "label": "Community Event Target Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "impactCount",
          "label": "Community Event Impact Count",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Community Event Campaigns",
        "createAction": "Manage Community Event Campaign",
        "intro": "Community Event uses community event campaigns to handle community event operations with domain-specific tracking.",
        "searchPlaceholder": "Search community event campaigns by code, name, category, owner, or status...",
        "emptyState": "No community event campaigns have been added yet.",
        "successMessage": "Community Event Campaign saved successfully.",
        "validationMessage": "Please enter valid community event campaigns details."
      },
      "seed": [
        {
          "campaignCode": "CEC-2026-0001",
          "name": "Aarav Sharma",
          "category": "Community Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "targetAmount": 1250,
          "impactCount": 14,
          "title": "Community Event Donation Request"
        },
        {
          "campaignCode": "CEC-2026-0002",
          "name": "Diya Patel",
          "category": "Community Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "targetAmount": 2500,
          "impactCount": 21,
          "title": "Community Event Community Complaint"
        },
        {
          "campaignCode": "CEC-2026-0003",
          "name": "Rohan Mehta",
          "category": "Community Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "targetAmount": 3750,
          "impactCount": 28,
          "title": "Community Event Awareness Campaign"
        },
        {
          "campaignCode": "CEC-2026-0004",
          "name": "Ananya Rao",
          "category": "Community Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "targetAmount": 5000,
          "impactCount": 35,
          "title": "Community Event Volunteer Drive"
        },
        {
          "campaignCode": "CEC-2026-0005",
          "name": "Kabir Singh",
          "category": "Community Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "targetAmount": 6250,
          "impactCount": 42,
          "title": "Community Event Donation Request"
        },
        {
          "campaignCode": "CEC-2026-0006",
          "name": "Isha Nair",
          "category": "Community Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "targetAmount": 7500,
          "impactCount": 49,
          "title": "Community Event Community Complaint"
        }
      ]
    }
  ],
  "workflows": [
    {
      "name": "RegisterVolunteer",
      "label": "Register Volunteer",
      "description": "Register Volunteer for community event with clear steps, ownership, and audit-ready status updates.",
      "route": "/community-event-workflows/register-volunteer",
      "steps": [
        "Capture Profile",
        "Verify Availability",
        "Assign Campaign",
        "Activate Volunteer"
      ],
      "actions": [
        "Capture Profile",
        "Verify Availability",
        "Assign Campaign",
        "Activate Volunteer"
      ],
      "serviceMethod": "registerVolunteer",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "RecordDonation",
      "label": "Record Donation",
      "description": "Record Donation for community event with clear steps, ownership, and audit-ready status updates.",
      "route": "/community-event-workflows/record-donation",
      "steps": [
        "Add Donor",
        "Capture Amount",
        "Issue Receipt",
        "Update Fund"
      ],
      "actions": [
        "Add Donor",
        "Capture Amount",
        "Issue Receipt",
        "Update Fund"
      ],
      "serviceMethod": "recordDonation",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "ResolveCommunityRequest",
      "label": "Resolve Community Request",
      "description": "Resolve Community Request for community event with clear steps, ownership, and audit-ready status updates.",
      "route": "/community-event-workflows/resolve-community-request",
      "steps": [
        "Review Request",
        "Assign Volunteer",
        "Deliver Support",
        "Close Request"
      ],
      "actions": [
        "Review Request",
        "Assign Volunteer",
        "Deliver Support",
        "Close Request"
      ],
      "serviceMethod": "resolveCommunityRequest",
      "pluginHook": "generateWorkflowActions"
    }
  ],
  "pluginHooks": [
    "beforeCreateEntity",
    "afterCreateEntity",
    "calculateDerivedFields",
    "generateWorkflowActions",
    "seedDomainData"
  ],
  "theme": {
    "accent": "ngo-community-community-event",
    "sidebarTitle": "Community Event for ngo & community workflows, dashboard tracking, domain records, reports, and audit history."
  },
  "themeConfig": {
    "projectName": "community-event-management-system",
    "displayName": "Community Event",
    "domain": "ngo-community-community-event",
    "designTemplateId": "ngo-community-sidebar-ops",
    "designTemplateName": "Community Event Sidebar Ops",
    "style": "ngo-community-major-project",
    "styleDescription": "Community Event layout with ngo-community-vector visuals and domain-specific controls.",
    "colors": {
      "primary": "#15803d",
      "accent": "#db2777",
      "background": "#f0fdf4",
      "surface": "#ffffff",
      "muted": "#bbf7d0",
      "text": "#111827"
    },
    "radius": "10px",
    "density": "comfortable",
    "vector": "ngo-community-vector",
    "vectorFamily": "ngo-community-community-event",
    "illustration": {
      "title": "Community Event visual",
      "motifs": [
        "Community Event Beneficiaries",
        "Community Event Volunteers",
        "Community Event Donations",
        "Community Event Requests"
      ]
    },
    "sidebarVariant": "sidebar-ops",
    "cardStyle": "insight-panel",
    "layout": {
      "variant": "sidebar-ops"
    }
  },
  "dashboardTitle": "Community Event Command Center",
  "dashboardIntro": "Community Event shows community event beneficiaries, community event volunteers, community event donations, community event requests, workflows, alerts, and reports.",
  "workflowPanelTitle": "Community Event Workflow Board",
  "tableSearchPlaceholder": "Search community event beneficiaries, community event volunteers, community event donations...",
  "emptyState": "No community event beneficiaries found for this filter.",
  "navigationLabels": [
    {
      "to": "/dashboard",
      "label": "Dashboard",
      "icon": "HeartHandshake",
      "group": "Community Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/community-event-beneficiaries",
      "label": "Community Event Beneficiaries",
      "icon": "UsersRound",
      "group": "Community Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/community-event-volunteers",
      "label": "Community Event Volunteers",
      "icon": "UserRoundCheck",
      "group": "Community Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/community-event-donations",
      "label": "Community Event Donations",
      "icon": "HandCoins",
      "group": "Community Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/community-event-requests",
      "label": "Community Event Requests",
      "icon": "MessageSquareWarning",
      "group": "Community Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/community-event-campaigns",
      "label": "Community Event Campaigns",
      "icon": "Megaphone",
      "group": "Community Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/community-event-workflows/register-volunteer",
      "label": "Register Volunteer",
      "icon": "HelpingHand",
      "group": "Community Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/community-event-workflows/record-donation",
      "label": "Record Donation",
      "icon": "HelpingHand",
      "group": "Community Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/community-event-workflows/resolve-community-request",
      "label": "Resolve Community Request",
      "icon": "HelpingHand",
      "group": "Community Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/reports",
      "label": "Reports",
      "icon": "FileText",
      "group": "Community Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/audit-logs",
      "label": "Audit Trail",
      "icon": "History",
      "group": "Community Operations",
      "roles": [
        "admin",
        "operator"
      ]
    }
  ],
  "dashboardCards": [
    {
      "key": "domain:CommunityEventBeneficiary",
      "title": "Active Volunteers",
      "helper": "count metric from CommunityEventBeneficiary",
      "sourceEntity": "CommunityEventBeneficiary",
      "metric": "count",
      "value": "27"
    },
    {
      "key": "domain:CommunityEventVolunteer",
      "title": "Total Donations",
      "helper": "pendingCount metric from CommunityEventVolunteer",
      "sourceEntity": "CommunityEventVolunteer",
      "metric": "pendingCount",
      "value": "46"
    },
    {
      "key": "domain:CommunityEventDonation",
      "title": "Open Requests",
      "helper": "sumValue metric from CommunityEventDonation",
      "sourceEntity": "CommunityEventDonation",
      "metric": "sumValue",
      "value": "20"
    },
    {
      "key": "domain:CommunityEventRequest",
      "title": "Running Campaigns",
      "helper": "todayCount metric from CommunityEventRequest",
      "sourceEntity": "CommunityEventRequest",
      "metric": "todayCount",
      "value": "29"
    }
  ],
  "domainModules": [
    {
      "title": "Community Event Beneficiaries",
      "description": "Community Event Beneficiaries module with Community Event Beneficiary Code, Community Event Beneficiary Name, Community Event Category, NGO & Community Management Owner.",
      "metric": "14",
      "tone": "blue"
    },
    {
      "title": "Community Event Volunteers",
      "description": "Community Event Volunteers module with Community Event Volunteer Code, Community Event Volunteer Name, Community Event Category, NGO & Community Management Owner.",
      "metric": "11",
      "tone": "emerald"
    },
    {
      "title": "Community Event Donations",
      "description": "Community Event Donations module with Community Event Donation Code, Community Event Donation Name, Community Event Category, NGO & Community Management Owner.",
      "metric": "33",
      "tone": "amber"
    },
    {
      "title": "Community Event Requests",
      "description": "Community Event Requests module with Community Event Request Code, Community Event Request Name, Community Event Category, NGO & Community Management Owner.",
      "metric": "22",
      "tone": "rose"
    },
    {
      "title": "Community Event Campaigns",
      "description": "Community Event Campaigns module with Community Event Campaign Code, Community Event Campaign Name, Community Event Category, NGO & Community Management Owner.",
      "metric": "29",
      "tone": "violet"
    }
  ],
  "workflowSteps": [
    "Capture Profile",
    "Verify Availability",
    "Assign Campaign",
    "Activate Volunteer"
  ],
  "quickActions": [
    "Register Volunteer",
    "Record Donation",
    "Resolve Community Request"
  ],
  "insightPanels": [
    {
      "title": "Register Volunteer",
      "value": "8",
      "description": "Register Volunteer for community event with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Record Donation",
      "value": "9",
      "description": "Record Donation for community event with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Resolve Community Request",
      "value": "21",
      "description": "Resolve Community Request for community event with clear steps, ownership, and audit-ready status updates."
    }
  ],
  "formSchema": [
    {
      "name": "beneficiaryCode",
      "label": "Community Event Beneficiary Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true,
      "unique": true
    },
    {
      "name": "name",
      "label": "Community Event Beneficiary Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "category",
      "label": "Community Event Category",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "ownerName",
      "label": "NGO & Community Management Owner",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "status",
      "label": "Community Event Beneficiary Status",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending Review",
        "Approved",
        "Closed"
      ]
    },
    {
      "name": "beneficiaryCode",
      "label": "Community Event Beneficiary Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "needType",
      "label": "Community Event Need Type",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending",
        "Approved",
        "Closed"
      ]
    },
    {
      "name": "location",
      "label": "Community Event Location",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    }
  ],
  "recordPage": {
    "entityName": "CommunityEventBeneficiary",
    "title": "Community Event Beneficiaries",
    "route": "/community-event-beneficiaries",
    "createAction": "Add Community Event Beneficiary",
    "intro": "Community Event uses community event beneficiaries to handle community event operations with domain-specific tracking.",
    "searchPlaceholder": "Search community event beneficiaries by code, name, category, owner, or status...",
    "emptyState": "No community event beneficiaries have been added yet.",
    "fields": [
      {
        "name": "beneficiaryCode",
        "label": "Community Event Beneficiary Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Community Event Beneficiary Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Community Event Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "NGO & Community Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Community Event Beneficiary Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "beneficiaryCode",
        "label": "Community Event Beneficiary Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "needType",
        "label": "Community Event Need Type",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "location",
        "label": "Community Event Location",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "beneficiaryCode",
        "label": "Community Event Beneficiary Code"
      },
      {
        "key": "name",
        "label": "Community Event Beneficiary Name"
      },
      {
        "key": "category",
        "label": "Community Event Category"
      },
      {
        "key": "ownerName",
        "label": "NGO & Community Management Owner"
      },
      {
        "key": "status",
        "label": "Community Event Beneficiary Status"
      },
      {
        "key": "beneficiaryCode",
        "label": "Community Event Beneficiary Code"
      },
      {
        "key": "needType",
        "label": "Community Event Need Type"
      },
      {
        "key": "location",
        "label": "Community Event Location"
      }
    ]
  },
  "transactionPage": {
    "entityName": "CommunityEventVolunteer",
    "title": "Community Event Volunteers",
    "route": "/community-event-volunteers",
    "createAction": "Manage Community Event Volunteer",
    "intro": "Community Event uses community event volunteers to handle community event operations with domain-specific tracking.",
    "searchPlaceholder": "Search community event volunteers by code, name, category, owner, or status...",
    "emptyState": "No community event volunteers have been added yet.",
    "fields": [
      {
        "name": "volunteerCode",
        "label": "Community Event Volunteer Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Community Event Volunteer Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Community Event Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "NGO & Community Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Community Event Volunteer Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "volunteerCode",
        "label": "Community Event Volunteer Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "skill",
        "label": "Community Event Skill",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "availability",
        "label": "Community Event Availability",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending",
          "Approved",
          "Closed"
        ]
      }
    ],
    "columns": [
      {
        "key": "volunteerCode",
        "label": "Community Event Volunteer Code"
      },
      {
        "key": "name",
        "label": "Community Event Volunteer Name"
      },
      {
        "key": "category",
        "label": "Community Event Category"
      },
      {
        "key": "ownerName",
        "label": "NGO & Community Management Owner"
      },
      {
        "key": "status",
        "label": "Community Event Volunteer Status"
      },
      {
        "key": "volunteerCode",
        "label": "Community Event Volunteer Code"
      },
      {
        "key": "skill",
        "label": "Community Event Skill"
      },
      {
        "key": "availability",
        "label": "Community Event Availability"
      }
    ]
  },
  "entityPages": {
    "CommunityEventBeneficiary": {
      "entityName": "CommunityEventBeneficiary",
      "title": "Community Event Beneficiaries",
      "route": "/community-event-beneficiaries",
      "createAction": "Add Community Event Beneficiary",
      "intro": "Community Event uses community event beneficiaries to handle community event operations with domain-specific tracking.",
      "searchPlaceholder": "Search community event beneficiaries by code, name, category, owner, or status...",
      "emptyState": "No community event beneficiaries have been added yet.",
      "fields": [
        {
          "name": "beneficiaryCode",
          "label": "Community Event Beneficiary Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Community Event Beneficiary Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Community Event Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "NGO & Community Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Community Event Beneficiary Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "beneficiaryCode",
          "label": "Community Event Beneficiary Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "needType",
          "label": "Community Event Need Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "location",
          "label": "Community Event Location",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "beneficiaryCode",
          "label": "Community Event Beneficiary Code"
        },
        {
          "key": "name",
          "label": "Community Event Beneficiary Name"
        },
        {
          "key": "category",
          "label": "Community Event Category"
        },
        {
          "key": "ownerName",
          "label": "NGO & Community Management Owner"
        },
        {
          "key": "status",
          "label": "Community Event Beneficiary Status"
        },
        {
          "key": "beneficiaryCode",
          "label": "Community Event Beneficiary Code"
        },
        {
          "key": "needType",
          "label": "Community Event Need Type"
        },
        {
          "key": "location",
          "label": "Community Event Location"
        }
      ]
    },
    "CommunityEventVolunteer": {
      "entityName": "CommunityEventVolunteer",
      "title": "Community Event Volunteers",
      "route": "/community-event-volunteers",
      "createAction": "Manage Community Event Volunteer",
      "intro": "Community Event uses community event volunteers to handle community event operations with domain-specific tracking.",
      "searchPlaceholder": "Search community event volunteers by code, name, category, owner, or status...",
      "emptyState": "No community event volunteers have been added yet.",
      "fields": [
        {
          "name": "volunteerCode",
          "label": "Community Event Volunteer Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Community Event Volunteer Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Community Event Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "NGO & Community Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Community Event Volunteer Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "volunteerCode",
          "label": "Community Event Volunteer Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "skill",
          "label": "Community Event Skill",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "availability",
          "label": "Community Event Availability",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "volunteerCode",
          "label": "Community Event Volunteer Code"
        },
        {
          "key": "name",
          "label": "Community Event Volunteer Name"
        },
        {
          "key": "category",
          "label": "Community Event Category"
        },
        {
          "key": "ownerName",
          "label": "NGO & Community Management Owner"
        },
        {
          "key": "status",
          "label": "Community Event Volunteer Status"
        },
        {
          "key": "volunteerCode",
          "label": "Community Event Volunteer Code"
        },
        {
          "key": "skill",
          "label": "Community Event Skill"
        },
        {
          "key": "availability",
          "label": "Community Event Availability"
        }
      ]
    },
    "CommunityEventDonation": {
      "entityName": "CommunityEventDonation",
      "title": "Community Event Donations",
      "route": "/community-event-donations",
      "createAction": "Manage Community Event Donation",
      "intro": "Community Event uses community event donations to handle community event operations with domain-specific tracking.",
      "searchPlaceholder": "Search community event donations by code, name, category, owner, or status...",
      "emptyState": "No community event donations have been added yet.",
      "fields": [
        {
          "name": "donationCode",
          "label": "Community Event Donation Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Community Event Donation Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Community Event Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "NGO & Community Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Community Event Donation Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "donationNo",
          "label": "Community Event Donation Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "donorName",
          "label": "Community Event Donor Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Community Event Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "donationCode",
          "label": "Community Event Donation Code"
        },
        {
          "key": "name",
          "label": "Community Event Donation Name"
        },
        {
          "key": "category",
          "label": "Community Event Category"
        },
        {
          "key": "ownerName",
          "label": "NGO & Community Management Owner"
        },
        {
          "key": "status",
          "label": "Community Event Donation Status"
        },
        {
          "key": "donationNo",
          "label": "Community Event Donation Number"
        },
        {
          "key": "donorName",
          "label": "Community Event Donor Name"
        },
        {
          "key": "amount",
          "label": "Community Event Amount"
        }
      ]
    },
    "CommunityEventRequest": {
      "entityName": "CommunityEventRequest",
      "title": "Community Event Requests",
      "route": "/community-event-requests",
      "createAction": "Manage Community Event Request",
      "intro": "Community Event uses community event requests to handle community event operations with domain-specific tracking.",
      "searchPlaceholder": "Search community event requests by code, name, category, owner, or status...",
      "emptyState": "No community event requests have been added yet.",
      "fields": [
        {
          "name": "requestCode",
          "label": "Community Event Request Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Community Event Request Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Community Event Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "NGO & Community Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Community Event Request Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "requestNo",
          "label": "Community Event Request Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "requestType",
          "label": "Community Event Request Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "priority",
          "label": "Community Event Priority",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "requestCode",
          "label": "Community Event Request Code"
        },
        {
          "key": "name",
          "label": "Community Event Request Name"
        },
        {
          "key": "category",
          "label": "Community Event Category"
        },
        {
          "key": "ownerName",
          "label": "NGO & Community Management Owner"
        },
        {
          "key": "status",
          "label": "Community Event Request Status"
        },
        {
          "key": "requestNo",
          "label": "Community Event Request Number"
        },
        {
          "key": "requestType",
          "label": "Community Event Request Type"
        },
        {
          "key": "priority",
          "label": "Community Event Priority"
        }
      ]
    },
    "CommunityEventCampaign": {
      "entityName": "CommunityEventCampaign",
      "title": "Community Event Campaigns",
      "route": "/community-event-campaigns",
      "createAction": "Manage Community Event Campaign",
      "intro": "Community Event uses community event campaigns to handle community event operations with domain-specific tracking.",
      "searchPlaceholder": "Search community event campaigns by code, name, category, owner, or status...",
      "emptyState": "No community event campaigns have been added yet.",
      "fields": [
        {
          "name": "campaignCode",
          "label": "Community Event Campaign Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Community Event Campaign Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Community Event Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "NGO & Community Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Community Event Campaign Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "campaignCode",
          "label": "Community Event Campaign Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "targetAmount",
          "label": "Community Event Target Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "impactCount",
          "label": "Community Event Impact Count",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "campaignCode",
          "label": "Community Event Campaign Code"
        },
        {
          "key": "name",
          "label": "Community Event Campaign Name"
        },
        {
          "key": "category",
          "label": "Community Event Category"
        },
        {
          "key": "ownerName",
          "label": "NGO & Community Management Owner"
        },
        {
          "key": "status",
          "label": "Community Event Campaign Status"
        },
        {
          "key": "campaignCode",
          "label": "Community Event Campaign Code"
        },
        {
          "key": "targetAmount",
          "label": "Community Event Target Amount"
        },
        {
          "key": "impactCount",
          "label": "Community Event Impact Count"
        }
      ]
    }
  },
  "reportSections": [
    {
      "heading": "Project Overview",
      "description": "A student-ready community event generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation."
    },
    {
      "heading": "Demo Use Cases",
      "description": "Manage community event beneficiaries for Community Event, Track community event volunteers and operational ownership, Run register volunteer workflow, Generate community event reports and audit history"
    },
    {
      "heading": "Learning Outcomes",
      "description": "Community Event domain modelling, NGO & Community Management CRUD and dashboard design, Community Event workflow automation, Student-ready documentation, screenshots, and Docker deployment"
    }
  ],
  "docs": {
    "problemStatement": "Community Event needs a focused system for community event beneficiaries, community event volunteers, community event donations, community event requests, workflows, reports, and audit visibility instead of manual spreadsheets.",
    "learningOutcomes": [
      "Community Event domain modelling",
      "NGO & Community Management CRUD and dashboard design",
      "Community Event workflow automation",
      "Student-ready documentation, screenshots, and Docker deployment"
    ]
  },
  "frontendType": "html-tailwind",
  "frontendName": "HTML + Tailwind",
  "frontendMode": "pure-html"
};

window.API_URL = 'http://localhost:18080/api';
