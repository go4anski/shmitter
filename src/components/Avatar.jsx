import {useContext} from "react";
import {ShmitterContext} from "../utils/context.js";

const Avatar = ({size}) => {
  const {user, changeAvatar} = useContext(ShmitterContext);

  return (
    <img className={`user-avatar ${size ?? ''}`}
         onClick={() => {
           const url = prompt('Enter a new avatar URL');
           changeAvatar(url);
         }}
         src={user.avatar}
         alt={user.name}/>
  );
};

export default Avatar;