trigger oppoldtrigger on Opportunity (before update) 
{
    
    for(opportunity opp : trigger.new)
    {
        opportunity oldopp = trigger.oldmap.get(opp.Id);
        boolean isold = oldopp.StageName.equals('Closed Won');
        boolean isnew = opp.StageName.equals('Closed Won');
        if(!isold && isnew)
        {
            opp.Check__c = true;
        }
        
    }

}