global without sharing class ContactFormController {
    global String firstName { get; set; }
    global String lastName { get; set; }
    global String email { get; set; }
    global String mobile { get; set; }
    global String message { get; set; }

    global PageReference save() {
        try {
            Contact newContact = new Contact();
            newContact.FirstName = firstName;
            newContact.LastName = lastName;
            newContact.Email = email;
            newContact.MobilePhone = mobile;
            insert newContact;
            message = 'Contact created successfully!';
            // Clear form
            firstName = '';
            lastName = '';
            email = '';
            mobile = '';
        } catch (Exception e) {
            message = 'Error: ' + e.getMessage();
        }
        return null;
    }
}