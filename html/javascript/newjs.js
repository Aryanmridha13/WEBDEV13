const orderfood = ()=>{
    return new Promise((res,rej)=>{
     setTimeout(()=>{
        let chance = Math.random() < 0.5
        if (chance) res()
        rej()    
    
     },1000)
    })
}

orderfood().then(()=>{
    console.log("food Delivefr");
    
}).catch(()=>{
    console.log("Dilivery faild");
    
})


fatch('vbnm,')
.then((res) => res.json )
.then((data)=>{
    console.log(data);
    
})