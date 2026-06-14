trigger accounttriggervalidation on Account (before insert){

Set<String> accountNames = new Set<String>();
for (Account a : Trigger.New){
accountNames.add(a.name); 
}

List<Account> lstAccount = [select id from Account where name in : accountNames];

if (lstAccount.size() > 0){
Trigger.New[0].Name.addError('Account Name already exists');
}

}