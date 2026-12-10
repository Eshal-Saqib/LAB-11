const firstMarksInput = document.getElementById("firstMarks");
const secondMarksInput = document.getElementById("secondMarks");
const addButton = document.getElementById("addButton");
const totalParagraph = document.getElementById("total");

addButton.addEventListener("click", function() {
    const firstMarks = Number(firstMarksInput.value);
    const secondMarks = Number(secondMarksInput.value);

    const totalMarks = firstMarks + secondMarks;

    totalParagraph.textContent = "Total Marks: " + totalMarks;
});