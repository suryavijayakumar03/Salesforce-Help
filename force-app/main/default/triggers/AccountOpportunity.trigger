trigger AccountOpportunity on Account (after insert, after update) {
    
    List<Opportunity> opplist = new List <Opportunity>();
    
    Map<id,account> accountid = new map<id,account>([select id,(select id from opportunities) from account where id in:trigger.New]);
    
    for(account acc : trigger.new)
    {
        if(accountid.get(acc.id).opportunities.size() == 0)
        {
            opplist.add(new opportunity(name= acc.name + 'opportunity', stagename = 'Prospecting', CloseDate=system.today().addmonths(1),
                                          accountid = acc.id));
        }
    }
    if(opplist.size() > 0)
    {
        
    
        insert opplist;
    }

}