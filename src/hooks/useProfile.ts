import { useDispatch, useSelector } from "react-redux";
import { auth } from "../config/firebase";
import { removeFromBucketList } from "../store/spotSlice";
import { RootState } from "../store/store";

export const useProfile = () => {
  const dispatch = useDispatch();

  //1.KİMLİK: FİREBASE'DEN O ANKİ KULLANICIYI AL
  const currentUser = auth.currentUser;

  //2.HAFIZA : REDUX DEPOSUNDAN 'GİDİECEKLER' LİSTESİNİ ÇEK
  const bucketList = useSelector((state: RootState) => state.spots.bucketList);

  //3.EYLEM : LİSTEDEN MEKAN SİLME FONKSİYONU
  const handleRemoveSpot = (spotId: string) => {
    dispatch(removeFromBucketList(spotId));
  };

  return {
    userEmail: currentUser?.email || "Bilinmeyen Kaşif",
    bucketList,
    handleRemoveSpot,
  };
};
