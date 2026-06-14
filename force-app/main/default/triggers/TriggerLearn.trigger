trigger TriggerLearn on Account (before insert) {
for(Account ac : trigger.new)
{
    ac.name = 'Surya da';
}
}