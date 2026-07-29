document.addEventListener("DOMContentLoaded", () => {
    const backBtn = document.querySelector(".back-btn");
  
    if (!backBtn) {
      console.log("Back button not found");
      return;
    }
  
    backBtn.addEventListener("click", () => {
      // Always go to home page (root)
      window.location.replace("../index.html");
    });
  });