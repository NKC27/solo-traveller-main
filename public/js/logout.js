const logout = async () => {
  // TODO: Add a comment describing the functionality of this expression
  const response = await fetch("/logout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });

  if (response.ok) {
    // TODO: Add a comment describing the functionality of this statement
    document.location.replace("/");
  } else {
    alert("Failed to log out");
  }
};

// The logout button only exists when someone is logged in.
const logoutButton = document.querySelector("#logout");
if (logoutButton) {
  logoutButton.addEventListener("click", logout);
}
