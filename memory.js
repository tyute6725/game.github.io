const emojis = ["❤️","❤️","☕","☕", "👍", "👍", "😍", "😍","🤦‍♂️","🤦‍♂️", "👹","👹","🤡","🤡","🤖","🤖","🦁","🦁","🐕‍🦺","🐕‍🦺","🐢","🐢","🐠","🐠","🦋","🦋","👩‍🦰","👩‍🦰",];
var shuf_emojis = emojis.sort(() => (Math.random() > .5) ? 2 : -1);
for (var i =0; i<emojis.length; i++){
    let box = document.createElement('div')
    box.className = 'item';
    box.innerHTML = shuf_emojis[i]
    
    box.onclick = function(){
        this.classList.add('boxOpen')
        setTimeout(function(){
            if(document.querySelectorAll('.boxOpen').length > 1){
                if(document.querySelectorAll('.boxOpen')[0].innerHTML ==
                 document.querySelectorAll('.boxOpen')[1].innerHTML){
                    document.querySelectorAll('.boxOpen')[0].classList.add
                    ('boxMatch')
                    document.querySelectorAll('.boxOpen')[1].classList.add
                    ('boxMatch')

                     document.querySelectorAll('.boxOpen')[1].classList.remove
                    ('boxOpen')
                    document.querySelectorAll('.boxOpen')[0].classList.remove
                    ('boxOpen')

                    if(document.querySelectorAll('.boxMatch').length == emojis.
                    length){
                                    alert('Win')
                }
                 } else {
                    document.querySelectorAll('.boxOpen')[1].classList.remove
                    ('boxOpen')
                    document.querySelectorAll('.boxOpen')[0].classList.remove
                    ('boxOpen')

                 }
            }

        },500)
    }

    document.querySelector('.game').appendChild(box);


}



// const emojis = [
//   "❤️","❤️","☕","☕","👍","👍","😍","😍","🤦‍♂️","🤦‍♂️",
//   "👹","👹","🤡","🤡","🤖","🤖","🦁","🦁","🐕‍🦺","🐕‍🦺",
//   "🐢","🐢","🐠","🐠","🦋","🦋","👩‍🦰","👩‍🦰"
// ];

// // shuffle emojis randomly
// let shuffled = emojis.sort(() => Math.random() - 0.5);

// // create boxes
// for (let i = 0; i < shuffled.length; i++) {
//   let box = document.createElement("div");
//   box.className = "item";
//   box.innerHTML = shuffled[i];

//   box.addEventListener("click", function () {
//     // ignore if already matched
//     if (this.classList.contains("boxMatch")) return;

//     // open the clicked card
//     this.classList.add("boxOpen");

//     // get all currently opened cards (not matched yet)
//     let opened = document.querySelectorAll(".boxOpen:not(.boxMatch)");

//     if (opened.length === 2) {
//       setTimeout(() => {
//         // ✅ If both match
//         if (opened[0].innerHTML === opened[1].innerHTML) {
//           opened[0].classList.add("boxMatch");
//           opened[1].classList.add("boxMatch");
//           // don't remove .boxOpen for matched ones (so emoji stays visible)
//         } else {
//           // ❌ Not matched → flip them back
//           opened[0].classList.remove("boxOpen");
//           opened[1].classList.remove("boxOpen");
//         }

//         // 🎯 Check Win
//         if (document.querySelectorAll(".boxMatch").length === emojis.length) {
//           setTimeout(() => alert("🎉 You Win! 🎉"), 300);
//         }
//       }, 500);
//     }
//   });

//   document.querySelector(".game").appendChild(box);
// }






