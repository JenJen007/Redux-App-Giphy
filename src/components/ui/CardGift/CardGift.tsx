import type { FC } from "react"
import styles from "./CardGift.module.css"

interface IGift {
    urlGift: string
    title: string
}
interface IPropsCardGift {
    gift: IGift
}

export const CardGift: FC<IPropsCardGift> = ({gift}) => {
  return (
   <div className={styles.cardContainer}>
      <img src={gift.urlGift} alt={gift.title} className={styles.cardImage} />
      <div className={styles.cardBody}>
        <h5 className={styles.cardTitle}>{gift.title}</h5>
      </div>
    </div>
  )
}
