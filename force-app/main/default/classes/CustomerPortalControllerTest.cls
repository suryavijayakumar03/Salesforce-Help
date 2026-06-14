@IsTest
private class CustomerPortalControllerTest {
    @IsTest
    static void getCustomerAccountsReturnsAccountDetails() {
        Account customerAccount = new Account(
            Name = 'Acme Development',
            Phone = '415-555-0100',
            Website = 'https://example.com',
            Industry = 'Technology',
            Type = 'Customer',
            BillingStreet = '1 Market Street',
            BillingCity = 'San Francisco',
            BillingPostalCode = '94105'
        );
        insert customerAccount;

        Test.startTest();
        List<CustomerPortalController.CustomerAccount> accounts = CustomerPortalController.getCustomerAccounts();
        Test.stopTest();

        System.assert(!accounts.isEmpty(), 'The controller should return at least one account.');

        CustomerPortalController.CustomerAccount matchingAccount;
        for (CustomerPortalController.CustomerAccount accountInfo : accounts) {
            if (accountInfo.id == String.valueOf(customerAccount.Id)) {
                matchingAccount = accountInfo;
                break;
            }
        }

        System.assertNotEquals(null, matchingAccount, 'The inserted account should be returned.');
        System.assertNotEquals(null, matchingAccount.name, 'Account name should be available.');
        System.assertEquals(matchingAccount.name, matchingAccount.companyName, 'Company name should mirror Account name.');
        System.assertNotEquals(null, matchingAccount.id, 'Account id should be available.');
    }
}
