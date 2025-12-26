📋 **Salesforce Quote Creation Component**
A Lightning Web Component (LWC) that streamlines the process of creating Quotes from Opportunity Line Items in Salesforce. This component provides an intuitive interface for sales teams to select specific products and generate quotes with a single click.
🎯 **Features**

Interactive Product Selection - Datatable with checkboxes for multi-select functionality
Real-time Data Loading - Automatically fetches Opportunity Line Items using Lightning Data Service
One-Click Quote Creation - Creates Quote and Quote Line Items with proper pricing
Smart Navigation - Automatically redirects to the newly created Quote
User Feedback - Toast notifications for success and error states
Loading Indicators - Visual feedback during data fetching and quote creation
Flexible Deployment - Works as both a page component and Quick Action button

🛠️ Tech Stack

Frontend: Lightning Web Components (LWC)
Backend: Apex
Database: SOQL
Styling: Salesforce Lightning Design System (SLDS)

📁 Project Structure
force-app/
└── main/
    └── default/
        ├── classes/
        │   ├── OpportunityLineItemController.cls
        │   ├── OpportunityLineItemController.cls-meta.xml
        │   ├── OpportunityLineItemControllerTest.cls
        │   └── OpportunityLineItemControllerTest.cls-meta.xml
        └── lwc/
            └── createQuoteOpportunityLineItem/
                ├── createQuoteOpportunityLineItem.js
                ├── createQuoteOpportunityLineItem.html
                └── createQuoteOpportunityLineItem.js-meta.xml
🚀 Installation
Prerequisites

Salesforce org (Developer, Sandbox, or Production)
Salesforce CLI installed
VS Code with Salesforce Extension Pack (recommended)
Quotes must be enabled in your Salesforce org

Step 1: Enable Quotes

Go to Setup → Search "Quote Settings"
Check "Enable Quotes"
Click Save

Step 2: Clone the Repository
bashgit clone https://github.com/yourusername/OpportunityProductQuoteCreation.git
cd salesforce-quote-creation
Step 3: Authenticate with Your Org
bashsf org login web --alias myorg
Step 4: Deploy to Salesforce<img width="1292" height="585" alt="Screenshot (1219)" src="https://github.com/user-attachments/assets/9c7a0de7-7005-46fc-8d5d-e9cdfc03cf2f" />
<img width="970" height="578" alt="Screenshot (1218)" src="https://github.com/user-attachments/assets/95a00f8c-dc32-41b5-91d2-05e5065eb4f2" />
<img width="1366" height="618" alt="Screenshot (1217)" src="https://github.com/user-attachments/assets/814c4f43-4103-40e4-a8e1-23ecfa6aaee2" />
<img width="1366" height="632" alt="Screenshot (1216)" src="https://github.com/user-attachments/assets/8b2afa7b-d16b-4e53-a6b3-a230654db3f4" />

bashsf project deploy start --source-dir force-app/main/default
Step 5: Add Component to Opportunity Page
Option A: As a Record Page Component

Go to any Opportunity record
Click Setup (⚙️) → Edit Page
Drag the createQuoteOpportunityLineItem component onto the page
Click Save → Activate

Option B: As a Quick Action Button (Recommended)

Go to Setup → Object Manager → Opportunity
Click Buttons, Links, and Actions → New Action
Configure:

Action Type: Lightning Component
Lightning Component: c:createQuoteOpportunityLineItem
Height: 500
Label: Create Quote
Icon: Choose a quote/document icon


Click Save
Go to Page Layouts → Select your layout
Add the Create Quote action to the page
Click Save

💻 Usage
As a Page Component

Navigate to an Opportunity with Line Items
Scroll to the Create Quote component section
Select one or more line items using checkboxes
Click "Create Quote" button
You'll be automatically redirected to the new Quote

As a Quick Action

Open any Opportunity record
Click the "Create Quote" button in the action bar
Select products from the modal
Click "Create Quote"
Modal closes and you're navigated to the new Quote

