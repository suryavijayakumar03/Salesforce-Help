trigger Beforedeletecontact on Contact (before delete) {

    for(contact c : trigger.old)
    {
        if(c.accountId != null){
            c.adderror('Hey! you are not authorised to delete this contact');
        }
        
    }
    
}