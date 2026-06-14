trigger AccountFieldValidation on Account (before insert, before update) {

    for(Account acc : trigger.new)
    {
        if (acc.Phone == '888')
        {
            acc.Phone.adderror('This is our Surya Mobile Number so please give your number');
        }
       // acc.Site = 'Surya from VScode';
    }

}