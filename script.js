function shrinkNo() {
    const yes = document.getElementById("yesBtn");
    const no = document.getElementById("noBtn");

    // get current font sizes
    let yesSize = parseInt(window.getComputedStyle(yes).fontSize);
    let noSize = parseInt(window.getComputedStyle(no).fontSize);

    // increase Yes, decrease No
    yes.style.fontSize = (yesSize + 5) + "px";
    no.style.fontSize = (noSize - 5) + "px";
}
function yesClicked() {
    const yes = document.getElementById("yesBtn");
    const no = document.getElementById("noBtn");
    const message = document.getElementById("message");

    // hide buttons
    yes.style.display = "none";
    no.style.display = "none";

    // show text
    message.style.display = "block";
}