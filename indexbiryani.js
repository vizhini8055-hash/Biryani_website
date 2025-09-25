
    // ✅ TIP 1: Create image dynamically
    const img = document.createElement("img");

    // ✅ TIP 2: Set image source
    img.src = "https://tse2.mm.bing.net/th/id/OIP.5Jvz2VBkULDKOZCDkse6BwHaEo?cb=thfvnext&rs=1&pid=ImgDetMain&o=7&rm=3"; 

    // ✅ TIP 3: Add attributes (alt, width, height)
    img.alt = "Sample Image";
    img.width = 200;
    img.height = 200;

    // ✅ TIP 4: Apply inline style
    img.style.border = "2px solid black";
    img.style.borderRadius = "10px";

    // ✅ TIP 5: Append image to container
    document.getElementById("container").appendChild(img);
