trigger taskcreate_customer on Customers__c (after insert) {
 
   
           for(Customers__c c: Trigger.new) {

              c.Name = 'surya';
         
               
            }
           
               
              
    
}