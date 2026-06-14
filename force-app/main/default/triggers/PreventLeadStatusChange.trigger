trigger PreventLeadStatusChange on Lead (before insert, before update) {
    for (Lead newLead : Trigger.new) {
        // Prevent save when first and last names are the same.
        if (String.isNotBlank(newLead.FirstName) &&
            String.isNotBlank(newLead.LastName) &&
            newLead.FirstName.trim().equalsIgnoreCase(newLead.LastName.trim())) {
            newLead.addError('Kya Bai');
        }

        // Apply status-change validation only for update context.
        if (Trigger.isUpdate) {
            Lead oldLead = Trigger.oldMap.get(newLead.Id);
            if (newLead.Status != oldLead.Status) {
                newLead.addError('You are not allowed to change the status.');
            }
        }
    }
}