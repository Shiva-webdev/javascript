function check(name, callback){
    console.log("hi "+name);
    callback();
}
check("shiva",function(){
    console.log("welcome");
})