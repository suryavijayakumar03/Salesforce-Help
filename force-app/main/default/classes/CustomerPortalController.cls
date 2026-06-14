public with sharing class CustomerPortalController {
    private static final Integer ACCOUNT_LIMIT = 200;

    @AuraEnabled(cacheable=true)
    public static List<CustomerAccount> getCustomerAccounts() {
        Map<String, Schema.SObjectField> accountFields = Schema.SObjectType.Account.fields.getMap();
        List<String> requestedFields = new List<String>{
            'Id',
            'Name',
            'Phone',
            'Website',
            'Industry',
            'Type',
            'AccountNumber',
            'BillingStreet',
            'BillingCity',
            'BillingState',
            'BillingPostalCode',
            'BillingCountry',
            'ShippingStreet',
            'ShippingCity',
            'ShippingState',
            'ShippingPostalCode',
            'ShippingCountry',
            'PersonEmail',
            'Email__c',
            'Company_Email__c',
            'PersonMobilePhone',
            'Mobile__c',
            'MobilePhone__c'
        };

        List<String> selectedFields = new List<String>();
        for (String fieldName : requestedFields) {
            Schema.SObjectField accountField = accountFields.get(fieldName);
            if (accountField != null && accountField.getDescribe().isAccessible()) {
                selectedFields.add(fieldName);
            }
        }

        if (!selectedFields.contains('Id')) {
            return new List<CustomerAccount>();
        }

        String orderByField = selectedFields.contains('Name') ? 'Name' : 'Id';
        String query =
            'SELECT ' +
            String.join(selectedFields, ', ') +
            ' FROM Account ORDER BY ' +
            orderByField +
            ' LIMIT ' +
            ACCOUNT_LIMIT;

        List<CustomerAccount> accounts = new List<CustomerAccount>();
        for (Account accountRecord : Database.query(query)) {
            accounts.add(new CustomerAccount(accountRecord, selectedFields));
        }

        return accounts;
    }

    public class CustomerAccount {
        @AuraEnabled
        public String id;
        @AuraEnabled
        public String name;
        @AuraEnabled
        public String companyName;
        @AuraEnabled
        public String email;
        @AuraEnabled
        public String phone;
        @AuraEnabled
        public String mobile;
        @AuraEnabled
        public String website;
        @AuraEnabled
        public String industry;
        @AuraEnabled
        public String type;
        @AuraEnabled
        public String accountNumber;
        @AuraEnabled
        public String billingAddress;
        @AuraEnabled
        public String shippingAddress;

        public CustomerAccount(Account accountRecord, List<String> selectedFields) {
            id = getValue(accountRecord, selectedFields, 'Id');
            name = getValue(accountRecord, selectedFields, 'Name');
            companyName = name;
            phone = getValue(accountRecord, selectedFields, 'Phone');
            website = getValue(accountRecord, selectedFields, 'Website');
            industry = getValue(accountRecord, selectedFields, 'Industry');
            type = getValue(accountRecord, selectedFields, 'Type');
            accountNumber = getValue(accountRecord, selectedFields, 'AccountNumber');
            email = firstValue(accountRecord, selectedFields, new List<String>{ 'PersonEmail', 'Email__c', 'Company_Email__c' });
            mobile = firstValue(accountRecord, selectedFields, new List<String>{ 'PersonMobilePhone', 'Mobile__c', 'MobilePhone__c' });
            billingAddress = joinAddress(
                accountRecord,
                selectedFields,
                new List<String>{ 'BillingStreet', 'BillingCity', 'BillingState', 'BillingPostalCode', 'BillingCountry' }
            );
            shippingAddress = joinAddress(
                accountRecord,
                selectedFields,
                new List<String>{ 'ShippingStreet', 'ShippingCity', 'ShippingState', 'ShippingPostalCode', 'ShippingCountry' }
            );
        }
    }

    private static String firstValue(Account accountRecord, List<String> selectedFields, List<String> fieldNames) {
        for (String fieldName : fieldNames) {
            String value = getValue(accountRecord, selectedFields, fieldName);
            if (String.isNotBlank(value)) {
                return value;
            }
        }
        return null;
    }

    private static String joinAddress(Account accountRecord, List<String> selectedFields, List<String> fieldNames) {
        List<String> parts = new List<String>();
        for (String fieldName : fieldNames) {
            String value = getValue(accountRecord, selectedFields, fieldName);
            if (String.isNotBlank(value)) {
                parts.add(value);
            }
        }
        return parts.isEmpty() ? null : String.join(parts, ', ');
    }

    private static String getValue(Account accountRecord, List<String> selectedFields, String fieldName) {
        if (!selectedFields.contains(fieldName)) {
            return null;
        }

        Object value = accountRecord.get(fieldName);
        return value == null ? null : String.valueOf(value);
    }
}
