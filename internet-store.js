let storeItemList=[
{nosaukums:"pc"  ,kategorija:"Elektronika" ,cena: 1900 ,daudzums:15},

{nosaukums:"Gloves"  ,kategorija:"Apģērbi" ,cena: 56 ,daudzums:15},

{nosaukums:"T-shirt"  ,kategorija:"Apģērbi" ,cena: 24 ,daudzums:15},

{nosaukums:"guchi Shoes"  ,kategorija:"Apģērbi" ,cena: 1000 ,daudzums:15},

{nosaukums:"laptop"  ,kategorija:"Elektronika" ,cena: 999.999 ,daudzums:15},

{nosaukums:"phone"  ,kategorija:"Elektronika" ,cena: 124.99 ,daudzums:15},
];
for(let i = 0; i < storeItemList.length; i++)
{
    storeItem = storeItemList[i];
    if(storeItemList.kategorija=="Elektronika"){
    console.log(storeItem[i])
}
}

