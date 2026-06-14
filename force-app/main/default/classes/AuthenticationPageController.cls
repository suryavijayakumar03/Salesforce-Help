public with sharing class AuthenticationPageController {
    public String username { get; set; }
    public String password { get; set; }
    public String message { get; set; }
    public String errorMessage { get; set; }
    public String successMessage { get; set; }

    /**
     * Login action - attempts to authenticate user
     */
    public PageReference login() {
        // Clear previous messages
        clearMessages();

        // Validate input
        if (String.isBlank(username) || String.isBlank(password)) {
            errorMessage = 'Please enter both username and password.';
            return null;
        }

        try {
            // Attempt to login using Salesforce's built-in authentication
            // Note: This is a simplified example. In production, implement proper authentication

            // For now, we'll just validate the input and show a message
            if (username.length() < 3) {
                errorMessage = 'Username must be at least 3 characters long.';
                return null;
            }

            if (password.length() < 6) {
                errorMessage = 'Password must be at least 6 characters long.';
                return null;
            }

            // Simulate successful login
            successMessage = 'Login successful! Welcome, ' + username + '.';
            clearInputFields();

            // In a real application, you would redirect to the main page
            // return new PageReference('/home/home.jsp');

        } catch (Exception ex) {
            errorMessage = 'An error occurred during login: ' + ex.getMessage();
        }

        return null;
    }

    /**
     * Signup action - registers a new user
     */
    public PageReference signup() {
        // Clear previous messages
        clearMessages();

        // Validate input
        if (String.isBlank(username) || String.isBlank(password)) {
            errorMessage = 'Please enter both username and password.';
            return null;
        }

        try {
            // Validate username
            if (username.length() < 3) {
                errorMessage = 'Username must be at least 3 characters long.';
                return null;
            }

            // Validate password
            if (password.length() < 6) {
                errorMessage = 'Password must be at least 6 characters long.';
                return null;
            }

            // Check if username already exists (you would query the database in a real app)
            // List<User> existingUsers = [SELECT Id FROM User WHERE Username = :username LIMIT 1];
            // if (!existingUsers.isEmpty()) {
            //     errorMessage = 'Username already exists.';
            //     return null;
            // }

            // In a real application, create a new User record
            // User newUser = new User(
            //     Username = username,
            //     Email = username + '@example.com',
            //     LastName = username,
            //     Alias = username.substring(0, Math.min(8, username.length())),
            //     TimeZoneSidKey = 'America/Los_Angeles',
            //     LocaleSidKey = 'en_US',
            //     EmailEncodingKey = 'UTF-8',
            //     LanguageLocaleKey = 'en_US',
            //     ProfileId = [SELECT Id FROM Profile WHERE Name = 'Standard User' LIMIT 1].Id
            // );
            // insert newUser;

            // Simulate successful signup
            successMessage = 'Signup successful! Account created for ' + username + '. You can now login.';
            clearInputFields();

        } catch (Exception ex) {
            errorMessage = 'An error occurred during signup: ' + ex.getMessage();
        }

        return null;
    }

    /**
     * Helper method to clear input fields
     */
    private void clearInputFields() {
        username = '';
        password = '';
    }

    /**
     * Helper method to clear all messages
     */
    private void clearMessages() {
        message = '';
        errorMessage = '';
        successMessage = '';
    }
}