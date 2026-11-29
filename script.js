function addRecommendation() {
  const recommendationInput = document.getElementById("new_recommendation");
  const recommendationText = recommendationInput.value.trim();

  if (recommendationText !== "") {
    // Create a new recommendation card (Task 7)
    const element = document.createElement("div");
    element.setAttribute("class", "recommendation");
    element.innerHTML = `<span>&#8220;</span>${recommendationText}<span>&#8221;</span>`;

    // Append to existing list
    document.getElementById("all_recommendations").appendChild(element);

    // Clear input fields
    recommendationInput.value = "";
    document.getElementById("recommender_name").value = "";

    // Show confirmation pop-up (Task 9)
    showPopup(true);
  }
}

function showPopup(bool) {
  const popup = document.getElementById("popup");
  popup.style.visibility = bool ? "visible" : "hidden";
}