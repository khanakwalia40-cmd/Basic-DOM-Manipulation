let ul = document.querySelector("#myList");
let btn = document.querySelector("#addBtn");

function styleListItems() {
  let items = ul.querySelectorAll("li");
  items.forEach(function(li, idx) {
    li.style.fontWeight = "";
    li.style.color = "";
    li.style.fontStyle = "";
    if ((idx + 1) % 2 === 1) {
      // Odd
      li.style.fontWeight = "bold";
      li.style.color = "blue";
    } else {
      // Even
      li.style.fontStyle = "italic";
      li.style.color = "red";
    }
  });
}

btn.addEventListener("click", function() {
  let li = document.createElement("li");
  li.textContent = "New Item";
  ul.appendChild(li);
  styleListItems();
});

// Initial style for default items
styleListItems();
