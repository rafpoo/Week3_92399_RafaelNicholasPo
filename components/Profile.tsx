import React from "react";

export interface iProfile {
  name: string | null;
  age: number;
}

const Profile = (props: iProfile) => {
  return (
    <div>
      <p>
        Halo nama ku, {props.name || "Anonymous"}! <br /> Umur ku, {props.age}{" "}
        tahun
      </p>
    </div>
  );
};

export default Profile;
