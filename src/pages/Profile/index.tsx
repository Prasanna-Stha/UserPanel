import { useParams } from "react-router-dom";
import base64 from "base-64";
import { nameFormatter } from "@/utils/nameFormatter";

const Profile = () => {
  const { userId, userName } = useParams();

  const decodedUserId = userId ? base64.decode(userId) : "";
  const decodedUserName = userName ? base64.decode(userName) : "";
  return (
    <h1>{`Hello ${nameFormatter(decodedUserName)}. Your userId is ${decodedUserId}.`}</h1>
  );
};

export default Profile;
