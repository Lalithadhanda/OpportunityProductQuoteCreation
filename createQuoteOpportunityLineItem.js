import { LightningElement, api, wire } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { NavigationMixin } from 'lightning/navigation';
import getOpportunityLineItems from '@salesforce/apex/OpportunityLineItems.getOpportunityLineItems';
import createQuoteLineItems from '@salesforce/apex/OpportunityLineItems.createQuoteLineItems';

export default class CreateQuoteOpportunityLineItem extends NavigationMixin(LightningElement) {
    @api recordId;

    lineItems = [];
    selectedLineItemIds = [];   // ✅ renamed
    isLoading = false;

    columns = [
        { label: 'Product Name', fieldName: 'productName', type: 'text' },
        { label: 'Quantity', fieldName: 'Quantity', type: 'number' },
        { label: 'Sales Price', fieldName: 'UnitPrice', type: 'currency' },
        { label: 'Total Price', fieldName: 'TotalPrice', type: 'currency' },
        { label: 'Description', fieldName: 'Description', type: 'text' }
    ];

    @wire(getOpportunityLineItems, { opportunityId: '$recordId' })
    wiredLineItems({ data, error }) {
        if (data) {
            this.lineItems = data.map(item => ({
                ...item,
                productName: item.Product2?.Name   // ✅ flattened field
            }));
        } else if (error) {
            this.showToast('Error', 'Error loading line items', 'error');
            this.lineItems = [];
        }
    }

    handleRowSelection(event) {
        this.selectedLineItemIds =
            event.detail.selectedRows.map(row => row.Id);
    }

    handleCreateQuote() {
        if (this.selectedLineItemIds.length === 0) {
            this.showToast('Warning', 'Select at least one line item', 'warning');
            return;
        }

        this.isLoading = true;

        createQuoteLineItems({
            opportunityId: this.recordId,
            lineItemIds: this.selectedLineItemIds
        })
        .then(quoteId => {
            this.isLoading = false;
            this.showToast('Success', 'Quote created successfully', 'success');
            this.navigateToQuote(quoteId);
        })
        .catch(error => {
            this.isLoading = false;
            this.showToast('Error', error.body?.message, 'error');
        });
    }

    navigateToQuote(quoteId) {
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: {
                recordId: quoteId,
                objectApiName: 'Quote',
                actionName: 'view'
            }
        });
    }

    showToast(title, message, variant) {
        this.dispatchEvent(new ShowToastEvent({ title, message, variant }));
    }

    get hasRecords() {
        return this.lineItems.length > 0;
    }

    get isButtonDisabled() {
        return this.selectedLineItemIds.length === 0 || this.isLoading;
    }
}
