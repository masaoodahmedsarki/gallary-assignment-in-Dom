var imageArray = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPZgRVtk-LDceKwcGxIc7mBEP400bO5Vjw7g&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT53tez3Ai_dncXAh3LPp_Pqak70Dnid59XCw&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrRv3BDWsi_z4wlt-2wxaVwNvDvtkxQJk3jA&s",
    "https://www.arabnews.com/sites/default/files/styles/n_670_395/public/2023/09/24/4018371-773094825.jpg?itok=0cSzDDQB",
    "https://i.dawn.com/primary/2021/10/617586e0efa1e.jpg",
    "https://ichef.bbci.co.uk/ace/standard/1024/cpsprodpb/963d/live/afe91ec0-ff81-11f0-ba7a-65010dfea24f.jpg"
]

var image = document.getElementById("galleryImage")
var nextButton = document.getElementById("nextBtn")
var preBtn = document.getElementById("preBtn")
var i=0; //starting

function NextBtn(){
    i=i+1
    console.log(image.src)
    image.src=imageArray[i]
    //last image show
    if(i==imageArray.length-1){
        nextButton.style.display="none"
        // nextButton.disabled=true
        // i=0
    }
    preBtn.style.display="inline"
}

function PreviousBtn(){
    i=i-1
    image.src=imageArray[i]
    // nextButton.disabled=false
     nextButton.style.display="inline"
    if(i==0){
        preBtn.style.display="none"

    }


}
