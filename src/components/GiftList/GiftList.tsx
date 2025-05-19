
import { CardGift } from "../ui/CardGift/CardGift"
import { useAppSelector } from "../../hooks/redux"
import styles from "./GiftList.module.css"


export const GiftList = () => {

const gift = useAppSelector((state) => state.gift.gift)

  return (
     <div className={styles.giftList} >
      {gift.map((el,i) => (<CardGift gift={el} key={i}/>))}
    </div>

  )
}
