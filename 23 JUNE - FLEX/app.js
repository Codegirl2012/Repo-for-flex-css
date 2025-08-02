const container = document.getElementById("imageContainer");
const btnColumn = document.getElementById("column");
const btnRow = document.getElementById("row");

// Default: column

btnColumn.addEventListener("click", () => {
  container.style.flexDirection = "column";
});

btnRow.addEventListener("click", () => {
  container.style.flexDirection = "row";
});