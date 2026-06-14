import { LightningElement, wire } from 'lwc';
import getCustomerAccounts from '@salesforce/apex/CustomerPortalController.getCustomerAccounts';

const EMPTY_VALUE = 'Not available';

export default class CustomerPortal extends LightningElement {
    accounts = [];
    selectedAccountId = '';
    errorMessage = '';
    isLoading = true;

    @wire(getCustomerAccounts)
    wiredAccounts({ data, error }) {
        this.isLoading = false;

        if (data) {
            this.accounts = data;
            this.errorMessage = '';
            this.selectedAccountId = data.length ? data[0].id : '';
            return;
        }

        if (error) {
            this.accounts = [];
            this.selectedAccountId = '';
            this.errorMessage = this.reduceError(error);
        }
    }

    get hasAccounts() {
        return this.accounts.length > 0;
    }

    get recordSummary() {
        const count = this.accounts.length;
        return count === 1 ? '1 account' : `${count} accounts`;
    }

    get accountOptions() {
        return this.accounts.map((account) => ({
            label: account.companyName || account.name || 'Unnamed Account',
            value: account.id
        }));
    }

    get selectedAccount() {
        return this.accounts.find((account) => account.id === this.selectedAccountId);
    }

    get displayEmail() {
        return this.valueOrFallback(this.selectedAccount?.email);
    }

    get displayPhone() {
        return this.valueOrFallback(this.selectedAccount?.phone);
    }

    get displayMobile() {
        return this.valueOrFallback(this.selectedAccount?.mobile);
    }

    get displayWebsite() {
        return this.valueOrFallback(this.selectedAccount?.website);
    }

    get displayIndustry() {
        return this.valueOrFallback(this.selectedAccount?.industry);
    }

    get displayType() {
        return this.valueOrFallback(this.selectedAccount?.type);
    }

    get displayBillingAddress() {
        return this.valueOrFallback(this.selectedAccount?.billingAddress);
    }

    get displayShippingAddress() {
        return this.valueOrFallback(this.selectedAccount?.shippingAddress);
    }

    handleCompanyChange(event) {
        this.selectedAccountId = event.target.value;
    }

    valueOrFallback(value) {
        return value || EMPTY_VALUE;
    }

    reduceError(error) {
        if (Array.isArray(error?.body)) {
            return error.body.map((item) => item.message).join(', ');
        }

        return error?.body?.message || error?.message || 'Unable to load customer accounts.';
    }
}
