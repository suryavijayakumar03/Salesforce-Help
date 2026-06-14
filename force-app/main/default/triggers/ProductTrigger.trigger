trigger ProductTrigger on Product2 (before insert) {

    List<Product2> productlist = trigger.new ;
    for (product2 pro : productlist) {

        if(pro.productcode != null)
        {
            pro.productcode = 'surya'+pro.productcode;
        }
        
    }

}