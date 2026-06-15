function scrollToSection(){

window.scrollTo({

top:700,

behavior:"smooth"

});

}



let quiz={

q:"Which city is called City of Love?",

a:"Paris",

b:"Tokyo",

correct:"a"

};


question.innerHTML=quiz.q;

a.innerHTML=quiz.a;

b.innerHTML=quiz.b;



function check(answer){

if(answer===quiz.correct){

result.innerHTML=
"🎉 Correct! Pack your bags!";

}

else{

result.innerHTML=
"❌ Wrong! Try again";

}

}



async function getFact(){

try{

let res=await fetch(
"https://uselessfacts.jsph.pl/api/v2/facts/random"
);

let data=await res.json();

fact.innerHTML=data.text;

}

catch{

fact.innerHTML=
"Unable to fetch travel fact";

}

}