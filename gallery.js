function upDate(previewPic) {
  console.log(previewPic.alt);
  console.log(previewPic.src);

  const zoneApercu = document.getElementById("image");
  zoneApercu.innerHTML = previewPic.alt;
  zoneApercu.style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
  const zoneApercu = document.getElementById("image");
  zoneApercu.style.backgroundImage = "url('')";
  zoneApercu.innerHTML = "Hover over an image below to display here.";
}
