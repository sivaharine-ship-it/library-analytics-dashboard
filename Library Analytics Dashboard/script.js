document.addEventListener("DOMContentLoaded", function () {
    console.log("Library Analytics Dashboard Initialized Successfully.");

    // எதிர்காலத்தில் மொபைல் சைட்பார் ஓபன்/க்ளோஸ் பட்டன் சேர்க்கும்போது இந்த லாஜிக் பயன்படும்
    const sidebar = document.querySelector(".w-64");
    
    // உதாரணத்திற்கு ஒரு எளிய லாக் அவுட் அல்லது ப்ரொஃபைல் க்ளிக் அலர்ட்
    const profileImg = document.querySelector("img[alt='Profile']");
    if (profileImg) {
        profileImg.addEventListener("click", () => {
            alert("Admin Settings & Profile Options coming soon!");
        });
    }
});