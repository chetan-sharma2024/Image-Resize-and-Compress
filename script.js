console.log("jai shree ram");  // only for code testing

const imgSelectBox = document.querySelector(".imgSelectBox");
const fileInputTag = imgSelectBox.querySelector(".fileInput");
const imageTag = imgSelectBox.querySelector("img");
const widthInput = document.querySelector(".optionsContainer .sizes #widthInput");
const heightInput = document.querySelector(".optionsContainer .sizes #HeightInput");
const ratioInput = document.querySelector(".optionsContainer .checkboxes #ratioInput");
const qulityInput = document.querySelector(".optionsContainer .checkboxes #qualityInput");
const downloadBtn = document.querySelector(".optionsContainer .download .downloadBtn");
const download = document.querySelector(".optionsContainer .download");
let expectRatio;              // this variable will store the ratio of image width and height.
let imageName = "default.jpeg";  // this will store image name so we can use it latter.


// this function download the image from canvas into user's localstorage. 
const resizeAndDownloadImg = () => {
    // if user not select the image and press the download button then an alert will be display.
    if (!imgSelectBox.classList.contains("active")) {
        alert("Please select image first");
        return 0;
    }

    const canvas = document.createElement("canvas");   // creating an canvas tag.
    const ctx = canvas.getContext("2d");                 // creating the context of canvas tag so canvas metodes can be used.
    const imgQulity = qulityInput.checked ? 0.7 : 1.0;   // check if qulityInput is checked or not if yes then reduse the image qulity by 70%.

    // set the height and wight of the canvas.
    canvas.width = widthInput.value;
    canvas.height = heightInput.value;

    // .drawImage()  ->  this method draw the given image into the canvas. also made the some change according to the other perimeters.
    ctx.drawImage(imageTag, 0, 0, widthInput.value, heightInput.value);

    // this .toDataURL() method generate URL of canvas image.
    const canvasImgURL = canvas.toDataURL("image/jpeg", imgQulity);

    // creating an a tag. ( <a> tag is necessary for download the image.)
    const linkTag = document.createElement("a");
    linkTag.href = canvasImgURL;

    // .download method tell the browser that given <a> tag content have to download not open in new tab.
    linkTag.download = `Resize-${imageName}`;
    // click the <a> tag so image can be download.
    linkTag.click();
}

//  This function set the starting width and height in widthInput and heightInput. this width and height is actualy width and height of the selected img. 
const setHeightAndWidth = (img) => {
    widthInput.value = img.naturalWidth;    // .naturalWidth function gave the actual height or width of an image.
    heightInput.value = img.naturalHeight;
    expectRatio = img.naturalWidth / img.naturalHeight;  // calculating the wight and height ratio of selected image.
}

// this function display selected image.
const previewImg = (selectedFile) => {
    imageName = selectedFile.name;
    // geting the URL of the selected image from file object. { URL.createObjectURL()  this function get the url from an file object. }  
    imageTag.src = URL.createObjectURL(selectedFile);

    // this event listner execuite if new selected image is fully loded into the dom.
    imageTag.addEventListener("load", () => {
        imgSelectBox.classList.add("active")
        setHeightAndWidth(imageTag);
    })
}


// when download button is clicked then resizeAndDownloadImg function is called.
downloadBtn.addEventListener("click", resizeAndDownloadImg)

// adding event listner to widthInput so when user change the width the height is also change if ratio have to be maintain. 
widthInput.addEventListener("keyup", () => {
    // set new height according to the expectRatio and ratioInput is checked or not.
    let newHeight = ratioInput.checked ? widthInput.value / expectRatio : heightInput.value;
    heightInput.value = Math.floor(newHeight);
})

// adding event listner to heightInput so when user change the height the width is also change if ratio have to be maintain. 
heightInput.addEventListener("keyup", () => {
    // set new width according to the expectRatio and ratioInput is checked or not.
    let newWidth = ratioInput.checked ? heightInput.value * expectRatio : widthInput.value;
    widthInput.value = Math.floor(newWidth);
})

// adding an event listner on fileInput Tag so when use select an image then this function will run. 
fileInputTag.addEventListener("change", (event) => {
    const selectedFile = event.target.files[0];      // extrecting the file object from the event object. and store it in selectedFile variable.
    // if the file object is not found then this will exit from function.
    if (!selectedFile) {
        console.log("File is not selected. please select again!")
        return 0;
    }
    previewImg(selectedFile)  // function to display image in imgSelectBox container.
})

// adding an event listner to imgSelectBox so when imgSelectBox is clicked then file can be uploded.
imgSelectBox.addEventListener("click", () => {
    fileInputTag.click();  // .click() function will open fileInput tag. ( so file can be selected)
})

