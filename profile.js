const savedProfile = JSON.parse(localStorage.getItem("dejaf-profile")) || {};

document.querySelector("#profileName").textContent = savedProfile.name || "Not provided";
document.querySelector("#profileEmail").textContent = savedProfile.email || "Not provided";
document.querySelector("#profilePhone").textContent = savedProfile.phone || "Not provided";
document.querySelector("#profileAddress").textContent = savedProfile.address || "Not provided";
document.querySelector("#profileRole").textContent = savedProfile.role || "Customer";
document.querySelector("#profileStatus").textContent = savedProfile.status || "Active";
document.querySelector("#profileNamePreview").textContent = savedProfile.name || "User Name";
document.querySelector("#profileRolePreview").textContent = savedProfile.role || "Customer";
document.querySelector("#profileStatusPreview").textContent = savedProfile.status || "Active";

if (savedProfile.photo) {
    document.querySelector("#profilePhotoPreview").src = savedProfile.photo;
}
