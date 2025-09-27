import React, { useEffect, useState } from "react";

function Header() {
  const userId = localStorage.getItem("userId");
  const [profileImage, setProfileImage] = useState<string | null>(null);

  useEffect(() => {
    if (userId) {
      setProfileImage(localStorage.getItem("profileImageUrl"));
    } else {
      setProfileImage(null);
    }
    
    const onStorage = () => {
      setProfileImage(localStorage.getItem("profileImageUrl"));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [userId]);

  return (
    <header>
      {/* ...diğer header içeriği... */}
      <div className="header-profile-image">
        {userId && profileImage ? (
          <img src={profileImage} alt="Profil" />
        ) : (
          <img src="/default-profile.png" alt="Boş Profil" />
        )}
      </div>
    </header>
  );
}

export default Header;