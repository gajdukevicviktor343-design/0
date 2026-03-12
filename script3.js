window.onload = function() {
    let topic = document.getElementById("topic");
    let list = document.getElementById("list");

    topic.onclick = function(e) {
        // запобігаємо “спадкування” події на підлісти
        e.stopPropagation();

        if (list.style.display === "none") {
            list.style.display = "block";
        } else {
            list.style.display = "none";
        }
    };
};