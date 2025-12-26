public with sharing class OpportunityLineItems {
    @AuraEnabled(cacheable=true)
    public static List<OpportunityLineItem> getOpportunityLineItems(Id opportunityId) {
        try {
            if (opportunityId == null) {
                throw new AuraHandledException('Opportunity Id is required.');
            }
            List<OpportunityLineItem> items = [
                SELECT Id,Product2.Name, Quantity, UnitPrice,
                       TotalPrice, Description
                FROM OpportunityLineItem
                WHERE OpportunityId = :opportunityId
                ORDER BY CreatedDate DESC
            ];
            return items;
        } catch (Exception e) {
            throw new AuraHandledException('Error retrieving line items: ' + e.getMessage());
        }
    }
    
    @AuraEnabled
public static Id createQuoteLineItems(Id opportunityId, List<Id> lineItemIds) {
    try {
        System.debug('Creating quote for Opportunity: ' + opportunityId);
        System.debug('Selected Line Items: ' + lineItemIds);
        
        // Get Opportunity details
        Opportunity opp = [
            SELECT Id, Name, AccountId, Pricebook2Id
            FROM Opportunity
            WHERE Id = :opportunityId
            LIMIT 1
        ];
        
System.debug('Opportunity found: ' + opp);

// Check if Quotes are enabled
// Create Quote
Quote newQuote = new Quote(
    Name = opp.Name + ' - Quote',
    OpportunityId = opportunityId,
    Status = 'Draft',
    Pricebook2Id = opp.Pricebook2Id    // ✅ REQUIRED
);
insert newQuote;

List<OpportunityLineItem> selectedLineItems = [
    SELECT Id, Quantity, UnitPrice,
           PricebookEntryId, Description
    FROM OpportunityLineItem
    WHERE Id IN :lineItemIds
];

List<QuoteLineItem> quoteLineItems = new List<QuoteLineItem>();

for (OpportunityLineItem oli : selectedLineItems) {
    QuoteLineItem qli = new QuoteLineItem(
        QuoteId = newQuote.Id,
        PricebookEntryId = oli.PricebookEntryId, // ✅ KEY FIX
        Quantity = oli.Quantity,
        UnitPrice = oli.UnitPrice
    );

    if (oli.Description != null) {
        qli.Description = oli.Description;
    }
    quoteLineItems.add(qli);
}

insert quoteLineItems;

            System.debug('Quote line items created: ' + quoteLineItems.size());
        
        return newQuote.Id;
        
    } catch (Exception e) {
        System.debug('Error creating quote: ' + e.getMessage());
        System.debug('Stack trace: ' + e.getStackTraceString());
        throw new AuraHandledException('Error creating quote: ' + e.getMessage());
    }
}
}

