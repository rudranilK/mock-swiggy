import { CDN_URL } from "../constants";

const getImageUrl = (assetId) => {
  const isHttpsUrl = /^https?:\/\//i.test(assetId);
  return isHttpsUrl ? assetId : `${CDN_URL}${assetId}`;
};

export default getImageUrl;
